"use client";

import TextConverterWorkspace from "@/components/tools/TextConverterWorkspace";
import { xmlToJson } from "@/lib/fileConverters";

export default function XmlToJsonClient() {
  return <TextConverterWorkspace inputLabel="XML input" outputLabel="JSON output" inputPlaceholder="<person><name>Ada</name></person>" sample={'<person id="1"><name>Ada Lovelace</name><role>Engineer</role></person>'} downloadName="converted.json" convert={(input) => xmlToJson(input)} />;
}
