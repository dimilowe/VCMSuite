import type { Metadata } from "next";
import DedicatedToolSeo from "@/components/tools/DedicatedToolSeo";
import XmlToCsvClient from "./XmlToCsvClient";

export const metadata: Metadata = { title: "XML to CSV Converter Free Online | VCM Suite", description: "Convert repeated XML records into CSV online for free. Preserve attributes and text, preview the result, and download CSV privately in your browser.", alternates: { canonical: "/tools/xml-to-csv" } };
const faqs = [
  { question: "What XML structure works best?", answer: "Use one root element containing repeated child records, with the same fields in each record." },
  { question: "How are XML attributes handled?", answer: "Attributes are included as CSV columns with an @_ prefix so they remain distinct from child elements." },
  { question: "Can CSV represent nested XML exactly?", answer: "CSV is flat. Nested values are retained as compact JSON text, but XML hierarchy cannot be represented as native CSV columns." },
];

export default function XmlToCsvPage() {
  return <main className="min-h-screen bg-gray-50"><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ "@context": "https://schema.org", "@type": "SoftwareApplication", name: "XML to CSV Converter", applicationCategory: "DeveloperApplication", operatingSystem: "Web browser", offers: { "@type": "Offer", price: "0", priceCurrency: "USD" } }) }} /><section className="px-4 py-12 md:py-16"><div className="mx-auto max-w-4xl"><p className="font-semibold text-orange-600">Browser-based XML conversion</p><h1 className="mt-2 text-4xl font-bold tracking-tight text-gray-900 md:text-5xl">XML to CSV Converter</h1><p className="mt-4 max-w-3xl text-lg leading-8 text-gray-600">Flatten repeated XML records into spreadsheet-ready CSV without uploading confidential data.</p><div className="mt-8"><XmlToCsvClient /></div></div></section><DedicatedToolSeo name="XML to CSV converter" summary="Turn XML feeds and exports into a tabular CSV document for spreadsheets, database imports, reporting, or data cleanup." steps={["Paste XML with repeated child records.", "Convert and review the detected columns and rows.", "Copy the CSV or download converted.csv."]} details={["The converter discovers the repeated records beneath the root element and builds a combined header from their fields.", "XML attributes are preserved with an @_ prefix. Nested structures are serialized into cells because CSV cannot retain a full hierarchy."]} faqs={faqs} related={[{ href: "/tools/csv-to-xml", label: "CSV to XML" }, { href: "/tools/xml-to-json", label: "XML to JSON" }, { href: "/tools/split-csv", label: "Split CSV" }]} /></main>;
}
