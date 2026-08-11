"use client";

import { ChangeEvent, useRef, useState } from "react";
import { Download, Images } from "lucide-react";
import { canvasToBlob, downloadBlob, loadBrowserImage } from "@/lib/browserImage";
import { combineLayout, type CombineDirection } from "@/lib/imageComposition";

export default function CombineImagesClient() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [files, setFiles] = useState<File[]>([]);
  const [direction, setDirection] = useState<CombineDirection>("horizontal");
  const [gap, setGap] = useState(0);
  const [background, setBackground] = useState("#ffffff");
  const [ready, setReady] = useState(false);
  const [error, setError] = useState("");
  async function combine() {
    if (files.length < 2) { setError("Choose at least two images."); return; }
    try {
      const images = await Promise.all(files.map(loadBrowserImage));
      const layout = combineLayout(images.map((image) => ({ width: image.naturalWidth, height: image.naturalHeight })), direction, gap);
      if (layout.width * layout.height > 40_000_000) throw new Error("Combined output exceeds the 40-megapixel safety limit.");
      const canvas = canvasRef.current!; const context = canvas.getContext("2d")!; canvas.width = layout.width; canvas.height = layout.height; context.fillStyle = background; context.fillRect(0, 0, canvas.width, canvas.height);
      images.forEach((image, index) => { const place = layout.placements[index]; context.drawImage(image, place.x, place.y); });
      setReady(true); setError("");
    } catch (cause) { setReady(false); setError(cause instanceof Error ? cause.message : "Images could not be combined."); }
  }
  function choose(event: ChangeEvent<HTMLInputElement>) { const next = Array.from(event.target.files ?? []).slice(0, 10); setFiles(next); setReady(false); setError(""); event.target.value = ""; }
  return <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm"><label className="flex min-h-48 cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed border-gray-300 bg-gray-50 p-6 text-center"><Images className="h-10 w-10 text-orange-500" /><span className="mt-3 font-semibold text-gray-900">Choose 2–10 images</span><span className="mt-1 text-sm text-gray-500">Selected: {files.length}</span><input type="file" accept="image/*" multiple onChange={choose} className="sr-only" /></label>{files.length > 0 && <p className="mt-3 truncate text-sm text-gray-600">{files.map((file) => file.name).join(", ")}</p>}<div className="mt-5 grid gap-4 sm:grid-cols-3"><label><span className="mb-2 block text-sm font-semibold text-gray-900">Direction</span><select value={direction} onChange={(event) => setDirection(event.target.value as CombineDirection)} className="w-full rounded-lg border border-gray-300 px-3 py-3 text-gray-900"><option value="horizontal">Side by side</option><option value="vertical">Top to bottom</option></select></label><label><span className="mb-2 block text-sm font-semibold text-gray-900">Gap (px)</span><input type="number" min="0" max="500" value={gap} onChange={(event) => setGap(Number(event.target.value))} className="w-full rounded-lg border border-gray-300 px-3 py-3 text-gray-900" /></label><label><span className="mb-2 block text-sm font-semibold text-gray-900">Background</span><input type="color" value={background} onChange={(event) => setBackground(event.target.value)} className="h-11 w-24 rounded border" /></label></div><button onClick={combine} className="mt-5 rounded-lg bg-orange-600 px-5 py-3 font-semibold text-white">Combine images</button><div className={ready ? "mt-5 flex max-h-[520px] overflow-auto rounded-xl bg-gray-100 p-4" : "hidden"}><canvas ref={canvasRef} className="m-auto max-w-full" /></div>{ready && <button onClick={async () => downloadBlob(await canvasToBlob(canvasRef.current!), "combined-images.png")} className="mt-5 inline-flex items-center gap-2 rounded-lg border border-gray-300 px-5 py-3 font-semibold text-gray-700"><Download className="h-4 w-4" /> Download PNG</button>}{error && <p role="alert" className="mt-4 rounded-lg bg-red-50 px-4 py-3 text-sm text-red-700">{error}</p>}<p className="mt-4 text-sm text-gray-500">All composition happens locally in your browser.</p></div>;
}
