"use client";

import { ChangeEvent, useEffect, useRef, useState } from "react";
import { Download, ImageUp, Trash2 } from "lucide-react";

export default function TransparentBackgroundWorkspace() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [file, setFile] = useState<File | null>(null);
  const [url, setUrl] = useState("");
  const [color, setColor] = useState("#ffffff");
  const [tolerance, setTolerance] = useState(35);
  const [error, setError] = useState("");

  useEffect(() => () => { if (url) URL.revokeObjectURL(url); }, [url]);
  useEffect(() => {
    if (!url) return;
    const image = new Image();
    image.onload = () => {
      const canvas = canvasRef.current;
      const context = canvas?.getContext("2d", { willReadFrequently: true });
      if (!canvas || !context) return;
      if (image.naturalWidth * image.naturalHeight > 40_000_000) { setError("Image must be 40 megapixels or smaller."); return; }
      canvas.width = image.naturalWidth; canvas.height = image.naturalHeight;
      context.drawImage(image, 0, 0);
      const data = context.getImageData(0, 0, canvas.width, canvas.height);
      const target = [1, 3, 5].map(index => Number.parseInt(color.slice(index, index + 2), 16));
      const limit = tolerance * 4.42;
      for (let index = 0; index < data.data.length; index += 4) {
        const distance = Math.sqrt((data.data[index] - target[0]) ** 2 + (data.data[index + 1] - target[1]) ** 2 + (data.data[index + 2] - target[2]) ** 2);
        if (distance <= limit) data.data[index + 3] = Math.round(255 * distance / Math.max(1, limit));
      }
      context.putImageData(data, 0, 0); setError("");
    };
    image.onerror = () => setError("This image could not be decoded.");
    image.src = url;
  }, [color, tolerance, url]);

  function choose(event: ChangeEvent<HTMLInputElement>) {
    const next = event.target.files?.[0]; if (!next) return;
    if (!next.type.startsWith("image/") || next.size > 25 * 1024 * 1024) { setError("Choose an image up to 25 MB."); return; }
    if (url) URL.revokeObjectURL(url); setFile(next); setUrl(URL.createObjectURL(next)); setError("");
  }
  function clear() { if (url) URL.revokeObjectURL(url); setFile(null); setUrl(""); setError(""); }
  function download() { const canvas = canvasRef.current; if (!canvas) return; const anchor = document.createElement("a"); anchor.href = canvas.toDataURL("image/png"); anchor.download = "transparent-background.png"; anchor.click(); }

  return <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm md:p-7">
    {!file ? <label className="flex min-h-64 cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed border-gray-300 bg-gray-50 p-8 text-center hover:border-orange-400"><ImageUp className="h-12 w-12 text-orange-500" /><span className="mt-4 text-lg font-semibold text-gray-900">Choose a photo</span><span className="mt-2 text-sm text-gray-500">JPG, PNG, WEBP, or another browser-supported image · 25 MB max</span><input className="sr-only" type="file" accept="image/*" onChange={choose} /></label> : <><div className="flex items-center justify-between gap-4"><p className="truncate font-semibold text-gray-900">{file.name}</p><button onClick={clear} className="inline-flex items-center gap-2 rounded-lg border border-gray-300 px-3 py-2 text-sm font-semibold text-gray-700"><Trash2 className="h-4 w-4" /> Clear</button></div><div className="mt-5 flex flex-wrap gap-5"><label><span className="mb-2 block text-sm font-semibold text-gray-900">Background color</span><input type="color" value={color} onChange={event => setColor(event.target.value)} className="h-10 w-20 rounded border" /></label><label className="w-72"><span className="flex justify-between text-sm font-semibold text-gray-900"><span>Color tolerance</span><span>{tolerance}%</span></span><input type="range" min="1" max="100" value={tolerance} onChange={event => setTolerance(Number(event.target.value))} className="mt-3 w-full accent-orange-600" /></label></div><div className="mt-5 flex min-h-72 items-center justify-center overflow-auto rounded-xl bg-[linear-gradient(45deg,#eee_25%,transparent_25%),linear-gradient(-45deg,#eee_25%,transparent_25%),linear-gradient(45deg,transparent_75%,#eee_75%),linear-gradient(-45deg,transparent_75%,#eee_75%)] bg-[length:20px_20px] bg-[position:0_0,0_10px,10px_-10px,-10px_0px] p-4"><canvas ref={canvasRef} className="max-h-[520px] max-w-full" /></div><button onClick={download} className="mt-5 inline-flex items-center gap-2 rounded-lg bg-orange-600 px-5 py-3 font-semibold text-white"><Download className="h-4 w-4" /> Download transparent PNG</button></>}
    {error && <p role="alert" className="mt-4 rounded-lg bg-red-50 px-4 py-3 text-sm text-red-700">{error}</p>}<p className="mt-4 text-sm text-gray-500">Color removal runs locally in your browser. For best results, use a flat, evenly lit background.</p>
  </div>;
}
