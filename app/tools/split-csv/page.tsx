import type { Metadata } from "next";
import DedicatedToolSeo from "@/components/tools/DedicatedToolSeo";
import SplitCsvClient from "./SplitCsvClient";

export const metadata: Metadata = { title: "Split CSV Online by Number of Rows | VCM Suite", description: "Split a large CSV into smaller files by row count. Repeat headers automatically and download every part in one ZIP, privately in your browser.", alternates: { canonical: "/tools/split-csv" } };
const faqs = [
  { question: "Does every split file include the CSV header?", answer: "Yes. The original header row is written at the top of every generated CSV file." },
  { question: "Will quoted commas be split incorrectly?", answer: "No. Commas and line breaks inside properly quoted fields are parsed as field content rather than record boundaries." },
  { question: "Where are the split files created?", answer: "They are created in browser memory and packaged into a ZIP locally. The CSV is not uploaded." },
];

export default function SplitCsvPage() {
  return <main className="min-h-screen bg-gray-50"><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ "@context": "https://schema.org", "@type": "SoftwareApplication", name: "Split CSV Online", applicationCategory: "UtilitiesApplication", operatingSystem: "Web browser", offers: { "@type": "Offer", price: "0", priceCurrency: "USD" } }) }} /><section className="px-4 py-12 md:py-16"><div className="mx-auto max-w-4xl"><p className="font-semibold text-orange-600">Private CSV file splitter</p><h1 className="mt-2 text-4xl font-bold tracking-tight text-gray-900 md:text-5xl">Split CSV Online</h1><p className="mt-4 max-w-3xl text-lg leading-8 text-gray-600">Break a large CSV into smaller files using an exact row limit, repeat the header automatically, and download every part in one ZIP.</p><div className="mt-8"><SplitCsvClient /></div></div></section><DedicatedToolSeo name="CSV splitter" summary="Split oversized CSV datasets into predictable parts for upload limits, email attachments, batch processing, spreadsheet applications, and database imports." steps={["Paste CSV and enter the maximum data rows per output file.", "Split the records and verify the generated file count.", "Download every CSV part in one ZIP archive."]} details={["The header row does not count toward the selected row limit and is included in every output file.", "The parser understands quoted fields before splitting, preventing commas and line breaks inside a value from creating accidental rows."]} faqs={faqs} related={[{ href: "/tools/csv-to-json", label: "CSV to JSON" }, { href: "/tools/csv-to-xml", label: "CSV to XML" }, { href: "/tools/xml-to-csv", label: "XML to CSV" }]} /></main>;
}
