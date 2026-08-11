import AudioConversionWorkspace from "@/components/tools/AudioConversionWorkspace";
import DedicatedToolSeo from "@/components/tools/DedicatedToolSeo";
import { audioConversionProfiles, type AudioConversionId } from "@/lib/audioConversionProfiles";

interface Props { conversion: AudioConversionId; heading: string; intro: string; summary: string; detail: string; faq: { question: string; answer: string }; related: { href: string; label: string }[]; }

export default function AudioConversionToolPage({ conversion, heading, intro, summary, detail, faq, related }: Props) {
  const profile = audioConversionProfiles[conversion];
  const faqs = [faq, { question: `Is my ${profile.inputLabel} file uploaded?`, answer: "No. FFmpeg WebAssembly performs the conversion in your browser. The engine downloads from a CDN, but your media stays on your device." }, { question: "What is the maximum file size?", answer: "The browser converter accepts files up to 200 MB. Long files may require substantial device memory." }];
  return <main className="min-h-screen bg-gray-50"><section className="px-4 py-12"><div className="mx-auto max-w-4xl"><p className="font-semibold text-orange-600">Private media conversion</p><h1 className="mt-2 text-4xl font-bold text-gray-900 md:text-5xl">{heading}</h1><p className="mt-4 text-lg leading-8 text-gray-600">{intro}</p><div className="mt-8"><AudioConversionWorkspace conversion={conversion}/></div></div></section><DedicatedToolSeo name={heading.toLowerCase()} summary={summary} steps={[`Choose a ${profile.inputLabel} file up to 200 MB.`, `Convert it locally to ${profile.outputLabel}.`, `Download the finished ${profile.outputLabel} file.`]} details={[detail, "Processing time depends on duration, source bitrate, output format, and device performance."]} faqs={faqs} related={related}/></main>;
}
