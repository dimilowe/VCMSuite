import { describe, expect, it } from "vitest";
import { getCanvasPlan, getCenteredCrop } from "./imageTransforms";

describe("image transform canvas plans", () => {
  it("flips horizontally without changing dimensions", () => {
    expect(getCanvasPlan(1200, 800, "flip-horizontal")).toMatchObject({ width: 1200, height: 800, scaleX: -1, scaleY: 1 });
  });

  it("flips vertically without changing dimensions", () => {
    expect(getCanvasPlan(640, 480, "flip-vertical")).toMatchObject({ scaleX: 1, scaleY: -1 });
  });

  it("centers a circle crop on the shortest edge", () => {
    expect(getCanvasPlan(1200, 800, "circle-crop")).toMatchObject({ width: 800, height: 800, sourceX: 200, sourceY: 0, clipCircle: true });
  });

  it("rejects invalid dimensions", () => {
    expect(() => getCanvasPlan(0, 100, "grayscale")).toThrow("positive numbers");
  });

  it("calculates a centered crop from retained percentages", () => {
    expect(getCenteredCrop(1000, 800, 60, 50)).toEqual({ x: 200, y: 200, width: 600, height: 400 });
  });

  it("clamps crop percentages to a usable range", () => {
    expect(getCenteredCrop(100, 100, 0, 200)).toEqual({ x: 48, y: 0, width: 5, height: 100 });
  });
});
