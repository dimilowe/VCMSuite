'use client';

/**
 * Kept as a compatibility wrapper for any older page imports. Tool usage is
 * no longer metered or blocked here.
 */
export function DailyToolUsageGate({
  children,
}: {
  children: React.ReactNode;
  userTier?: string;
  ready?: boolean;
}) {
  return <>{children}</>;
}
