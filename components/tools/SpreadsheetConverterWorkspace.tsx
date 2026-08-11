"use client";

import { ChangeEvent, useState } from "react";
import { Download, FileSpreadsheet, RefreshCw, Trash2 } from "lucide-react";
import { csvToExcel, readWorkbook, workbookToCsv, workbookToXml, xmlToExcel } from "@/lib/spreadsheetConverters";

type Mode = "csv-to-excel" | "excel-to-csv" | "excel-to-xml" | "xml-to-excel";
const samples: Record<Mode, string> = {
  "csv-to-excel": 'name,email,plan\nAda,ada@example.com,Pro\nLin,"lin@example.com",Free',
  "xml-to-excel": '<customers>\n  <customer><name>Ada</name><plan>Pro</plan></customer>\n  <customer><name>Lin</name><plan>Free</plan></customer>\n</customers>',
  "excel-to-csv": "", "excel-to-xml": "",
};

export default function SpreadsheetConverterWorkspace({ mode }: { mode: Mode }) {
  const inputIsExcel = mode.startsWith("excel-"); const outputIsExcel = mode.endsWith("-excel");
  const [text, setText] = useState(samples[mode]); const [file, setFile] = useState<File | null>(null); const [buffer, setBuffer] = useState<ArrayBuffer | null>(null);
  const [sheetNames, setSheetNames] = useState<string[]>([]); const [sheetIndex, setSheetIndex] = useState(0); const [sheetName, setSheetName] = useState("Data");
  const [preview, setPreview] = useState(""); const [download, setDownload] = useState<{ bytes: Uint8Array | string; name: string; type: string } | null>(null); const [error, setError] = useState("");

  async function loadFile(next?: File) {
    if (!next) return; if (next.size > 25 * 1024 * 1024) { setError("Excel file must be 25 MB or smaller."); return; }
    try { const bytes = await next.arrayBuffer(); const workbook = readWorkbook(bytes); setFile(next); setBuffer(bytes); setSheetNames(workbook.SheetNames); setSheetIndex(0); setPreview(""); setDownload(null); setError(""); }
    catch (reason) { setError(reason instanceof Error ? reason.message : "Could not read that workbook."); }
  }
  function convert() {
    try {
      if (mode === "csv-to-excel") { const result = csvToExcel(text, sheetName); setDownload({ bytes: result.data, name: "converted-from-csv.xlsx", type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet" }); setPreview(`Excel workbook ready\nWorksheet: ${result.sheetNames[0]}`); }
      else if (mode === "xml-to-excel") { const result = xmlToExcel(text, sheetName); setDownload({ bytes: result.data, name: "converted-from-xml.xlsx", type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet" }); setPreview(`Excel workbook ready\nWorksheet: ${result.sheetNames[0]}`); }
      else if (!buffer) throw new Error("Choose an Excel workbook first.");
      else if (mode === "excel-to-csv") { const result = workbookToCsv(buffer, sheetIndex); setPreview(result.csv); setDownload({ bytes: result.csv, name: "converted-sheet.csv", type: "text/csv;charset=utf-8" }); }
      else { const result = workbookToXml(buffer, sheetIndex); setPreview(result.xml); setDownload({ bytes: result.xml, name: "converted-sheet.xml", type: "application/xml;charset=utf-8" }); }
      setError("");
    } catch (reason) { setPreview(""); setDownload(null); setError(reason instanceof Error ? reason.message : "Conversion failed."); }
  }
  function save() { if (!download) return; const blob = new Blob([download.bytes as BlobPart], { type: download.type }); const url = URL.createObjectURL(blob); const anchor = document.createElement("a"); anchor.href = url; anchor.download = download.name; anchor.click(); URL.revokeObjectURL(url); }

  return <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm md:p-7">
    {inputIsExcel ? (!file ? <label className="flex min-h-64 cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed border-gray-300 bg-gray-50 p-8 text-center hover:border-orange-400"><FileSpreadsheet className="h-12 w-12 text-green-600" /><span className="mt-4 text-lg font-semibold text-gray-900">Choose an Excel workbook</span><span className="mt-2 text-sm text-gray-500">XLSX or XLS · Maximum 25 MB</span><input type="file" accept=".xlsx,.xls,application/vnd.ms-excel,application/vnd.openxmlformats-officedocument.spreadsheetml.sheet" className="sr-only" onChange={(event: ChangeEvent<HTMLInputElement>) => loadFile(event.target.files?.[0])} /></label> : <div className="flex flex-wrap items-end justify-between gap-4 rounded-xl bg-gray-50 p-4"><div><p className="font-semibold text-gray-900">{file.name}</p><label className="mt-3 block text-sm font-semibold text-gray-700">Worksheet<select value={sheetIndex} onChange={(event) => { setSheetIndex(Number(event.target.value)); setPreview(""); setDownload(null); }} className="ml-3 rounded-lg border border-gray-300 bg-white px-3 py-2">{sheetNames.map((name, index) => <option key={name} value={index}>{name}</option>)}</select></label></div><button onClick={() => { setFile(null); setBuffer(null); setSheetNames([]); setPreview(""); setDownload(null); }} className="inline-flex items-center gap-2 rounded-lg border border-gray-300 px-3 py-2 text-sm font-semibold text-gray-700"><Trash2 className="h-4 w-4" /> Clear</button></div>) : <><label className="mb-4 block max-w-xs text-sm font-semibold text-gray-700">Worksheet name<input value={sheetName} maxLength={31} onChange={(event) => setSheetName(event.target.value)} className="mt-2 w-full rounded-lg border border-gray-300 px-3 py-2 text-gray-900" /></label><label className="block"><span className="mb-2 block font-semibold text-gray-900">Paste {mode === "csv-to-excel" ? "CSV" : "XML"}</span><textarea value={text} onChange={(event) => setText(event.target.value)} spellCheck={false} className="min-h-72 w-full rounded-xl border border-gray-300 bg-gray-50 p-4 font-mono text-sm text-gray-900" /></label></>}
    <div className="mt-5 flex flex-wrap gap-3"><button onClick={convert} className="inline-flex items-center gap-2 rounded-lg bg-orange-600 px-5 py-3 font-semibold text-white hover:bg-orange-700"><RefreshCw className="h-4 w-4" /> Convert now</button><button onClick={save} disabled={!download} className="inline-flex items-center gap-2 rounded-lg border border-gray-300 px-5 py-3 font-semibold text-gray-700 disabled:opacity-40"><Download className="h-4 w-4" /> Download {outputIsExcel ? "XLSX" : mode.endsWith("csv") ? "CSV" : "XML"}</button></div>
    {preview && <label className="mt-5 block"><span className="mb-2 block font-semibold text-gray-900">{outputIsExcel ? "Result" : "Preview"}</span><textarea value={preview} readOnly className="min-h-40 w-full rounded-xl border border-gray-300 bg-gray-50 p-4 font-mono text-sm text-gray-900" /></label>}{error && <p role="alert" className="mt-4 rounded-lg bg-red-50 px-4 py-3 text-sm text-red-700">{error}</p>}<p className="mt-4 text-sm text-gray-500">Workbook conversion runs locally. Your files and data are not uploaded.</p>
  </div>;
}
