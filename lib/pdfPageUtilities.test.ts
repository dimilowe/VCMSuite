import { describe, expect, it } from "vitest";
import { PDFDocument } from "pdf-lib";
import { addBlankPdfPages, addImageToPdfPages, addTextToPdf, annotatePdfPages, cropPdfPages, deletePdfPages, hexToRgb, parsePageOrder, parsePageSelection, rearrangePdfPages, rotatePdfPages, watermarkPdf } from "./pdfPageUtilities";
import sharp from "sharp";

async function samplePdf(pages = 3) {
  const pdf = await PDFDocument.create();
  for (let index = 0; index < pages; index += 1) pdf.addPage([300 + index, 400]);
  return (await pdf.save()).buffer as ArrayBuffer;
}

describe("PDF page utilities", () => {
  it("parses ranges and removes duplicate selections", () => {
    expect(parsePageSelection("1,3-5,4", 5)).toEqual([0, 2, 3, 4]);
  });

  it("validates a complete page order", () => {
    expect(parsePageOrder("3,1,2", 3)).toEqual([2, 0, 1]);
    expect(() => parsePageOrder("1,1,2", 3)).toThrow("exactly once");
  });

  it("rotates selected pages", async () => {
    const result = await PDFDocument.load(await rotatePdfPages(await samplePdf(), "2", 90));
    expect(result.getPage(0).getRotation().angle).toBe(0);
    expect(result.getPage(1).getRotation().angle).toBe(90);
  });

  it("deletes selected pages", async () => {
    const result = await PDFDocument.load(await deletePdfPages(await samplePdf(), "2"));
    expect(result.getPageCount()).toBe(2);
  });

  it("rearranges pages in the requested order", async () => {
    const result = await PDFDocument.load(await rearrangePdfPages(await samplePdf(), "3,1,2"));
    expect(result.getPage(0).getWidth()).toBe(302);
  });

  it("converts a hex color for pdf-lib", () => {
    expect(hexToRgb("#ff8000")).toEqual([1, 128 / 255, 0]);
  });

  it("adds text to every page", async () => {
    const result = await PDFDocument.load(await addTextToPdf(await samplePdf(2), "Draft", 12, "#000000", "top-right"));
    expect(result.getPageCount()).toBe(2);
    expect((await result.save()).length).toBeGreaterThan(500);
  });

  it("adds a watermark to every page", async () => {
    const result = await watermarkPdf(await samplePdf(2), "CONFIDENTIAL", 0.2);
    expect(result.length).toBeGreaterThan(500);
  });

  it("appends blank pages in the requested size", async () => {
    const result = await PDFDocument.load(await addBlankPdfPages(await samplePdf(2), 2, "a4"));
    expect(result.getPageCount()).toBe(4);
    expect(result.getPage(3).getWidth()).toBeCloseTo(595.28);
  });

  it("sets proportional crop boxes on every page", async () => {
    const result = await PDFDocument.load(await cropPdfPages(await samplePdf(2), 10, 20, 10, 20));
    expect(result.getPage(0).getCropBox()).toMatchObject({ x: 60, y: 40, width: 180, height: 320 });
    expect(result.getPage(1).getCropBox().width).toBeCloseTo(180.6);
  });
  it("embeds a PNG on every page", async () => {
    const png = await sharp({ create: { width: 20, height: 10, channels: 4, background: "#ff0000" } }).png().toBuffer();
    const imageBuffer = png.buffer.slice(png.byteOffset, png.byteOffset + png.byteLength) as ArrayBuffer;
    const result = await PDFDocument.load(await addImageToPdfPages(await samplePdf(2), imageBuffer, "image/png", 20, "top-right")); expect(result.getPageCount()).toBe(2); expect((await result.save()).length).toBeGreaterThan(800);
  });
  it("adds vector annotations to selected pages", async () => { const output = await annotatePdfPages(await samplePdf(3), "2", "Review this section", 10, 15, "#fde047"); const result = await PDFDocument.load(output); expect(result.getPageCount()).toBe(3); expect(output.length).toBeGreaterThan(900); });
});
