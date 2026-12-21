'use client';

import type { UserTier } from '@/lib/pricing/types';
import type { CloudId, ToolAccessTier, CloudEntitlementsMap } from '@/lib/types/cloudEntitlements';

export type HeavyMode = 'none' | 'single' | 'multi';

export type ToolFeature = 'heavyTool' | 'ai' | 'cloud' | null;

export type ToolLockState = {
  locked: boolean;
  feature: ToolFeature;
  requiredTier: UserTier | null;
  requiredCloud: CloudId | null;
};

export type ToolAccessMeta = {
  heavyMode?: HeavyMode;
  hasAi?: boolean;
  requiredCloud?: CloudId | null;
  requiredTier?: ToolAccessTier | null;
};

export function getToolLockState(
  _userTier: UserTier,
  _meta: ToolAccessMeta,
  _cloudEntitlements?: CloudEntitlementsMap
): ToolLockState {
  return {
    locked: false,
    feature: null,
    requiredTier: null,
    requiredCloud: null,
  };
}
