import type { Metadata } from "next";
import DedicatedToolSeo from "@/components/tools/DedicatedToolSeo";
import CsvToXmlClient from "./CsvToXmlClient";

export const metadata: Metadata = { title: "CSV to XML Converter Free Online | VCM Suite", description: "Convert CSV rows to formatted XML online. Customize root and row elements, preserve quoted CSV fields, and download XML privately in your browser.", alternates: { canonical: "/tools/csv-to-xml" } };
const faqs = [
  { question: "How are CSV columns represented in XML?", answer: "Every CSV header becomes an element inside each row. Each following CSV record becomes one repeated row element." },
  { question: "Can I rename the XML elements?", answer: "You can choose both the document root and repeated row element names. CSV column headings determine the inner field names." },
  { question: "Is the CSV uploaded?", answer: "No. The tool parses CSV and creates XML locally in your browser." },
];

export default function CsvToXmlPage() {
  return <main className="min-h-screen bg-gray-50"><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ "@context": "https://schema.org", "@type": "SoftwareApplication", name: "CSV to XML Converter", applicationCategory: "DeveloperApplication", operatingSystem: "Web browser", offers: { "@type": "Offer", price: "0", priceCurrency: "USD" } }) }} /><section className="px-4 py-12 md:py-16"><div className="mx-auto max-w-4xl"><p className="font-semibold text-orange-600">Free private data converter</p><h1 className="mt-2 text-4xl font-bold tracking-tight text-gray-900 md:text-5xl">CSV to XML Converter</h1><p className="mt-4 max-w-3xl text-lg leading-8 text-gray-600">Transform comma-separated rows into structured XML with custom root and row element names. Nothing is uploaded.</p><div className="mt-8"><CsvToXmlClient /></div></div></section><DedicatedToolSeo name="CSV to XML converter" summary="Convert spreadsheet exports and comma-separated datasets into XML for feeds, integrations, imports, and legacy systems." steps={["Paste CSV containing unique column headings.", "Choose valid root and row element names, then convert.", "Inspect, copy, or download the generated XML."]} details={["Quoted commas, escaped quotation marks, and common line endings are supported. Empty cells are retained rather than silently removed.", "Each data row receives the same XML structure based on the CSV header, making the output predictable for downstream imports."]} faqs={faqs} related={[{ href: "/tools/xml-to-csv", label: "XML to CSV" }, { href: "/tools/csv-to-json", label: "CSV to JSON" }, { href: "/tools/json-to-xml", label: "JSON to XML" }]} /></main>;
}
