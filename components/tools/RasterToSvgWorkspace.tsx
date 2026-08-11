"use client";

import { ChangeEvent, DragEvent, useEffect, useState } from "react";
import { Download, FileImage, RefreshCw, Trash2 } from "lucide-react";
import { buildRasterSvg, rasterSvgFilename } from "@/lib/rasterToSvg";

interface Props { inputLabel: "JPG" | "PNG"; accept: string; mimeTypes: string[]; }

export default function RasterToSvgWorkspace({ inputLabel, accept, mimeTypes }: Props) {
  const [file, setFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState("");
  const [outputUrl, setOutputUrl] = useState("");
  const [dimensions, setDimensions] = useState("");
  const [error, setError] = useState("");
  const [working, setWorking] = useState(false);

  useEffect(() => () => { if (previewUrl) URL.revokeObjectURL(previewUrl); if (outputUrl) URL.revokeObjectURL(outputUrl); }, [previewUrl, outputUrl]);

  function clear() {
    if (previewUrl) URL.revokeObjectURL(previewUrl);
    if (outputUrl) URL.revokeObjectURL(outputUrl);
    setFile(null); setPreviewUrl(""); setOutputUrl(""); setDimensions(""); setError("");
  }

  function load(next?: File) {
    if (!next) return;
    if (!mimeTypes.includes(next.type)) { setError(`Choose a valid ${inputLabel} image.`); return; }
    if (next.size > 25 * 1024 * 1024) { setError("The image must be 25 MB or smaller."); return; }
    clear(); setFile(next); setPreviewUrl(URL.createObjectURL(next));
  }

  function convert() {
    if (!file || !previewUrl) return;
    setWorking(true); setError("");
    const image = new Image();
    image.onload = () => {
      const reader = new FileReader();
      reader.onload = () => {
        try {
          const svg = buildRasterSvg(String(reader.result), image.naturalWidth, image.naturalHeight);
          const blobUrl = URL.createObjectURL(new Blob([svg], { type: "image/svg+xml" }));
          if (outputUrl) URL.revokeObjectURL(outputUrl);
          setOutputUrl(blobUrl); setDimensions(`${image.naturalWidth} × ${image.naturalHeight}px`);
        } catch (cause) { setError(cause instanceof Error ? cause.message : "Could not create the SVG."); }
        setWorking(false);
      };
      reader.onerror = () => { setError("Could not read this image."); setWorking(false); };
      reader.readAsDataURL(file);
    };
    image.onerror = () => { setError(`Your browser could not decode this ${inputLabel} image.`); setWorking(false); };
    image.src = previewUrl;
  }

  function handleInput(event: ChangeEvent<HTMLInputElement>) { load(event.target.files?.[0]); }
  function handleDrop(event: DragEvent<HTMLLabelElement>) { event.preventDefault(); load(event.dataTransfer.files?.[0]); }

  return <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm md:p-7">
    {!file ? <label onDrop={handleDrop} onDragOver={(event) => event.preventDefault()} className="flex min-h-72 cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed border-gray-300 bg-gray-50 p-8 text-center hover:border-orange-400"><FileImage className="h-12 w-12 text-orange-500" /><span className="mt-4 text-lg font-semibold text-gray-900">Drop a {inputLabel} image or browse</span><span className="mt-2 text-sm text-gray-500">Maximum 25 MB · processed on your device</span><input type="file" accept={accept} onChange={handleInput} className="sr-only" /></label> : <div>
      <div className="flex items-center justify-between gap-4"><div><p className="font-semibold text-gray-900">{file.name}</p><p className="text-sm text-gray-500">{outputUrl ? `SVG created · ${dimensions}` : "Ready to package as SVG"}</p></div><button onClick={clear} className="inline-flex items-center gap-2 rounded-lg border border-gray-300 px-3 py-2 text-sm font-semibold text-gray-700"><Trash2 className="h-4 w-4" /> Clear</button></div>
      <div className="mt-5 flex min-h-64 items-center justify-center rounded-xl bg-gray-100 p-4"><img src={previewUrl} alt={`${inputLabel} source preview`} className="max-h-[480px] max-w-full" /></div>
      <div className="mt-5 flex flex-wrap gap-3"><button onClick={convert} disabled={working} className="inline-flex items-center gap-2 rounded-lg bg-orange-600 px-5 py-3 font-semibold text-white disabled:opacity-60"><RefreshCw className={`h-4 w-4 ${working ? "animate-spin" : ""}`} />{working ? "Creating…" : "Create SVG"}</button>{outputUrl && <a href={outputUrl} download={rasterSvgFilename(file.name)} className="inline-flex items-center gap-2 rounded-lg border border-gray-300 px-5 py-3 font-semibold text-gray-700"><Download className="h-4 w-4" /> Download SVG</a>}</div>
    </div>}
    {error && <p role="alert" className="mt-4 rounded-lg bg-red-50 px-4 py-3 text-sm text-red-700">{error}</p>}
  </div>;
}
