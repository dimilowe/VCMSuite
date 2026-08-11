"use client";

import { ChangeEvent, useEffect, useRef, useState } from "react";
import { Download, ImageUp, Trash2 } from "lucide-react";
import { canvasToBlob, downloadBlob, loadBrowserImage } from "@/lib/browserImage";
import { sharpenRgba } from "@/lib/imageEffects";

export default function ImageEffectWorkspace({ mode }: { mode: "sharpen" | "blur-background" }) {
  const canvasRef = useRef<HTMLCanvasElement>(null); const [file, setFile] = useState<File | null>(null);
  const [image, setImage] = useState<HTMLImageElement | null>(null); const [value, setValue] = useState(mode === "sharpen" ? 50 : 28); const [error, setError] = useState("");

  async function choose(next?: File) {
    if (!next) return;
    try { const decoded = await loadBrowserImage(next); if (decoded.naturalWidth * decoded.naturalHeight > 40_000_000) throw new Error("Images must be 40 megapixels or smaller."); setFile(next); setImage(decoded); setError(""); }
    catch (reason) { setError(reason instanceof Error ? reason.message : "Could not open that image."); }
  }

  useEffect(() => {
    if (!image || !canvasRef.current) return;
    const canvas = canvasRef.current; canvas.width = image.naturalWidth; canvas.height = image.naturalHeight;
    const context = canvas.getContext("2d", { willReadFrequently: mode === "sharpen" }); if (!context) return;
    context.clearRect(0, 0, canvas.width, canvas.height);
    if (mode === "sharpen") {
      context.drawImage(image, 0, 0); const source = context.getImageData(0, 0, canvas.width, canvas.height);
      source.data.set(sharpenRgba(source.data, canvas.width, canvas.height, value / 50)); context.putImageData(source, 0, 0);
    } else {
      const blur = value; const scale = Math.max(canvas.width / image.naturalWidth, canvas.height / image.naturalHeight);
      const backgroundWidth = image.naturalWidth * scale; const backgroundHeight = image.naturalHeight * scale;
      context.save(); context.filter = `blur(${blur}px)`; context.drawImage(image, (canvas.width - backgroundWidth) / 2, (canvas.height - backgroundHeight) / 2, backgroundWidth, backgroundHeight); context.restore();
      context.fillStyle = "rgba(0,0,0,0.08)"; context.fillRect(0, 0, canvas.width, canvas.height);
      const foregroundScale = 0.84; const width = canvas.width * foregroundScale; const height = canvas.height * foregroundScale;
      const fit = Math.min(width / image.naturalWidth, height / image.naturalHeight); const drawnWidth = image.naturalWidth * fit; const drawnHeight = image.naturalHeight * fit;
      context.drawImage(image, (canvas.width - drawnWidth) / 2, (canvas.height - drawnHeight) / 2, drawnWidth, drawnHeight);
    }
  }, [image, mode, value]);

  async function download() { if (!canvasRef.current) return; downloadBlob(await canvasToBlob(canvasRef.current), mode === "sharpen" ? "sharpened-image.png" : "blurred-background-image.png"); }
  const label = mode === "sharpen" ? "Sharpen strength" : "Background blur";
  return <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm md:p-7">
    {!file ? <label className="flex min-h-72 cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed border-gray-300 bg-gray-50 p-8 text-center hover:border-orange-400"><ImageUp className="h-12 w-12 text-orange-500" /><span className="mt-4 text-lg font-semibold text-gray-900">Choose an image</span><span className="mt-2 text-sm text-gray-500">JPG, PNG, WEBP, GIF · Maximum 25 MB</span><input className="sr-only" type="file" accept="image/*" onChange={(event: ChangeEvent<HTMLInputElement>) => choose(event.target.files?.[0])} /></label> : <div><div className="flex items-center justify-between gap-4"><div><p className="font-semibold text-gray-900">{file.name}</p><p className="text-sm text-gray-500">{image?.naturalWidth} × {image?.naturalHeight}px</p></div><button onClick={() => { setFile(null); setImage(null); }} className="inline-flex items-center gap-2 rounded-lg border border-gray-300 px-3 py-2 text-sm font-semibold text-gray-700"><Trash2 className="h-4 w-4" /> Clear</button></div><label className="mt-5 block max-w-md"><span className="flex justify-between text-sm font-semibold text-gray-900"><span>{label}</span><span>{value}{mode === "blur-background" ? "px" : "%"}</span></span><input className="mt-2 w-full accent-orange-600" type="range" min={mode === "sharpen" ? 0 : 4} max={mode === "sharpen" ? 100 : 60} value={value} onChange={(event) => setValue(Number(event.target.value))} /></label><div className="mt-5 flex min-h-72 items-center justify-center overflow-auto rounded-xl bg-gray-100 p-4"><canvas ref={canvasRef} className="max-h-[520px] max-w-full" /></div><button onClick={download} className="mt-5 inline-flex items-center gap-2 rounded-lg bg-orange-600 px-5 py-3 font-semibold text-white hover:bg-orange-700"><Download className="h-4 w-4" /> Download PNG</button></div>}
    {error && <p role="alert" className="mt-4 rounded-lg bg-red-50 px-4 py-3 text-sm text-red-700">{error}</p>}<p className="mt-4 text-sm text-gray-500">Your image stays on your device; processing happens in this browser.</p>
  </div>;
}
