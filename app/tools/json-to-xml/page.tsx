import type { Metadata } from "next";
import JsonToXmlClient from "./JsonToXmlClient";
import DedicatedToolSeo from "@/components/tools/DedicatedToolSeo";

export const metadata: Metadata = {
  title: "JSON to XML Converter Free Online | VCM Suite",
  description: "Convert valid JSON into readable XML online. Choose the root element, preview the result, and download XML privately without uploading your data.",
  alternates: { canonical: "/tools/json-to-xml" },
};

const faqs = [
  { question: "Why does XML need a root element?", answer: "A well-formed XML document needs one outer element containing the rest of the document. You can name that element before converting." },
  { question: "Can this convert JSON arrays?", answer: "Yes. Arrays and nested objects are converted beneath the root element while preserving their hierarchy." },
  { question: "Is the JSON sent to a server?", answer: "No. The JSON is parsed and converted in your browser and is never uploaded by this tool." },
];

export default function JsonToXmlPage() {
  return <main className="min-h-screen bg-gray-50">
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ "@context": "https://schema.org", "@type": "SoftwareApplication", name: "JSON to XML Converter", applicationCategory: "DeveloperApplication", operatingSystem: "Web browser", offers: { "@type": "Offer", price: "0", priceCurrency: "USD" } }) }} />
    <section className="px-4 py-12 md:py-16"><div className="mx-auto max-w-4xl"><p className="font-semibold text-orange-600">Private JSON conversion</p><h1 className="mt-2 text-4xl font-bold tracking-tight text-gray-900 md:text-5xl">JSON to XML Converter</h1><p className="mt-4 max-w-3xl text-lg leading-8 text-gray-600">Turn JSON objects and arrays into formatted XML. Set a valid root element, inspect the XML, then copy or download it.</p><div className="mt-8"><JsonToXmlClient /></div></div></section>
    <DedicatedToolSeo name="JSON to XML converter" summary="Use this converter when an integration, legacy application, document workflow, or enterprise API accepts XML but your source data is JSON." steps={["Paste valid JSON and choose a root element name.", "Convert the document and inspect the generated hierarchy.", "Copy the XML or download converted.xml."]} details={["Nested JSON objects retain their hierarchy in the XML result. The selected root element makes the output a well-formed document.", "The converter validates both the JSON syntax and root element name. Errors are displayed without changing or uploading your original input."]} faqs={faqs} related={[{ href: "/tools/xml-to-json", label: "XML to JSON" }, { href: "/tools/csv-to-json", label: "CSV to JSON" }]} />
  </main>;
}
