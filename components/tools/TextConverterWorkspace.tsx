"use client";

import { useState } from "react";
import { Check, Clipboard, Download, RefreshCw } from "lucide-react";

interface TextConverterWorkspaceProps {
  inputLabel: string;
  outputLabel: string;
  inputPlaceholder: string;
  sample: string;
  downloadName: string;
  convert: (input: string) => string;
  options?: React.ReactNode;
}

export default function TextConverterWorkspace({
  inputLabel,
  outputLabel,
  inputPlaceholder,
  sample,
  downloadName,
  convert,
  options,
}: TextConverterWorkspaceProps) {
  const [input, setInput] = useState(sample);
  const [output, setOutput] = useState("");
  const [error, setError] = useState("");
  const [copied, setCopied] = useState(false);

  function runConversion() {
    try {
      setOutput(convert(input));
      setError("");
    } catch (cause) {
      setOutput("");
      setError(cause instanceof Error ? cause.message : "The file could not be converted.");
    }
  }

  async function copyOutput() {
    if (!output) return;
    await navigator.clipboard.writeText(output);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1500);
  }

  function downloadOutput() {
    if (!output) return;
    const blob = new Blob([output], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = downloadName;
    anchor.click();
    URL.revokeObjectURL(url);
  }

  return (
    <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm md:p-7">
      {options}
      <div className="grid gap-5 lg:grid-cols-2">
        <label className="block">
          <span className="mb-2 block font-semibold text-gray-900">{inputLabel}</span>
          <textarea
            value={input}
            onChange={(event) => setInput(event.target.value)}
            placeholder={inputPlaceholder}
            spellCheck={false}
            className="min-h-80 w-full rounded-xl border border-gray-300 bg-gray-50 p-4 font-mono text-sm text-gray-900 outline-none focus:border-orange-500 focus:ring-2 focus:ring-orange-100"
          />
        </label>
        <label className="block">
          <span className="mb-2 block font-semibold text-gray-900">{outputLabel}</span>
          <textarea
            value={output}
            readOnly
            placeholder="Your converted output will appear here."
            spellCheck={false}
            className="min-h-80 w-full rounded-xl border border-gray-300 bg-gray-50 p-4 font-mono text-sm text-gray-900 outline-none"
          />
        </label>
      </div>
      {error && <p role="alert" className="mt-4 rounded-lg bg-red-50 px-4 py-3 text-sm text-red-700">{error}</p>}
      <div className="mt-5 flex flex-wrap gap-3">
        <button onClick={runConversion} className="inline-flex items-center gap-2 rounded-lg bg-orange-600 px-5 py-3 font-semibold text-white hover:bg-orange-700">
          <RefreshCw className="h-4 w-4" /> Convert now
        </button>
        <button onClick={copyOutput} disabled={!output} className="inline-flex items-center gap-2 rounded-lg border border-gray-300 px-5 py-3 font-semibold text-gray-700 disabled:opacity-40">
          {copied ? <Check className="h-4 w-4" /> : <Clipboard className="h-4 w-4" />} {copied ? "Copied" : "Copy"}
        </button>
        <button onClick={downloadOutput} disabled={!output} className="inline-flex items-center gap-2 rounded-lg border border-gray-300 px-5 py-3 font-semibold text-gray-700 disabled:opacity-40">
          <Download className="h-4 w-4" /> Download
        </button>
      </div>
      <p className="mt-4 text-sm text-gray-500">Conversion runs locally in your browser. Your data is not uploaded.</p>
    </div>
  );
}
