export async function extractPdfText(bytes: Uint8Array): Promise<{ text: string; pages: number }> {
  const pdfjs = await import("pdfjs-dist/legacy/build/pdf.mjs");
  const document = await pdfjs.getDocument({ data: bytes, useSystemFonts: true }).promise; const pages: string[] = [];
  for (let pageNumber = 1; pageNumber <= document.numPages; pageNumber += 1) {
    const page = await document.getPage(pageNumber); const content = await page.getTextContent();
    const line = content.items.map((item) => "str" in item ? item.str : "").filter(Boolean).join(" ").replace(/\s+/g, " ").trim();
    pages.push(`--- Page ${pageNumber} ---\n${line}`);
  }
  return { text: pages.join("\n\n"), pages: document.numPages };
}
