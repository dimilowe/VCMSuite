import { degrees, PDFDocument, rgb, StandardFonts } from "pdf-lib";

export type PdfTextPosition = "top-left" | "top-center" | "top-right" | "bottom-left" | "bottom-center" | "bottom-right";

export function hexToRgb(hex: string): [number, number, number] {
  const match = hex.match(/^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i);
  if (!match) throw new Error("Choose a valid six-digit text color.");
  return [Number.parseInt(match[1], 16) / 255, Number.parseInt(match[2], 16) / 255, Number.parseInt(match[3], 16) / 255];
}

export function parsePageSelection(input: string, totalPages: number): number[] {
  if (!Number.isInteger(totalPages) || totalPages < 1) throw new Error("PDF must contain at least one page.");
  if (!input.trim()) return Array.from({ length: totalPages }, (_, index) => index);
  const selected = new Set<number>();
  for (const part of input.split(",").map((value) => value.trim()).filter(Boolean)) {
    const match = part.match(/^(\d+)(?:-(\d+))?$/);
    if (!match) throw new Error(`Invalid page entry: ${part}`);
    const start = Number(match[1]);
    const end = Number(match[2] ?? match[1]);
    if (start < 1 || end < start || end > totalPages) throw new Error(`Page range ${part} is outside 1-${totalPages}.`);
    for (let page = start; page <= end; page += 1) selected.add(page - 1);
  }
  return [...selected].sort((a, b) => a - b);
}

export function parsePageOrder(input: string, totalPages: number): number[] {
  if (!input.trim()) throw new Error("Enter the complete new page order.");
  const order = input.split(",").map((value) => Number(value.trim()) - 1);
  if (order.length !== totalPages || order.some((page) => !Number.isInteger(page) || page < 0 || page >= totalPages) || new Set(order).size !== totalPages) {
    throw new Error(`Order must contain every page from 1 to ${totalPages} exactly once.`);
  }
  return order;
}

export async function rotatePdfPages(bytes: ArrayBuffer, selection: string, angle: 90 | 180 | 270): Promise<Uint8Array> {
  const pdf = await PDFDocument.load(bytes);
  const indexes = parsePageSelection(selection, pdf.getPageCount());
  for (const index of indexes) {
    const page = pdf.getPage(index);
    const current = page.getRotation().angle;
    page.setRotation(degrees((current + angle) % 360));
  }
  return pdf.save();
}

export async function deletePdfPages(bytes: ArrayBuffer, selection: string): Promise<Uint8Array> {
  const pdf = await PDFDocument.load(bytes);
  const indexes = parsePageSelection(selection, pdf.getPageCount());
  if (indexes.length >= pdf.getPageCount()) throw new Error("At least one page must remain in the PDF.");
  [...indexes].sort((a, b) => b - a).forEach((index) => pdf.removePage(index));
  return pdf.save();
}

export async function rearrangePdfPages(bytes: ArrayBuffer, orderInput: string): Promise<Uint8Array> {
  const source = await PDFDocument.load(bytes);
  const order = parsePageOrder(orderInput, source.getPageCount());
  const output = await PDFDocument.create();
  const pages = await output.copyPages(source, order);
  pages.forEach((page) => output.addPage(page));
  return output.save();
}

export async function addTextToPdf(bytes: ArrayBuffer, text: string, size: number, color: string, position: PdfTextPosition): Promise<Uint8Array> {
  if (!text.trim()) throw new Error("Enter text to add to the PDF.");
  if (!Number.isFinite(size) || size < 6 || size > 96) throw new Error("Text size must be between 6 and 96 points.");
  const pdf = await PDFDocument.load(bytes);
  const font = await pdf.embedFont(StandardFonts.Helvetica);
  const [red, green, blue] = hexToRgb(color);
  for (const page of pdf.getPages()) {
    const { width, height } = page.getSize();
    const textWidth = font.widthOfTextAtSize(text, size);
    const x = position.endsWith("right") ? Math.max(24, width - textWidth - 24) : position.endsWith("center") ? Math.max(24, (width - textWidth) / 2) : 24;
    const y = position.startsWith("top") ? height - size - 24 : 24;
    page.drawText(text, { x, y, size, font, color: rgb(red, green, blue), maxWidth: Math.max(10, width - 48) });
  }
  return pdf.save();
}

