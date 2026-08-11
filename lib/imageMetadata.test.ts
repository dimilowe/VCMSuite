import { describe, expect, it } from "vitest";
import { formatFileSize, inspectImageBytes } from "./imageMetadata";

describe("image metadata", () => {
  it("reads PNG dimensions, depth, and color type", () => {
    const bytes = new Uint8Array(26); bytes.set([137, 80, 78, 71, 13, 10, 26, 10]);
    new DataView(bytes.buffer).setUint32(16, 640, false); new DataView(bytes.buffer).setUint32(20, 480, false); bytes[24] = 8; bytes[25] = 6;
    expect(inspectImageBytes(bytes.buffer)).toMatchObject({ format: "PNG", width: 640, height: 480, bitDepth: 8, colorType: "Truecolor with alpha" });
  });
  it("formats file sizes", () => { expect(formatFileSize(1536)).toBe("1.50 KB"); expect(formatFileSize(5)).toBe("5 B"); });
});
