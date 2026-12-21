import type { HeavyMode } from '@/engines';

type UserLike = { subscription_tier?: string | null } | null | undefined;

type HeavyToolAccessAllowed = {
  allowed: true;
};

type HeavyToolAccessDenied = {
  allowed: false;
  status: 401 | 403;
  code: 'AUTH_REQUIRED' | 'UPGRADE_REQUIRED';
  message: string;
  feature?: 'heavyTool';
  requiredTier?: 'starter' | 'basic';
};

export type HeavyToolAccessResult = HeavyToolAccessAllowed | HeavyToolAccessDenied;

export function checkHeavyToolAccess(_user: UserLike, _heavyMode: HeavyMode | undefined): HeavyToolAccessResult {
  return { allowed: true };
}

export function heavyToolAccessToResponse(access: HeavyToolAccessDenied): Response {
  const body: Record<string, unknown> = {
    error: access.code,
    message: access.message,
  };
  
  if (access.feature) {
    body.feature = access.feature;
  }
  if (access.requiredTier) {
    body.requiredTier = access.requiredTier;
  }
  
  return new Response(JSON.stringify(body), {
    status: access.status,
    headers: { 'Content-Type': 'application/json' },
  });
}
