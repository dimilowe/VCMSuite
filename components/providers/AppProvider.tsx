'use client';

import { useEffect, useState } from 'react';
import { Suspense } from 'react';
import { useUIStore } from '@/lib/state/uiStore';
import { AuthModal } from '@/components/auth-modal';
import UpgradeModal from '@/components/modals/UpgradeModal';
import type { UserTier } from '@/lib/pricing/types';
import type { CloudId, EntitlementTier, CloudEntitlementsMap } from '@/lib/types/cloudEntitlements';
import { DailyToolUsageGate } from '@/components/monetization/DailyToolUsageGate';
import { GoogleAnalyticsPageView } from '@/components/providers/GoogleAnalyticsPageView';

interface AppProviderProps {
  children: React.ReactNode;
  currentTier?: UserTier;
}

interface CloudEntitlementResponse {
  cloud_id: CloudId;
  tier: EntitlementTier;
  status: string;
}

export function AppProvider({ children, currentTier = 'free' }: AppProviderProps) {
  const {
    isAuthModalOpen,
    isUpgradeModalOpen,
    upgradeFeature,
    upgradeRequiredTier,
    closeAuthModal,
    closeUpgradeModal,
    setUserTier,
    setCloudEntitlements,
    openUpgradeModal,
  } = useUIStore();
  const [resolvedTier, setResolvedTier] = useState<UserTier>(currentTier);
  const [entitlementsReady, setEntitlementsReady] = useState(false);

  useEffect(() => {
    setResolvedTier(currentTier);
    setUserTier(currentTier);
  }, [currentTier, setUserTier]);

  useEffect(() => {
    async function fetchCloudEntitlements() {
      try {
        const res = await fetch('/api/user/entitlements');
        if (res.ok) {
          const data = await res.json();
          const entitlements: CloudEntitlementResponse[] = data.entitlements || [];
          const nextTier = (data.userTier || currentTier) as UserTier;
          
          const entitlementsMap: CloudEntitlementsMap = {};
          for (const e of entitlements) {
            if (e.status === 'active' || e.status === 'trial') {
              entitlementsMap[e.cloud_id] = e.tier;
            }
          }
          setResolvedTier(nextTier);
          setUserTier(nextTier);
          setCloudEntitlements(entitlementsMap);
        }
      } catch (error) {
        console.error('Failed to fetch cloud entitlements:', error);
      } finally {
        setEntitlementsReady(true);
      }
    }
    
    fetchCloudEntitlements();
  }, [currentTier, setCloudEntitlements, setUserTier]);

  useEffect(() => {
    if (resolvedTier !== 'free') return;

    const onClick = (event: MouseEvent) => {
      if (event.defaultPrevented) return;

      const target = event.target as HTMLElement | null;
      const anchor = target?.closest('a[href]') as HTMLAnchorElement | null;
      if (!anchor) return;

      const rawHref = anchor.getAttribute('href');
      if (!rawHref) return;

      const url = new URL(rawHref, window.location.origin);
      if (url.origin !== window.location.origin) return;

      const isCleanExportDownload =
        anchor.dataset.cleanExport === 'true' ||
        /^\/api\/tools\/[^/]+\/download$/.test(url.pathname) ||
        /^\/api\/image-download\//.test(url.pathname) ||
        /^\/api\/gif-download\//.test(url.pathname) ||
        /^\/api\/producer-tag\/download\//.test(url.pathname);

      if (!isCleanExportDownload) return;

      event.preventDefault();
      openUpgradeModal('exports', 'starter');
    };

    document.addEventListener('click', onClick);
    return () => document.removeEventListener('click', onClick);
  }, [openUpgradeModal, resolvedTier]);

  const mappedFeature = upgradeFeature === 'export' ? 'exports' : upgradeFeature;

  return (
    <>
      <Suspense fallback={null}>
        <GoogleAnalyticsPageView />
      </Suspense>
      <DailyToolUsageGate userTier={resolvedTier} ready={entitlementsReady}>{children}</DailyToolUsageGate>
      <AuthModal
        isOpen={isAuthModalOpen}
        onClose={closeAuthModal}
      />
      <UpgradeModal
        isOpen={isUpgradeModalOpen}
        onClose={closeUpgradeModal}
        currentTier={resolvedTier}
        requiredFeature={mappedFeature as 'ai' | 'heavyTools' | 'workflows' | 'exports' | 'memory' | 'dailyUsage' | undefined}
        targetTier={upgradeRequiredTier || 'starter'}
      />
    </>
  );
}
