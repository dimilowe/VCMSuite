import { describe, expect, it } from "vitest";
import { combineLayout, overlayRectangle, splitTiles } from "./imageComposition";

describe("image composition geometry", () => {
  it("lays images out horizontally with a gap", () => {
    expect(combineLayout([{ width: 100, height: 50 }, { width: 80, height: 70 }], "horizontal", 10)).toEqual({ width: 190, height: 70, placements: [{ width: 100, height: 50, x: 0, y: 10 }, { width: 80, height: 70, x: 110, y: 0 }] });
  });

  it("centers and scales an overlay", () => {
    expect(overlayRectangle({ width: 1000, height: 800 }, { width: 400, height: 200 }, 50)).toEqual({ width: 200, height: 100, x: 400, y: 350 });
  });

  it("splits uneven dimensions without losing edge pixels", () => {
    const tiles = splitTiles(101, 99, 2, 2);
    expect(tiles).toHaveLength(4);
    expect(tiles[3]).toEqual({ x: 51, y: 50, width: 50, height: 49 });
  });
});
