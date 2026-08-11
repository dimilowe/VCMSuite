"use client";

import { ChangeEvent, DragEvent, useEffect, useRef, useState } from "react";
import { Download, ImageUp, RefreshCw, Trash2 } from "lucide-react";
import { convertedImageName, validateImageConversion, type BrowserImageFormat } from "@/lib/imageFormatConverters";

interface ImageFormatConverterWorkspaceProps {
  acceptedTypes: BrowserImageFormat[];
  inputLabel: string;
  outputFormat: BrowserImageFormat;
  outputLabel: string;
  supportsQuality?: boolean;
  flattenTransparency?: boolean;
}

export default function ImageFormatConverterWorkspace({ acceptedTypes, inputLabel, outputFormat, outputLabel, supportsQuality = false, flattenTransparency = false }: ImageFormatConverterWorkspaceProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [file, setFile] = useState<File | null>(null);
  const [sourceUrl, setSourceUrl] = useState("");
  const [outputUrl, setOutputUrl] = useState("");
  const [quality, setQuality] = useState(88);
  const [background, setBackground] = useState("#ffffff");
  const [error, setError] = useState("");
  const [dimensions, setDimensions] = useState("");
  const [working, setWorking] = useState(false);

  useEffect(() => () => { if (sourceUrl) URL.revokeObjectURL(sourceUrl); }, [sourceUrl]);
  useEffect(() => () => { if (outputUrl) URL.revokeObjectURL(outputUrl); }, [outputUrl]);

  function loadFile(next?: File) {
    if (!next) return;
    try {
      validateImageConversion(next.type, acceptedTypes, next.size);
      if (sourceUrl) URL.revokeObjectURL(sourceUrl);
      if (outputUrl) URL.revokeObjectURL(outputUrl);
      setFile(next); setSourceUrl(URL.createObjectURL(next)); setOutputUrl(""); setError("");
    } catch (cause) { setError(cause instanceof Error ? cause.message : "Choose a valid image."); }
  }

  function handleInput(event: ChangeEvent<HTMLInputElement>) { loadFile(event.target.files?.[0]); }
  function handleDrop(event: DragEvent<HTMLLabelElement>) { event.preventDefault(); loadFile(event.dataTransfer.files?.[0]); }

  async function convert() {
    if (!sourceUrl) return;
    setWorking(true); setError("");
    const image = new Image();
    image.onload = () => {
      const canvas = canvasRef.current;
      const context = canvas?.getContext("2d");
      if (!canvas || !context) { setError("Your browser could not create an image canvas."); setWorking(false); return; }
      canvas.width = image.naturalWidth; canvas.height = image.naturalHeight;
      if (flattenTransparency) { context.fillStyle = background; context.fillRect(0, 0, canvas.width, canvas.height); }
      context.drawImage(image, 0, 0);
      canvas.toBlob((blob) => {
        if (!blob) { setError(`Your browser could not encode ${outputLabel}.`); setWorking(false); return; }
        if (outputUrl) URL.revokeObjectURL(outputUrl);
        setOutputUrl(URL.createObjectURL(blob)); setDimensions(`${canvas.width} × ${canvas.height}px`); setWorking(false);
      }, outputFormat, supportsQuality ? quality / 100 : undefined);
    };
    image.onerror = () => { setError("Your browser could not decode this image."); setWorking(false); };
    image.src = sourceUrl;
  }

  function clear() { if (sourceUrl) URL.revokeObjectURL(sourceUrl); if (outputUrl) URL.revokeObjectURL(outputUrl); setFile(null); setSourceUrl(""); setOutputUrl(""); setError(""); setDimensions(""); }

  return <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm md:p-7">
    {!file ? <label onDrop={handleDrop} onDragOver={(event) => event.preventDefault()} className="flex min-h-72 cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed border-gray-300 bg-gray-50 p-8 text-center hover:border-orange-400"><ImageUp className="h-12 w-12 text-orange-500" /><span className="mt-4 text-lg font-semibold text-gray-900">Drop a {inputLabel} image or browse</span><span className="mt-2 text-sm text-gray-500">Maximum 25 MB · processed on your device</span><input type="file" accept={acceptedTypes.join(",")} onChange={handleInput} className="sr-only" /></label> : <div>
      <div className="flex items-center justify-between gap-4"><div><p className="font-semibold text-gray-900">{file.name}</p><p className="text-sm text-gray-500">{outputUrl ? `${outputLabel} · ${dimensions}` : `Ready to convert to ${outputLabel}`}</p></div><button onClick={clear} className="inline-flex items-center gap-2 rounded-lg border border-gray-300 px-3 py-2 text-sm font-semibold text-gray-700"><Trash2 className="h-4 w-4" /> Clear</button></div>
      {(supportsQuality || flattenTransparency) && <div className="mt-5 flex flex-wrap gap-6">{supportsQuality && <label className="block w-64"><span className="flex justify-between text-sm font-semibold text-gray-900"><span>Output quality</span><span>{quality}%</span></span><input type="range" min="40" max="100" value={quality} onChange={(event) => setQuality(Number(event.target.value))} className="mt-2 w-full accent-orange-600" /></label>}{flattenTransparency && <label><span className="mb-2 block text-sm font-semibold text-gray-900">Transparency background</span><input type="color" value={background} onChange={(event) => setBackground(event.target.value)} className="h-10 w-20 rounded border border-gray-300" /></label>}</div>}
      {outputUrl && <div className="mt-5 flex min-h-64 items-center justify-center rounded-xl bg-gray-100 p-4"><img src={outputUrl} alt={`Converted ${outputLabel} preview`} className="max-h-[480px] max-w-full" /></div>}
      <canvas ref={canvasRef} className="hidden" />
      <div className="mt-5 flex flex-wrap gap-3"><button onClick={convert} disabled={working} className="inline-flex items-center gap-2 rounded-lg bg-orange-600 px-5 py-3 font-semibold text-white disabled:opacity-60"><RefreshCw className={`h-4 w-4 ${working ? "animate-spin" : ""}`} /> {working ? "Converting…" : `Convert to ${outputLabel}`}</button>{outputUrl && <a href={outputUrl} download={convertedImageName(file.name, outputFormat)} className="inline-flex items-center gap-2 rounded-lg border border-gray-300 px-5 py-3 font-semibold text-gray-700"><Download className="h-4 w-4" /> Download {outputLabel}</a>}</div>
    </div>}
    {error && <p role="alert" className="mt-4 rounded-lg bg-red-50 px-4 py-3 text-sm text-red-700">{error}</p>}
  </div>;
}
