import { describe, expect, it } from "vitest";
import { PDFDocument } from "pdf-lib";
import { createBlankPdf, imageToPdf, paperDimensions } from "./pdfCreationUtilities";

const ONE_PIXEL_PNG = Uint8Array.from(Buffer.from("iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8z8BQDwAFgwJ/lCWrWQAAAABJRU5ErkJggg==", "base64"));

describe("PDF creation utilities", () => {
  it("returns paper dimensions in either orientation", () => {
    expect(paperDimensions("letter", "portrait")).toEqual([612, 792]);
    expect(paperDimensions("letter", "landscape")).toEqual([792, 612]);
  });

  it("creates the requested number of blank pages", async () => {
    const pdf = await PDFDocument.load(await createBlankPdf(3, "a4", "portrait"));
    expect(pdf.getPageCount()).toBe(3);
    expect(pdf.getPage(0).getWidth()).toBeCloseTo(595.28);
  });

  it("rejects excessive page counts", async () => {
    await expect(createBlankPdf(251, "letter", "portrait")).rejects.toThrow("between 1 and 250");
  });

  it("places a PNG on one PDF page", async () => {
    const buffer = ONE_PIXEL_PNG.buffer.slice(ONE_PIXEL_PNG.byteOffset, ONE_PIXEL_PNG.byteOffset + ONE_PIXEL_PNG.byteLength) as ArrayBuffer;
    const pdf = await PDFDocument.load(await imageToPdf(buffer, "image/png", "letter", "portrait", 36));
    expect(pdf.getPageCount()).toBe(1);
  });
});
