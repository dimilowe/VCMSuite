export const FREE_DAILY_TOOL_LIMIT = 2;
export const TOOL_USAGE_WINDOW_HOURS = 24;

export type DailyToolUsageSnapshot = {
  allowed: boolean;
  unlimited: boolean;
  used: number;
  limit: number;
  remaining: number | null;
  resetAt: string | null;
};

export function snapshotFromDates(dates: Date[], unlimited = false): DailyToolUsageSnapshot {
  const used = dates.length;
  const resetAt = dates[0]
    ? new Date(dates[0].getTime() + TOOL_USAGE_WINDOW_HOURS * 60 * 60 * 1000).toISOString()
    : null;
  return {
    allowed: unlimited || used < FREE_DAILY_TOOL_LIMIT,
    unlimited,
    used,
    limit: FREE_DAILY_TOOL_LIMIT,
    remaining: unlimited ? null : Math.max(0, FREE_DAILY_TOOL_LIMIT - used),
    resetAt,
  };
}
