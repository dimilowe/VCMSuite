import { promises as fs } from "fs";
import path from "path";

type ToolCategory =
  | "creator"
  | "image"
  | "video"
  | "writing"
  | "social"
  | "business"
  | "file"
  | "calculators"
  | "utilities"
  | "ai";

type ToolTag =
  | "trending"
  | "new"
  | "creator"
  | "image"
  | "video"
  | "writing"
  | "social"
  | "file"
  | "business"
  | "calculators"
  | "utilities"
  | "ai";

type EngineType =
  | "platform-resizer"
  | "image-compress"
  | "image-convert"
  | "text-transform"
  | "text-analysis"
  | "calculator"
  | "ai-analysis"
  | "ai-generate"
  | "file-convert"
  | "file-edit"
  | "zip"
  | "community"
  | "static"
  | "standalone"
  | "outfit"
  | "price-engine";

type InputType = "image" | "text" | "url" | "file" | "number" | "selection" | "none" | "multi";
type OutputType = "image" | "text" | "file" | "download" | "analysis" | "display" | "interactive";

type ManifestEntry = {
  slug: string;
  name: string;
  description: string;
  category: ToolCategory;
  tags: ToolTag[];
  icon: string;
  iconBg: string;
  priority: number;
  engineType: EngineType;
  inputType: InputType;
  outputType: OutputType;
};

const APP_TOOLS_DIR = path.join(process.cwd(), "app", "tools");
const OUTPUT_FILE = path.join(process.cwd(), "generated", "toolRouteManifest.ts");
const EXCLUDED_SLUGS = new Set(["all"]);

const WORD_REPLACEMENTS: Record<string, string> = {
  ai: "AI",
  api: "API",
  bpm: "BPM",
  faq: "FAQ",
  gif: "GIF",
  heic: "HEIC",
  jpg: "JPG",
  midi: "MIDI",
  mp3: "MP3",
  mp4: "MP4",
  pdf: "PDF",
  png: "PNG",
  qr: "QR",
  seo: "SEO",
  tiktok: "TikTok",
  ups: "UPS",
  url: "URL",
  vcm: "VCM",
  vocal: "Vocal",
  wav: "WAV",
  webp: "WEBP",
  youtube: "YouTube",
};

function slugToTitle(slug: string): string {
  return slug
    .split("-")
    .map((part) => {
      if (WORD_REPLACEMENTS[part]) return WORD_REPLACEMENTS[part];
      if (/^\d/.test(part)) return part.toUpperCase();
      return part.charAt(0).toUpperCase() + part.slice(1);
    })
    .join(" ");
}

function normalizeTitle(title: string, fallbackSlug: string): string {
  let normalized = title.trim();
  normalized = normalized.replace(/\s+\|\s+.*$/, "");
  normalized = normalized.replace(/\s+-\s+VCM Suite$/, "");
  normalized = normalized.replace(/\s+-\s+VCM$/, "");
  normalized = normalized.replace(/^Free\s+/i, "");
  normalized = normalized.trim();

  if (!normalized) return slugToTitle(fallbackSlug);
  return normalized;
}

