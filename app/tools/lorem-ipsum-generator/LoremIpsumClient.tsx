"use client";

import { useMemo, useState } from "react";
import { Check, Clipboard, RefreshCw } from "lucide-react";
import { generateLorem } from "@/lib/textUtilities";

export default function LoremIpsumClient() {
  const [paragraphs, setParagraphs] = useState(3);
  const [sentences, setSentences] = useState(4);
  const [words, setWords] = useState(12);
  const [seed, setSeed] = useState(0);
  const [copied, setCopied] = useState(false);
  const text = useMemo(() => generateLorem(paragraphs, sentences, words), [paragraphs, seed, sentences, words]);
  async function copy() { await navigator.clipboard.writeText(text); setCopied(true); window.setTimeout(() => setCopied(false), 1500); }
  return <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm md:p-7"><div className="grid gap-4 sm:grid-cols-3"><label><span className="mb-2 block text-sm font-semibold text-gray-900">Paragraphs</span><input type="number" min="1" max="20" value={paragraphs} onChange={(event) => setParagraphs(Number(event.target.value))} className="w-full rounded-lg border border-gray-300 px-3 py-2 text-gray-900" /></label><label><span className="mb-2 block text-sm font-semibold text-gray-900">Sentences each</span><input type="number" min="1" max="20" value={sentences} onChange={(event) => setSentences(Number(event.target.value))} className="w-full rounded-lg border border-gray-300 px-3 py-2 text-gray-900" /></label><label><span className="mb-2 block text-sm font-semibold text-gray-900">Words each</span><input type="number" min="3" max="50" value={words} onChange={(event) => setWords(Number(event.target.value))} className="w-full rounded-lg border border-gray-300 px-3 py-2 text-gray-900" /></label></div><textarea value={text} readOnly className="mt-5 min-h-96 w-full rounded-xl border border-gray-300 bg-gray-50 p-4 leading-7 text-gray-800" /><div className="mt-5 flex flex-wrap gap-3"><button onClick={() => setSeed((value) => value + 1)} className="inline-flex items-center gap-2 rounded-lg bg-orange-600 px-5 py-3 font-semibold text-white"><RefreshCw className="h-4 w-4" /> Generate again</button><button onClick={copy} className="inline-flex items-center gap-2 rounded-lg border border-gray-300 px-5 py-3 font-semibold text-gray-700">{copied ? <Check className="h-4 w-4" /> : <Clipboard className="h-4 w-4" />} {copied ? "Copied" : "Copy text"}</button></div></div>;
}
