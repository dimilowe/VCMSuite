"use client";

import TextConverterWorkspace from "@/components/tools/TextConverterWorkspace";
import { xmlToCsv } from "@/lib/fileConverters";

export default function XmlToCsvClient() {
  return <TextConverterWorkspace inputLabel="XML input" outputLabel="CSV output" inputPlaceholder="<people><person><name>Ada</name></person></people>" sample={'<people><person><name>Ada Lovelace</name><role>Engineer</role></person><person><name>Grace Hopper</name><role>Computer Scientist</role></person></people>'} downloadName="converted.csv" convert={xmlToCsv} />;
}
