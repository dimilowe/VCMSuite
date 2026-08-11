"use client";

import { useState } from "react";
import TextConverterWorkspace from "@/components/tools/TextConverterWorkspace";
import { jsonToXml } from "@/lib/fileConverters";

export default function JsonToXmlClient() {
  const [root, setRoot] = useState("root");
  return <TextConverterWorkspace inputLabel="JSON input" outputLabel="XML output" inputPlaceholder='{"name":"Ada"}' sample={'{"person":{"name":"Ada Lovelace","role":"Engineer"}}'} downloadName="converted.xml" convert={(input) => jsonToXml(input, root)} options={<label className="mb-5 block max-w-xs"><span className="mb-2 block text-sm font-semibold text-gray-900">Root element name</span><input value={root} onChange={(event) => setRoot(event.target.value)} className="w-full rounded-lg border border-gray-300 px-3 py-2 text-gray-900 outline-none focus:border-orange-500" /></label>} />;
}
