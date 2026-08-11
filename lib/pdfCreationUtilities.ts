import { PDFDocument } from "pdf-lib";

export type PdfPaperSize = "letter" | "a4";
export type PdfOrientation = "portrait" | "landscape";

export function paperDimensions(size: PdfPaperSize, orientation: PdfOrientation): [number, number] {
  const portrait: [number, number] = size === "a4" ? [595.28, 841.89] : [612, 792];
  return orientation === "landscape" ? [portrait[1], portrait[0]] : portrait;
}

export async function createBlankPdf(count: number, size: PdfPaperSize, orientation: PdfOrientation): Promise<Uint8Array> {
  if (!Number.isInteger(count) || count < 1 || count > 250) throw new Error("Page count must be between 1 and 250.");
  const pdf = await PDFDocument.create();
  const dimensions = paperDimensions(size, orientation);
  for (let index = 0; index < count; index += 1) pdf.addPage(dimensions);
  return pdf.save();
}

export async function imageToPdf(bytes: ArrayBuffer, mime: "image/jpeg" | "image/png", paperSize: PdfPaperSize, orientation: PdfOrientation, margin: number): Promise<Uint8Array> {
  if (!Number.isFinite(margin) || margin < 0 || margin > 144) throw new Error("Margin must be between 0 and 144 points.");
  const pdf = await PDFDocument.create();
  const image = mime === "image/jpeg" ? await pdf.embedJpg(bytes) : await pdf.embedPng(bytes);
  const [pageWidth, pageHeight] = paperDimensions(paperSize, orientation);
  const availableWidth = pageWidth - margin * 2;
  const availableHeight = pageHeight - margin * 2;
  if (availableWidth <= 0 || availableHeight <= 0) throw new Error("Margin is too large for the selected page size.");
  const scale = Math.min(availableWidth / image.width, availableHeight / image.height);
  const width = image.width * scale;
  const height = image.height * scale;
  const page = pdf.addPage([pageWidth, pageHeight]);
  page.drawImage(image, { x: (pageWidth - width) / 2, y: (pageHeight - height) / 2, width, height });
  return pdf.save();
}
