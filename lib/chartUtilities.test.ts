import { describe, expect, it } from "vitest";
import { chartDomain, parseChartData } from "./chartUtilities";
describe("chart utilities", () => {
  it("parses labels with commas using the final separator", () => { expect(parseChartData("New York, NY, 12\nBoston, 8")).toEqual([{ label: "New York, NY", value: 12 }, { label: "Boston", value: 8 }]); });
  it("includes zero in positive and negative domains", () => { expect(chartDomain([{ label: "A", value: 4 }])).toEqual({ min: 0, max: 4 }); expect(chartDomain([{ label: "A", value: -4 }])).toEqual({ min: -4, max: 0 }); });
  it("rejects malformed rows", () => { expect(() => parseChartData("A, 2\nB, nope")).toThrow(/Row 2/); });
});
