"use client";

import { useState } from "react";
import JSZip from "jszip";
import { Download, Scissors } from "lucide-react";
import { splitCsv } from "@/lib/fileConverters";

export default function SplitCsvClient() {
  const [input, setInput] = useState("name,role\nAda,Engineer\nGrace,Scientist\nLinus,Developer");
  const [rowsPerFile, setRowsPerFile] = useState(2);
  const [chunks, setChunks] = useState<string[]>([]);
  const [error, setError] = useState("");

  function run() {
    try { setChunks(splitCsv(input, rowsPerFile)); setError(""); }
    catch (cause) { setChunks([]); setError(cause instanceof Error ? cause.message : "CSV could not be split."); }
  }

  async function downloadZip() {
    const zip = new JSZip();
    chunks.forEach((chunk, index) => zip.file(`split-${index + 1}.csv`, chunk));
    const blob = await zip.generateAsync({ type: "blob" });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement("a"); anchor.href = url; anchor.download = "split-csv-files.zip"; anchor.click();
    URL.revokeObjectURL(url);
  }

  return <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm md:p-7">
    <div className="grid gap-5 lg:grid-cols-[1fr_220px]"><label><span className="mb-2 block font-semibold text-gray-900">CSV input</span><textarea value={input} onChange={(event) => setInput(event.target.value)} spellCheck={false} className="min-h-80 w-full rounded-xl border border-gray-300 bg-gray-50 p-4 font-mono text-sm text-gray-900 focus:border-orange-500 focus:outline-none" /></label><div><label><span className="mb-2 block font-semibold text-gray-900">Data rows per file</span><input type="number" min="1" max="100000" value={rowsPerFile} onChange={(event) => setRowsPerFile(Number(event.target.value))} className="w-full rounded-lg border border-gray-300 px-3 py-2 text-gray-900 focus:border-orange-500 focus:outline-none" /></label><div className="mt-5 rounded-xl bg-gray-50 p-4"><p className="text-sm text-gray-500">Generated files</p><p className="mt-1 text-3xl font-bold text-gray-900">{chunks.length}</p><p className="mt-2 text-xs text-gray-500">The header row is repeated in every file.</p></div></div></div>
    {error && <p role="alert" className="mt-4 rounded-lg bg-red-50 px-4 py-3 text-sm text-red-700">{error}</p>}
    <div className="mt-5 flex flex-wrap gap-3"><button onClick={run} className="inline-flex items-center gap-2 rounded-lg bg-orange-600 px-5 py-3 font-semibold text-white hover:bg-orange-700"><Scissors className="h-4 w-4" /> Split CSV</button><button onClick={downloadZip} disabled={!chunks.length} className="inline-flex items-center gap-2 rounded-lg border border-gray-300 px-5 py-3 font-semibold text-gray-700 disabled:opacity-40"><Download className="h-4 w-4" /> Download ZIP</button></div>
    <p className="mt-4 text-sm text-gray-500">Your CSV is split locally and never uploaded.</p>
  </div>;
}
