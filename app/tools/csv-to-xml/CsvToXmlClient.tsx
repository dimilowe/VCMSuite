"use client";

import { useState } from "react";
import TextConverterWorkspace from "@/components/tools/TextConverterWorkspace";
import { csvToXml } from "@/lib/fileConverters";

export default function CsvToXmlClient() {
  const [rootName, setRootName] = useState("rows");
  const [rowName, setRowName] = useState("row");
  return <TextConverterWorkspace inputLabel="CSV input" outputLabel="XML output" inputPlaceholder="name,email\nAda,ada@example.com" sample={'name,role\nAda Lovelace,Engineer\nGrace Hopper,Computer Scientist'} downloadName="converted.xml" convert={(input) => csvToXml(input, rootName, rowName)} options={<div className="mb-5 grid max-w-xl gap-4 sm:grid-cols-2"><label><span className="mb-2 block text-sm font-semibold text-gray-900">Root element</span><input value={rootName} onChange={(event) => setRootName(event.target.value)} className="w-full rounded-lg border border-gray-300 px-3 py-2 text-gray-900 focus:border-orange-500 focus:outline-none" /></label><label><span className="mb-2 block text-sm font-semibold text-gray-900">Row element</span><input value={rowName} onChange={(event) => setRowName(event.target.value)} className="w-full rounded-lg border border-gray-300 px-3 py-2 text-gray-900 focus:border-orange-500 focus:outline-none" /></label></div>} />;
}
