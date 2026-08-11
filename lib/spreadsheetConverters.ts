import * as XLSX from "xlsx";
import { XMLBuilder, XMLParser, XMLValidator } from "fast-xml-parser";
import { PDFDocument, StandardFonts, rgb } from "pdf-lib";

export type SpreadsheetOutput = { data: Uint8Array; sheetNames: string[] };

function safeSheetName(name: string) {
  return (name.trim() || "Sheet1").replace(/[\\/?*:[\]]/g, " ").slice(0, 31);
}

export function csvToExcel(csv: string, sheetName = "Data"): SpreadsheetOutput {
  if (!csv.trim()) throw new Error("Enter CSV data to convert.");
  const workbook = XLSX.utils.book_new();
  const worksheet = XLSX.read(csv, { type: "string", raw: false }).Sheets.Sheet1;
  if (!worksheet || !worksheet["!ref"]) throw new Error("CSV must contain at least one row.");
  XLSX.utils.book_append_sheet(workbook, worksheet, safeSheetName(sheetName));
  const output = XLSX.write(workbook, { type: "array", bookType: "xlsx", compression: true }) as ArrayBuffer;
  return { data: new Uint8Array(output), sheetNames: workbook.SheetNames };
}

export function readWorkbook(buffer: ArrayBuffer) {
  try { return XLSX.read(buffer, { type: "array", cellDates: true }); }
  catch { throw new Error("This spreadsheet could not be read. Choose a valid Excel file."); }
}

export function workbookToCsv(buffer: ArrayBuffer, sheetIndex = 0): { csv: string; sheetNames: string[] } {
  const workbook = readWorkbook(buffer); const name = workbook.SheetNames[sheetIndex];
  if (!name) throw new Error("Choose a worksheet that exists in this workbook.");
  return { csv: XLSX.utils.sheet_to_csv(workbook.Sheets[name], { blankrows: false }), sheetNames: workbook.SheetNames };
}

function sheetRows(buffer: ArrayBuffer, sheetIndex = 0) {
  const workbook = readWorkbook(buffer); const name = workbook.SheetNames[sheetIndex];
  if (!name) throw new Error("Choose a worksheet that exists in this workbook.");
  const rows = XLSX.utils.sheet_to_json<Record<string, unknown>>(workbook.Sheets[name], { defval: "", raw: false });
  if (!rows.length) throw new Error("The selected worksheet does not contain data rows.");
  return { rows, sheetNames: workbook.SheetNames };
}

export function workbookToXml(buffer: ArrayBuffer, sheetIndex = 0): { xml: string; sheetNames: string[] } {
  const { rows, sheetNames } = sheetRows(buffer, sheetIndex);
  const xml = new XMLBuilder({ format: true, ignoreAttributes: false }).build({ rows: { row: rows } });
  return { xml, sheetNames };
}

export function splitWorkbookBySheet(buffer: ArrayBuffer): { name: string; data: Uint8Array }[] {
  const source = readWorkbook(buffer);
  if (!source.SheetNames.length) throw new Error("The workbook does not contain any worksheets.");
  return source.SheetNames.map((name, index) => {
    const workbook = XLSX.utils.book_new(); XLSX.utils.book_append_sheet(workbook, source.Sheets[name], safeSheetName(name));
    const output = XLSX.write(workbook, { type: "array", bookType: "xlsx", compression: true }) as ArrayBuffer;
    const filename = `${String(index + 1).padStart(2, "0")}-${name.replace(/[^a-z0-9_-]+/gi, "-").replace(/^-|-$/g, "") || "sheet"}.xlsx`;
    return { name: filename, data: new Uint8Array(output) };
  });
}

function printable(value: unknown, limit = 32) {
  const text = String(value ?? "").replace(/[^\x20-\x7E]/g, "?");
  return text.length > limit ? `${text.slice(0, limit - 1)}…`.replace("…", "...") : text;
}

