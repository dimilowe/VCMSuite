"use client";

import TextConverterWorkspace from "@/components/tools/TextConverterWorkspace";
import { csvToJson } from "@/lib/fileConverters";

export default function CsvToJsonClient() {
  return <TextConverterWorkspace inputLabel="CSV input" outputLabel="JSON output" inputPlaceholder="name,email\nAda,ada@example.com" sample={'name,role,active\nAda Lovelace,Engineer,true\nGrace Hopper,Computer Scientist,true'} downloadName="converted.json" convert={(input) => csvToJson(input)} />;
}
