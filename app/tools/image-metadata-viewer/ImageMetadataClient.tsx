"use client";

import { ChangeEvent, useState } from "react";
import { ImageUp, Trash2 } from "lucide-react";
import { loadBrowserImage } from "@/lib/browserImage";
import { formatFileSize, inspectImageBytes } from "@/lib/imageMetadata";

export default function ImageMetadataClient() {
  const [rows, setRows] = useState<[string, string][]>([]); const [name, setName] = useState(""); const [error, setError] = useState("");
  async function inspect(file?: File) {
    if (!file) return;
    try {
      const [bytes, image] = await Promise.all([file.arrayBuffer(), loadBrowserImage(file)]); const embedded = inspectImageBytes(bytes);
      const output: [string, string][] = [["File name", file.name], ["File size", formatFileSize(file.size)], ["MIME type", file.type || "Not supplied"], ["Format", embedded.format], ["Dimensions", `${embedded.width ?? image.naturalWidth} × ${embedded.height ?? image.naturalHeight}px`], ["Last modified", new Date(file.lastModified).toLocaleString()]];
      if (embedded.bitDepth) output.push(["Bit depth", `${embedded.bitDepth} bits per channel`]); if (embedded.colorType) output.push(["Color type", embedded.colorType]);
      Object.entries(embedded.exif).forEach(([key, value]) => output.push([key, value])); setRows(output); setName(file.name); setError("");
    } catch (reason) { setRows([]); setError(reason instanceof Error ? reason.message : "Could not inspect that file."); }
  }
  return <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm md:p-7">{!rows.length ? <label className="flex min-h-72 cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed border-gray-300 bg-gray-50 p-8 text-center hover:border-orange-400"><ImageUp className="h-12 w-12 text-orange-500" /><span className="mt-4 text-lg font-semibold text-gray-900">Choose an image to inspect</span><span className="mt-2 text-sm text-gray-500">Reads file details and available JPEG EXIF locally</span><input type="file" accept="image/*" className="sr-only" onChange={(event: ChangeEvent<HTMLInputElement>) => inspect(event.target.files?.[0])} /></label> : <div><div className="mb-5 flex items-center justify-between gap-4"><p className="font-semibold text-gray-900">Metadata for {name}</p><button onClick={() => { setRows([]); setName(""); }} className="inline-flex items-center gap-2 rounded-lg border border-gray-300 px-3 py-2 text-sm font-semibold text-gray-700"><Trash2 className="h-4 w-4" /> Inspect another</button></div><dl className="overflow-hidden rounded-xl border border-gray-200">{rows.map(([key, value]) => <div key={key} className="grid gap-1 border-b border-gray-100 px-4 py-3 last:border-0 sm:grid-cols-[180px_1fr]"><dt className="font-semibold text-gray-700">{key}</dt><dd className="break-words text-gray-900">{value}</dd></div>)}</dl></div>}{error && <p role="alert" className="mt-4 rounded-lg bg-red-50 px-4 py-3 text-sm text-red-700">{error}</p>}<p className="mt-4 text-sm text-gray-500">Nothing is uploaded. Some apps strip EXIF data before saving or sharing an image.</p></div>;
}