function extractMetadataField(source: string, field: "title" | "description"): string | null {
  const metadataBlockMatch = source.match(/export const metadata\s*:[^{=]+=\s*\{([\s\S]*?)\n\};/);
  if (!metadataBlockMatch) return null;

  const metadataBlock = metadataBlockMatch[1];
  const simpleMatch = metadataBlock.match(
    new RegExp(`${field}\\s*:\\s*["'\`]([^"'\`]+)["'\`]`)
  );
  if (simpleMatch?.[1]) return simpleMatch[1].trim();

  const multilineMatch = metadataBlock.match(
    new RegExp(`${field}\\s*:\\s*\\n\\s*["'\`]([^"'\`]+)["'\`]`)
  );
  return multilineMatch?.[1]?.trim() || null;
}

function inferCategory(slug: string, title: string, description: string): ToolCategory {
  const haystack = `${slug} ${title} ${description}`.toLowerCase();

  if (/(price|shopping|cart|business|profit|repair|shipping|loan|401k|sale-business|buylens)/.test(haystack)) {
    return "business";
  }
  if (/(calculator|calorie|treadmill|maintenance|deficit|bmi|steps|estimator)/.test(haystack)) {
    return "calculators";
  }
  if (/(pdf|zip|m4a|mp3|converter|convert|merge|split|file)/.test(haystack) && !/(image|webp|heic|gif)/.test(haystack)) {
    return "file";
  }
  if (/(image|thumbnail|instagram|tiktok|twitter|linkedin|logo|photo|gif|heic|webp|watermark|blur)/.test(haystack)) {
    return "image";
  }
  if (/(audio|vocal|music|producer|bpm|chord|midi|suno|motion|video assembler|music video)/.test(haystack)) {
    return "creator";
  }
  if (/(youtube|creator|resource box|emoji|gallery|make money|identity anchor)/.test(haystack)) {
    return "creator";
  }
  if (/(ai|prompt|analyzer|analysis|humanizer|transcript|pattern cloud)/.test(haystack)) {
    return "ai";
  }
  if (/(notepad|word counter|summarizer|text)/.test(haystack)) {
    return "writing";
  }
  return "utilities";
}

function inferTags(category: ToolCategory, slug: string): ToolTag[] {
  const tags = new Set<ToolTag>([category as ToolTag]);

  if (/(youtube|instagram|tiktok|twitter|linkedin|social)/.test(slug)) tags.add("social");
  if (/(image|thumbnail|logo|photo|gif|heic|webp|watermark|blur)/.test(slug)) tags.add("image");
  if (/(ai|humanizer|prompt|analyzer|transcript|pattern-cloud)/.test(slug)) tags.add("ai");
  if (/(pdf|zip|m4a|file)/.test(slug)) tags.add("file");
  if (/(calculator|calorie|loan|401k|estimator|shipping)/.test(slug)) tags.add("calculators");
  if (/(business|price|shopping|sale-business|buylens|p-and-l)/.test(slug)) tags.add("business");

  return Array.from(tags);
}

function inferIcon(category: ToolCategory, slug: string): string {
  if (slug.includes("youtube")) return "Youtube";
  if (slug.includes("instagram")) return "Instagram";
  if (slug.includes("twitter")) return "Twitter";
  if (slug.includes("linkedin")) return "Linkedin";
  if (/(audio|vocal|music|producer|bpm|chord|midi|suno)/.test(slug)) return "Music";
  if (/(video|motion)/.test(slug)) return "Video";
  if (/(image|thumbnail|logo|photo|gif|heic|webp|watermark|blur)/.test(slug)) return "FileImage";
  if (/(pdf|zip|file|merge|split|convert)/.test(slug)) return "FileText";
  if (/(loan|401k|calorie|estimator|shipping|price|p-and-l)/.test(slug)) return "Calculator";
  if (/(shopping|cart|sale-business|buylens)/.test(slug)) return "ShoppingBag";
  if (/(prompt|ai|analyzer|humanizer|transcript|pattern-cloud)/.test(slug)) return "Search";
  if (/(resource-box|gallery|identity-anchor)/.test(slug)) return "LayoutGrid";
  return "Star";
}

function inferIconBg(category: ToolCategory, slug: string): string {
  if (slug.includes("youtube")) return "bg-red-500";
  if (slug.includes("instagram")) return "bg-pink-500";
  if (slug.includes("twitter")) return "bg-sky-500";
  if (slug.includes("linkedin")) return "bg-blue-600";

  const byCategory: Record<ToolCategory, string> = {
    creator: "bg-amber-500",
    image: "bg-sky-500",
    video: "bg-rose-500",
    writing: "bg-violet-500",
    social: "bg-indigo-500",
    business: "bg-emerald-500",
    file: "bg-slate-500",
    calculators: "bg-orange-500",
    utilities: "bg-stone-500",
    ai: "bg-fuchsia-500",
  };

  return byCategory[category];
}

function inferEngineType(slug: string): EngineType {
  if (/(resizer)/.test(slug)) return "platform-resizer";
  if (/(compressor)/.test(slug)) return "image-compress";
  if (/(heic-to-jpg|webp-to-jpg)/.test(slug)) return "image-convert";
  if (/(pdf-editor|pdf-merger-free|pdf-merge-split)/.test(slug)) return "file-edit";
  if (/(zip)/.test(slug)) return "zip";
  if (/(calculator|calorie|loan|401k|estimator|shipping|p-and-l)/.test(slug)) return "calculator";
  if (/(analyzer|audit|pattern-cloud)/.test(slug)) return "ai-analysis";
  if (/(generator|humanizer|prompt|transcript)/.test(slug)) return "ai-generate";
  if (/(price-matcher)/.test(slug)) return "price-engine";
  return "standalone";
}

function inferInputType(slug: string): InputType {
  if (/(thumbnail|image|photo|gif|heic|webp|watermark|blur)/.test(slug)) return "image";
  if (/(audio|vocal|music|producer|bpm|chord|midi|video-assembler|video)/.test(slug)) return "file";
  if (/(price-matcher|buylens)/.test(slug)) return "url";
  if (/(calculator|calorie|loan|401k|estimator|shipping|p-and-l)/.test(slug)) return "number";
  if (/(notepad|summarizer|humanizer|keyword|name-combiner|emoji|affirmation|prompt)/.test(slug)) return "text";
  return "none";
}

function inferOutputType(slug: string): OutputType {
  if (/(compressor|converter|creator|merge|split|midi|zip|watermark|blur|assembler)/.test(slug)) return "download";
  if (/(analyzer|audit|matcher|pattern-cloud)/.test(slug)) return "analysis";
  if (/(gallery|box|cart|notepad|p-and-l|ideas)/.test(slug)) return "interactive";
  if (/(guide|transcript|affirmation|horoscope)/.test(slug)) return "display";
  return "interactive";
}

async function buildManifestEntry(slug: string, index: number): Promise<ManifestEntry> {
  const filePath = path.join(APP_TOOLS_DIR, slug, "page.tsx");
  const source = await fs.readFile(filePath, "utf8");
  const rawTitle = extractMetadataField(source, "title");
  const rawDescription = extractMetadataField(source, "description");

  const name = normalizeTitle(rawTitle || slugToTitle(slug), slug);
  const description = rawDescription || `Open the ${name} tool on VCM Suite.`;
  const category = inferCategory(slug, name, description);

  return {
    slug,
    name,
    description,
    category,
    tags: inferTags(category, slug),
    icon: inferIcon(category, slug),
    iconBg: inferIconBg(category, slug),
    priority: 1000 + index,
    engineType: inferEngineType(slug),
    inputType: inferInputType(slug),
    outputType: inferOutputType(slug),
  };
}

async function main() {
  const entries = await fs.readdir(APP_TOOLS_DIR, { withFileTypes: true });
  const slugs: string[] = [];

  for (const entry of entries) {
    if (!entry.isDirectory()) continue;
    const slug = entry.name;
    if (slug.startsWith("[") || EXCLUDED_SLUGS.has(slug)) continue;

    const pagePath = path.join(APP_TOOLS_DIR, slug, "page.tsx");
    try {
      await fs.access(pagePath);
      slugs.push(slug);
    } catch {
      // Ignore helper directories that are not direct routes.
    }
  }

  slugs.sort();

  const manifest = await Promise.all(slugs.map((slug, index) => buildManifestEntry(slug, index)));
  const fileContents = `// This file is auto-generated by scripts/generateToolRouteManifest.ts\n` +
    `export const generatedToolRouteManifest = ${JSON.stringify(manifest, null, 2)} as const;\n`;

  await fs.mkdir(path.dirname(OUTPUT_FILE), { recursive: true });
  await fs.writeFile(OUTPUT_FILE, fileContents, "utf8");

  console.log(`Generated tool route manifest with ${manifest.length} entries.`);
}

main().catch((error) => {
  console.error("Failed to generate tool route manifest:", error);
  process.exit(1);
});
