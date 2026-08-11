"use client";

import { ChangeEvent, useCallback, useEffect, useRef, useState } from "react";
import { FFmpeg } from "@ffmpeg/ffmpeg";
import { fetchFile, toBlobURL } from "@ffmpeg/util";
import { Download, FileAudio, Loader2, Trash2 } from "lucide-react";
import { aacOutputName, aacOutputProfiles, type AacOutput } from "@/lib/aacConversionProfiles";

export default function AacConverterWorkspace({ output }: { output: AacOutput }) {
  const profile = aacOutputProfiles[output];
  const ffmpegRef = useRef<FFmpeg | null>(null);
  const [file, setFile] = useState<File | null>(null);
  const [ready, setReady] = useState(false);
  const [working, setWorking] = useState(false);
  const [progress, setProgress] = useState(0);
  const [resultUrl, setResultUrl] = useState("");
  const [error, setError] = useState("");

  const loadEngine = useCallback(async () => {
    if (ffmpegRef.current) return ffmpegRef.current;
    const ffmpeg = new FFmpeg();
    ffmpeg.on("progress", ({ progress: value }) => setProgress(Math.max(0, Math.min(100, Math.round(value * 100)))));
    const base = "https://unpkg.com/@ffmpeg/core@0.12.6/dist/umd";
    await ffmpeg.load({ coreURL: await toBlobURL(`${base}/ffmpeg-core.js`, "text/javascript"), wasmURL: await toBlobURL(`${base}/ffmpeg-core.wasm`, "application/wasm"), workerURL: await toBlobURL("https://unpkg.com/@ffmpeg/ffmpeg@0.12.10/dist/umd/814.ffmpeg.js", "text/javascript") });
    ffmpegRef.current = ffmpeg; setReady(true); return ffmpeg;
  }, []);

  useEffect(() => { loadEngine().catch(() => setError("The private conversion engine could not load. Check your connection and refresh.")); }, [loadEngine]);
  useEffect(() => () => { if (resultUrl) URL.revokeObjectURL(resultUrl); }, [resultUrl]);

  function choose(event: ChangeEvent<HTMLInputElement>) {
    const next = event.target.files?.[0]; if (!next) return;
    const extension = next.name.split(".").pop()?.toLowerCase();
    if (extension !== "aac" && !["audio/aac", "audio/x-aac"].includes(next.type)) { setError("Choose an AAC audio file."); return; }
    if (next.size > 200 * 1024 * 1024) { setError("AAC files must be 200 MB or smaller."); return; }
    if (resultUrl) URL.revokeObjectURL(resultUrl);
    setFile(next); setResultUrl(""); setError(""); setProgress(0);
  }

  async function convert() {
    if (!file) return; setWorking(true); setError(""); setProgress(0);
    const inputName = "input.aac"; const outputName = `output.${output}`;
    try {
      const ffmpeg = await loadEngine(); await ffmpeg.writeFile(inputName, await fetchFile(file));
      await ffmpeg.exec(profile.args(inputName, outputName));
      const data = await ffmpeg.readFile(outputName); const bytes = data instanceof Uint8Array ? data : new TextEncoder().encode(data);
      const url = URL.createObjectURL(new Blob([bytes as BlobPart], { type: profile.mime }));
      if (resultUrl) URL.revokeObjectURL(resultUrl); setResultUrl(url); setProgress(100);
      await ffmpeg.deleteFile(inputName); await ffmpeg.deleteFile(outputName);
    } catch { setError(`Could not convert this AAC file to ${profile.label}.`); } finally { setWorking(false); }
  }

  function clear() { if (resultUrl) URL.revokeObjectURL(resultUrl); setFile(null); setResultUrl(""); setError(""); setProgress(0); }

  return <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm md:p-7">{!file ? <label className="flex min-h-64 cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed border-gray-300 bg-gray-50 p-8 text-center hover:border-orange-400"><FileAudio className="h-12 w-12 text-orange-500"/><span className="mt-4 text-lg font-semibold text-gray-900">Choose an AAC file</span><span className="mt-2 text-sm text-gray-500">Maximum 200 MB · processed in your browser</span><input type="file" accept=".aac,audio/aac,audio/x-aac" onChange={choose} className="sr-only"/></label> : <div><div className="flex items-start justify-between gap-4"><div><p className="font-semibold text-gray-900">{file.name}</p><p className="text-sm text-gray-500">{ready ? `Ready for ${profile.label} conversion` : "Loading private conversion engine…"}</p></div><button onClick={clear} className="inline-flex items-center gap-2 rounded-lg border border-gray-300 px-3 py-2 text-sm font-semibold"><Trash2 className="h-4 w-4"/>Clear</button></div>{working && <div className="mt-5"><div className="h-2 overflow-hidden rounded-full bg-gray-200"><div className="h-full bg-orange-600 transition-all" style={{ width: `${progress}%` }}/></div><p className="mt-2 text-sm text-gray-500">Converting… {progress}%</p></div>}<div className="mt-5 flex flex-wrap gap-3"><button onClick={convert} disabled={!ready || working} className="inline-flex items-center gap-2 rounded-lg bg-orange-600 px-5 py-3 font-semibold text-white disabled:opacity-50">{working && <Loader2 className="h-4 w-4 animate-spin"/>}{working ? "Converting…" : `Convert to ${profile.label}`}</button>{resultUrl && <a href={resultUrl} download={aacOutputName(file.name, output)} className="inline-flex items-center gap-2 rounded-lg border border-gray-300 px-5 py-3 font-semibold"><Download className="h-4 w-4"/>Download {profile.label}</a>}</div></div>}{error && <p role="alert" className="mt-4 rounded-lg bg-red-50 px-4 py-3 text-sm text-red-700">{error}</p>}<p className="mt-4 text-sm text-gray-500">The processing engine downloads once from a CDN. Your AAC file stays on this device.</p></div>;
}
