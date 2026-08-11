import sharp from "sharp";

export type ServerImageOutput = "avif" | "jpeg" | "png" | "gif" | "tiff";
const inputFormats = new Set(["jpeg", "png", "webp", "tiff", "gif"]);

export async function convertImageBuffer(bytes: Buffer, output: ServerImageOutput, quality = 85) {
  const pipeline = sharp(bytes, { limitInputPixels: 40_000_000, animated: false }); const metadata = await pipeline.metadata();
  if (!metadata.format || !inputFormats.has(metadata.format)) throw new Error("Unsupported input image format.");
  const boundedQuality = Math.max(40, Math.min(100, quality));
  if (output === "avif") return pipeline.avif({ quality: boundedQuality, effort: 5 }).toBuffer();
  if (output === "jpeg") return pipeline.flatten({ background: "#ffffff" }).jpeg({ quality: boundedQuality, mozjpeg: true }).toBuffer();
  if (output === "png") return pipeline.png({ compressionLevel: 9 }).toBuffer();
  if (output === "gif") return pipeline.gif({ effort: 7 }).toBuffer();
  return pipeline.tiff({ compression: "lzw", quality: boundedQuality }).toBuffer();
}
