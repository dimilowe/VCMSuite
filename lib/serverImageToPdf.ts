import sharp from "sharp";
import { PDFDocument } from "pdf-lib";

export async function serverImageToPdf(bytes: Buffer): Promise<Uint8Array> {
  const source = sharp(bytes, { limitInputPixels: 40_000_000, animated: false }); const metadata = await source.metadata();
  if (!metadata.format || !["webp", "gif", "tiff"].includes(metadata.format)) throw new Error("Unsupported image format.");
  const png = await source.png().toBuffer(); const pdf = await PDFDocument.create(); const image = await pdf.embedPng(png);
  const maxWidth = 612; const maxHeight = 792; const scale = Math.min(1, maxWidth / image.width, maxHeight / image.height); const width = image.width * scale; const height = image.height * scale;
  const page = pdf.addPage([Math.max(72, width), Math.max(72, height)]); page.drawImage(image, { x: (page.getWidth() - width) / 2, y: (page.getHeight() - height) / 2, width, height });
  return pdf.save();
}
