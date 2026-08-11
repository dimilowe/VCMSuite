"use client";

import { ChangeEvent, useState } from "react";
import { Download, FileUp, RefreshCw, Trash2 } from "lucide-react";
import { PDFDocument } from "pdf-lib";
import { addBlankPdfPages, addTextToPdf, watermarkPdf, type PdfTextPosition } from "@/lib/pdfPageUtilities";

type PdfContentMode = "watermark" | "text" | "blank-pages";

export default function PdfContentWorkspace({ mode }: { mode: PdfContentMode }) {
  const [file, setFile] = useState<File | null>(null);
  const [pageCount, setPageCount] = useState(0);
  const [text, setText] = useState(mode === "watermark" ? "CONFIDENTIAL" : "Draft");
  const [fontSize, setFontSize] = useState(14);
  const [color, setColor] = useState(mode === "watermark" ? "#777777" : "#111827");
  const [opacity, setOpacity] = useState(20);
  const [position, setPosition] = useState<PdfTextPosition>("bottom-center");
  const [blankCount, setBlankCount] = useState(1);
  const [pageSize, setPageSize] = useState<"letter" | "a4">("letter");
  const [working, setWorking] = useState(false);
  const [error, setError] = useState("");

  async function chooseFile(event: ChangeEvent<HTMLInputElement>) {
    const next = event.target.files?.[0];
    if (!next) return;
    if (next.type !== "application/pdf" && !next.name.toLowerCase().endsWith(".pdf")) { setError("Choose a PDF file."); return; }
    if (next.size > 50 * 1024 * 1024) { setError("PDF must be 50 MB or smaller."); return; }
    try { const pdf = await PDFDocument.load(await next.arrayBuffer()); setFile(next); setPageCount(pdf.getPageCount()); setError(""); }
    catch { setError("The PDF is encrypted, damaged, or unsupported."); }
    event.target.value = "";
  }

  async function processPdf() {
    if (!file) return;
    setWorking(true); setError("");
    try {
      const bytes = await file.arrayBuffer();
      const result = mode === "watermark" ? await watermarkPdf(bytes, text, opacity / 100, color) : mode === "text" ? await addTextToPdf(bytes, text, fontSize, color, position) : await addBlankPdfPages(bytes, blankCount, pageSize);
      const url = URL.createObjectURL(new Blob([result as BlobPart], { type: "application/pdf" }));
      const anchor = document.createElement("a"); anchor.href = url; anchor.download = `${mode === "watermark" ? "watermarked" : mode === "text" ? "text-added" : "pages-added"}-${file.name}`; anchor.click(); URL.revokeObjectURL(url);
    } catch (cause) { setError(cause instanceof Error ? cause.message : "PDF processing failed."); }
    finally { setWorking(false); }
  }

  return <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm md:p-7">{!file ? <label className="flex min-h-64 cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed border-gray-300 bg-gray-50 p-8 text-center hover:border-orange-400"><FileUp className="h-12 w-12 text-orange-500" /><span className="mt-4 text-lg font-semibold text-gray-900">Choose a PDF</span><span className="mt-2 text-sm text-gray-500">Maximum 50 MB · never uploaded</span><input type="file" accept="application/pdf,.pdf" onChange={chooseFile} className="sr-only" /></label> : <div><div className="flex items-center justify-between gap-4"><div><p className="font-semibold text-gray-900">{file.name}</p><p className="text-sm text-gray-500">{pageCount} pages</p></div><button onClick={() => { setFile(null); setPageCount(0); setError(""); }} className="inline-flex items-center gap-2 rounded-lg border border-gray-300 px-3 py-2 text-sm font-semibold text-gray-700"><Trash2 className="h-4 w-4" /> Clear</button></div>
      {mode !== "blank-pages" && <div className="mt-5 grid gap-4 sm:grid-cols-2"><label className="sm:col-span-2"><span className="mb-2 block text-sm font-semibold text-gray-900">{mode === "watermark" ? "Watermark text" : "Text to add"}</span><input value={text} maxLength={120} onChange={(event) => setText(event.target.value)} className="w-full rounded-lg border border-gray-300 px-3 py-3 text-gray-900" /></label><label><span className="mb-2 block text-sm font-semibold text-gray-900">Color</span><input type="color" value={color} onChange={(event) => setColor(event.target.value)} className="h-11 w-24 rounded border" /></label>{mode === "watermark" ? <label><span className="flex justify-between text-sm font-semibold text-gray-900"><span>Opacity</span><span>{opacity}%</span></span><input type="range" min="5" max="100" value={opacity} onChange={(event) => setOpacity(Number(event.target.value))} className="mt-3 w-full accent-orange-600" /></label> : <><label><span className="mb-2 block text-sm font-semibold text-gray-900">Font size</span><input type="number" min="6" max="96" value={fontSize} onChange={(event) => setFontSize(Number(event.target.value))} className="w-full rounded-lg border border-gray-300 px-3 py-3 text-gray-900" /></label><label><span className="mb-2 block text-sm font-semibold text-gray-900">Position on every page</span><select value={position} onChange={(event) => setPosition(event.target.value as PdfTextPosition)} className="w-full rounded-lg border border-gray-300 px-3 py-3 text-gray-900"><option value="top-left">Top left</option><option value="top-center">Top center</option><option value="top-right">Top right</option><option value="bottom-left">Bottom left</option><option value="bottom-center">Bottom center</option><option value="bottom-right">Bottom right</option></select></label></>}</div>}
      {mode === "blank-pages" && <div className="mt-5 grid gap-4 sm:grid-cols-2"><label><span className="mb-2 block text-sm font-semibold text-gray-900">Blank pages to append</span><input type="number" min="1" max="100" value={blankCount} onChange={(event) => setBlankCount(Number(event.target.value))} className="w-full rounded-lg border border-gray-300 px-3 py-3 text-gray-900" /></label><label><span className="mb-2 block text-sm font-semibold text-gray-900">New page size</span><select value={pageSize} onChange={(event) => setPageSize(event.target.value as "letter" | "a4")} className="w-full rounded-lg border border-gray-300 px-3 py-3 text-gray-900"><option value="letter">US Letter</option><option value="a4">A4</option></select></label></div>}
      <button onClick={processPdf} disabled={working || (mode !== "blank-pages" && !text.trim())} className="mt-5 inline-flex items-center gap-2 rounded-lg bg-orange-600 px-5 py-3 font-semibold text-white disabled:opacity-50">{working ? <RefreshCw className="h-4 w-4 animate-spin" /> : <Download className="h-4 w-4" />} {working ? "Processing…" : "Process and download PDF"}</button></div>}{error && <p role="alert" className="mt-4 rounded-lg bg-red-50 px-4 py-3 text-sm text-red-700">{error}</p>}<p className="mt-4 text-sm text-gray-500">Processing happens locally in your browser. Your PDF is not uploaded.</p></div>;
}