export async function watermarkPdf(bytes: ArrayBuffer, text: string, opacity: number, color = "#777777"): Promise<Uint8Array> {
  if (!text.trim()) throw new Error("Enter watermark text.");
  if (!Number.isFinite(opacity) || opacity < 0.05 || opacity > 1) throw new Error("Opacity must be between 5% and 100%.");
  const pdf = await PDFDocument.load(bytes);
  const font = await pdf.embedFont(StandardFonts.HelveticaBold);
  const [red, green, blue] = hexToRgb(color);
  for (const page of pdf.getPages()) {
    const { width, height } = page.getSize();
    const size = Math.max(24, Math.min(72, width / Math.max(6, text.length * 0.55)));
    const textWidth = font.widthOfTextAtSize(text, size);
    page.drawText(text, { x: Math.max(20, (width - textWidth * 0.7) / 2), y: height / 2, size, font, color: rgb(red, green, blue), opacity, rotate: degrees(35) });
  }
  return pdf.save();
}

export async function addBlankPdfPages(bytes: ArrayBuffer, count: number, pageSize: "letter" | "a4"): Promise<Uint8Array> {
  if (!Number.isInteger(count) || count < 1 || count > 100) throw new Error("Blank-page count must be between 1 and 100.");
  const pdf = await PDFDocument.load(bytes);
  const dimensions: [number, number] = pageSize === "a4" ? [595.28, 841.89] : [612, 792];
  for (let index = 0; index < count; index += 1) pdf.addPage(dimensions);
  return pdf.save();
}

export async function cropPdfPages(bytes: ArrayBuffer, topPercent: number, rightPercent: number, bottomPercent: number, leftPercent: number): Promise<Uint8Array> {
  const margins = [topPercent, rightPercent, bottomPercent, leftPercent];
  if (margins.some((value) => !Number.isFinite(value) || value < 0 || value > 45)) throw new Error("Each crop margin must be between 0% and 45%.");
  if (leftPercent + rightPercent >= 90 || topPercent + bottomPercent >= 90) throw new Error("Crop margins leave too little page area.");
  const pdf = await PDFDocument.load(bytes);
  pdf.getPages().forEach((page) => {
    const { x, y, width, height } = page.getCropBox();
    const left = width * leftPercent / 100; const right = width * rightPercent / 100; const top = height * topPercent / 100; const bottom = height * bottomPercent / 100;
    page.setCropBox(x + left, y + bottom, width - left - right, height - top - bottom);
  });
  return pdf.save();
}

export async function addImageToPdfPages(pdfBytes: ArrayBuffer, imageBytes: ArrayBuffer, mime: "image/jpeg" | "image/png", widthPercent: number, position: PdfTextPosition): Promise<Uint8Array> {
  if (!Number.isFinite(widthPercent) || widthPercent < 5 || widthPercent > 80) throw new Error("Image width must be between 5% and 80%.");
  const pdf = await PDFDocument.load(pdfBytes); const image = mime === "image/jpeg" ? await pdf.embedJpg(imageBytes) : await pdf.embedPng(imageBytes);
  pdf.getPages().forEach((page) => {
    const { width: pageWidth, height: pageHeight } = page.getSize(); const width = pageWidth * widthPercent / 100; const height = width * image.height / image.width;
    const x = position.endsWith("right") ? pageWidth - width - 24 : position.endsWith("center") ? (pageWidth - width) / 2 : 24;
    const y = position.startsWith("top") ? pageHeight - height - 24 : 24; page.drawImage(image, { x, y, width, height });
  });
  return pdf.save();
}

export async function annotatePdfPages(bytes: ArrayBuffer, pageSelection: string, note: string, xPercent: number, yPercent: number, color: string): Promise<Uint8Array> {
  if (!note.trim()) throw new Error("Enter an annotation note.");
  if (![xPercent, yPercent].every((value) => Number.isFinite(value) && value >= 0 && value <= 90)) throw new Error("Annotation position must be between 0% and 90%.");
  const pdf = await PDFDocument.load(bytes); const indexes = parsePageSelection(pageSelection, pdf.getPageCount()); const font = await pdf.embedFont(StandardFonts.Helvetica); const [red, green, blue] = hexToRgb(color);
  indexes.forEach((index) => { const page = pdf.getPage(index); const { width, height } = page.getSize(); const boxWidth = Math.min(240, width * 0.45); const boxHeight = 48; const x = Math.min(width - boxWidth - 12, width * xPercent / 100); const y = Math.max(12, height - height * yPercent / 100 - boxHeight); page.drawRectangle({ x, y, width: boxWidth, height: boxHeight, color: rgb(red, green, blue), opacity: 0.28, borderColor: rgb(red, green, blue), borderWidth: 1 }); page.drawText(note.slice(0, 80), { x: x + 8, y: y + 17, size: 10, font, color: rgb(0.1, 0.1, 0.1), maxWidth: boxWidth - 16 }); });
  return pdf.save();
}
