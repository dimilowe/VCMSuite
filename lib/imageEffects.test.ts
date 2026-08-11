import { describe, expect, it } from "vitest";
import { sharpenRgba } from "./imageEffects";

describe("sharpenRgba", () => {
  it("increases contrast around an edge and preserves alpha", () => {
    const pixels = new Uint8ClampedArray(3 * 3 * 4).fill(0);
    for (let index = 3; index < pixels.length; index += 4) pixels[index] = 255;
    const center = (1 * 3 + 1) * 4;
    pixels[center] = pixels[center + 1] = pixels[center + 2] = 100;
    const result = sharpenRgba(pixels, 3, 3, 1);
    expect(result[center]).toBe(255);
    expect(result[center + 3]).toBe(255);
  });

  it("returns an unchanged copy when strength is zero", () => {
    const pixels = new Uint8ClampedArray([10, 20, 30, 40]);
    expect([...sharpenRgba(pixels, 1, 1, 0)]).toEqual([...pixels]);
  });
});