export async function workbookToPdf(buffer: ArrayBuffer, sheetIndex = 0): Promise<{ pdf: Uint8Array; sheetNames: string[] }> {
  const workbook = readWorkbook(buffer); const name = workbook.SheetNames[sheetIndex]; if (!name) throw new Error("Choose a worksheet that exists.");
  const rows = XLSX.utils.sheet_to_json<unknown[]>(workbook.Sheets[name], { header: 1, defval: "", raw: false });
  if (!rows.length || !rows.some((row) => row.some((cell) => String(cell).length))) throw new Error("The selected worksheet is empty.");
  const pdf = await PDFDocument.create(); const regular = await pdf.embedFont(StandardFonts.Helvetica); const bold = await pdf.embedFont(StandardFonts.HelveticaBold);
  const pageWidth = 792; const pageHeight = 612; const margin = 36; const titleHeight = 28; const rowHeight = 20; const rowsPerPage = Math.floor((pageHeight - margin * 2 - titleHeight) / rowHeight);
  const maxColumns = Math.max(...rows.map((row) => row.length));
  for (let columnStart = 0; columnStart < Math.max(1, maxColumns); columnStart += 7) {
    const columns = Math.min(7, maxColumns - columnStart); const cellWidth = (pageWidth - margin * 2) / Math.max(1, columns);
    for (let rowStart = 0; rowStart < rows.length; rowStart += rowsPerPage) {
      const page = pdf.addPage([pageWidth, pageHeight]);
      page.drawText(`${printable(name, 70)}${maxColumns > 7 ? ` - columns ${columnStart + 1}-${columnStart + columns}` : ""}`, { x: margin, y: pageHeight - margin, size: 13, font: bold, color: rgb(0.12, 0.12, 0.12) });
      rows.slice(rowStart, rowStart + rowsPerPage).forEach((row, rowOffset) => {
        const y = pageHeight - margin - titleHeight - rowOffset * rowHeight;
        if (rowStart === 0 && rowOffset === 0) page.drawRectangle({ x: margin, y: y - 5, width: pageWidth - margin * 2, height: rowHeight, color: rgb(0.93, 0.96, 0.93) });
        for (let columnOffset = 0; columnOffset < columns; columnOffset += 1) {
          const x = margin + columnOffset * cellWidth; page.drawRectangle({ x, y: y - 5, width: cellWidth, height: rowHeight, borderColor: rgb(0.78, 0.78, 0.78), borderWidth: 0.5 });
          page.drawText(printable(row[columnStart + columnOffset], Math.max(5, Math.floor(cellWidth / 5.3))), { x: x + 4, y: y + 1, size: 8, font: rowStart === 0 && rowOffset === 0 ? bold : regular, color: rgb(0.1, 0.1, 0.1) });
        }
      });
    }
  }
  return { pdf: await pdf.save(), sheetNames: workbook.SheetNames };
}

export function xmlToExcel(xml: string, sheetName = "Data"): SpreadsheetOutput {
  const validation = XMLValidator.validate(xml); if (validation !== true) throw new Error(`Invalid XML: ${validation.err.msg}`);
  const parsed = new XMLParser({ ignoreAttributes: false, attributeNamePrefix: "@_", parseTagValue: false, trimValues: true }).parse(xml) as Record<string, unknown>;
  const root = parsed[Object.keys(parsed)[0]]; if (!root || typeof root !== "object") throw new Error("XML needs a root element containing records.");
  const record = root as Record<string, unknown>; const repeated = Object.values(record).find(Array.isArray);
  const values = repeated ?? Object.values(record).filter((value) => value && typeof value === "object");
  const rows = (Array.isArray(values) ? values : [values]).filter((value): value is Record<string, unknown> => Boolean(value) && typeof value === "object" && !Array.isArray(value));
  if (!rows.length) throw new Error("XML needs one or more child records.");
  const flatRows = rows.map((row) => Object.fromEntries(Object.entries(row).map(([key, value]) => [key, value && typeof value === "object" ? JSON.stringify(value) : value ?? ""])));
  const workbook = XLSX.utils.book_new(); XLSX.utils.book_append_sheet(workbook, XLSX.utils.json_to_sheet(flatRows), safeSheetName(sheetName));
  const output = XLSX.write(workbook, { type: "array", bookType: "xlsx", compression: true }) as ArrayBuffer;
  return { data: new Uint8Array(output), sheetNames: workbook.SheetNames };
}
