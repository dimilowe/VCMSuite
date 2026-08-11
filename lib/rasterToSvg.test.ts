import { describe, expect, it } from "vitest";
import { buildRasterSvg, rasterSvgFilename } from "./rasterToSvg";

describe("raster SVG helpers", () => {
  it("embeds the source and preserves dimensions", () => {
    const svg = buildRasterSvg("data:image/png;base64,AAAA", 640, 480);
    expect(svg).toContain('viewBox="0 0 640 480"');
    expect(svg).toContain('href="data:image/png;base64,AAAA"');
  });

  it("creates an SVG download name", () => expect(rasterSvgFilename("photo.final.jpg")).toBe("photo.final.svg"));
  it("rejects invalid dimensions", () => expect(() => buildRasterSvg("data:image/jpeg;base64,AA", 0, 10)).toThrow());
});
