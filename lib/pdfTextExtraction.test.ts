import { describe, expect, it } from "vitest";
import { PDFDocument, StandardFonts } from "pdf-lib";
import { extractPdfText } from "./pdfTextExtraction";

describe("PDF text extraction", () => {
  it("extracts page text with page separators", async () => {
    const pdf = await PDFDocument.create(); const font = await pdf.embedFont(StandardFonts.Helvetica); pdf.addPage().drawText("Hello PDF", { x: 20, y: 700, font, size: 18 });
    const result = await extractPdfText(await pdf.save()); expect(result.pages).toBe(1); expect(result.text).toContain("Hello PDF"); expect(result.text).toContain("Page 1");
  }, 20_000);
});
