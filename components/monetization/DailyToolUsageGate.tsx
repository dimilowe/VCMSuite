'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { usePathname } from 'next/navigation';
import { Clock3, Gauge } from 'lucide-react';
import type { UserTier } from '@/lib/pricing/types';
import { useUIStore } from '@/lib/state/uiStore';
import type { DailyToolUsageSnapshot } from '@/lib/toolUsage/dailyLimit';

const RUN_ACTION = /^(run|generate|create|convert|process|analy[sz]e|translate|transcribe|extract|compress|merge|split|resize|remove|repair|restore|upscale|summari[sz]e|rewrite|humanize|calculate|detect|trace|make|apply|start|unlock|render|build|crop|rotate|flip|sharpen|pixelate|colorize|blur|mute|cut|add|annotate|watermark|download)\b/i;
const IGNORE_ACTION = /^(copy|clear|reset|remove file|choose|select|upload|download result|save|close|cancel|maybe later|upgrade|sign|log)/i;

function isToolRunButton(button: HTMLButtonElement) {
  if (button.dataset.toolRun === 'true') return true;
  if (button.dataset.toolRun === 'false' || button.disabled) return false;
  const text = (button.innerText || button.getAttribute('aria-label') || '').trim();
  return !IGNORE_ACTION.test(text) && RUN_ACTION.test(text);
}

export function DailyToolUsageGate({ children, userTier, ready }: { children: React.ReactNode; userTier: UserTier; ready: boolean }) {
  const pathname = usePathname();
  const openUpgradeModal = useUIStore((state) => state.openUpgradeModal);
  const [usage, setUsage] = useState<DailyToolUsageSnapshot | null>(null);
  const [gateError, setGateError] = useState<string | null>(null);
  const replaying = useRef(new WeakSet<HTMLButtonElement>());
  const activeRequest = useRef(false);
  const isToolPage = /^\/tools\/[^/]+\/?$/.test(pathname);

  const refresh = useCallback(async () => {
    if (!ready || !isToolPage || userTier !== 'free') return;
    try {
      const response = await fetch('/api/tools/usage', { cache: 'no-store' });
      if (response.ok) setUsage(await response.json());
      else setGateError('Usage meter is temporarily unavailable. Refresh and try again.');
    } catch { setGateError('Usage meter is temporarily unavailable. Refresh and try again.'); }
  }, [isToolPage, ready, userTier]);

  useEffect(() => { void refresh(); }, [refresh]);

  useEffect(() => {
    if (!ready || !isToolPage || userTier !== 'free') return;
    const handleClick = async (event: MouseEvent) => {
      const button = (event.target as HTMLElement | null)?.closest('button') as HTMLButtonElement | null;
      if (!button || !isToolRunButton(button)) return;
      if (replaying.current.has(button)) { replaying.current.delete(button); return; }

      event.preventDefault();
      event.stopImmediatePropagation();
      if (activeRequest.current) return;
      activeRequest.current = true;
      setGateError(null);
      try {
        const slug = pathname.split('/').filter(Boolean).at(-1) || 'unknown';
        const response = await fetch('/api/tools/usage', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ toolSlug: slug }),
        });
        const next = await response.json().catch(() => null) as DailyToolUsageSnapshot | null;
        if (next) setUsage(next);
        if (response.status === 429) {
          openUpgradeModal('dailyUsage', 'pro');
          return;
        }
        if (!response.ok) {
          setGateError('We could not verify your free uses. Please refresh and try again.');
          return;
        }
        replaying.current.add(button);
        button.click();
      } catch {
        setGateError('We could not verify your free uses. Please check your connection and try again.');
      } finally {
        activeRequest.current = false;
      }
    };
    document.addEventListener('click', handleClick, true);
    return () => document.removeEventListener('click', handleClick, true);
  }, [isToolPage, openUpgradeModal, pathname, ready, userTier]);

  return <>
    {children}
    {ready && isToolPage && userTier === 'free' && usage && !usage.unlimited && (
      <aside className="fixed bottom-20 right-4 z-40 rounded-xl border border-zinc-200 bg-white/95 px-4 py-3 shadow-lg backdrop-blur" aria-live="polite">
        <div className="flex items-center gap-2 text-sm font-semibold text-zinc-900"><Gauge className="h-4 w-4 text-orange-600" />{usage.remaining} of {usage.limit} free uses left</div>
        <div className="mt-1 flex items-center gap-1.5 text-xs text-zinc-500"><Clock3 className="h-3.5 w-3.5" />Rolling 24-hour limit</div>
      </aside>
    )}
    {gateError && isToolPage && (
      <div role="alert" className="fixed bottom-5 left-1/2 z-50 max-w-md -translate-x-1/2 rounded-xl bg-red-700 px-4 py-3 text-sm font-semibold text-white shadow-xl">
        {gateError}
      </div>
    )}
  </>;
}
