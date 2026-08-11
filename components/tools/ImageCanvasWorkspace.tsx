"use client";

import { ChangeEvent, DragEvent, useEffect, useRef, useState } from "react";
import { Download, ImageUp, Trash2 } from "lucide-react";
import { getCanvasPlan, getCenteredCrop, type ImageTransformMode } from "@/lib/imageTransforms";

interface ImageCanvasWorkspaceProps {
  mode: ImageTransformMode;
  acceptLabel: string;
  downloadName: string;
}

const MAX_BYTES = 25 * 1024 * 1024;

export default function ImageCanvasWorkspace({ mode, acceptLabel, downloadName }: ImageCanvasWorkspaceProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [file, setFile] = useState<File | null>(null);
  const [sourceUrl, setSourceUrl] = useState("");
  const [error, setError] = useState("");
  const [dimensions, setDimensions] = useState("");
  const [pixelSize, setPixelSize] = useState(12);
  const [borderSize, setBorderSize] = useState(24);
  const [borderColor, setBorderColor] = useState("#f97316");
  const [resizeWidth, setResizeWidth] = useState(1200);
  const [resizeHeight, setResizeHeight] = useState(800);
  const [sourceDimensions, setSourceDimensions] = useState({ width: 0, height: 0 });
  const [lockRatio, setLockRatio] = useState(true);
  const [cropWidthPercent, setCropWidthPercent] = useState(80);
  const [cropHeightPercent, setCropHeightPercent] = useState(80);

  useEffect(() => () => { if (sourceUrl) URL.revokeObjectURL(sourceUrl); }, [sourceUrl]);

  function loadFile(nextFile?: File) {
    if (!nextFile) return;
    if (!nextFile.type.startsWith("image/")) { setError("Choose a valid image file."); return; }
    if (nextFile.size > MAX_BYTES) { setError("Image must be 25 MB or smaller."); return; }
    if (sourceUrl) URL.revokeObjectURL(sourceUrl);
    setFile(nextFile);
    setSourceUrl(URL.createObjectURL(nextFile));
    setError("");
  }

  function handleInput(event: ChangeEvent<HTMLInputElement>) { loadFile(event.target.files?.[0]); }
  function handleDrop(event: DragEvent<HTMLLabelElement>) { event.preventDefault(); loadFile(event.dataTransfer.files?.[0]); }

  useEffect(() => {
    if (!sourceUrl) return;
    const image = new Image();
    image.onload = () => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const context = canvas.getContext("2d");
      if (!context) { setError("Your browser could not create an image canvas."); return; }
      const plan = getCanvasPlan(image.naturalWidth, image.naturalHeight, mode);
      if (!sourceDimensions.width) {
        setSourceDimensions({ width: image.naturalWidth, height: image.naturalHeight });
        setResizeWidth(image.naturalWidth);
        setResizeHeight(image.naturalHeight);
      }
      const crop = getCenteredCrop(image.naturalWidth, image.naturalHeight, cropWidthPercent, cropHeightPercent);
      const outputWidth = mode === "crop" ? crop.width : mode === "resize" ? Math.max(1, Math.round(resizeWidth)) : mode === "border" ? plan.width + borderSize * 2 : plan.width;
      const outputHeight = mode === "crop" ? crop.height : mode === "resize" ? Math.max(1, Math.round(resizeHeight)) : mode === "border" ? plan.height + borderSize * 2 : plan.height;
      if (outputWidth * outputHeight > 40_000_000) {
        setError("Output is too large. Choose dimensions totaling 40 megapixels or less.");
        return;
      }
      setError("");
      canvas.width = outputWidth;
      canvas.height = outputHeight;
      context.clearRect(0, 0, plan.width, plan.height);
      context.save();
      if (plan.clipCircle) {
        context.beginPath(); context.arc(plan.width / 2, plan.height / 2, plan.width / 2, 0, Math.PI * 2); context.clip();
      }
      if (mode === "grayscale") context.filter = "grayscale(1)";
      if (mode === "border") {
        context.fillStyle = borderColor;
        context.fillRect(0, 0, outputWidth, outputHeight);
        context.translate(borderSize, borderSize);
      }
      if (plan.scaleX === -1) { context.translate(plan.width, 0); context.scale(-1, 1); }
      if (plan.scaleY === -1) { context.translate(0, plan.height); context.scale(1, -1); }
      if (mode === "pixelate") {
        const smallWidth = Math.max(1, Math.ceil(plan.width / pixelSize));
        const smallHeight = Math.max(1, Math.ceil(plan.height / pixelSize));
        const buffer = document.createElement("canvas");
        buffer.width = smallWidth; buffer.height = smallHeight;
        const bufferContext = buffer.getContext("2d");
        if (bufferContext) {
          bufferContext.drawImage(image, 0, 0, smallWidth, smallHeight);
          context.imageSmoothingEnabled = false;
          context.drawImage(buffer, 0, 0, smallWidth, smallHeight, 0, 0, plan.width, plan.height);
        }
      } else if (mode === "crop") {
        context.drawImage(image, crop.x, crop.y, crop.width, crop.height, 0, 0, crop.width, crop.height);
      } else {
        context.drawImage(image, plan.sourceX, plan.sourceY, plan.sourceWidth, plan.sourceHeight, 0, 0, mode === "resize" ? outputWidth : plan.width, mode === "resize" ? outputHeight : plan.height);
      }
      context.restore();
      setDimensions(`${outputWidth} × ${outputHeight}px`);
    };
    image.onerror = () => setError("This image could not be decoded by your browser.");
    image.src = sourceUrl;
  }, [borderColor, borderSize, cropHeightPercent, cropWidthPercent, mode, pixelSize, resizeHeight, resizeWidth, sourceDimensions.width, sourceUrl]);

  function changeResizeWidth(value: number) {
    const width = Math.max(1, Math.min(6000, value || 1));
    setResizeWidth(width);
    if (lockRatio && sourceDimensions.width) setResizeHeight(Math.max(1, Math.round(width * sourceDimensions.height / sourceDimensions.width)));
  }

  function changeResizeHeight(value: number) {
    const height = Math.max(1, Math.min(6000, value || 1));
    setResizeHeight(height);
    if (lockRatio && sourceDimensions.height) setResizeWidth(Math.max(1, Math.round(height * sourceDimensions.width / sourceDimensions.height)));
  }

  function download() {
    const canvas = canvasRef.current;
    if (!canvas || !file) return;
    const anchor = document.createElement("a");
    anchor.href = canvas.toDataURL("image/png");
    anchor.download = downloadName;
    anchor.click();
  }

  function clear() { if (sourceUrl) URL.revokeObjectURL(sourceUrl); setSourceUrl(""); setFile(null); setDimensions(""); setSourceDimensions({ width: 0, height: 0 }); setError(""); }

  return <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm md:p-7">
    {!file ? <label onDrop={handleDrop} onDragOver={(event) => event.preventDefault()} className="flex min-h-72 cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed border-gray-300 bg-gray-50 p-8 text-center hover:border-orange-400"><ImageUp className="h-12 w-12 text-orange-500" /><span className="mt-4 text-lg font-semibold text-gray-900">Drop an image here or browse</span><span className="mt-2 text-sm text-gray-500">{acceptLabel} · Maximum 25 MB</span><input type="file" accept="image/*" onChange={handleInput} className="sr-only" /></label> : <div><div className="flex items-center justify-between gap-4"><div><p className="font-semibold text-gray-900">{file.name}</p><p className="text-sm text-gray-500">Output: {dimensions}</p></div><button onClick={clear} className="inline-flex items-center gap-2 rounded-lg border border-gray-300 px-3 py-2 text-sm font-semibold text-gray-700"><Trash2 className="h-4 w-4" /> Clear</button></div>
      {mode === "pixelate" && <label className="mt-5 block max-w-sm"><span className="flex justify-between text-sm font-semibold text-gray-900"><span>Pixel size</span><span>{pixelSize}px</span></span><input type="range" min="2" max="80" value={pixelSize} onChange={(event) => setPixelSize(Number(event.target.value))} className="mt-2 w-full accent-orange-600" /></label>}
      {mode === "border" && <div className="mt-5 flex flex-wrap gap-5"><label><span className="mb-2 block text-sm font-semibold text-gray-900">Border width: {borderSize}px</span><input type="range" min="1" max="200" value={borderSize} onChange={(event) => setBorderSize(Number(event.target.value))} className="w-64 accent-orange-600" /></label><label><span className="mb-2 block text-sm font-semibold text-gray-900">Border color</span><input type="color" value={borderColor} onChange={(event) => setBorderColor(event.target.value)} className="h-10 w-20 rounded border border-gray-300" /></label></div>}
      {mode === "resize" && <div className="mt-5 flex flex-wrap items-end gap-4"><label><span className="mb-2 block text-sm font-semibold text-gray-900">Width (px)</span><input type="number" min="1" max="6000" value={resizeWidth} onChange={(event) => changeResizeWidth(Number(event.target.value))} className="w-36 rounded-lg border border-gray-300 px-3 py-2 text-gray-900" /></label><label><span className="mb-2 block text-sm font-semibold text-gray-900">Height (px)</span><input type="number" min="1" max="6000" value={resizeHeight} onChange={(event) => changeResizeHeight(Number(event.target.value))} className="w-36 rounded-lg border border-gray-300 px-3 py-2 text-gray-900" /></label><label className="flex items-center gap-2 pb-2 text-sm font-medium text-gray-700"><input type="checkbox" checked={lockRatio} onChange={(event) => setLockRatio(event.target.checked)} className="accent-orange-600" /> Lock aspect ratio</label></div>}
      {mode === "crop" && <div className="mt-5 grid gap-5 sm:grid-cols-2"><label><span className="flex justify-between text-sm font-semibold text-gray-900"><span>Retain width</span><span>{cropWidthPercent}%</span></span><input type="range" min="5" max="100" value={cropWidthPercent} onChange={(event) => setCropWidthPercent(Number(event.target.value))} className="mt-2 w-full accent-orange-600" /></label><label><span className="flex justify-between text-sm font-semibold text-gray-900"><span>Retain height</span><span>{cropHeightPercent}%</span></span><input type="range" min="5" max="100" value={cropHeightPercent} onChange={(event) => setCropHeightPercent(Number(event.target.value))} className="mt-2 w-full accent-orange-600" /></label></div>}
      <div className="mt-5 flex min-h-72 items-center justify-center overflow-auto rounded-xl bg-[linear-gradient(45deg,#eee_25%,transparent_25%),linear-gradient(-45deg,#eee_25%,transparent_25%),linear-gradient(45deg,transparent_75%,#eee_75%),linear-gradient(-45deg,transparent_75%,#eee_75%)] bg-[length:20px_20px] bg-[position:0_0,0_10px,10px_-10px,-10px_0px] p-4"><canvas ref={canvasRef} className="max-h-[520px] max-w-full" /></div><button onClick={download} className="mt-5 inline-flex items-center gap-2 rounded-lg bg-orange-600 px-5 py-3 font-semibold text-white hover:bg-orange-700"><Download className="h-4 w-4" /> Download PNG</button></div>}
    {error && <p role="alert" className="mt-4 rounded-lg bg-red-50 px-4 py-3 text-sm text-red-700">{error}</p>}
    <p className="mt-4 text-sm text-gray-500">Processing happens locally in your browser. Your image is not uploaded.</p>
  </div>;
}
