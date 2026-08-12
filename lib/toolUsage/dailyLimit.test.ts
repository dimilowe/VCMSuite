import { describe, expect, it } from "vitest";
import { snapshotFromDates } from "./dailyLimit";

describe("daily tool usage snapshots", () => {
  it("allows the first two free runs", () => {
    expect(snapshotFromDates([])).toMatchObject({ allowed: true, used: 0, remaining: 2 });
    expect(snapshotFromDates([new Date()])).toMatchObject({ allowed: true, used: 1, remaining: 1 });
  });

  it("blocks run three and bypasses paid accounts", () => {
    const dates = [new Date("2026-08-12T10:00:00Z"), new Date("2026-08-12T11:00:00Z")];
    expect(snapshotFromDates(dates)).toMatchObject({ allowed: false, used: 2, remaining: 0 });
    expect(snapshotFromDates(dates, true)).toMatchObject({ allowed: true, unlimited: true, remaining: null });
  });
});
