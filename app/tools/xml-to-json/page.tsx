import type { Metadata } from "next";
import XmlToJsonClient from "./XmlToJsonClient";
import DedicatedToolSeo from "@/components/tools/DedicatedToolSeo";

export const metadata: Metadata = {
  title: "XML to JSON Converter Free Online | VCM Suite",
  description: "Convert XML documents to formatted JSON online for free. Preserve element attributes, preview the output, and download JSON privately in your browser.",
  alternates: { canonical: "/tools/xml-to-json" },
};

const faqs = [
  { question: "Are XML attributes preserved?", answer: "Yes. Attributes are retained in JSON with an @_ prefix so they remain distinguishable from child elements." },
  { question: "Does the converter change number-like text?", answer: "No. Element and attribute values remain strings, preventing IDs, postal codes, and leading zeroes from being changed unexpectedly." },
  { question: "Does VCM Suite store my XML?", answer: "No. Conversion takes place locally in the browser and this tool does not upload or store the document." },
];

export default function XmlToJsonPage() {
  return <main className="min-h-screen bg-gray-50">
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ "@context": "https://schema.org", "@type": "SoftwareApplication", name: "XML to JSON Converter", applicationCategory: "DeveloperApplication", operatingSystem: "Web browser", offers: { "@type": "Offer", price: "0", priceCurrency: "USD" } }) }} />
    <section className="px-4 py-12 md:py-16"><div className="mx-auto max-w-4xl"><p className="font-semibold text-orange-600">Fast local XML parser</p><h1 className="mt-2 text-4xl font-bold tracking-tight text-gray-900 md:text-5xl">XML to JSON Converter</h1><p className="mt-4 max-w-3xl text-lg leading-8 text-gray-600">Convert XML elements and attributes into readable JSON without sending the document to a server.</p><div className="mt-8"><XmlToJsonClient /></div></div></section>
    <DedicatedToolSeo name="XML to JSON converter" summary="This tool converts XML into JSON for JavaScript applications, API migrations, debugging, data analysis, and systems that are easier to work with using JSON." steps={["Paste a complete XML document into the input editor.", "Convert it and review the formatted JSON structure.", "Copy the result or download converted.json."]} details={["XML attributes use an @_ prefix in the result. This prevents an attribute and a child element with the same name from overwriting one another.", "Text values remain strings by design. That protects values such as account identifiers and ZIP codes from unintended numeric conversion."]} faqs={faqs} related={[{ href: "/tools/json-to-xml", label: "JSON to XML" }, { href: "/tools/csv-to-json", label: "CSV to JSON" }]} />
  </main>;
}
