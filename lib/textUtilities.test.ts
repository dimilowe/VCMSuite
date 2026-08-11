import { describe, expect, it } from "vitest";
import { dateToUnixTimestamp, generateLorem, unixTimestampToDate } from "./textUtilities";

describe("text and time utilities", () => {
  it("generates the requested lorem structure", () => {
    const result = generateLorem(2, 2, 5, () => 0);
    expect(result.split("\n\n")).toHaveLength(2);
    expect(result.split(".").filter(Boolean)).toHaveLength(4);
    expect(result.startsWith("Lorem ipsum dolor sit amet.")).toBe(true);
  });

  it("accepts Unix timestamps in seconds", () => {
    expect(unixTimestampToDate(0).toISOString()).toBe("1970-01-01T00:00:00.000Z");
  });

  it("accepts Unix timestamps in milliseconds", () => {
    expect(unixTimestampToDate(1_700_000_000_000).getTime()).toBe(1_700_000_000_000);
  });

  it("converts an ISO date to Unix seconds", () => {
    expect(dateToUnixTimestamp("1970-01-01T00:00:01.000Z")).toBe(1);
  });
});
