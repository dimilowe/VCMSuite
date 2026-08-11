import { describe, expect, it } from "vitest";
import sharp from "sharp";
import { convertImageBuffer } from "./serverImageConversion";

describe("server image conversion", () => {
  it("encodes PNG pixels as real AVIF and GIF files", async () => {
    const input = await sharp({ create: { width: 4, height: 3, channels: 4, background: { r: 10, g: 80, b: 160, alpha: 0.5 } } }).png().toBuffer();
    expect((await sharp(await convertImageBuffer(input, "avif")).metadata()).format).toBe("heif");
    expect((await sharp(await convertImageBuffer(input, "gif")).metadata()).format).toBe("gif");
    expect((await sharp(await convertImageBuffer(input, "tiff")).metadata()).format).toBe("tiff");
  });
  it("rejects arbitrary bytes", async () => { await expect(convertImageBuffer(Buffer.from("not an image"), "png")).rejects.toThrow(); });
});
