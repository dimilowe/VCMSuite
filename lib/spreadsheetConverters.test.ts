import { describe, expect, it } from "vitest";
import { csvToExcel, splitWorkbookBySheet, workbookToCsv, workbookToPdf, workbookToXml, xmlToExcel } from "./spreadsheetConverters";
import { PDFDocument } from "pdf-lib";

function arrayBuffer(bytes: Uint8Array) { return bytes.buffer.slice(bytes.byteOffset, bytes.byteOffset + bytes.byteLength) as ArrayBuffer; }

describe("spreadsheet converters", () => {
  it("round-trips quoted CSV through a real XLSX workbook", () => {
    const output = csvToExcel('name,note\nAda,"hello, world"', "People");
    expect([...output.data.slice(0, 2)]).toEqual([80, 75]);
    const result = workbookToCsv(arrayBuffer(output.data));
    expect(result.csv).toContain('Ada,"hello, world"'); expect(result.sheetNames).toEqual(["People"]);
  });
  it("turns a workbook into structured XML", () => {
    const output = csvToExcel("name,score\nAda,10");
    expect(workbookToXml(arrayBuffer(output.data)).xml).toContain("<name>Ada</name>");
  });
  it("turns repeated XML records into XLSX", () => {
    const output = xmlToExcel("<people><person><name>Ada</name><score>10</score></person><person><name>Lin</name><score>9</score></person></people>");
    expect(workbookToCsv(arrayBuffer(output.data)).csv).toContain("Lin,9");
  });
  it("rejects malformed XML", () => { expect(() => xmlToExcel("<bad>")).toThrow(/Invalid XML/); });
  it("splits a workbook into valid one-sheet XLSX files", () => {
    const input = csvToExcel("name\nAda", "People"); const parts = splitWorkbookBySheet(arrayBuffer(input.data));
    expect(parts).toHaveLength(1); expect(parts[0].name).toBe("01-People.xlsx");
    expect(workbookToCsv(arrayBuffer(parts[0].data)).csv).toContain("Ada");
  });
  it("renders worksheet data into a real PDF table", async () => {
    const input = csvToExcel("name,score\nAda,10\nLin,9", "Results"); const result = await workbookToPdf(arrayBuffer(input.data));
    expect([...result.pdf.slice(0, 4)].map((value) => String.fromCharCode(value)).join("")).toBe("%PDF");
    expect((await PDFDocument.load(result.pdf)).getPageCount()).toBe(1);
  });
});
