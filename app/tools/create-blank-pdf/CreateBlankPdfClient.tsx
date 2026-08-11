"use client";

import { useState } from "react";
import { Download, RefreshCw } from "lucide-react";
import { createBlankPdf, type PdfOrientation, type PdfPaperSize } from "@/lib/pdfCreationUtilities";

export default function CreateBlankPdfClient() {
  const [count, setCount] = useState(1);
  const [paperSize, setPaperSize] = useState<PdfPaperSize>("letter");
  const [orientation, setOrientation] = useState<PdfOrientation>("portrait");
  const [working, setWorking] = useState(false);
  const [error, setError] = useState("");
  async function create() {
    setWorking(true); setError("");
    try { const bytes = await createBlankPdf(count, paperSize, orientation); const url = URL.createObjectURL(new Blob([bytes as BlobPart], { type: "application/pdf" })); const anchor = document.createElement("a"); anchor.href = url; anchor.download = `blank-${paperSize}-${orientation}-${count}-pages.pdf`; anchor.click(); URL.revokeObjectURL(url); }
    catch (cause) { setError(cause instanceof Error ? cause.message : "PDF could not be created."); }
    finally { setWorking(false); }
  }
  return <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm"><div className="grid gap-4 sm:grid-cols-3"><label><span className="mb-2 block text-sm font-semibold text-gray-900">Number of pages</span><input type="number" min="1" max="250" value={count} onChange={(event) => setCount(Number(event.target.value))} className="w-full rounded-lg border border-gray-300 px-3 py-3 text-gray-900" /></label><label><span className="mb-2 block text-sm font-semibold text-gray-900">Paper size</span><select value={paperSize} onChange={(event) => setPaperSize(event.target.value as PdfPaperSize)} className="w-full rounded-lg border border-gray-300 px-3 py-3 text-gray-900"><option value="letter">US Letter</option><option value="a4">A4</option></select></label><label><span className="mb-2 block text-sm font-semibold text-gray-900">Orientation</span><select value={orientation} onChange={(event) => setOrientation(event.target.value as PdfOrientation)} className="w-full rounded-lg border border-gray-300 px-3 py-3 text-gray-900"><option value="portrait">Portrait</option><option value="landscape">Landscape</option></select></label></div><button onClick={create} disabled={working} className="mt-5 inline-flex items-center gap-2 rounded-lg bg-orange-600 px-5 py-3 font-semibold text-white disabled:opacity-50">{working ? <RefreshCw className="h-4 w-4 animate-spin" /> : <Download className="h-4 w-4" />} {working ? "Creating…" : "Create and download PDF"}</button>{error && <p role="alert" className="mt-4 rounded-lg bg-red-50 px-4 py-3 text-sm text-red-700">{error}</p>}<p className="mt-4 text-sm text-gray-500">The blank document is generated entirely in your browser.</p></div>;
}
