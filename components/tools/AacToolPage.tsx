import AacConverterWorkspace from "@/components/tools/AacConverterWorkspace";
import DedicatedToolSeo from "@/components/tools/DedicatedToolSeo";
import type { AacOutput } from "@/lib/aacConversionProfiles";

interface Props { output: AacOutput; heading: string; intro: string; summary: string; detail: string; faq: { question: string; answer: string }; related: { href: string; label: string }[]; }
export default function AacToolPage({ output, heading, intro, summary, detail, faq, related }: Props) {
  const label = output.toUpperCase();
  const faqs = [faq, { question: "Is the AAC file uploaded?", answer: "No. FFmpeg WebAssembly runs the conversion in your browser. The processing engine is downloaded from a CDN, but your media stays on your device." }, { question: "Is there a file-size limit?", answer: "Yes. The tool accepts AAC files up to 200 MB. Larger files can exceed browser memory limits." }];
  return <main className="min-h-screen bg-gray-50"><section className="px-4 py-12"><div className="mx-auto max-w-4xl"><p className="font-semibold text-orange-600">Private AAC conversion</p><h1 className="mt-2 text-4xl font-bold text-gray-900 md:text-5xl">{heading}</h1><p className="mt-4 text-lg leading-8 text-gray-600">{intro}</p><div className="mt-8"><AacConverterWorkspace output={output}/></div></div></section><DedicatedToolSeo name={`${heading.toLowerCase()}`} summary={summary} steps={["Choose an AAC audio file up to 200 MB.", `Convert it locally to ${label} with FFmpeg WebAssembly.`, `Download the finished ${label} file.`]} details={[detail, "Conversion time and memory use depend on the source duration, bitrate, and your device."]} faqs={faqs} related={related}/></main>;
}
