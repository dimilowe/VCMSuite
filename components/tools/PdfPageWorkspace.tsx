"use client";

import { ChangeEvent, useState } from "react";
import { Download, FileUp, RefreshCw, Trash2 } from "lucide-react";
import { PDFDocument } from "pdf-lib";
import { deletePdfPages, rearrangePdfPages, rotatePdfPages } from "@/lib/pdfPageUtilities";

type PdfMode = "rotate" | "delete" | "rearrange";

export default function PdfPageWorkspace({ mode }: { mode: PdfMode }) {
  const [file, setFile] = useState<File | null>(null);
  const [pageCount, setPageCount] = useState(0);
  const [pages, setPages] = useState("");
  const [angle, setAngle] = useState<90 | 180 | 270>(90);
  const [working, setWorking] = useState(false);
  const [error, setError] = useState("");

  async function chooseFile(event: ChangeEvent<HTMLInputElement>) {
    const next = event.target.files?.[0];
    if (!next) return;
    if (next.type !== "application/pdf" && !next.name.toLowerCase().endsWith(".pdf")) { setError("Choose a PDF file."); return; }
    if (next.size > 50 * 1024 * 1024) { setError("PDF must be 50 MB or smaller."); return; }
    try {
      const pdf = await PDFDocument.load(await next.arrayBuffer());
      setFile(next); setPageCount(pdf.getPageCount()); setPages(mode === "rearrange" ? Array.from({ length: pdf.getPageCount() }, (_, index) => index + 1).join(",") : ""); setError("");
    } catch { setError("The PDF is encrypted, damaged, or unsupported."); }
    event.target.value = "";
  }

  async function processPdf() {
    if (!file) return;
    setWorking(true); setError("");
    try {
      const bytes = await file.arrayBuffer();
      const result = mode === "rotate" ? await rotatePdfPages(bytes, pages, angle) : mode === "delete" ? await deletePdfPages(bytes, pages) : await rearrangePdfPages(bytes, pages);
      const blob = new Blob([result as BlobPart], { type: "application/pdf" });
      const url = URL.createObjectURL(blob);
      const anchor = document.createElement("a"); anchor.href = url; anchor.download = `${mode === "rearrange" ? "rearranged" : mode === "delete" ? "pages-removed" : "rotated"}-${file.name}`; anchor.click();
      URL.revokeObjectURL(url);
    } catch (cause) { setError(cause instanceof Error ? cause.message : "PDF processing failed."); }
    finally { setWorking(false); }
  }

  const labels = mode === "rearrange" ? { title: "New page order", hint: `Enter every page once, such as ${pageCount >= 3 ? "3,1,2" : "2,1"}.` } : mode === "delete" ? { title: "Pages to delete", hint: "Use commas and ranges, such as 2,4-6." } : { title: "Pages to rotate", hint: "Leave blank for all pages, or enter 1,3-5." };
  return <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm md:p-7">{!file ? <label className="flex min-h-64 cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed border-gray-300 bg-gray-50 p-8 text-center hover:border-orange-400"><FileUp className="h-12 w-12 text-orange-500" /><span className="mt-4 text-lg font-semibold text-gray-900">Choose a PDF</span><span className="mt-2 text-sm text-gray-500">Maximum 50 MB · processed locally</span><input type="file" accept="application/pdf,.pdf" onChange={chooseFile} className="sr-only" /></label> : <div><div className="flex items-center justify-between gap-4"><div><p className="font-semibold text-gray-900">{file.name}</p><p className="text-sm text-gray-500">{pageCount} pages</p></div><button onClick={() => { setFile(null); setPageCount(0); setError(""); }} className="inline-flex items-center gap-2 rounded-lg border border-gray-300 px-3 py-2 text-sm font-semibold text-gray-700"><Trash2 className="h-4 w-4" /> Clear</button></div><label className="mt-5 block"><span className="mb-2 block font-semibold text-gray-900">{labels.title}</span><input value={pages} onChange={(event) => setPages(event.target.value)} placeholder={mode === "rotate" ? "All pages" : "1,3-5"} className="w-full rounded-lg border border-gray-300 px-3 py-3 font-mono text-gray-900" /><span className="mt-2 block text-sm text-gray-500">{labels.hint}</span></label>{mode === "rotate" && <label className="mt-5 block max-w-xs"><span className="mb-2 block font-semibold text-gray-900">Clockwise rotation</span><select value={angle} onChange={(event) => setAngle(Number(event.target.value) as 90 | 180 | 270)} className="w-full rounded-lg border border-gray-300 px-3 py-3 text-gray-900"><option value={90}>90 degrees</option><option value={180}>180 degrees</option><option value={270}>270 degrees</option></select></label>}<button onClick={processPdf} disabled={working || (mode !== "rotate" && !pages.trim())} className="mt-5 inline-flex items-center gap-2 rounded-lg bg-orange-600 px-5 py-3 font-semibold text-white disabled:opacity-50">{working ? <RefreshCw className="h-4 w-4 animate-spin" /> : <Download className="h-4 w-4" />} {working ? "Processing…" : "Process and download PDF"}</button></div>}{error && <p role="alert" className="mt-4 rounded-lg bg-red-50 px-4 py-3 text-sm text-red-700">{error}</p>}<p className="mt-4 text-sm text-gray-500">The PDF remains in your browser and is not uploaded.</p></div>;
}
