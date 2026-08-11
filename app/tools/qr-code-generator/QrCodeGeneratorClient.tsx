"use client";

import { useEffect, useState } from "react";
import QRCode from "qrcode";
import { Download } from "lucide-react";

export default function QrCodeGeneratorClient() {
  const [value, setValue] = useState("https://vcmsuite.com");
  const [size, setSize] = useState(512);
  const [dark, setDark] = useState("#111827");
  const [light, setLight] = useState("#ffffff");
  const [dataUrl, setDataUrl] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    const timeout = window.setTimeout(async () => {
      if (!value.trim()) { setDataUrl(""); setError("Enter text or a URL to encode."); return; }
      try {
        setDataUrl(await QRCode.toDataURL(value, { width: size, margin: 3, errorCorrectionLevel: "M", color: { dark, light } }));
        setError("");
      } catch (cause) { setError(cause instanceof Error ? cause.message : "QR code could not be generated."); }
    }, 150);
    return () => window.clearTimeout(timeout);
  }, [dark, light, size, value]);

  return <div className="grid gap-6 rounded-2xl border border-gray-200 bg-white p-5 shadow-sm md:grid-cols-[1fr_360px] md:p-7"><div><label><span className="mb-2 block font-semibold text-gray-900">Text or URL</span><textarea value={value} onChange={(event) => setValue(event.target.value)} maxLength={2000} className="min-h-36 w-full rounded-xl border border-gray-300 bg-gray-50 p-4 text-gray-900 focus:border-orange-500 focus:outline-none" /></label><label className="mt-5 block"><span className="flex justify-between text-sm font-semibold text-gray-900"><span>Image size</span><span>{size}px</span></span><input type="range" min="256" max="1024" step="64" value={size} onChange={(event) => setSize(Number(event.target.value))} className="mt-2 w-full accent-orange-600" /></label><div className="mt-5 flex gap-5"><label><span className="mb-2 block text-sm font-semibold text-gray-900">Code color</span><input type="color" value={dark} onChange={(event) => setDark(event.target.value)} className="h-10 w-20 rounded border" /></label><label><span className="mb-2 block text-sm font-semibold text-gray-900">Background</span><input type="color" value={light} onChange={(event) => setLight(event.target.value)} className="h-10 w-20 rounded border" /></label></div><p className="mt-5 text-sm text-gray-500">Always scan and test the downloaded QR code before printing or publishing it.</p></div><div className="flex flex-col items-center justify-center rounded-xl bg-gray-50 p-5">{dataUrl ? <><img src={dataUrl} alt="Generated QR code preview" width={300} height={300} className="max-w-full" /><a href={dataUrl} download="qr-code.png" className="mt-5 inline-flex items-center gap-2 rounded-lg bg-orange-600 px-5 py-3 font-semibold text-white"><Download className="h-4 w-4" /> Download PNG</a></> : <p className="text-center text-gray-500">QR preview will appear here.</p>}{error && <p role="alert" className="mt-4 text-sm text-red-700">{error}</p>}</div></div>;
}
