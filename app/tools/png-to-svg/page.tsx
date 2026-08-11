import type { Metadata } from "next";
import RasterToSvgWorkspace from "@/components/tools/RasterToSvgWorkspace";
import DedicatedToolSeo from "@/components/tools/DedicatedToolSeo";

export const metadata: Metadata = { title: "PNG to SVG Converter Online | VCM Suite", description: "Embed a transparent PNG inside a standalone SVG document at its original dimensions. Private browser conversion with a free SVG download.", alternates: { canonical: "/tools/png-to-svg" } };
const faqs = [
  { question: "Does PNG transparency remain transparent?", answer: "Yes. The original PNG is embedded unchanged, so its alpha transparency remains available inside the SVG." },
  { question: "Does this vectorize the PNG?", answer: "No. The output is an SVG document containing the original raster PNG, not a set of traced vector paths." },
  { question: "Why use an SVG wrapper?", answer: "Some templates, web systems, and design workflows require an SVG file even when the artwork is raster-based. A self-contained wrapper can satisfy that format requirement." },
];

export default function Page() { return <main className="min-h-screen bg-gray-50"><section className="px-4 py-12"><div className="mx-auto max-w-4xl"><p className="font-semibold text-orange-600">Transparent raster packaging</p><h1 className="mt-2 text-4xl font-bold text-gray-900 md:text-5xl">PNG to SVG Converter</h1><p className="mt-4 text-lg leading-8 text-gray-600">Place a PNG inside a self-contained SVG file while preserving its original dimensions and transparent pixels.</p><div className="mt-8"><RasterToSvgWorkspace inputLabel="PNG" accept=".png,image/png" mimeTypes={["image/png"]} /></div></div></section><DedicatedToolSeo name="PNG to SVG converter" summary="Create a standards-based SVG container that embeds your PNG directly. The result remains portable, private, and faithful to the original raster pixels." steps={["Choose a PNG image up to 25 MB.", "Create the self-contained SVG wrapper.", "Download the SVG to your device."]} details={["PNG alpha transparency is retained in the embedded image.", "The conversion does not trace shapes or make individual elements editable as vectors."]} faqs={faqs} related={[{ href: "/tools/jpg-to-svg", label: "JPG to SVG" }, { href: "/tools/svg-to-png", label: "SVG to PNG" }, { href: "/tools/png-to-jpg", label: "PNG to JPG" }]} /></main>; }
