import type { Metadata } from "next";
import CsvToJsonClient from "./CsvToJsonClient";
import DedicatedToolSeo from "@/components/tools/DedicatedToolSeo";

export const metadata: Metadata = {
  title: "CSV to JSON Converter Free Online | VCM Suite",
  description: "Convert CSV data to clean JSON online for free. Handles quoted commas and escaped quotes, works privately in your browser, and downloads formatted JSON.",
  alternates: { canonical: "/tools/csv-to-json" },
};

const faqs = [
  { question: "Does the converter support commas inside CSV fields?", answer: "Yes. Fields wrapped in double quotes can contain commas, line breaks, and escaped double quotes." },
  { question: "Is my CSV uploaded?", answer: "No. Parsing and JSON generation happen locally in your browser, so the contents are not sent to VCM Suite." },
  { question: "What becomes a JSON property name?", answer: "The first CSV row supplies the property names. Each following row becomes one JSON object." },
];

export default function CsvToJsonPage() {
  return <main className="min-h-screen bg-gray-50">
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ "@context": "https://schema.org", "@type": "SoftwareApplication", name: "CSV to JSON Converter", applicationCategory: "DeveloperApplication", operatingSystem: "Web browser", offers: { "@type": "Offer", price: "0", priceCurrency: "USD" } }) }} />
    <section className="px-4 py-12 md:py-16"><div className="mx-auto max-w-4xl"><p className="font-semibold text-orange-600">Free browser-based data converter</p><h1 className="mt-2 text-4xl font-bold tracking-tight text-gray-900 md:text-5xl">CSV to JSON Converter</h1><p className="mt-4 max-w-3xl text-lg leading-8 text-gray-600">Paste comma-separated data and turn every row into a structured JSON object. Quoted fields are supported and your data stays on your device.</p><div className="mt-8"><CsvToJsonClient /></div></div></section>
    <DedicatedToolSeo name="CSV to JSON converter" summary="This converter transforms tabular CSV records into a JSON array that is ready for APIs, JavaScript applications, data imports, and configuration work." steps={["Paste CSV containing a header row and at least one data row.", "Select Convert now and review any validation message.", "Copy the formatted JSON or download it as converted.json."]} details={["Column headings become JSON keys. Empty cells are retained as empty strings so columns do not silently disappear.", "The parser recognizes Windows and Unix line endings, quoted commas, and doubled quote escapes. Each header must be present and unique to avoid ambiguous JSON keys."]} faqs={faqs} related={[{ href: "/tools/json-to-xml", label: "JSON to XML" }, { href: "/tools/xml-to-json", label: "XML to JSON" }]} />
  </main>;
}
