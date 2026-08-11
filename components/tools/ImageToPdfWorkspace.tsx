"use client";

import { ChangeEvent, useState } from "react";
import { Download, FileImage, RefreshCw, Trash2 } from "lucide-react";
import { imageToPdf, type PdfOrientation, type PdfPaperSize } from "@/lib/pdfCreationUtilities";

export default function ImageToPdfWorkspace({ mime, label }: { mime: "image/jpeg" | "image/png"; label: "JPG" | "PNG" }) {
  const [file, setFile] = useState<File | null>(null);
  const [paperSize, setPaperSize] = useState<PdfPaperSize>("letter");
  const [orientation, setOrientation] = useState<PdfOrientation>("portrait");
  const [margin, setMargin] = useState(36);
  const [working, setWorking] = useState(false);
  const [error, setError] = useState("");

  function chooseFile(event: ChangeEvent<HTMLInputElement>) {
    const next = event.target.files?.[0];
    if (!next) return;
    if (next.type !== mime) { setError(`Choose a ${label} image.`); return; }
    if (next.size > 25 * 1024 * 1024) { setError("Image must be 25 MB or smaller."); return; }
    setFile(next); setError(""); event.target.value = "";
  }

  async function convert() {
    if (!file) return;
    setWorking(true); setError("");
    try {
      const result = await imageToPdf(await file.arrayBuffer(), mime, paperSize, orientation, margin);
      const url = URL.createObjectURL(new Blob([result as BlobPart], { type: "application/pdf" }));
      const anchor = document.createElement("a"); anchor.href = url; anchor.download = `${file.name.replace(/\.[^.]+$/, "")}.pdf`; anchor.click(); URL.revokeObjectURL(url);
    } catch (cause) { setError(cause instanceof Error ? cause.message : "Image could not be converted."); }
    finally { setWorking(false); }
  }

  return <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm md:p-7">{!file ? <label className="flex min-h-64 cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed border-gray-300 bg-gray-50 p-8 text-center hover:border-orange-400"><FileImage className="h-12 w-12 text-orange-500" /><span className="mt-4 text-lg font-semibold text-gray-900">Choose a {label} image</span><span className="mt-2 text-sm text-gray-500">Maximum 25 MB · converted locally</span><input type="file" accept={mime} onChange={chooseFile} className="sr-only" /></label> : <div><div className="flex items-center justify-between gap-4"><div><p className="font-semibold text-gray-900">{file.name}</p><p className="text-sm text-gray-500">{(file.size / 1024 / 1024).toFixed(2)} MB</p></div><button onClick={() => { setFile(null); setError(""); }} className="inline-flex items-center gap-2 rounded-lg border border-gray-300 px-3 py-2 text-sm font-semibold text-gray-700"><Trash2 className="h-4 w-4" /> Clear</button></div><div className="mt-5 grid gap-4 sm:grid-cols-3"><label><span className="mb-2 block text-sm font-semibold text-gray-900">Page size</span><select value={paperSize} onChange={(event) => setPaperSize(event.target.value as PdfPaperSize)} className="w-full rounded-lg border border-gray-300 px-3 py-3 text-gray-900"><option value="letter">US Letter</option><option value="a4">A4</option></select></label><label><span className="mb-2 block text-sm font-semibold text-gray-900">Orientation</span><select value={orientation} onChange={(event) => setOrientation(event.target.value as PdfOrientation)} className="w-full rounded-lg border border-gray-300 px-3 py-3 text-gray-900"><option value="portrait">Portrait</option><option value="landscape">Landscape</option></select></label><label><span className="mb-2 block text-sm font-semibold text-gray-900">Margin (points)</span><input type="number" min="0" max="144" value={margin} onChange={(event) => setMargin(Number(event.target.value))} className="w-full rounded-lg border border-gray-300 px-3 py-3 text-gray-900" /></label></div><button onClick={convert} disabled={working} className="mt-5 inline-flex items-center gap-2 rounded-lg bg-orange-600 px-5 py-3 font-semibold text-white disabled:opacity-50">{working ? <RefreshCw className="h-4 w-4 animate-spin" /> : <Download className="h-4 w-4" />} {working ? "Converting…" : `Convert ${label} to PDF`}</button></div>}{error && <p role="alert" className="mt-4 rounded-lg bg-red-50 px-4 py-3 text-sm text-red-700">{error}</p>}<p className="mt-4 text-sm text-gray-500">Your image is embedded into the PDF locally and is never uploaded.</p></div>;
}
