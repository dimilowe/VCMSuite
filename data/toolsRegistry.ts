import type { CloudId, EntitlementTier } from '@/lib/types/cloudEntitlements';

export type ToolCategory = 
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

export type ToolTag = 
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

export type EngineType =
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

export type InputType = "image" | "text" | "url" | "file" | "number" | "selection" | "none" | "multi";
export type OutputType = "image" | "text" | "file" | "download" | "analysis" | "display" | "interactive";
export type SearchIntent = "informational" | "action" | "transactional";

export interface Tool {
  id: string;
  name: string;
  slug: string;
  description: string;
  category: ToolCategory;
  cloud_ids: CloudId[];
  required_tier: EntitlementTier;
  tags: ToolTag[];
  icon: string;
  iconBg: string;
  priority: number;
  isNew?: boolean;
  isTrending?: boolean;
  isMBB?: boolean;
  engineType: EngineType;
  inputType: InputType;
  outputType: OutputType;
  relatedTools: string[];
  relatedArticles: string[];
  primaryKeyword?: string;
  secondaryKeywords?: string[];
  searchIntent?: SearchIntent;
  pillarSlug?: string;
  clusterSlug?: string;
  recommendedTools?: string[];
  recommendedArticles?: string[];
}

export const CATEGORY_INFO: Record<ToolCategory, { label: string; description: string; emoji: string }> = {
  creator: {
    label: "Creator Tools",
    description: "Essential tools for content creators and influencers",
    emoji: "⭐"
  },
  image: {
    label: "Image & Media Tools",
    description: "Edit, resize, compress, and convert images",
    emoji: "📸"
  },
  video: {
    label: "Video Tools",
    description: "Edit, crop, and optimize video content",
    emoji: "🎥"
  },
  writing: {
    label: "Writing & Text Tools",
    description: "Write, edit, and format text content",
    emoji: "📝"
  },
  social: {
    label: "Social Media Tools",
    description: "Optimize content for social platforms",
    emoji: "📱"
  },
  business: {
    label: "Business Tools",
    description: "Calculate ROI, pricing, and business metrics",
    emoji: "📊"
  },
  file: {
    label: "File Tools",
    description: "Convert and manage PDF and document files",
    emoji: "📂"
  },
  calculators: {
    label: "Calculators",
    description: "Financial, health, and utility calculators",
    emoji: "🔢"
  },
  utilities: {
    label: "Utilities",
    description: "Random generators, converters, and handy tools",
    emoji: "🧩"
  },
  ai: {
    label: "AI Tools",
    description: "AI-powered analysis and generation tools",
    emoji: "🔮"
  }
};

export const TAG_INFO: Record<ToolTag, { label: string; emoji: string }> = {
  trending: { label: "Trending", emoji: "✨" },
  new: { label: "New", emoji: "🆕" },
  creator: { label: "Creator Tools", emoji: "⭐" },
  image: { label: "Image Tools", emoji: "📸" },
  video: { label: "Video Tools", emoji: "🎥" },
  writing: { label: "Writing", emoji: "📝" },
  social: { label: "Social Media", emoji: "📱" },
  file: { label: "File Tools", emoji: "📂" },
  business: { label: "Business", emoji: "📊" },
  calculators: { label: "Calculators", emoji: "🔢" },
  utilities: { label: "Utilities", emoji: "🧩" },
  ai: { label: "AI Tools", emoji: "🔮" }
};

export const toolsRegistry: Tool[] = [
  {
    id: "youtube-thumbnail-resizer",
    name: "YouTube Thumbnail Resizer",
    slug: "youtube-thumbnail-resizer",
    description: "Resize any image to the perfect YouTube thumbnail size (1280×720)",
    category: "creator",
    cloud_ids: ["creation"],
    required_tier: "free",
    tags: ["creator", "social", "image", "trending"],
    icon: "Youtube",
    iconBg: "bg-red-500",
    priority: 100,
    isTrending: true,
    engineType: "platform-resizer",
    inputType: "image",
    outputType: "image",
    relatedTools: ["instagram-post-resizer", "tiktok-video-resizer", "ai-thumbnail-coach"],
    relatedArticles: ["youtube-thumbnail-size", "youtube-thumbnail-dimensions"]
  },
  {
    id: "ai-thumbnail-coach",
    name: "AI Thumbnail Coach",
    slug: "ai-thumbnail-coach",
    description: "Analyze and optimize your YouTube thumbnails with AI",
    category: "creator",
    cloud_ids: ["creation"],
    required_tier: "pro",
    tags: ["creator", "ai", "trending"],
    icon: "Youtube",
    iconBg: "bg-red-500",
    priority: 95,
    isTrending: true,
    engineType: "ai-analysis",
    inputType: "image",
    outputType: "analysis",
    relatedTools: ["youtube-thumbnail-resizer", "logo-generator"],
    relatedArticles: ["youtube-thumbnail-size"]
  },
  {
    id: "instagram-post-resizer",
    name: "Instagram Post Resizer",
    slug: "instagram-post-resizer",
    description: "Resize images to the perfect Instagram post size (1080×1080)",
    category: "creator",
    cloud_ids: ["creation"],
    required_tier: "free",
    tags: ["creator", "social", "image"],
    icon: "Instagram",
    iconBg: "bg-pink-500",
    priority: 90,
    engineType: "platform-resizer",
    inputType: "image",
    outputType: "image",
    relatedTools: ["instagram-story-resizer", "youtube-thumbnail-resizer", "twitter-header-resizer"],
    relatedArticles: ["instagram-post-dimensions-guide", "instagram-post-design-tips"],
    primaryKeyword: "instagram post size",
    secondaryKeywords: ["instagram image dimensions", "instagram photo size 2024", "1080x1080 resizer", "instagram square size"],
    searchIntent: "action",
    pillarSlug: "social-media-image-sizes",
    clusterSlug: "instagram-image-tools",
    recommendedTools: ["instagram-story-resizer", "image-compressor", "heic-to-jpg"],
    recommendedArticles: ["instagram-post-dimensions-guide", "instagram-post-design-tips"]
  },
  {
    id: "instagram-story-resizer",
    name: "Instagram Story Resizer",
    slug: "instagram-story-resizer",
    description: "Resize images to the perfect Instagram Story size (1080×1920)",
    category: "creator",
    cloud_ids: ["creation"],
    required_tier: "free",
    tags: ["creator", "social", "image"],
    icon: "Instagram",
    iconBg: "bg-gradient-to-r from-purple-500 to-pink-500",
    priority: 89,
    engineType: "platform-resizer",
    inputType: "image",
    outputType: "image",
    relatedTools: ["instagram-post-resizer", "tiktok-video-resizer"],
    relatedArticles: ["instagram-story-dimensions-guide", "instagram-story-design-tips"],
    primaryKeyword: "instagram story dimensions",
    searchIntent: "transactional",
    pillarSlug: "social-media-image-sizes"
  },
  {
    id: "tiktok-video-resizer",
    name: "TikTok Cover Resizer",
    slug: "tiktok-video-resizer",
    description: "Resize images to the perfect TikTok video cover size (1080×1920)",
    category: "creator",
    cloud_ids: ["creation"],
    required_tier: "free",
    tags: ["creator", "social", "image"],
    icon: "Video",
    iconBg: "bg-black",
    priority: 88,
    engineType: "platform-resizer",
    inputType: "image",
    outputType: "image",
    relatedTools: ["instagram-story-resizer", "youtube-thumbnail-resizer"],
    relatedArticles: ["tiktok-cover-dimensions-guide", "tiktok-cover-design-tips"],
    primaryKeyword: "tiktok video cover size",
    searchIntent: "transactional",
    pillarSlug: "social-media-image-sizes"
  },
  {
    id: "youtube-title-split-test",
    name: "YouTube Title Split-Test",
    slug: "youtube-title-split-test",
    description: "A/B test your YouTube video titles with auto-rotation and CTR tracking",
    category: "creator",
    cloud_ids: ["creation"],
    required_tier: "pro",
    tags: ["creator", "social"],
    icon: "RotateCcw",
    iconBg: "bg-red-500",
    priority: 85,
    engineType: "standalone",
    inputType: "text",
    outputType: "interactive",
    relatedTools: ["youtube-thumbnail-resizer", "ai-thumbnail-coach"],
    relatedArticles: []
  },
  {
    id: "emoji-combos",
    name: "Emoji Combos",
    slug: "emoji-combos",
    description: "Copy aesthetic emoji combinations for your social bios",
    category: "creator",
    cloud_ids: ["creation"],
    required_tier: "free",
    tags: ["creator", "social"],
    icon: "Smile",
    iconBg: "bg-yellow-400",
    priority: 80,
    engineType: "community",
    inputType: "selection",
    outputType: "text",
    relatedTools: ["resource-box", "name-combiner"],
    relatedArticles: []
  },
  {
    id: "photo-gallery-maker",
    name: "Photo Gallery Maker",
    slug: "photo-gallery-maker",
    description: "Create multi-photo gallery layouts with grid, masonry, or horizontal strip options",
    category: "creator",
    cloud_ids: ["creation"],
    required_tier: "free",
    tags: ["creator", "image"],
    icon: "LayoutGrid",
    iconBg: "bg-blue-400",
    priority: 78,
    engineType: "standalone",
    inputType: "image",
    outputType: "image",
    relatedTools: ["image-compressor", "instagram-post-resizer"],
    relatedArticles: []
  },
  {
    id: "horoscope-of-the-day",
    name: "Daily Horoscope",
    slug: "horoscope-of-the-day",
    description: "Get your personalized AI-powered daily horoscope reading",
    category: "creator",
    cloud_ids: ["creation"],
    required_tier: "pro",
    tags: ["creator", "ai"],
    icon: "Moon",
    iconBg: "bg-indigo-400",
    priority: 75,
    engineType: "ai-generate",
    inputType: "selection",
    outputType: "text",
    relatedTools: ["affirmation-about-self-love"],
    relatedArticles: []
  },
  {
    id: "name-combiner",
    name: "Name Combiner",
    slug: "name-combiner",
    description: "Combine 2-3 names into creative mashups for couples or groups",
    category: "creator",
    cloud_ids: ["creation"],
    required_tier: "free",
    tags: ["creator", "utilities"],
    icon: "Merge",
    iconBg: "bg-teal-400",
    priority: 70,
    engineType: "text-transform",
    inputType: "text",
    outputType: "text",
    relatedTools: ["emoji-combos"],
    relatedArticles: []
  },
  {
    id: "social-media-image-sizes",
    name: "Image Size Guide",
    slug: "social-media-image-sizes",
    description: "Complete guide to image dimensions for all social platforms",
    category: "creator",
    cloud_ids: ["creation"],
    required_tier: "free",
    tags: ["creator", "social", "image"],
    icon: "Ruler",
    iconBg: "bg-violet-500",
    priority: 65,
    engineType: "static",
    inputType: "none",
    outputType: "display",
    relatedTools: ["youtube-thumbnail-resizer", "instagram-post-resizer", "twitter-header-resizer"],
    relatedArticles: []
  },
  {
    id: "resource-box",
    name: "Resource Box",
    slug: "resource-box",
    description: "Create shareable link collections for your bio",
    category: "creator",
    cloud_ids: ["creation"],
    required_tier: "free",
    tags: ["creator", "social"],
    icon: "Box",
    iconBg: "bg-orange-600",
    priority: 60,
    engineType: "standalone",
    inputType: "multi",
    outputType: "interactive",
    relatedTools: ["emoji-combos"],
    relatedArticles: []
  },
  {
    id: "image-compressor",
    name: "Image Compressor",
    slug: "image-compressor",
    description: "Compress JPG, PNG, and WebP images with smart optimization",
    category: "image",
    cloud_ids: ["creation"],
    required_tier: "free",
    tags: ["image", "trending"],
    icon: "FileImage",
    iconBg: "bg-sky-500",
    priority: 90,
    isTrending: true,
    engineType: "image-compress",
    inputType: "image",
    outputType: "download",
    relatedTools: ["gif-compressor", "heic-to-jpg"],
    relatedArticles: []
  },
  {
    id: "heic-to-jpg",
    name: "HEIC to JPG Converter",
    slug: "heic-to-jpg",
    description: "Convert iPhone HEIC photos to JPG format online. Free, private, no upload.",
    category: "image",
    cloud_ids: ["creation"],
    required_tier: "free",
    tags: ["image", "file"],
    icon: "FileImage",
    iconBg: "bg-rose-500",
    priority: 85,
    engineType: "image-convert",
    inputType: "image",
    outputType: "download",
    relatedTools: ["image-compressor", "gif-maker"],
    relatedArticles: []
  },
  {
    id: "gif-compressor",
    name: "GIF Compressor",
    slug: "gif-compressor",
    description: "Compress GIF files to reduce size while maintaining quality",
    category: "image",
    cloud_ids: ["creation"],
    required_tier: "free",
    tags: ["image"],
    icon: "Zap",
    iconBg: "bg-yellow-500",
    priority: 80,
    engineType: "image-compress",
    inputType: "image",
    outputType: "download",
    relatedTools: ["image-compressor", "gif-maker"],
    relatedArticles: []
  },
  {
    id: "gif-maker",
    name: "GIF Maker",
    slug: "gif-maker",
    description: "Convert video or images to GIF directly in your browser",
    category: "image",
    cloud_ids: ["creation"],
    required_tier: "basic",
    tags: ["image", "video"],
    icon: "Film",
    iconBg: "bg-pink-600",
    priority: 78,
    engineType: "image-convert",
    inputType: "multi",
    outputType: "download",
    relatedTools: ["gif-compressor", "heic-to-jpg"],
    relatedArticles: []
  },
  {
    id: "twitter-header-resizer",
    name: "Twitter/X Header Resizer",
    slug: "twitter-header-resizer",
    description: "Resize images to the perfect Twitter/X header size (1500×500)",
    category: "social",
    cloud_ids: ["growth"],
    required_tier: "free",
    tags: ["social", "image"],
    icon: "Twitter",
    iconBg: "bg-sky-400",
    priority: 85,
    engineType: "platform-resizer",
    inputType: "image",
    outputType: "image",
    relatedTools: ["linkedin-banner-resizer", "youtube-thumbnail-resizer"],
    relatedArticles: ["twitter-header-size"]
  },
  {
    id: "linkedin-banner-resizer",
    name: "LinkedIn Banner Resizer",
    slug: "linkedin-banner-resizer",
    description: "Resize images to the perfect LinkedIn banner size (1584×396)",
    category: "social",
    cloud_ids: ["growth"],
    required_tier: "free",
    tags: ["social", "image"],
    icon: "Linkedin",
    iconBg: "bg-blue-600",
    priority: 80,
    engineType: "platform-resizer",
    inputType: "image",
    outputType: "image",
    relatedTools: ["twitter-header-resizer", "instagram-post-resizer"],
    relatedArticles: ["linkedin-banner-size"]
  },
  {
    id: "word-counter",
    name: "Word Counter",
    slug: "word-counter",
    description: "Count words, characters, sentences, and reading time",
    category: "writing",
    cloud_ids: ["writing"],
    required_tier: "free",
    tags: ["writing"],
    icon: "Type",
    iconBg: "bg-gray-500",
    priority: 85,
    engineType: "text-analysis",
    inputType: "text",
    outputType: "analysis",
    relatedTools: ["online-notepad", "summarizer"],
    relatedArticles: []
  },
  {
    id: "online-notepad",
    name: "Online Notepad",
    slug: "online-notepad",
    description: "Write notes online with auto-save and AI-powered writing tools",
    category: "writing",
    cloud_ids: ["writing"],
    required_tier: "free",
    tags: ["writing", "ai"],
    icon: "StickyNote",
    iconBg: "bg-amber-500",
    priority: 80,
    engineType: "standalone",
    inputType: "text",
    outputType: "text",
    relatedTools: ["word-counter", "summarizer"],
    relatedArticles: []
  },
  {
    id: "summarizer",
    name: "AI Summarizer",
    slug: "summarizer",
    description: "Summarize any text and extract key takeaways instantly",
    category: "writing",
    cloud_ids: ["writing"],
    required_tier: "pro",
    tags: ["writing", "ai"],
    icon: "ListCollapse",
    iconBg: "bg-slate-500",
    priority: 78,
    engineType: "ai-analysis",
    inputType: "text",
    outputType: "text",
    relatedTools: ["word-counter", "ai-humanizer-free"],
    relatedArticles: []
  },
  {
    id: "maker-quotes-generator",
    name: "Maker Quotes Generator",
    slug: "maker-quotes-generator",
    description: "Generate inspiring quotes for creators, builders, and entrepreneurs",
    category: "writing",
    cloud_ids: ["writing"],
    required_tier: "pro",
    tags: ["writing", "creator"],
    icon: "Sparkles",
    iconBg: "bg-amber-400",
    priority: 70,
    isMBB: true,
    engineType: "ai-generate",
    inputType: "selection",
    outputType: "text",
    relatedTools: ["affirmation-about-self-love", "horoscope-of-the-day"],
    relatedArticles: ["maker-quotes-generator"]
  },
  {
    id: "pdf-editor",
    name: "PDF Editor",
    slug: "pdf-editor",
    description: "Upload, rearrange, rotate, delete pages, and download your edited PDF",
    category: "file",
    cloud_ids: ["file"],
    required_tier: "free",
    tags: ["file"],
    icon: "FilePen",
    iconBg: "bg-red-500",
    priority: 90,
    engineType: "file-edit",
    inputType: "file",
    outputType: "download",
    relatedTools: ["image-compressor"],
    relatedArticles: []
  },
  {
    id: "calorie-counter-bmi",
    name: "BMI & Calorie Calculator",
    slug: "calorie-counter-bmi",
    description: "Combined BMI + daily calorie calculator with weight goal suggestions",
    category: "calculators",
    cloud_ids: ["intelligence"],
    required_tier: "free",
    tags: ["calculators", "trending"],
    icon: "Calculator",
    iconBg: "bg-green-500",
    priority: 90,
    isTrending: true,
    isMBB: true,
    engineType: "calculator",
    inputType: "number",
    outputType: "analysis",
    relatedTools: ["calorie-counter-free", "calorie-counter-maintenance", "calorie-counter-walking"],
    relatedArticles: ["calorie-counter-bmi"]
  },
  {
    id: "calorie-counter-free",
    name: "Free Calorie Counter",
    slug: "calorie-counter-free",
    description: "100% free online calorie calculator. Track daily food intake.",
    category: "calculators",
    cloud_ids: ["intelligence"],
    required_tier: "free",
    tags: ["calculators"],
    icon: "Calculator",
    iconBg: "bg-green-500",
    priority: 88,
    isMBB: true,
    engineType: "calculator",
    inputType: "number",
    outputType: "analysis",
    relatedTools: ["calorie-counter-bmi", "calorie-counter-best"],
    relatedArticles: ["calorie-counter-free"]
  },
  {
    id: "calorie-counter-walking",
    name: "Walking Calorie Calculator",
    slug: "calorie-counter-walking",
    description: "Calculate calories burned from walking based on duration, weight, and intensity",
    category: "calculators",
    cloud_ids: ["intelligence"],
    required_tier: "free",
    tags: ["calculators"],
    icon: "Footprints",
    iconBg: "bg-green-500",
    priority: 85,
    isMBB: true,
    engineType: "calculator",
    inputType: "number",
    outputType: "analysis",
    relatedTools: ["calorie-counter-steps", "calorie-counter-treadmill"],
    relatedArticles: ["calorie-counter-walking"]
  },
  {
    id: "calorie-counter-treadmill",
    name: "Treadmill Calorie Counter",
    slug: "calorie-counter-treadmill",
    description: "MET-based treadmill calorie calculator with speed, incline, and duration",
    category: "calculators",
    cloud_ids: ["intelligence"],
    required_tier: "free",
    tags: ["calculators"],
    icon: "Dumbbell",
    iconBg: "bg-green-500",
    priority: 84,
    isMBB: true,
    engineType: "calculator",
    inputType: "number",
    outputType: "analysis",
    relatedTools: ["calorie-counter-walking", "calorie-counter-steps"],
    relatedArticles: ["calorie-counter-treadmill"]
  },
  {
    id: "calorie-counter-steps",
    name: "Steps to Calories Calculator",
    slug: "calorie-counter-steps",
    description: "Convert steps walked into estimated calories burned",
    category: "calculators",
    cloud_ids: ["intelligence"],
    required_tier: "free",
    tags: ["calculators"],
    icon: "Footprints",
    iconBg: "bg-green-500",
    priority: 82,
    isMBB: true,
    engineType: "calculator",
    inputType: "number",
    outputType: "analysis",
    relatedTools: ["calorie-counter-walking", "calorie-counter-treadmill"],
    relatedArticles: ["calorie-counter-steps"]
  },
  {
    id: "calorie-counter-maintenance",
    name: "Maintenance Calories Calculator",
    slug: "calorie-counter-maintenance",
    description: "Calculate your TDEE and maintenance calories using Mifflin-St Jeor formula",
    category: "calculators",
    cloud_ids: ["intelligence"],
    required_tier: "free",
    tags: ["calculators"],
    icon: "Calculator",
    iconBg: "bg-green-500",
    priority: 80,
    isMBB: true,
    engineType: "calculator",
    inputType: "number",
    outputType: "analysis",
    relatedTools: ["calorie-counter-bmi", "calorie-counter-free"],
    relatedArticles: ["calorie-counter-maintenance"]
  },
  {
    id: "calorie-counter-best",
    name: "Best Calorie Counter",
    slug: "calorie-counter-best",
    description: "Daily intake vs target calculator with comparison of top calorie counters",
    category: "calculators",
    cloud_ids: ["intelligence"],
    required_tier: "free",
    tags: ["calculators"],
    icon: "Calculator",
    iconBg: "bg-green-500",
    priority: 78,
    isMBB: true,
    engineType: "calculator",
    inputType: "number",
    outputType: "analysis",
    relatedTools: ["calorie-counter-free", "calorie-counter-bmi"],
    relatedArticles: ["calorie-counter-best"]
  },
  {
    id: "401k-retirement-calculator",
    name: "401k Retirement Estimator",
    slug: "401k-retirement-calculator",
    description: "Project 401k balance at retirement with year-by-year projection",
    category: "calculators",
    cloud_ids: ["intelligence"],
    required_tier: "free",
    tags: ["calculators", "business"],
    icon: "PiggyBank",
    iconBg: "bg-blue-500",
    priority: 75,
    isMBB: true,
    engineType: "calculator",
    inputType: "number",
    outputType: "analysis",
    relatedTools: ["loan-estimator-home"],
    relatedArticles: ["401k-retirement-calculator"]
  },
  {
    id: "loan-estimator-home",
    name: "Home Loan Estimator",
    slug: "loan-estimator-home",
    description: "Calculate monthly mortgage payments, total interest, and home loan costs",
    category: "calculators",
    cloud_ids: ["intelligence"],
    required_tier: "free",
    tags: ["calculators", "business"],
    icon: "Home",
    iconBg: "bg-blue-500",
    priority: 72,
    isMBB: true,
    engineType: "calculator",
    inputType: "number",
    outputType: "analysis",
    relatedTools: ["401k-retirement-calculator"],
    relatedArticles: ["loan-estimator-home"]
  },
  {
    id: "ups-shipping-cost",
    name: "UPS Shipping Estimator",
    slug: "ups-shipping-cost",
    description: "Calculate estimated UPS shipping costs based on weight, dimensions, and distance",
    category: "calculators",
    cloud_ids: ["intelligence"],
    required_tier: "free",
    tags: ["calculators", "business"],
    icon: "Package",
    iconBg: "bg-amber-600",
    priority: 70,
    isMBB: true,
    engineType: "calculator",
    inputType: "number",
    outputType: "analysis",
    relatedTools: ["estimator-for-car-repair"],
    relatedArticles: ["ups-shipping-cost"]
  },
  {
    id: "estimator-for-car-repair",
    name: "Car Repair Estimator",
    slug: "estimator-for-car-repair",
    description: "Calculate car repair costs based on repair type, severity, and location",
    category: "calculators",
    cloud_ids: ["intelligence"],
    required_tier: "free",
    tags: ["calculators"],
    icon: "Car",
    iconBg: "bg-gray-600",
    priority: 68,
    isMBB: true,
    engineType: "calculator",
    inputType: "selection",
    outputType: "analysis",
    relatedTools: ["ups-shipping-cost"],
    relatedArticles: ["estimator-for-car-repair"]
  },
  {
    id: "visualization",
    name: "Visualization Tool",
    slug: "visualization",
    description: "Turn text into flowcharts, diagrams, and visual maps",
    category: "utilities",
    cloud_ids: ["creation"],
    required_tier: "pro",
    tags: ["utilities", "ai"],
    icon: "Workflow",
    iconBg: "bg-cyan-600",
    priority: 80,
    engineType: "ai-generate",
    inputType: "text",
    outputType: "display",
    relatedTools: ["summarizer"],
    relatedArticles: []
  },
  {
    id: "weather-prediction",
    name: "Weather Prediction",
    slug: "weather-prediction",
    description: "Instant weather forecast with current conditions and 7-day prediction",
    category: "utilities",
    cloud_ids: ["creation"],
    required_tier: "free",
    tags: ["utilities"],
    icon: "CloudSun",
    iconBg: "bg-sky-400",
    priority: 75,
    isMBB: true,
    engineType: "standalone",
    inputType: "text",
    outputType: "display",
    relatedTools: ["prediction-center"],
    relatedArticles: ["weather-prediction"]
  },
  {
    id: "prediction-center",
    name: "Prediction Center",
    slug: "prediction-center",
    description: "Submit predictions about future events and vote YES or NO",
    category: "utilities",
    cloud_ids: ["creation"],
    required_tier: "free",
    tags: ["utilities"],
    icon: "Vote",
    iconBg: "bg-fuchsia-500",
    priority: 70,
    engineType: "community",
    inputType: "text",
    outputType: "interactive",
    relatedTools: ["weather-prediction"],
    relatedArticles: []
  },
  {
    id: "calorie-deficit-calculator",
    name: "Calorie Deficit Calculator",
    slug: "calorie-deficit-calculator",
    description: "Snap your food + Health app screenshot to see today's calorie balance",
    category: "ai",
    cloud_ids: ["intelligence"],
    required_tier: "pro",
    tags: ["ai", "trending", "new"],
    icon: "Flame",
    iconBg: "bg-green-500",
    priority: 95,
    isTrending: true,
    isNew: true,
    engineType: "ai-analysis",
    inputType: "image",
    outputType: "analysis",
    relatedTools: ["calorie-counter-bmi", "calorie-counter-free"],
    relatedArticles: ["best-free-calorie-counters", "calorie-counter-mistakes"],
    primaryKeyword: "calorie deficit calculator",
    searchIntent: "transactional",
    pillarSlug: "health-fitness-calculators"
  },
  {
    id: "outfit-ideas",
    name: "Outfit Ideas Generator",
    slug: "outfit-ideas",
    description: "Upload outfit photos and find similar items to shop with AI",
    category: "ai",
    cloud_ids: ["intelligence"],
    required_tier: "pro",
    tags: ["ai", "new"],
    icon: "ShoppingBag",
    iconBg: "bg-pink-500",
    priority: 90,
    isNew: true,
    engineType: "ai-analysis",
    inputType: "image",
    outputType: "display",
    relatedTools: ["logo-generator"],
    relatedArticles: []
  },
  {
    id: "logo-generator",
    name: "Logo Generator",
    slug: "logo-generator",
    description: "Create AI-powered logos for your brand in seconds",
    category: "ai",
    cloud_ids: ["intelligence"],
    required_tier: "pro",
    tags: ["ai", "creator"],
    icon: "Palette",
    iconBg: "bg-pink-500",
    priority: 88,
    engineType: "ai-generate",
    inputType: "text",
    outputType: "image",
    relatedTools: ["ai-thumbnail-coach", "producer-tag-generator"],
    relatedArticles: []
  },
  {
    id: "ai-humanizer-free",
    name: "AI Humanizer Free",
    slug: "ai-humanizer-free",
    description: "Detect AI-written content and humanize it to sound natural",
    category: "ai",
    cloud_ids: ["intelligence"],
    required_tier: "pro",
    tags: ["ai", "writing"],
    icon: "Palette",
    iconBg: "bg-indigo-500",
    priority: 85,
    engineType: "ai-analysis",
    inputType: "text",
    outputType: "text",
    relatedTools: ["summarizer", "word-counter"],
    relatedArticles: []
  },
  {
    id: "keyword-finder",
    name: "Keyword Finder",
    slug: "keyword-finder",
    description: "Find low-competition SEO keywords for your content",
    category: "ai",
    cloud_ids: ["intelligence"],
    required_tier: "pro",
    tags: ["ai", "business"],
    icon: "Search",
    iconBg: "bg-blue-500",
    priority: 82,
    engineType: "ai-analysis",
    inputType: "text",
    outputType: "analysis",
    relatedTools: ["reach-grabber-tool", "internal-link-seo-audit"],
    relatedArticles: []
  },
  {
    id: "reach-grabber-tool",
    name: "Reach Grabber Tool",
    slug: "reach-grabber-tool",
    description: "AI-powered SEO optimizer for your blog posts and articles",
    category: "ai",
    cloud_ids: ["intelligence"],
    required_tier: "pro",
    tags: ["ai", "business"],
    icon: "Crosshair",
    iconBg: "bg-red-400",
    priority: 80,
    engineType: "ai-analysis",
    inputType: "text",
    outputType: "analysis",
    relatedTools: ["keyword-finder", "ad-copy-analyzer"],
    relatedArticles: []
  },
  {
    id: "ad-copy-analyzer",
    name: "Ad Copy Analyzer",
    slug: "ad-copy-analyzer",
    description: "Analyze any ad copy and get scores, insights, and improved versions",
    category: "ai",
    cloud_ids: ["intelligence"],
    required_tier: "pro",
    tags: ["ai", "business"],
    icon: "FileBarChart",
    iconBg: "bg-sky-600",
    priority: 78,
    engineType: "ai-analysis",
    inputType: "text",
    outputType: "analysis",
    relatedTools: ["reach-grabber-tool", "keyword-finder"],
    relatedArticles: []
  },
  {
    id: "internal-link-seo-audit",
    name: "Internal Link Audit",
    slug: "internal-link-seo-audit",
    description: "Find orphan pages and weak internal links to improve your SEO",
    category: "ai",
    cloud_ids: ["intelligence"],
    required_tier: "pro",
    tags: ["ai", "business"],
    icon: "Network",
    iconBg: "bg-lime-500",
    priority: 75,
    engineType: "ai-analysis",
    inputType: "url",
    outputType: "analysis",
    relatedTools: ["keyword-finder", "reach-grabber-tool"],
    relatedArticles: []
  },
  {
    id: "producer-tag-generator",
    name: "Producer Tag Generator",
    slug: "producer-tag-generator",
    description: "Create custom AI voice tags for your beats and instrumentals",
    category: "ai",
    cloud_ids: ["intelligence"],
    required_tier: "pro",
    tags: ["ai", "creator"],
    icon: "Mic",
    iconBg: "bg-purple-600",
    priority: 70,
    engineType: "ai-generate",
    inputType: "text",
    outputType: "download",
    relatedTools: ["logo-generator"],
    relatedArticles: []
  },
  {
    id: "affirmation-about-self-love",
    name: "Self-Love Affirmations",
    slug: "affirmation-about-self-love",
    description: "Daily AI-generated affirmations for self-love and confidence",
    category: "ai",
    cloud_ids: ["intelligence"],
    required_tier: "pro",
    tags: ["ai"],
    icon: "HeartHandshake",
    iconBg: "bg-rose-400",
    priority: 65,
    engineType: "ai-generate",
    inputType: "selection",
    outputType: "text",
    relatedTools: ["horoscope-of-the-day", "maker-quotes-generator"],
    relatedArticles: ["affirmation-about-self-love"]
  },
  {
    id: "universal-shopping-cart",
    name: "Universal Shopping Cart",
    slug: "universal-shopping-cart",
    description: "Save products from any website into one cart with notes, tags, and price-at-save-time",
    category: "utilities",
    cloud_ids: ["creation"],
    required_tier: "free",
    tags: ["utilities", "new"],
    icon: "ShoppingCart",
    iconBg: "bg-emerald-500",
    priority: 85,
    isNew: true,
    engineType: "standalone",
    inputType: "url",
    outputType: "interactive",
    relatedTools: ["resource-box", "outfit-ideas"],
    relatedArticles: []
  },
  {
    id: "sale-business-by-owner",
    name: "FSBO Business Sale Toolkit",
    slug: "sale-business-by-owner",
    description: "Free toolkit to sell your business without a broker — valuation calculator, listing generator, buyer vetting scripts, NDA template, and deal structuring",
    category: "business",
    cloud_ids: ["ecommerce"],
    required_tier: "free",
    tags: ["business", "calculators", "new"],
    icon: "Handshake",
    iconBg: "bg-blue-600",
    priority: 82,
    isNew: true,
    engineType: "standalone",
    inputType: "multi",
    outputType: "interactive",
    relatedTools: ["401k-retirement-calculator", "loan-estimator-home"],
    relatedArticles: [],
    primaryKeyword: "sale business by owner",
    secondaryKeywords: ["sell business by owner", "fsbo business", "sell small business without broker", "how to sell a business without a broker"],
    searchIntent: "action"
  },
  {
    id: "p-and-l-report",
    name: "Monthly P&L Report Builder",
    slug: "p-and-l-report",
    description: "Create a monthly profit and loss report in minutes. Build revenue, expenses, COGS, add-backs (SDE), and export CSV/TXT. Free, no login.",
    category: "business",
    cloud_ids: ["ecommerce"],
    required_tier: "free",
    tags: ["business", "calculators", "new"],
    icon: "fileSpreadsheet",
    iconBg: "bg-emerald-600",
    priority: 83,
    isNew: true,
    engineType: "standalone",
    inputType: "multi",
    outputType: "interactive",
    relatedTools: ["sale-business-by-owner", "401k-retirement-calculator"],
    relatedArticles: [],
    primaryKeyword: "p&l report",
    secondaryKeywords: ["p&l management", "profit and loss statement", "monthly p&l report", "p&l template", "p&l calculator", "income statement generator"],
    searchIntent: "action"
  },
  {
    id: "image-to-prompt",
    name: "Image to Prompt Generator",
    slug: "image-to-prompt",
    description: "Upload any image and get 5 AI-generated prompt variants to recreate it. Layout preservation, style shifts, negative prompts, and composition breakdown.",
    category: "ai",
    cloud_ids: ["intelligence"],
    required_tier: "pro",
    tags: ["ai", "image", "creator", "new"],
    icon: "sparkles",
    iconBg: "bg-purple-600",
    priority: 92,
    isNew: true,
    isTrending: true,
    engineType: "ai-generate",
    inputType: "image",
    outputType: "text",
    relatedTools: ["ai-thumbnail-coach", "ai-youtube-thumbnail-generator", "webp-to-jpg"],
    relatedArticles: [],
    primaryKeyword: "image to prompt",
    secondaryKeywords: ["image prompt generator", "reverse image prompt", "describe image for ai", "recreate image prompt", "prompt from image", "midjourney prompt generator", "stable diffusion prompt"],
    searchIntent: "action"
  },
  {
    id: "clip-radar",
    name: "ClipRadar",
    slug: "clip-radar",
    description: "Paste a YouTube URL and find the best moments for clips. Get ranked highlight timestamps, auto clip windows, and export markers for editing.",
    category: "creator",
    cloud_ids: ["creation"],
    required_tier: "free",
    tags: ["creator", "video", "new"],
    icon: "video",
    iconBg: "bg-orange-500",
    priority: 88,
    isNew: true,
    engineType: "standalone",
    inputType: "url",
    outputType: "interactive",
    relatedTools: ["youtube-thumbnail-resizer", "ai-thumbnail-coach"],
    relatedArticles: [],
    primaryKeyword: "youtube clip finder",
    secondaryKeywords: ["gaming clip finder", "clip marker", "youtube transcript clip detector", "highlight timestamps", "best moments finder", "clip timestamps generator", "premiere marker export", "davinci resolve markers", "youtube shorts clip ideas"],
    searchIntent: "action"
  },
  {
    id: "business-idea-evaluator",
    name: "Business Idea Evaluator",
    slug: "business-idea-evaluator",
    description: "A deterministic pre-commitment filter that detects high-probability failure modes in business ideas. RED / YELLOW / GREEN verdicts. No coaching. No suggestions.",
    category: "business",
    cloud_ids: ["ecommerce"],
    required_tier: "free",
    tags: ["business", "new"],
    icon: "Shield",
    iconBg: "bg-zinc-700",
    priority: 84,
    isNew: true,
    engineType: "standalone",
    inputType: "multi",
    outputType: "analysis",
    relatedTools: ["sale-business-by-owner", "p-and-l-report"],
    relatedArticles: [],
    primaryKeyword: "business idea evaluator",
    secondaryKeywords: ["business idea validator", "startup idea evaluator", "idea risk assessment", "validate idea before committing", "pre-commitment filter", "decision quality", "commitment filter"],
    searchIntent: "action"
  },
  {
    id: "brand-access",
    name: "Brand Access",
    slug: "brand-access",
    description: "Curated contact paths for brands, agencies, and opportunities — for deal-ready creators.",
    category: "business",
    cloud_ids: ["ecommerce"],
    required_tier: "free",
    tags: ["business", "creator", "new"],
    icon: "Building2",
    iconBg: "bg-orange-500",
    priority: 85,
    isNew: true,
    engineType: "standalone",
    inputType: "selection",
    outputType: "interactive",
    relatedTools: ["business-idea-evaluator", "sale-business-by-owner"],
    relatedArticles: [],
    primaryKeyword: "brand contact page finder",
    secondaryKeywords: ["influencer outreach", "brand partnerships contacts", "PR contact page", "affiliate program contact", "sponsorship inquiry page", "brand deals", "creator partnerships"],
    searchIntent: "action"
  },
  {
    id: "beat-tag-generator",
    name: "Producer Tag Generator",
    slug: "beat-tag-generator",
    description: "Generate custom producer tags for your music. Add professional vocal tags to your beats with multiple voice options and customizable settings.",
    category: "creator",
    cloud_ids: ["music"],
    required_tier: "free",
    tags: ["creator", "new"],
    icon: "Music",
    iconBg: "bg-purple-600",
    priority: 81,
    isNew: true,
    engineType: "ai-generate",
    inputType: "none",
    outputType: "interactive",
    relatedTools: ["producer-tag-generator", "vocal-doubler"],
    relatedArticles: [],
    primaryKeyword: "beat tag generator",
    secondaryKeywords: ["producer tag generator", "custom producer tag", "beat tag maker", "producer tag voice"],
    searchIntent: "action"
  },
  {
    id: "identity-anchor-generator",
    name: "Identity Anchor Generator",
    slug: "identity-anchor-generator",
    description: "Generate consistent character identity anchors for visual workflows, including concept, front, profile, and action references.",
    category: "creator",
    cloud_ids: ["creation"],
    required_tier: "free",
    tags: ["creator", "ai", "new"],
    icon: "LayoutGrid",
    iconBg: "bg-amber-500",
    priority: 82,
    isNew: true,
    engineType: "ai-generate",
    inputType: "image",
    outputType: "interactive",
    relatedTools: ["vcm-motion-compiler", "ai-youtube-thumbnail-generator"],
    relatedArticles: [],
    primaryKeyword: "identity anchor generator",
    secondaryKeywords: ["character anchor generator", "consistent character reference", "character reference pack", "visual identity anchor"],
    searchIntent: "action"
  },
  {
    id: "music-video-parser",
    name: "Music Video Parser",
    slug: "music-video-parser",
    description: "Upload a music video and generate a storyboard/template pack with detected shots, timestamps, frames, and reusable edit metadata.",
    category: "creator",
    cloud_ids: ["video"],
    required_tier: "free",
    tags: ["creator", "video", "new"],
    icon: "Music",
    iconBg: "bg-amber-500",
    priority: 83,
    isNew: true,
    engineType: "standalone",
    inputType: "file",
    outputType: "interactive",
    relatedTools: ["video-assembler", "vcm-motion-compiler"],
    relatedArticles: [],
    primaryKeyword: "music video parser",
    secondaryKeywords: ["video storyboard extractor", "music video template pack", "shot detector", "video frame parser"],
    searchIntent: "action"
  },
  {
    id: "vcm-motion-compiler",
    name: "VCM Motion Compiler",
    slug: "vcm-motion-compiler",
    description: "Compile visual beats and character packs into motion-ready video outputs with validation and downloadable render packets.",
    category: "creator",
    cloud_ids: ["video"],
    required_tier: "free",
    tags: ["creator", "video", "new"],
    icon: "Video",
    iconBg: "bg-amber-500",
    priority: 87,
    isNew: true,
    engineType: "standalone",
    inputType: "none",
    outputType: "interactive",
    relatedTools: ["identity-anchor-generator", "video-assembler"],
    relatedArticles: [],
    primaryKeyword: "motion compiler",
    secondaryKeywords: ["video motion compiler", "render packet generator", "visual beat compiler", "character motion workflow"],
    searchIntent: "action"
  },
  {
    id: "vertical-blur-fill",
    name: "Vertical Blur Fill",
    slug: "vertical-blur-fill",
    description: "Convert horizontal or square videos into vertical format with blurred background fill and downloadable MP4 output.",
    category: "video",
    cloud_ids: ["video"],
    required_tier: "free",
    tags: ["video", "new"],
    icon: "FileImage",
    iconBg: "bg-sky-500",
    priority: 89,
    isNew: true,
    engineType: "standalone",
    inputType: "file",
    outputType: "download",
    relatedTools: ["video-assembler", "vcm-motion-compiler"],
    relatedArticles: [],
    primaryKeyword: "vertical blur fill",
    secondaryKeywords: ["vertical video converter", "blur background video", "shorts video formatter", "reels video converter"],
    searchIntent: "action"
  },
  {
    id: "video-assembler",
    name: "Video Assembler",
    slug: "video-assembler",
    description: "Assemble parsed video packs into rendered MP4 outputs using reusable shot metadata and template assets.",
    category: "creator",
    cloud_ids: ["video"],
    required_tier: "free",
    tags: ["creator", "video", "new"],
    icon: "Video",
    iconBg: "bg-amber-500",
    priority: 90,
    isNew: true,
    engineType: "standalone",
    inputType: "file",
    outputType: "download",
    relatedTools: ["music-video-parser", "vcm-motion-compiler"],
    relatedArticles: [],
    primaryKeyword: "video assembler",
    secondaryKeywords: ["template video assembler", "shot pack renderer", "video render assembler", "music video assembler"],
    searchIntent: "action"
  },
  {
    id: "combine-images",
    name: "Combine Images",
    slug: "combine-images",
    description: "Combine two to ten images horizontally or vertically with custom spacing and background color.",
    category: "image",
    cloud_ids: ["creation"],
    required_tier: "free",
    tags: ["image", "utilities", "new"],
    icon: "Images",
    iconBg: "bg-purple-600",
    priority: 52,
    isNew: true,
    engineType: "standalone",
    inputType: "multi",
    outputType: "image",
    relatedTools: ["add-image-overlay", "split-image", "resize-image"],
    relatedArticles: [],
    primaryKeyword: "combine images online",
    secondaryKeywords: ["image combiner", "put images side by side", "merge photos"],
    searchIntent: "action"
  },
  {
    id: "add-image-overlay",
    name: "Add Image Overlay",
    slug: "add-image-overlay",
    description: "Place one image over another with adjustable scale and opacity using private browser processing.",
    category: "image",
    cloud_ids: ["creation"],
    required_tier: "free",
    tags: ["image", "utilities", "new"],
    icon: "Layers2",
    iconBg: "bg-pink-600",
    priority: 51,
    isNew: true,
    engineType: "standalone",
    inputType: "multi",
    outputType: "image",
    relatedTools: ["combine-images", "split-image", "watermark-creator-free"],
    relatedArticles: [],
    primaryKeyword: "add image overlay",
    secondaryKeywords: ["overlay images online", "put image over image", "photo overlay"],
    searchIntent: "action"
  },
  {
    id: "split-image",
    name: "Split Image",
    slug: "split-image",
    description: "Split an image into a configurable row-and-column grid and download PNG tiles individually or as ZIP.",
    category: "image",
    cloud_ids: ["creation"],
    required_tier: "free",
    tags: ["image", "utilities", "new"],
    icon: "Grid2X2",
    iconBg: "bg-indigo-600",
    priority: 50,
    isNew: true,
    engineType: "standalone",
    inputType: "image",
    outputType: "download",
    relatedTools: ["combine-images", "add-image-overlay", "crop-image"],
    relatedArticles: [],
    primaryKeyword: "split image online",
    secondaryKeywords: ["image splitter", "split photo into grid", "instagram grid splitter"],
    searchIntent: "action"
  },
  {
    id: "create-blank-pdf",
    name: "Create Blank PDF",
    slug: "create-blank-pdf",
    description: "Generate a blank multi-page Letter or A4 PDF in portrait or landscape directly in your browser.",
    category: "file",
    cloud_ids: ["creation"],
    required_tier: "free",
    tags: ["file", "utilities", "new"],
    icon: "FilePlus",
    iconBg: "bg-red-300",
    priority: 55,
    isNew: true,
    engineType: "standalone",
    inputType: "number",
    outputType: "file",
    relatedTools: ["add-pages-to-pdf", "jpg-to-pdf", "png-to-pdf"],
    relatedArticles: [],
    primaryKeyword: "create blank pdf",
    secondaryKeywords: ["blank pdf generator", "create pdf online", "empty pdf"],
    searchIntent: "action"
  },
  {
    id: "jpg-to-pdf",
    name: "JPG to PDF Converter",
    slug: "jpg-to-pdf",
    description: "Convert a JPG or JPEG image to a centered Letter or A4 PDF with configurable margins.",
    category: "file",
    cloud_ids: ["creation"],
    required_tier: "free",
    tags: ["file", "image", "new"],
    icon: "FileImage",
    iconBg: "bg-red-500",
    priority: 54,
    isNew: true,
    engineType: "standalone",
    inputType: "image",
    outputType: "file",
    relatedTools: ["png-to-pdf", "create-blank-pdf", "pdf-merge-split"],
    relatedArticles: [],
    primaryKeyword: "jpg to pdf converter",
    secondaryKeywords: ["jpeg to pdf", "convert jpg to pdf", "image to pdf"],
    searchIntent: "action"
  },
  {
    id: "png-to-pdf",
    name: "PNG to PDF Converter",
    slug: "png-to-pdf",
    description: "Convert a PNG image to a standard PDF page while retaining proportions and transparency.",
    category: "file",
    cloud_ids: ["creation"],
    required_tier: "free",
    tags: ["file", "image", "new"],
    icon: "FileImage",
    iconBg: "bg-red-400",
    priority: 53,
    isNew: true,
    engineType: "standalone",
    inputType: "image",
    outputType: "file",
    relatedTools: ["jpg-to-pdf", "create-blank-pdf", "pdf-merge-split"],
    relatedArticles: [],
    primaryKeyword: "png to pdf converter",
    secondaryKeywords: ["convert png to pdf", "png image to pdf", "image to pdf"],
    searchIntent: "action"
  },
  {
    id: "watermark-pdf",
    name: "Watermark PDF",
    slug: "watermark-pdf",
    description: "Add diagonal text watermarks to every PDF page with custom color and opacity in your browser.",
    category: "file",
    cloud_ids: ["creation"],
    required_tier: "free",
    tags: ["file", "utilities", "new"],
    icon: "Stamp",
    iconBg: "bg-red-600",
    priority: 58,
    isNew: true,
    engineType: "standalone",
    inputType: "file",
    outputType: "file",
    relatedTools: ["add-text-to-pdf", "add-pages-to-pdf", "rotate-pdf"],
    relatedArticles: [],
    primaryKeyword: "watermark pdf online",
    secondaryKeywords: ["add watermark to pdf", "pdf watermark tool"],
    searchIntent: "action"
  },
  {
    id: "add-text-to-pdf",
    name: "Add Text to PDF",
    slug: "add-text-to-pdf",
    description: "Add repeated text to the top or bottom of every PDF page with custom position, size, and color.",
    category: "file",
    cloud_ids: ["creation"],
    required_tier: "free",
    tags: ["file", "utilities", "new"],
    icon: "TextCursorInput",
    iconBg: "bg-red-500",
    priority: 57,
    isNew: true,
    engineType: "standalone",
    inputType: "file",
    outputType: "file",
    relatedTools: ["watermark-pdf", "add-pages-to-pdf", "pdf-editor"],
    relatedArticles: [],
    primaryKeyword: "add text to pdf",
    secondaryKeywords: ["write on pdf online", "pdf text tool"],
    searchIntent: "action"
  },
  {
    id: "add-pages-to-pdf",
    name: "Add Blank Pages to PDF",
    slug: "add-pages-to-pdf",
    description: "Append up to 100 blank Letter or A4 pages to an existing PDF without uploading the document.",
    category: "file",
    cloud_ids: ["creation"],
    required_tier: "free",
    tags: ["file", "utilities", "new"],
    icon: "FilePlus2",
    iconBg: "bg-red-400",
    priority: 56,
    isNew: true,
    engineType: "standalone",
    inputType: "file",
    outputType: "file",
    relatedTools: ["rearrange-pdf-pages", "add-text-to-pdf", "watermark-pdf"],
    relatedArticles: [],
    primaryKeyword: "add pages to pdf",
    secondaryKeywords: ["add blank page to pdf", "append pages to pdf"],
    searchIntent: "action"
  },
  {
    id: "rotate-pdf",
    name: "Rotate PDF Pages",
    slug: "rotate-pdf",
    description: "Rotate all or selected PDF pages by 90, 180, or 270 degrees privately in your browser.",
    category: "file",
    cloud_ids: ["creation"],
    required_tier: "free",
    tags: ["file", "utilities", "new"],
    icon: "RotateCw",
    iconBg: "bg-red-600",
    priority: 61,
    isNew: true,
    engineType: "standalone",
    inputType: "file",
    outputType: "file",
    relatedTools: ["delete-pdf-pages", "rearrange-pdf-pages", "pdf-merge-split"],
    relatedArticles: [],
    primaryKeyword: "rotate pdf online",
    secondaryKeywords: ["rotate pdf pages", "turn pdf pages", "pdf rotation tool"],
    searchIntent: "action"
  },
  {
    id: "delete-pdf-pages",
    name: "Delete PDF Pages",
    slug: "delete-pdf-pages",
    description: "Remove individual pages or ranges from a PDF locally while retaining the rest of the document.",
    category: "file",
    cloud_ids: ["creation"],
    required_tier: "free",
    tags: ["file", "utilities", "new"],
    icon: "FileMinus2",
    iconBg: "bg-red-700",
    priority: 60,
    isNew: true,
    engineType: "standalone",
    inputType: "file",
    outputType: "file",
    relatedTools: ["rotate-pdf", "rearrange-pdf-pages", "pdf-merge-split"],
    relatedArticles: [],
    primaryKeyword: "delete pages from pdf",
    secondaryKeywords: ["remove pdf pages", "pdf page remover", "delete pdf page online"],
    searchIntent: "action"
  },
  {
    id: "rearrange-pdf-pages",
    name: "Rearrange PDF Pages",
    slug: "rearrange-pdf-pages",
    description: "Reorder every page in a PDF using an exact validated sequence without uploading the document.",
    category: "file",
    cloud_ids: ["creation"],
    required_tier: "free",
    tags: ["file", "utilities", "new"],
    icon: "ListOrdered",
    iconBg: "bg-red-500",
    priority: 59,
    isNew: true,
    engineType: "standalone",
    inputType: "file",
    outputType: "file",
    relatedTools: ["delete-pdf-pages", "rotate-pdf", "pdf-merge-split"],
    relatedArticles: [],
    primaryKeyword: "rearrange pdf pages",
    secondaryKeywords: ["reorder pdf pages", "organize pdf pages", "change pdf page order"],
    searchIntent: "action"
  },
  {
    id: "qr-code-generator",
    name: "QR Code Generator",
    slug: "qr-code-generator",
    description: "Create a high-resolution QR code from a URL or text with custom colors and private browser generation.",
    category: "utilities",
    cloud_ids: ["creation"],
    required_tier: "free",
    tags: ["utilities", "creator", "new"],
    icon: "QrCode",
    iconBg: "bg-slate-800",
    priority: 64,
    isNew: true,
    engineType: "standalone",
    inputType: "text",
    outputType: "image",
    relatedTools: ["unix-timestamp-converter", "lorem-ipsum-generator", "word-counter"],
    relatedArticles: [],
    primaryKeyword: "free qr code generator",
    secondaryKeywords: ["qr code maker", "create qr code", "qr code generator online"],
    searchIntent: "action"
  },
  {
    id: "lorem-ipsum-generator",
    name: "Lorem Ipsum Generator",
    slug: "lorem-ipsum-generator",
    description: "Generate configurable placeholder paragraphs with exact sentence and approximate word counts.",
    category: "writing",
    cloud_ids: ["creation"],
    required_tier: "free",
    tags: ["writing", "utilities", "new"],
    icon: "Pilcrow",
    iconBg: "bg-stone-600",
    priority: 63,
    isNew: true,
    engineType: "standalone",
    inputType: "number",
    outputType: "text",
    relatedTools: ["word-counter", "qr-code-generator", "unix-timestamp-converter"],
    relatedArticles: [],
    primaryKeyword: "lorem ipsum generator",
    secondaryKeywords: ["placeholder text generator", "dummy text generator"],
    searchIntent: "action"
  },
  {
    id: "unix-timestamp-converter",
    name: "Unix Timestamp Converter",
    slug: "unix-timestamp-converter",
    description: "Convert Unix seconds or milliseconds to readable dates and turn local dates back into epoch time.",
    category: "utilities",
    cloud_ids: ["creation"],
    required_tier: "free",
    tags: ["utilities", "new"],
    icon: "Clock3",
    iconBg: "bg-green-700",
    priority: 62,
    isNew: true,
    engineType: "standalone",
    inputType: "number",
    outputType: "display",
    relatedTools: ["qr-code-generator", "lorem-ipsum-generator", "word-counter"],
    relatedArticles: [],
    primaryKeyword: "unix timestamp converter",
    secondaryKeywords: ["epoch converter", "unix time to date", "date to unix timestamp"],
    searchIntent: "action"
  },
  {
    id: "jpg-to-webp",
    name: "JPG to WEBP Converter",
    slug: "jpg-to-webp",
    description: "Convert JPG and JPEG photographs to WEBP with adjustable quality and private browser processing.",
    category: "image",
    cloud_ids: ["creation"],
    required_tier: "free",
    tags: ["image", "file", "new"],
    icon: "FileImage",
    iconBg: "bg-cyan-600",
    priority: 67,
    isNew: true,
    engineType: "standalone",
    inputType: "image",
    outputType: "image",
    relatedTools: ["webp-to-jpg", "webp-to-png", "png-to-webp"],
    relatedArticles: [],
    primaryKeyword: "jpg to webp converter",
    secondaryKeywords: ["convert jpg to webp", "jpeg to webp online"],
    searchIntent: "action"
  },
  {
    id: "webp-to-png",
    name: "WEBP to PNG Converter",
    slug: "webp-to-png",
    description: "Convert WEBP images to lossless PNG while preserving transparency and source dimensions.",
    category: "image",
    cloud_ids: ["creation"],
    required_tier: "free",
    tags: ["image", "file", "new"],
    icon: "FileImage",
    iconBg: "bg-violet-600",
    priority: 66,
    isNew: true,
    engineType: "standalone",
    inputType: "image",
    outputType: "image",
    relatedTools: ["webp-to-jpg", "jpg-to-webp", "png-to-webp"],
    relatedArticles: [],
    primaryKeyword: "webp to png converter",
    secondaryKeywords: ["convert webp to png", "webp png converter", "webp to png online"],
    searchIntent: "action"
  },
  {
    id: "crop-image",
    name: "Crop Image Online",
    slug: "crop-image",
    description: "Create a centered image crop with adjustable retained width and height and private PNG export.",
    category: "image",
    cloud_ids: ["creation"],
    required_tier: "free",
    tags: ["image", "utilities", "new"],
    icon: "Crop",
    iconBg: "bg-rose-600",
    priority: 65,
    isNew: true,
    engineType: "standalone",
    inputType: "image",
    outputType: "image",
    relatedTools: ["circle-crop-image", "resize-image", "add-image-border"],
    relatedArticles: [],
    primaryKeyword: "crop image online",
    secondaryKeywords: ["image cropper", "crop photo online", "center crop image"],
    searchIntent: "action"
  },
  {
    id: "jpg-to-png",
    name: "JPG to PNG Converter",
    slug: "jpg-to-png",
    description: "Convert JPG and JPEG images to lossless PNG locally while preserving the original pixel dimensions.",
    category: "image",
    cloud_ids: ["creation"],
    required_tier: "free",
    tags: ["image", "file", "new"],
    icon: "FileImage",
    iconBg: "bg-emerald-600",
    priority: 70,
    isNew: true,
    engineType: "standalone",
    inputType: "image",
    outputType: "image",
    relatedTools: ["png-to-jpg", "png-to-webp", "image-compressor"],
    relatedArticles: [],
    primaryKeyword: "jpg to png converter",
    secondaryKeywords: ["convert jpg to png", "jpeg to png online", "jpg png converter"],
    searchIntent: "action"
  },
  {
    id: "png-to-jpg",
    name: "PNG to JPG Converter",
    slug: "png-to-jpg",
    description: "Convert PNG to JPG with adjustable quality and a custom background for transparent pixels.",
    category: "image",
    cloud_ids: ["creation"],
    required_tier: "free",
    tags: ["image", "file", "new"],
    icon: "FileImage",
    iconBg: "bg-yellow-600",
    priority: 69,
    isNew: true,
    engineType: "standalone",
    inputType: "image",
    outputType: "image",
    relatedTools: ["jpg-to-png", "png-to-webp", "image-compressor"],
    relatedArticles: [],
    primaryKeyword: "png to jpg converter",
    secondaryKeywords: ["convert png to jpg", "png to jpeg online", "png jpg converter"],
    searchIntent: "action"
  },
  {
    id: "png-to-webp",
    name: "PNG to WEBP Converter",
    slug: "png-to-webp",
    description: "Convert PNG assets to WEBP with adjustable quality and preserved transparency in your browser.",
    category: "image",
    cloud_ids: ["creation"],
    required_tier: "free",
    tags: ["image", "file", "new"],
    icon: "FileImage",
    iconBg: "bg-blue-600",
    priority: 68,
    isNew: true,
    engineType: "standalone",
    inputType: "image",
    outputType: "image",
    relatedTools: ["png-to-jpg", "jpg-to-png", "webp-to-jpg"],
    relatedArticles: [],
    primaryKeyword: "png to webp converter",
    secondaryKeywords: ["convert png to webp", "png webp converter", "png to webp online"],
    searchIntent: "action"
  },
  {
    id: "pixelate-image",
    name: "Pixelate Image",
    slug: "pixelate-image",
    description: "Pixelate an image with an adjustable block size and export a full-resolution PNG privately in your browser.",
    category: "image",
    cloud_ids: ["creation"],
    required_tier: "free",
    tags: ["image", "utilities", "new"],
    icon: "Grid3X3",
    iconBg: "bg-fuchsia-600",
    priority: 73,
    isNew: true,
    engineType: "standalone",
    inputType: "image",
    outputType: "image",
    relatedTools: ["add-image-border", "resize-image", "grayscale-image"],
    relatedArticles: [],
    primaryKeyword: "pixelate image online",
    secondaryKeywords: ["image pixelator", "pixelate photo", "pixel art effect"],
    searchIntent: "action"
  },
  {
    id: "add-image-border",
    name: "Add Border to Image",
    slug: "add-image-border",
    description: "Add an adjustable solid-color border outside an image and export the result without uploading the photo.",
    category: "image",
    cloud_ids: ["creation"],
    required_tier: "free",
    tags: ["image", "utilities", "new"],
    icon: "Frame",
    iconBg: "bg-orange-600",
    priority: 72,
    isNew: true,
    engineType: "standalone",
    inputType: "image",
    outputType: "image",
    relatedTools: ["resize-image", "pixelate-image", "circle-crop-image"],
    relatedArticles: [],
    primaryKeyword: "add border to image",
    secondaryKeywords: ["photo border online", "image border maker", "add frame to photo"],
    searchIntent: "action"
  },
  {
    id: "resize-image",
    name: "Resize Image Online",
    slug: "resize-image",
    description: "Resize an image to exact pixel dimensions with optional aspect-ratio locking and private browser processing.",
    category: "image",
    cloud_ids: ["creation"],
    required_tier: "free",
    tags: ["image", "utilities", "new"],
    icon: "Scaling",
    iconBg: "bg-sky-600",
    priority: 71,
    isNew: true,
    engineType: "standalone",
    inputType: "image",
    outputType: "image",
    relatedTools: ["image-compressor", "add-image-border", "pixelate-image"],
    relatedArticles: [],
    primaryKeyword: "resize image online",
    secondaryKeywords: ["image resizer", "resize photo by pixels", "change image dimensions"],
    searchIntent: "action"
  },
  {
    id: "flip-image",
    name: "Flip Image",
    slug: "flip-image",
    description: "Flip an image horizontally in your browser while retaining its original pixel dimensions and privacy.",
    category: "image",
    cloud_ids: ["creation"],
    required_tier: "free",
    tags: ["image", "utilities", "new"],
    icon: "FlipHorizontal",
    iconBg: "bg-indigo-500",
    priority: 76,
    isNew: true,
    engineType: "standalone",
    inputType: "image",
    outputType: "image",
    relatedTools: ["grayscale-image", "circle-crop-image", "image-compressor"],
    relatedArticles: [],
    primaryKeyword: "flip image online",
    secondaryKeywords: ["mirror image", "flip photo horizontally", "image flipper"],
    searchIntent: "action"
  },
  {
    id: "grayscale-image",
    name: "Grayscale Image Converter",
    slug: "grayscale-image",
    description: "Convert photos to full-resolution grayscale privately in your browser and download a clean PNG.",
    category: "image",
    cloud_ids: ["creation"],
    required_tier: "free",
    tags: ["image", "utilities", "new"],
    icon: "Contrast",
    iconBg: "bg-gray-700",
    priority: 75,
    isNew: true,
    engineType: "standalone",
    inputType: "image",
    outputType: "image",
    relatedTools: ["flip-image", "circle-crop-image", "image-compressor"],
    relatedArticles: [],
    primaryKeyword: "convert image to grayscale",
    secondaryKeywords: ["grayscale image", "black and white photo converter"],
    searchIntent: "action"
  },
  {
    id: "circle-crop-image",
    name: "Circle Crop Image",
    slug: "circle-crop-image",
    description: "Crop an image into a centered circle and download a transparent PNG without uploading the photo.",
    category: "image",
    cloud_ids: ["creation"],
    required_tier: "free",
    tags: ["image", "utilities", "new"],
    icon: "CircleDashed",
    iconBg: "bg-pink-500",
    priority: 74,
    isNew: true,
    engineType: "standalone",
    inputType: "image",
    outputType: "image",
    relatedTools: ["flip-image", "grayscale-image", "image-compressor"],
    relatedArticles: [],
    primaryKeyword: "circle crop image",
    secondaryKeywords: ["crop image into circle", "round image cropper", "circular profile picture"],
    searchIntent: "action"
  },
  {
    id: "csv-to-xml",
    name: "CSV to XML Converter",
    slug: "csv-to-xml",
    description: "Convert CSV records into formatted XML with custom root and row elements privately in your browser.",
    category: "file",
    cloud_ids: ["creation"],
    required_tier: "free",
    tags: ["file", "utilities", "new"],
    icon: "FileCode",
    iconBg: "bg-cyan-600",
    priority: 79,
    isNew: true,
    engineType: "standalone",
    inputType: "text",
    outputType: "file",
    relatedTools: ["xml-to-csv", "csv-to-json", "split-csv"],
    relatedArticles: [],
    primaryKeyword: "csv to xml converter",
    secondaryKeywords: ["convert csv to xml", "csv to xml online"],
    searchIntent: "action"
  },
  {
    id: "xml-to-csv",
    name: "XML to CSV Converter",
    slug: "xml-to-csv",
    description: "Convert repeated XML records and attributes into spreadsheet-ready CSV without uploading your data.",
    category: "file",
    cloud_ids: ["creation"],
    required_tier: "free",
    tags: ["file", "utilities", "new"],
    icon: "Table",
    iconBg: "bg-teal-600",
    priority: 78,
    isNew: true,
    engineType: "standalone",
    inputType: "text",
    outputType: "file",
    relatedTools: ["csv-to-xml", "xml-to-json", "split-csv"],
    relatedArticles: [],
    primaryKeyword: "xml to csv converter",
    secondaryKeywords: ["convert xml to csv", "xml to csv online"],
    searchIntent: "action"
  },
  {
    id: "split-csv",
    name: "Split CSV Online",
    slug: "split-csv",
    description: "Split large CSV data into smaller files by row count and download every part in one ZIP archive.",
    category: "file",
    cloud_ids: ["creation"],
    required_tier: "free",
    tags: ["file", "utilities", "new"],
    icon: "Scissors",
    iconBg: "bg-amber-600",
    priority: 77,
    isNew: true,
    engineType: "standalone",
    inputType: "text",
    outputType: "download",
    relatedTools: ["csv-to-json", "csv-to-xml", "xml-to-csv"],
    relatedArticles: [],
    primaryKeyword: "split csv online",
    secondaryKeywords: ["csv splitter", "split csv by rows", "split large csv"],
    searchIntent: "action"
  },
  {
    id: "csv-to-json",
    name: "CSV to JSON Converter",
    slug: "csv-to-json",
    description: "Convert CSV rows into clean, formatted JSON privately in your browser, including quoted fields and escaped commas.",
    category: "file",
    cloud_ids: ["creation"],
    required_tier: "free",
    tags: ["file", "utilities", "new"],
    icon: "FileJson",
    iconBg: "bg-emerald-500",
    priority: 82,
    isNew: true,
    engineType: "standalone",
    inputType: "text",
    outputType: "file",
    relatedTools: ["json-to-xml", "xml-to-json"],
    relatedArticles: [],
    primaryKeyword: "csv to json converter",
    secondaryKeywords: ["convert csv to json", "csv to json online", "csv json converter"],
    searchIntent: "action"
  },
  {
    id: "json-to-xml",
    name: "JSON to XML Converter",
    slug: "json-to-xml",
    description: "Convert JSON objects and arrays into formatted XML with a custom root element, entirely in your browser.",
    category: "file",
    cloud_ids: ["creation"],
    required_tier: "free",
    tags: ["file", "utilities", "new"],
    icon: "FileCode",
    iconBg: "bg-blue-500",
    priority: 81,
    isNew: true,
    engineType: "standalone",
    inputType: "text",
    outputType: "file",
    relatedTools: ["xml-to-json", "csv-to-json"],
    relatedArticles: [],
    primaryKeyword: "json to xml converter",
    secondaryKeywords: ["convert json to xml", "json to xml online", "json xml converter"],
    searchIntent: "action"
  },
  {
    id: "xml-to-json",
    name: "XML to JSON Converter",
    slug: "xml-to-json",
    description: "Convert XML elements and attributes into formatted JSON locally while preserving text values and document structure.",
    category: "file",
    cloud_ids: ["creation"],
    required_tier: "free",
    tags: ["file", "utilities", "new"],
    icon: "Braces",
    iconBg: "bg-violet-500",
    priority: 80,
    isNew: true,
    engineType: "standalone",
    inputType: "text",
    outputType: "file",
    relatedTools: ["json-to-xml", "csv-to-json"],
    relatedArticles: [],
    primaryKeyword: "xml to json converter",
    secondaryKeywords: ["convert xml to json", "xml to json online", "xml json converter"],
    searchIntent: "action"
  },
  {
    id: "csv-to-excel", name: "CSV to Excel Converter", slug: "csv-to-excel",
    description: "Convert CSV rows into a genuine XLSX workbook locally with a custom worksheet name.", category: "file",
    cloud_ids: ["creation"], required_tier: "free", tags: ["file", "utilities", "new"], icon: "FileSpreadsheet", iconBg: "bg-green-600", priority: 76, isNew: true,
    engineType: "standalone", inputType: "text", outputType: "file", relatedTools: ["excel-to-csv", "csv-to-xml", "csv-to-json"], relatedArticles: [],
    primaryKeyword: "csv to excel converter", secondaryKeywords: ["convert csv to xlsx", "csv to excel online"], searchIntent: "action"
  },
  {
    id: "excel-to-csv", name: "Excel to CSV Converter", slug: "excel-to-csv",
    description: "Select any worksheet in an XLSX or XLS workbook and export its displayed values as CSV.", category: "file",
    cloud_ids: ["creation"], required_tier: "free", tags: ["file", "utilities", "new"], icon: "Sheet", iconBg: "bg-emerald-600", priority: 75, isNew: true,
    engineType: "standalone", inputType: "file", outputType: "file", relatedTools: ["csv-to-excel", "excel-to-xml", "split-csv"], relatedArticles: [],
    primaryKeyword: "excel to csv converter", secondaryKeywords: ["xlsx to csv", "convert excel to csv"], searchIntent: "action"
  },
  {
    id: "excel-to-xml", name: "Excel to XML Converter", slug: "excel-to-xml",
    description: "Convert a selected Excel worksheet into structured XML rows privately in your browser.", category: "file",
    cloud_ids: ["creation"], required_tier: "free", tags: ["file", "utilities", "new"], icon: "FileCode", iconBg: "bg-lime-700", priority: 74, isNew: true,
    engineType: "standalone", inputType: "file", outputType: "file", relatedTools: ["xml-to-excel", "excel-to-csv", "xml-to-json"], relatedArticles: [],
    primaryKeyword: "excel to xml converter", secondaryKeywords: ["xlsx to xml", "convert excel to xml"], searchIntent: "action"
  },
  {
    id: "xml-to-excel", name: "XML to Excel Converter", slug: "xml-to-excel",
    description: "Convert repeated XML records into rows in a genuine XLSX workbook without uploading data.", category: "file",
    cloud_ids: ["creation"], required_tier: "free", tags: ["file", "utilities", "new"], icon: "TableProperties", iconBg: "bg-teal-700", priority: 73, isNew: true,
    engineType: "standalone", inputType: "text", outputType: "file", relatedTools: ["excel-to-xml", "xml-to-csv", "xml-to-json"], relatedArticles: [],
    primaryKeyword: "xml to excel converter", secondaryKeywords: ["xml to xlsx", "convert xml to excel"], searchIntent: "action"
  },
  {
    id: "annotate-pdf", name: "Annotate PDF", slug: "annotate-pdf", description: "Add translucent vector highlight notes to selected PDF pages at a custom position.", category: "file", cloud_ids: ["creation"], required_tier: "free", tags: ["file", "utilities", "new"], icon: "Highlighter", iconBg: "bg-yellow-600", priority: 63, isNew: true, engineType: "standalone", inputType: "file", outputType: "file", relatedTools: ["add-text-to-pdf", "add-image-to-pdf", "pdf-editor"], relatedArticles: [], primaryKeyword: "annotate pdf online", secondaryKeywords: ["add notes to pdf", "pdf highlighter"], searchIntent: "action"
  },
  {
    id: "pdf-to-jpg", name: "PDF to JPG Converter", slug: "pdf-to-jpg", description: "Render every PDF page as a high-resolution JPG and download numbered files in a ZIP.", category: "file", cloud_ids: ["creation"], required_tier: "free", tags: ["file", "image", "new"], icon: "Images", iconBg: "bg-orange-700", priority: 62, isNew: true, engineType: "standalone", inputType: "file", outputType: "download", relatedTools: ["pdf-to-png", "jpg-to-pdf", "pdf-to-text"], relatedArticles: [], primaryKeyword: "pdf to jpg converter", secondaryKeywords: ["convert pdf to jpeg", "pdf pages to jpg"], searchIntent: "action"
  },
  {
    id: "pdf-to-png", name: "PDF to PNG Converter", slug: "pdf-to-png", description: "Render every PDF page as a high-resolution lossless PNG and download a ZIP.", category: "file", cloud_ids: ["creation"], required_tier: "free", tags: ["file", "image", "new"], icon: "Images", iconBg: "bg-blue-700", priority: 61, isNew: true, engineType: "standalone", inputType: "file", outputType: "download", relatedTools: ["pdf-to-jpg", "png-to-pdf", "pdf-to-text"], relatedArticles: [], primaryKeyword: "pdf to png converter", secondaryKeywords: ["convert pdf to png", "pdf pages to images"], searchIntent: "action"
  },
  {
    id: "heic-to-pdf", name: "HEIC to PDF Converter", slug: "heic-to-pdf", description: "Convert a HEIC or HEIF photo into a proportional Letter-size PDF locally.", category: "file", cloud_ids: ["creation"], required_tier: "free", tags: ["file", "image", "new"], icon: "FileType", iconBg: "bg-sky-700", priority: 64, isNew: true, engineType: "standalone", inputType: "image", outputType: "file", relatedTools: ["heic-to-jpg", "heic-to-png", "jpg-to-pdf"], relatedArticles: [], primaryKeyword: "heic to pdf converter", secondaryKeywords: ["heif to pdf", "convert iphone photo to pdf"], searchIntent: "action"
  },
  {
    id: "webp-to-pdf", name: "WEBP to PDF Converter", slug: "webp-to-pdf", description: "Convert a WEBP still frame into a correctly proportioned one-page PDF.", category: "file", cloud_ids: ["creation"], required_tier: "free", tags: ["file", "image", "new"], icon: "FileType", iconBg: "bg-blue-700", priority: 68, isNew: true, engineType: "standalone", inputType: "image", outputType: "file", relatedTools: ["webp-to-png", "jpg-to-pdf", "png-to-pdf"], relatedArticles: [], primaryKeyword: "webp to pdf converter", secondaryKeywords: ["convert webp to pdf", "webp pdf"], searchIntent: "action"
  },
  {
    id: "gif-to-pdf", name: "GIF to PDF Converter", slug: "gif-to-pdf", description: "Extract the first GIF frame and embed it in a genuine one-page PDF.", category: "file", cloud_ids: ["creation"], required_tier: "free", tags: ["file", "image", "new"], icon: "FileType", iconBg: "bg-pink-700", priority: 67, isNew: true, engineType: "standalone", inputType: "image", outputType: "file", relatedTools: ["gif-to-png", "gif-to-jpg", "jpg-to-pdf"], relatedArticles: [], primaryKeyword: "gif to pdf converter", secondaryKeywords: ["convert gif to pdf", "gif frame pdf"], searchIntent: "action"
  },
  {
    id: "tiff-to-pdf", name: "TIFF to PDF Converter", slug: "tiff-to-pdf", description: "Convert the first TIFF image page into a proportional one-page PDF.", category: "file", cloud_ids: ["creation"], required_tier: "free", tags: ["file", "image", "new"], icon: "FileType", iconBg: "bg-stone-700", priority: 66, isNew: true, engineType: "standalone", inputType: "image", outputType: "file", relatedTools: ["tiff-to-png", "tiff-to-jpg", "pdf-to-text"], relatedArticles: [], primaryKeyword: "tiff to pdf converter", secondaryKeywords: ["tif to pdf", "convert tiff to pdf"], searchIntent: "action"
  },
  {
    id: "add-image-to-pdf", name: "Add Image to PDF", slug: "add-image-to-pdf", description: "Embed a JPG or PNG logo, stamp, or graphic at a chosen position on every PDF page.", category: "file", cloud_ids: ["creation"], required_tier: "free", tags: ["file", "image", "new"], icon: "ImagePlus", iconBg: "bg-red-600", priority: 65, isNew: true, engineType: "standalone", inputType: "multi", outputType: "file", relatedTools: ["add-text-to-pdf", "watermark-pdf", "pdf-editor"], relatedArticles: [], primaryKeyword: "add image to pdf", secondaryKeywords: ["insert image in pdf", "add logo to pdf"], searchIntent: "action"
  },
  {
    id: "pdf-to-text", name: "PDF to Text Converter", slug: "pdf-to-text", description: "Extract selectable text from every PDF page with page separators and TXT download.", category: "file", cloud_ids: ["creation"], required_tier: "free", tags: ["file", "utilities", "new"], icon: "FileText", iconBg: "bg-slate-700", priority: 70, isNew: true, engineType: "standalone", inputType: "file", outputType: "text", relatedTools: ["summarizer", "pdf-editor", "crop-pdf"], relatedArticles: [], primaryKeyword: "pdf to text converter", secondaryKeywords: ["extract text from pdf", "pdf text extractor"], searchIntent: "action"
  },
  {
    id: "crop-pdf", name: "Crop PDF Pages", slug: "crop-pdf", description: "Crop every PDF page with independent proportional margins while preserving vector content.", category: "file", cloud_ids: ["creation"], required_tier: "free", tags: ["file", "utilities", "new"], icon: "Crop", iconBg: "bg-red-700", priority: 69, isNew: true, engineType: "standalone", inputType: "file", outputType: "file", relatedTools: ["pdf-editor", "delete-pdf-pages", "rotate-pdf"], relatedArticles: [], primaryKeyword: "crop pdf online", secondaryKeywords: ["pdf cropper", "crop pdf pages"], searchIntent: "action"
  },
  {
    id: "chart-maker", name: "Chart Maker", slug: "chart-maker", description: "Create customizable bar and line charts from label-value data and export a high-resolution PNG.", category: "image", cloud_ids: ["creation"], required_tier: "free", tags: ["image", "business", "new"], icon: "ChartColumn", iconBg: "bg-blue-700", priority: 55, isNew: true, engineType: "standalone", inputType: "text", outputType: "image", relatedTools: ["text-image-generator", "combine-images", "resize-image"], relatedArticles: [], primaryKeyword: "chart maker online", secondaryKeywords: ["bar chart maker", "line chart generator"], searchIntent: "action"
  },
  {
    id: "collage-maker", name: "Photo Collage Maker", slug: "collage-maker", description: "Arrange up to nine images in an automatic square collage with custom gaps and background.", category: "image", cloud_ids: ["creation"], required_tier: "free", tags: ["image", "creator", "new"], icon: "LayoutGrid", iconBg: "bg-pink-600", priority: 54, isNew: true, engineType: "standalone", inputType: "multi", outputType: "image", relatedTools: ["combine-images", "add-image-overlay", "split-image"], relatedArticles: [], primaryKeyword: "photo collage maker", secondaryKeywords: ["collage maker online", "picture collage generator"], searchIntent: "action"
  },
  {
    id: "font-to-png", name: "Font to PNG Generator", slug: "font-to-png", description: "Upload a font, render custom specimen text, and download a private PNG preview.", category: "image", cloud_ids: ["creation"], required_tier: "free", tags: ["image", "creator", "new"], icon: "Type", iconBg: "bg-purple-700", priority: 53, isNew: true, engineType: "standalone", inputType: "file", outputType: "image", relatedTools: ["text-image-generator", "png-to-webp", "add-image-overlay"], relatedArticles: [], primaryKeyword: "font to png", secondaryKeywords: ["font preview generator", "ttf to png"], searchIntent: "action"
  },
  {
    id: "text-image-generator", name: "Text Image Generator", slug: "text-image-generator", description: "Turn styled multiline text into a customizable 1200×630 PNG image locally.", category: "image", cloud_ids: ["creation"], required_tier: "free", tags: ["image", "creator", "new"], icon: "Baseline", iconBg: "bg-indigo-700", priority: 52, isNew: true, engineType: "standalone", inputType: "text", outputType: "image", relatedTools: ["font-to-png", "chart-maker", "add-image-overlay"], relatedArticles: [], primaryKeyword: "text image generator", secondaryKeywords: ["text to png", "create image from text"], searchIntent: "action"
  },
  {
    id: "jpg-to-tiff", name: "JPG to TIFF Converter", slug: "jpg-to-tiff", description: "Convert JPG pixels into a lossless LZW-compressed TIFF for production workflows.", category: "image", cloud_ids: ["creation"], required_tier: "free", tags: ["image", "file", "new"], icon: "Scan", iconBg: "bg-stone-700", priority: 57, isNew: true, engineType: "standalone", inputType: "image", outputType: "image", relatedTools: ["tiff-to-jpg", "jpg-to-png", "image-metadata-viewer"], relatedArticles: [], primaryKeyword: "jpg to tiff converter", secondaryKeywords: ["jpeg to tiff", "convert jpg to tif"], searchIntent: "action"
  },
  {
    id: "png-to-tiff", name: "PNG to TIFF Converter", slug: "png-to-tiff", description: "Convert PNG graphics into lossless LZW-compressed TIFF images.", category: "image", cloud_ids: ["creation"], required_tier: "free", tags: ["image", "file", "new"], icon: "Scan", iconBg: "bg-neutral-700", priority: 56, isNew: true, engineType: "standalone", inputType: "image", outputType: "image", relatedTools: ["tiff-to-png", "png-to-jpg", "png-to-avif"], relatedArticles: [], primaryKeyword: "png to tiff converter", secondaryKeywords: ["png to tif", "convert png to tiff"], searchIntent: "action"
  },
  {
    id: "jpg-to-gif", name: "JPG to GIF Converter", slug: "jpg-to-gif", description: "Convert a JPG photo into a standards-compliant single-frame GIF.", category: "image", cloud_ids: ["creation"], required_tier: "free", tags: ["image", "file", "new"], icon: "FileImage", iconBg: "bg-pink-700", priority: 63, isNew: true, engineType: "standalone", inputType: "image", outputType: "image", relatedTools: ["gif-maker", "jpg-to-png", "jpg-to-webp"], relatedArticles: [], primaryKeyword: "jpg to gif converter", secondaryKeywords: ["jpeg to gif", "convert jpg to gif"], searchIntent: "action"
  },
  {
    id: "png-to-gif", name: "PNG to GIF Converter", slug: "png-to-gif", description: "Convert a PNG graphic into a palette-based single-frame GIF.", category: "image", cloud_ids: ["creation"], required_tier: "free", tags: ["image", "file", "new"], icon: "FileImage", iconBg: "bg-rose-700", priority: 62, isNew: true, engineType: "standalone", inputType: "image", outputType: "image", relatedTools: ["gif-maker", "png-to-webp", "png-to-jpg"], relatedArticles: [], primaryKeyword: "png to gif converter", secondaryKeywords: ["convert png to gif", "png gif converter"], searchIntent: "action"
  },
  {
    id: "webp-to-gif", name: "WEBP to GIF Converter", slug: "webp-to-gif", description: "Convert the first decoded WEBP frame into a compatible still GIF.", category: "image", cloud_ids: ["creation"], required_tier: "free", tags: ["image", "file", "new"], icon: "FileImage", iconBg: "bg-violet-700", priority: 61, isNew: true, engineType: "standalone", inputType: "image", outputType: "image", relatedTools: ["webp-to-png", "webp-to-jpg", "gif-maker"], relatedArticles: [], primaryKeyword: "webp to gif converter", secondaryKeywords: ["convert webp to gif", "webp gif converter"], searchIntent: "action"
  },
  {
    id: "gif-to-jpg", name: "GIF to JPG Converter", slug: "gif-to-jpg", description: "Extract the first GIF frame as a compact JPG with a white transparency background.", category: "image", cloud_ids: ["creation"], required_tier: "free", tags: ["image", "file", "new"], icon: "GalleryHorizontal", iconBg: "bg-orange-700", priority: 60, isNew: true, engineType: "standalone", inputType: "image", outputType: "image", relatedTools: ["gif-to-png", "gif-maker", "jpg-to-png"], relatedArticles: [], primaryKeyword: "gif to jpg converter", secondaryKeywords: ["gif to jpeg", "extract gif frame jpg"], searchIntent: "action"
  },
  {
    id: "gif-to-png", name: "GIF to PNG Converter", slug: "gif-to-png", description: "Extract the first frame of a GIF as a lossless PNG with supported transparency.", category: "image", cloud_ids: ["creation"], required_tier: "free", tags: ["image", "file", "new"], icon: "GalleryHorizontal", iconBg: "bg-yellow-700", priority: 59, isNew: true, engineType: "standalone", inputType: "image", outputType: "image", relatedTools: ["gif-to-jpg", "png-to-webp", "gif-maker"], relatedArticles: [], primaryKeyword: "gif to png converter", secondaryKeywords: ["extract gif frame png", "convert gif to png"], searchIntent: "action"
  },
  {
    id: "gif-to-avif", name: "GIF to AVIF Converter", slug: "gif-to-avif", description: "Extract the first GIF frame and encode it as a compact modern AVIF still image.", category: "image", cloud_ids: ["creation"], required_tier: "free", tags: ["image", "file", "new"], icon: "GalleryHorizontal", iconBg: "bg-sky-800", priority: 58, isNew: true, engineType: "standalone", inputType: "image", outputType: "image", relatedTools: ["gif-to-png", "webp-to-avif", "gif-maker"], relatedArticles: [], primaryKeyword: "gif to avif converter", secondaryKeywords: ["convert gif to avif", "gif frame to avif"], searchIntent: "action"
  },
  {
    id: "jpg-to-avif", name: "JPG to AVIF Converter", slug: "jpg-to-avif", description: "Convert JPG photos to compact AVIF images with adjustable quality.", category: "image", cloud_ids: ["creation"], required_tier: "free", tags: ["image", "file", "new"], icon: "Image", iconBg: "bg-cyan-700", priority: 68, isNew: true, engineType: "standalone", inputType: "image", outputType: "image", relatedTools: ["jpg-to-webp", "jpg-to-png", "image-compressor"], relatedArticles: [], primaryKeyword: "jpg to avif converter", secondaryKeywords: ["jpeg to avif", "convert jpg to avif"], searchIntent: "action"
  },
  {
    id: "png-to-avif", name: "PNG to AVIF Converter", slug: "png-to-avif", description: "Convert transparent PNG graphics to efficient AVIF images with quality control.", category: "image", cloud_ids: ["creation"], required_tier: "free", tags: ["image", "file", "new"], icon: "Image", iconBg: "bg-cyan-600", priority: 67, isNew: true, engineType: "standalone", inputType: "image", outputType: "image", relatedTools: ["png-to-webp", "png-to-jpg", "image-compressor"], relatedArticles: [], primaryKeyword: "png to avif converter", secondaryKeywords: ["convert png to avif", "transparent avif converter"], searchIntent: "action"
  },
  {
    id: "webp-to-avif", name: "WEBP to AVIF Converter", slug: "webp-to-avif", description: "Re-encode WEBP images as AVIF with adjustable quality and transparency support.", category: "image", cloud_ids: ["creation"], required_tier: "free", tags: ["image", "file", "new"], icon: "Image", iconBg: "bg-sky-700", priority: 66, isNew: true, engineType: "standalone", inputType: "image", outputType: "image", relatedTools: ["webp-to-png", "webp-to-jpg", "jpg-to-avif"], relatedArticles: [], primaryKeyword: "webp to avif converter", secondaryKeywords: ["convert webp to avif", "webp avif converter"], searchIntent: "action"
  },
  {
    id: "tiff-to-jpg", name: "TIFF to JPG Converter", slug: "tiff-to-jpg", description: "Convert the first page of a TIFF image into a compact, broadly supported JPG.", category: "image", cloud_ids: ["creation"], required_tier: "free", tags: ["image", "file", "new"], icon: "FileImage", iconBg: "bg-amber-700", priority: 65, isNew: true, engineType: "standalone", inputType: "image", outputType: "image", relatedTools: ["tiff-to-png", "jpg-to-png", "image-compressor"], relatedArticles: [], primaryKeyword: "tiff to jpg converter", secondaryKeywords: ["tif to jpg", "convert tiff to jpeg"], searchIntent: "action"
  },
  {
    id: "tiff-to-png", name: "TIFF to PNG Converter", slug: "tiff-to-png", description: "Convert the first TIFF page into a lossless PNG with supported transparency.", category: "image", cloud_ids: ["creation"], required_tier: "free", tags: ["image", "file", "new"], icon: "FileImage", iconBg: "bg-yellow-700", priority: 64, isNew: true, engineType: "standalone", inputType: "image", outputType: "image", relatedTools: ["tiff-to-jpg", "png-to-jpg", "svg-to-png"], relatedArticles: [], primaryKeyword: "tiff to png converter", secondaryKeywords: ["tif to png", "convert tiff to png"], searchIntent: "action"
  },
  {
    id: "heic-to-png", name: "HEIC to PNG Converter", slug: "heic-to-png",
    description: "Convert HEIC and HEIF photos into lossless PNG images locally in your browser.", category: "image",
    cloud_ids: ["creation"], required_tier: "free", tags: ["image", "file", "new"], icon: "Images", iconBg: "bg-blue-600", priority: 70, isNew: true,
    engineType: "standalone", inputType: "image", outputType: "image", relatedTools: ["heic-to-jpg", "png-to-jpg", "image-metadata-viewer"], relatedArticles: [],
    primaryKeyword: "heic to png converter", secondaryKeywords: ["convert heic to png", "heif to png"], searchIntent: "action"
  },
  {
    id: "svg-to-png", name: "SVG to PNG Converter", slug: "svg-to-png",
    description: "Rasterize an SVG vector graphic into a transparent lossless PNG without uploading the file.", category: "image",
    cloud_ids: ["creation"], required_tier: "free", tags: ["image", "file", "new"], icon: "Spline", iconBg: "bg-fuchsia-600", priority: 69, isNew: true,
    engineType: "standalone", inputType: "image", outputType: "image", relatedTools: ["png-to-webp", "png-to-jpg", "resize-image"], relatedArticles: [],
    primaryKeyword: "svg to png converter", secondaryKeywords: ["convert svg to png", "svg png converter"], searchIntent: "action"
  },
  {
    id: "excel-to-pdf", name: "Excel to PDF Converter", slug: "excel-to-pdf",
    description: "Render a selected XLSX or XLS worksheet into clean, paginated landscape PDF tables.", category: "file",
    cloud_ids: ["creation"], required_tier: "free", tags: ["file", "utilities", "new"], icon: "FileText", iconBg: "bg-red-600", priority: 71, isNew: true,
    engineType: "standalone", inputType: "file", outputType: "file", relatedTools: ["excel-to-csv", "excel-to-xml", "split-excel"], relatedArticles: [],
    primaryKeyword: "excel to pdf converter", secondaryKeywords: ["xlsx to pdf", "convert excel to pdf"], searchIntent: "action"
  },
  {
    id: "split-excel", name: "Split Excel Workbook", slug: "split-excel",
    description: "Split an XLSX or XLS workbook into one genuine XLSX file per worksheet and download a ZIP.", category: "file",
    cloud_ids: ["creation"], required_tier: "free", tags: ["file", "utilities", "new"], icon: "Files", iconBg: "bg-green-700", priority: 72, isNew: true,
    engineType: "standalone", inputType: "file", outputType: "download", relatedTools: ["excel-to-csv", "excel-to-xml", "split-csv"], relatedArticles: [],
    primaryKeyword: "split excel workbook", secondaryKeywords: ["split excel sheets", "separate excel worksheets", "excel splitter"], searchIntent: "action"
  },
  {
    id: "image-metadata-viewer",
    name: "Image Metadata Viewer",
    slug: "image-metadata-viewer",
    description: "Inspect image dimensions, file details, PNG properties, and available JPEG EXIF metadata locally.",
    category: "image", cloud_ids: ["creation"], required_tier: "free", tags: ["image", "utilities", "new"],
    icon: "Info", iconBg: "bg-sky-600", priority: 73, isNew: true, engineType: "standalone", inputType: "image", outputType: "analysis",
    relatedTools: ["sharpen-image", "jpg-to-png", "resize-image"], relatedArticles: [], primaryKeyword: "image metadata viewer",
    secondaryKeywords: ["exif viewer", "photo metadata reader", "check image metadata"], searchIntent: "action"
  },
  {
    id: "sharpen-image",
    name: "Sharpen Image",
    slug: "sharpen-image",
    description: "Sharpen soft images with adjustable edge enhancement and download a full-resolution PNG privately.",
    category: "image", cloud_ids: ["creation"], required_tier: "free", tags: ["image", "utilities", "new"],
    icon: "Sparkles", iconBg: "bg-indigo-600", priority: 72, isNew: true, engineType: "standalone", inputType: "image", outputType: "image",
    relatedTools: ["blur-image-background", "resize-image", "grayscale-image"], relatedArticles: [], primaryKeyword: "sharpen image online",
    secondaryKeywords: ["image sharpener", "sharpen blurry photo", "photo sharpening tool"], searchIntent: "action"
  },
  {
    id: "blur-image-background",
    name: "Blur Image Background",
    slug: "blur-image-background",
    description: "Create an adjustable blurred full-frame background behind a sharp centered copy of your image.",
    category: "image", cloud_ids: ["creation"], required_tier: "free", tags: ["image", "utilities", "new"],
    icon: "Blend", iconBg: "bg-purple-600", priority: 71, isNew: true, engineType: "standalone", inputType: "image", outputType: "image",
    relatedTools: ["sharpen-image", "add-image-overlay", "add-image-border"], relatedArticles: [], primaryKeyword: "blur image background",
    secondaryKeywords: ["blur photo background online", "blurred background maker", "image background blur"], searchIntent: "action"
  },
  {
    id: "profile-photo", name: "Profile Photo Maker", slug: "profile-photo", description: "Create a centered circular profile picture with transparent corners and download a PNG.", category: "image", cloud_ids: ["creation"], required_tier: "free", tags: ["image", "utilities", "new"], icon: "CircleUserRound", iconBg: "bg-cyan-700", priority: 60, isNew: true, engineType: "standalone", inputType: "image", outputType: "image", relatedTools: ["circle-crop-image", "resize-image"], relatedArticles: [], primaryKeyword: "profile photo maker", secondaryKeywords: ["profile picture maker", "round profile photo"], searchIntent: "action"
  },
  {
    id: "business-name-generator", name: "Business Name Generator", slug: "business-name-generator", description: "Generate ten clean business and brand name ideas from an industry or core concept.", category: "creator", cloud_ids: ["creation"], required_tier: "free", tags: ["creator", "writing", "new"], icon: "Building2", iconBg: "bg-blue-700", priority: 57, isNew: true, engineType: "standalone", inputType: "text", outputType: "text", relatedTools: ["business-slogan-generator", "logo-generator"], relatedArticles: [], primaryKeyword: "business name generator", secondaryKeywords: ["brand name generator", "company name ideas"], searchIntent: "action"
  },
  {
    id: "business-slogan-generator", name: "Business Slogan Generator", slug: "business-slogan-generator", description: "Generate concise slogan and tagline directions from an offer and target audience.", category: "creator", cloud_ids: ["creation"], required_tier: "free", tags: ["creator", "writing", "new"], icon: "Megaphone", iconBg: "bg-violet-700", priority: 56, isNew: true, engineType: "standalone", inputType: "text", outputType: "text", relatedTools: ["business-name-generator", "ad-copy-analyzer"], relatedArticles: [], primaryKeyword: "business slogan generator", secondaryKeywords: ["tagline generator", "slogan ideas"], searchIntent: "action"
  },
  {
    id: "blog-outline", name: "Blog Outline Generator", slug: "blog-outline", description: "Create an audience-aware article outline with title, sections, conclusion, and FAQ angle.", category: "creator", cloud_ids: ["creation"], required_tier: "free", tags: ["creator", "writing", "new"], icon: "ListTree", iconBg: "bg-emerald-700", priority: 55, isNew: true, engineType: "standalone", inputType: "text", outputType: "text", relatedTools: ["keyword-finder", "word-counter"], relatedArticles: [], primaryKeyword: "blog outline generator", secondaryKeywords: ["article outline generator", "blog post structure"], searchIntent: "action"
  },
  {
    id: "faq-generator", name: "FAQ Generator", slug: "faq-generator", description: "Generate six useful FAQ questions and editable answer drafts for a topic or service.", category: "creator", cloud_ids: ["creation"], required_tier: "free", tags: ["creator", "writing", "new"], icon: "MessagesSquare", iconBg: "bg-amber-700", priority: 54, isNew: true, engineType: "standalone", inputType: "text", outputType: "text", relatedTools: ["blog-outline", "summarizer"], relatedArticles: [], primaryKeyword: "faq generator", secondaryKeywords: ["frequently asked questions generator", "question answer generator"], searchIntent: "action"
  },
  {
    id: "meta-description-generator", name: "Meta Description Generator", slug: "meta-description-generator", description: "Create three accurate meta description drafts capped at 160 characters.", category: "utilities", cloud_ids: ["creation"], required_tier: "free", tags: ["utilities", "writing", "new"], icon: "TextQuote", iconBg: "bg-slate-700", priority: 53, isNew: true, engineType: "standalone", inputType: "text", outputType: "text", relatedTools: ["keyword-finder", "internal-link-seo-audit"], relatedArticles: [], primaryKeyword: "meta description generator", secondaryKeywords: ["seo description generator", "meta description ideas"], searchIntent: "action"
  },
  {
    id: "poll-generator", name: "Poll Generator", slug: "poll-generator", description: "Create four multiple-choice audience poll ideas around a topic.", category: "creator", cloud_ids: ["creation"], required_tier: "free", tags: ["creator", "writing", "new"], icon: "ListChecks", iconBg: "bg-cyan-700", priority: 52, isNew: true, engineType: "standalone", inputType: "text", outputType: "text", relatedTools: ["trivia-generator", "instagram-caption-generator"], relatedArticles: [], primaryKeyword: "poll generator", secondaryKeywords: ["poll question generator", "multiple choice poll ideas"], searchIntent: "action"
  },
  {
    id: "trivia-generator", name: "Trivia Question Generator", slug: "trivia-generator", description: "Generate six trivia question angles across easy, medium, hard, and tie-breaker levels.", category: "creator", cloud_ids: ["creation"], required_tier: "free", tags: ["creator", "writing", "new"], icon: "CircleHelp", iconBg: "bg-fuchsia-700", priority: 51, isNew: true, engineType: "standalone", inputType: "text", outputType: "text", relatedTools: ["poll-generator", "faq-generator"], relatedArticles: [], primaryKeyword: "trivia question generator", secondaryKeywords: ["quiz question generator", "trivia ideas"], searchIntent: "action"
  },
  {
    id: "instagram-caption-generator", name: "Instagram Caption Generator", slug: "instagram-caption-generator", description: "Generate five concise Instagram caption directions for a topic and audience.", category: "creator", cloud_ids: ["creation"], required_tier: "free", tags: ["creator", "writing", "new"], icon: "Instagram", iconBg: "bg-pink-700", priority: 50, isNew: true, engineType: "standalone", inputType: "text", outputType: "text", relatedTools: ["poll-generator", "social-media-image-sizes"], relatedArticles: [], primaryKeyword: "instagram caption generator", secondaryKeywords: ["caption ideas for instagram", "social caption generator"], searchIntent: "action"
  },
  {
    id: "title-rewriter", name: "Title Rewriter", slug: "title-rewriter", description: "Rewrite a working headline into six clear reader-focused title structures.", category: "utilities", cloud_ids: ["creation"], required_tier: "free", tags: ["utilities", "writing", "new"], icon: "Heading1", iconBg: "bg-green-700", priority: 49, isNew: true, engineType: "standalone", inputType: "text", outputType: "text", relatedTools: ["blog-outline", "meta-description-generator"], relatedArticles: [], primaryKeyword: "title rewriter", secondaryKeywords: ["headline rewriter", "rewrite article title"], searchIntent: "action"
  },
  {
    id: "facebook-ad-headlines", name: "Facebook Ad Headline Generator", slug: "facebook-ad-headlines", description: "Generate eight concise paid-social headline directions without unsupported claims.", category: "creator", cloud_ids: ["creation"], required_tier: "free", tags: ["creator", "writing", "new"], icon: "BadgePercent", iconBg: "bg-blue-700", priority: 48, isNew: true, engineType: "standalone", inputType: "text", outputType: "text", relatedTools: ["ad-copy-analyzer", "landing-page-copy"], relatedArticles: [], primaryKeyword: "facebook ad headline generator", secondaryKeywords: ["facebook ad headlines", "ad headline ideas"], searchIntent: "action"
  },
  {
    id: "instagram-story-ideas", name: "Instagram Story Ideas Generator", slug: "instagram-story-ideas", description: "Create eight interactive and educational Instagram Story prompts.", category: "creator", cloud_ids: ["creation"], required_tier: "free", tags: ["creator", "writing", "new"], icon: "PanelsTopLeft", iconBg: "bg-pink-700", priority: 47, isNew: true, engineType: "standalone", inputType: "text", outputType: "text", relatedTools: ["instagram-caption-generator", "social-media-image-sizes"], relatedArticles: [], primaryKeyword: "instagram story ideas generator", secondaryKeywords: ["instagram story ideas", "story prompt generator"], searchIntent: "action"
  },
  {
    id: "post-ideas", name: "Social Media Post Ideas Generator", slug: "post-ideas", description: "Turn one topic into ten varied social content prompts.", category: "creator", cloud_ids: ["creation"], required_tier: "free", tags: ["creator", "writing", "new"], icon: "Lightbulb", iconBg: "bg-amber-600", priority: 46, isNew: true, engineType: "standalone", inputType: "text", outputType: "text", relatedTools: ["instagram-story-ideas", "poll-generator"], relatedArticles: [], primaryKeyword: "social media post ideas generator", secondaryKeywords: ["content ideas generator", "post ideas"], searchIntent: "action"
  },
  {
    id: "real-estate-description", name: "Real Estate Description Generator", slug: "real-estate-description", description: "Create a responsible property-listing framework from verified details.", category: "creator", cloud_ids: ["creation"], required_tier: "free", tags: ["creator", "writing", "new"], icon: "House", iconBg: "bg-teal-700", priority: 45, isNew: true, engineType: "standalone", inputType: "text", outputType: "text", relatedTools: ["word-counter", "title-rewriter"], relatedArticles: [], primaryKeyword: "real estate description generator", secondaryKeywords: ["property listing description", "real estate listing copy"], searchIntent: "action"
  },
  {
    id: "landing-page-copy", name: "Landing Page Copy Generator", slug: "landing-page-copy", description: "Generate a landing-page framework with headline, benefits, CTA, and trust section.", category: "creator", cloud_ids: ["creation"], required_tier: "free", tags: ["creator", "writing", "new"], icon: "PanelsTopLeft", iconBg: "bg-orange-700", priority: 44, isNew: true, engineType: "standalone", inputType: "text", outputType: "text", relatedTools: ["facebook-ad-headlines", "meta-description-generator"], relatedArticles: [], primaryKeyword: "landing page copy generator", secondaryKeywords: ["landing page copywriting", "sales page copy generator"], searchIntent: "action"
  },
  {
    id: "cold-email-writer", name: "Cold Email Writer", slug: "cold-email-writer", description: "Create a concise outreach framework with required research and personalization placeholders.", category: "creator", cloud_ids: ["creation"], required_tier: "free", tags: ["creator", "writing", "new"], icon: "Mail", iconBg: "bg-sky-700", priority: 43, isNew: true, engineType: "standalone", inputType: "text", outputType: "text", relatedTools: ["landing-page-copy", "business-name-generator"], relatedArticles: [], primaryKeyword: "cold email writer", secondaryKeywords: ["cold email template generator", "outreach email writer"], searchIntent: "action"
  },
  {
    id: "content-planner", name: "Weekly Content Planner", slug: "content-planner", description: "Generate a balanced six-day editorial plan around one topic and audience.", category: "creator", cloud_ids: ["creation"], required_tier: "free", tags: ["creator", "writing", "new"], icon: "CalendarDays", iconBg: "bg-indigo-700", priority: 42, isNew: true, engineType: "standalone", inputType: "text", outputType: "text", relatedTools: ["post-ideas", "instagram-story-ideas"], relatedArticles: [], primaryKeyword: "content planner", secondaryKeywords: ["weekly content planner", "content calendar generator"], searchIntent: "action"
  },
  {
    id: "press-release-generator", name: "Press Release Generator", slug: "press-release-generator", description: "Create a factual news-release framework with quote and evidence placeholders.", category: "creator", cloud_ids: ["creation"], required_tier: "free", tags: ["creator", "writing", "new"], icon: "Newspaper", iconBg: "bg-slate-700", priority: 41, isNew: true, engineType: "standalone", inputType: "text", outputType: "text", relatedTools: ["title-rewriter", "word-counter"], relatedArticles: [], primaryKeyword: "press release generator", secondaryKeywords: ["news release template", "write press release"], searchIntent: "action"
  },
  {
    id: "business-plan-generator", name: "Business Plan Generator", slug: "business-plan-generator", description: "Generate a nine-section evidence-first business planning framework.", category: "creator", cloud_ids: ["creation"], required_tier: "free", tags: ["creator", "writing", "new"], icon: "BriefcaseBusiness", iconBg: "bg-emerald-800", priority: 40, isNew: true, engineType: "standalone", inputType: "text", outputType: "text", relatedTools: ["business-name-generator", "business-idea-evaluator"], relatedArticles: [], primaryKeyword: "business plan generator", secondaryKeywords: ["business plan template", "startup plan generator"], searchIntent: "action"
  },
  {
    id: "podcast-writer", name: "Podcast Script Writer", slug: "podcast-writer", description: "Plan an episode with a cold open, three segments, recap, and close.", category: "creator", cloud_ids: ["creation"], required_tier: "free", tags: ["creator", "writing", "new"], icon: "Podcast", iconBg: "bg-purple-700", priority: 39, isNew: true, engineType: "standalone", inputType: "text", outputType: "text", relatedTools: ["blog-outline", "word-counter"], relatedArticles: [], primaryKeyword: "podcast script writer", secondaryKeywords: ["podcast outline generator", "podcast episode script"], searchIntent: "action"
  },
  {
    id: "tiktok-script-writer", name: "TikTok Script Generator", slug: "tiktok-script-writer", description: "Create a timed 30-second vertical-video script framework.", category: "creator", cloud_ids: ["creation"], required_tier: "free", tags: ["creator", "writing", "video", "new"], icon: "Clapperboard", iconBg: "bg-zinc-800", priority: 38, isNew: true, engineType: "standalone", inputType: "text", outputType: "text", relatedTools: ["youtube-script-writer", "vertical-blur-fill"], relatedArticles: [], primaryKeyword: "tiktok script generator", secondaryKeywords: ["short video script writer", "30 second video script"], searchIntent: "action"
  },
  {
    id: "youtube-script-writer", name: "YouTube Script Writer", slug: "youtube-script-writer", description: "Create a complete long-form video outline with production notes.", category: "creator", cloud_ids: ["creation"], required_tier: "free", tags: ["creator", "writing", "video", "new"], icon: "Youtube", iconBg: "bg-red-700", priority: 37, isNew: true, engineType: "standalone", inputType: "text", outputType: "text", relatedTools: ["tiktok-script-writer", "youtube-thumbnail-analyzer"], relatedArticles: [], primaryKeyword: "youtube script writer", secondaryKeywords: ["youtube script generator", "video outline generator"], searchIntent: "action"
  },
  {
    id: "article-writer", name: "Article Writer", slug: "article-writer", description: "Generate an evidence-first article drafting and editorial framework.", category: "creator", cloud_ids: ["creation"], required_tier: "free", tags: ["creator", "writing", "new"], icon: "FilePenLine", iconBg: "bg-blue-800", priority: 36, isNew: true, engineType: "standalone", inputType: "text", outputType: "text", relatedTools: ["blog-outline", "word-counter"], relatedArticles: [], primaryKeyword: "article writer", secondaryKeywords: ["article draft generator", "article writing tool"], searchIntent: "action"
  },
  {
    id: "essay-writer", name: "Essay Outline Generator", slug: "essay-writer", description: "Plan a thesis, evidence sequence, counterargument, synthesis, and conclusion.", category: "creator", cloud_ids: ["creation"], required_tier: "free", tags: ["creator", "writing", "new"], icon: "GraduationCap", iconBg: "bg-violet-800", priority: 35, isNew: true, engineType: "standalone", inputType: "text", outputType: "text", relatedTools: ["article-writer", "word-counter"], relatedArticles: [], primaryKeyword: "essay outline generator", secondaryKeywords: ["essay planner", "essay structure generator"], searchIntent: "action"
  },
  {
    id: "story-generator", name: "Story Generator", slug: "story-generator", description: "Create a fiction plot and character framework from premise through ending.", category: "creator", cloud_ids: ["creation"], required_tier: "free", tags: ["creator", "writing", "new"], icon: "BookOpenText", iconBg: "bg-rose-800", priority: 34, isNew: true, engineType: "standalone", inputType: "text", outputType: "text", relatedTools: ["title-rewriter", "word-counter"], relatedArticles: [], primaryKeyword: "story generator", secondaryKeywords: ["fiction plot generator", "story idea planner"], searchIntent: "action"
  },
  {
    id: "linkedin-post-generator", name: "LinkedIn Post Generator", slug: "linkedin-post-generator", description: "Structure a professional post around real context, insight, and takeaways.", category: "creator", cloud_ids: ["creation"], required_tier: "free", tags: ["creator", "writing", "new"], icon: "Linkedin", iconBg: "bg-sky-800", priority: 33, isNew: true, engineType: "standalone", inputType: "text", outputType: "text", relatedTools: ["post-ideas", "poll-generator"], relatedArticles: [], primaryKeyword: "linkedin post generator", secondaryKeywords: ["linkedin content generator", "professional post writer"], searchIntent: "action"
  },
  {
    id: "ai-twitter-generator", name: "X / Twitter Post Generator", slug: "ai-twitter-generator", description: "Generate five concise social-post structures from one topic.", category: "creator", cloud_ids: ["creation"], required_tier: "free", tags: ["creator", "writing", "new"], icon: "MessageCircle", iconBg: "bg-neutral-800", priority: 32, isNew: true, engineType: "standalone", inputType: "text", outputType: "text", relatedTools: ["linkedin-post-generator", "title-rewriter"], relatedArticles: [], primaryKeyword: "twitter post generator", secondaryKeywords: ["x post generator", "tweet generator"], searchIntent: "action"
  },
  {
    id: "listicle-writer", name: "Listicle Writer", slug: "listicle-writer", description: "Create a purposeful nine-item list article framework.", category: "creator", cloud_ids: ["creation"], required_tier: "free", tags: ["creator", "writing", "new"], icon: "ListOrdered", iconBg: "bg-lime-800", priority: 31, isNew: true, engineType: "standalone", inputType: "text", outputType: "text", relatedTools: ["article-writer", "blog-outline"], relatedArticles: [], primaryKeyword: "listicle writer", secondaryKeywords: ["list article generator", "listicle outline"], searchIntent: "action"
  },
  {
    id: "content-brief-generator", name: "Content Brief Generator", slug: "content-brief-generator", description: "Generate an evidence-first editorial brief with intent and acceptance criteria.", category: "utilities", cloud_ids: ["creation"], required_tier: "free", tags: ["utilities", "writing", "new"], icon: "ClipboardList", iconBg: "bg-blue-700", priority: 30, isNew: true, engineType: "standalone", inputType: "text", outputType: "text", relatedTools: ["blog-outline", "keyword-finder"], relatedArticles: [], primaryKeyword: "content brief generator", secondaryKeywords: ["seo content brief", "editorial brief generator"], searchIntent: "action"
  },
  {
    id: "content-summarizer", name: "Content Summarizer", slug: "content-summarizer", description: "Create a local extractive summary using high-signal original sentences.", category: "utilities", cloud_ids: ["creation"], required_tier: "free", tags: ["utilities", "writing", "new"], icon: "Text", iconBg: "bg-teal-700", priority: 29, isNew: true, engineType: "standalone", inputType: "text", outputType: "text", relatedTools: ["shorten-content", "word-counter"], relatedArticles: [], primaryKeyword: "content summarizer", secondaryKeywords: ["text summarizer", "extractive summary tool"], searchIntent: "action"
  },
  {
    id: "shorten-content", name: "Shorten Content", slug: "shorten-content", description: "Retain higher-signal original sentences to shorten text to roughly 60 percent.", category: "utilities", cloud_ids: ["creation"], required_tier: "free", tags: ["utilities", "writing", "new"], icon: "Shrink", iconBg: "bg-cyan-800", priority: 28, isNew: true, engineType: "standalone", inputType: "text", outputType: "text", relatedTools: ["content-summarizer", "word-counter"], relatedArticles: [], primaryKeyword: "shorten content", secondaryKeywords: ["text shortener", "shorten paragraph"], searchIntent: "action"
  },
  {
    id: "grammar-fixer", name: "Basic Grammar Fixer", slug: "grammar-fixer", description: "Conservatively repair common spacing, duplication, and capitalization mistakes.", category: "utilities", cloud_ids: ["creation"], required_tier: "free", tags: ["utilities", "writing", "new"], icon: "SpellCheck2", iconBg: "bg-emerald-700", priority: 27, isNew: true, engineType: "standalone", inputType: "text", outputType: "text", relatedTools: ["word-counter", "shorten-content"], relatedArticles: [], primaryKeyword: "grammar fixer", secondaryKeywords: ["basic grammar checker", "fix text grammar"], searchIntent: "action"
  },
  {
    id: "tone-of-voice", name: "Tone of Voice Analyzer", slug: "tone-of-voice", description: "Measure sentiment, formality, directness, and sentence-length signals.", category: "utilities", cloud_ids: ["creation"], required_tier: "free", tags: ["utilities", "writing", "new"], icon: "AudioLines", iconBg: "bg-purple-700", priority: 26, isNew: true, engineType: "standalone", inputType: "text", outputType: "analysis", relatedTools: ["grammar-fixer", "word-counter"], relatedArticles: [], primaryKeyword: "tone of voice analyzer", secondaryKeywords: ["writing tone checker", "text tone analysis"], searchIntent: "action"
  },
  {
    id: "article-generator", name: "Article Generator", slug: "article-generator", description: "Generate a reader outcome, section plan, evidence needs, and research checklist.", category: "creator", cloud_ids: ["creation"], required_tier: "free", tags: ["creator", "writing", "new"], icon: "FilePlus2", iconBg: "bg-blue-700", priority: 25, isNew: true, engineType: "standalone", inputType: "text", outputType: "text", relatedTools: ["article-writer", "content-brief-generator"], relatedArticles: [], primaryKeyword: "article generator", secondaryKeywords: ["article planner", "article structure generator"], searchIntent: "action"
  },
  {
    id: "post-generator", name: "Social Post Generator", slug: "post-generator", description: "Generate five platform-neutral social post structures from one topic.", category: "creator", cloud_ids: ["creation"], required_tier: "free", tags: ["creator", "writing", "new"], icon: "MessagesSquare", iconBg: "bg-pink-700", priority: 24, isNew: true, engineType: "standalone", inputType: "text", outputType: "text", relatedTools: ["post-writer", "post-ideas"], relatedArticles: [], primaryKeyword: "social post generator", secondaryKeywords: ["post generator", "social media post maker"], searchIntent: "action"
  },
  {
    id: "post-writer", name: "Social Post Writer", slug: "post-writer", description: "Create one editable post framework with hook, body, proof, and close.", category: "creator", cloud_ids: ["creation"], required_tier: "free", tags: ["creator", "writing", "new"], icon: "SquarePen", iconBg: "bg-fuchsia-700", priority: 23, isNew: true, engineType: "standalone", inputType: "text", outputType: "text", relatedTools: ["post-generator", "tone-of-voice"], relatedArticles: [], primaryKeyword: "social post writer", secondaryKeywords: ["post writer", "social media post draft"], searchIntent: "action"
  },
  {
    id: "explain-like-five", name: "Explain Like I'm Five", slug: "explain-like-five", description: "Apply transparent vocabulary and punctuation simplifications locally.", category: "utilities", cloud_ids: ["creation"], required_tier: "free", tags: ["utilities", "writing", "new"], icon: "Baby", iconBg: "bg-yellow-700", priority: 22, isNew: true, engineType: "standalone", inputType: "text", outputType: "text", relatedTools: ["grammar-fixer", "shorten-content"], relatedArticles: [], primaryKeyword: "explain like im five", secondaryKeywords: ["plain language simplifier", "simplify explanation"], searchIntent: "action"
  },
  {
    id: "paragraph-completer", name: "Paragraph Completer", slug: "paragraph-completer", description: "Generate four context-aware paragraph ending directions locally.", category: "utilities", cloud_ids: ["creation"], required_tier: "free", tags: ["utilities", "writing", "new"], icon: "TextCursorInput", iconBg: "bg-teal-700", priority: 21, isNew: true, engineType: "standalone", inputType: "text", outputType: "text", relatedTools: ["article-writer", "grammar-fixer"], relatedArticles: [], primaryKeyword: "paragraph completer", secondaryKeywords: ["finish my paragraph", "paragraph ending generator"], searchIntent: "action"
  },
  {
    id: "zip", name: "Create ZIP File Online", slug: "zip", description: "Package multiple local files into one private ZIP archive in the browser.", category: "file", cloud_ids: ["creation"], required_tier: "free", tags: ["file", "utilities", "new"], icon: "FileArchive", iconBg: "bg-amber-700", priority: 20, isNew: true, engineType: "standalone", inputType: "file", outputType: "file", relatedTools: ["zip-file-creator", "zip-file-tools"], relatedArticles: [], primaryKeyword: "create zip file online", secondaryKeywords: ["zip files online", "make zip archive"], searchIntent: "action"
  },
  {
    id: "text-to-image", name: "Text to Image Converter", slug: "text-to-image", description: "Render styled text as a customizable 1200 by 630 PNG locally.", category: "image", cloud_ids: ["creation"], required_tier: "free", tags: ["image", "creator", "new"], icon: "Type", iconBg: "bg-purple-700", priority: 19, isNew: true, engineType: "standalone", inputType: "text", outputType: "image", relatedTools: ["text-image-generator", "font-to-png"], relatedArticles: [], primaryKeyword: "text to image converter", secondaryKeywords: ["convert text to image", "text png maker"], searchIntent: "action"
  },
  {
    id: "heic-to-avif", name: "HEIC to AVIF Converter", slug: "heic-to-avif", description: "Convert a HEIC or HEIF still image into adjustable-quality AVIF.", category: "image", cloud_ids: ["creation"], required_tier: "free", tags: ["image", "file", "new"], icon: "FileImage", iconBg: "bg-sky-800", priority: 18, isNew: true, engineType: "standalone", inputType: "image", outputType: "image", relatedTools: ["heic-to-jpg", "heic-to-png"], relatedArticles: [], primaryKeyword: "heic to avif converter", secondaryKeywords: ["convert heic to avif", "heif to avif"], searchIntent: "action"
  },
  {
    id: "remove-bg", name: "Remove Solid Image Background", slug: "remove-bg", description: "Remove a selected solid background color with adjustable tolerance.", category: "image", cloud_ids: ["creation"], required_tier: "free", tags: ["image", "utilities", "new"], icon: "Eraser", iconBg: "bg-indigo-800", priority: 17, isNew: true, engineType: "standalone", inputType: "image", outputType: "image", relatedTools: ["make-background-transparent", "profile-photo"], relatedArticles: [], primaryKeyword: "remove solid image background", secondaryKeywords: ["green screen remover", "remove white background"], searchIntent: "action"
  },
  {
    id: "compress-pdf", name: "Compress PDF Online", slug: "compress-pdf", description: "Rebuild PDF structure with object streams and optional metadata removal.", category: "file", cloud_ids: ["creation"], required_tier: "free", tags: ["file", "utilities", "new"], icon: "Minimize2", iconBg: "bg-red-800", priority: 16, isNew: true, engineType: "standalone", inputType: "file", outputType: "file", relatedTools: ["pdf-editor", "pdf-to-text"], relatedArticles: [], primaryKeyword: "compress pdf online", secondaryKeywords: ["pdf optimizer", "reduce pdf size"], searchIntent: "action"
  },
  {
    id: "pdf-to-csv", name: "PDF to CSV Converter", slug: "pdf-to-csv", description: "Export every PDF page as a numbered CSV text row.", category: "file", cloud_ids: ["creation"], required_tier: "free", tags: ["file", "utilities", "new"], icon: "FileSpreadsheet", iconBg: "bg-green-800", priority: 15, isNew: true, engineType: "standalone", inputType: "file", outputType: "file", relatedTools: ["pdf-to-xlsx", "pdf-to-text"], relatedArticles: [], primaryKeyword: "pdf to csv converter", secondaryKeywords: ["extract pdf text to csv", "pdf page csv"], searchIntent: "action"
  },
  {
    id: "pdf-to-xlsx", name: "PDF to Excel Converter", slug: "pdf-to-xlsx", description: "Export PDF page text into Page and Text columns in a genuine XLSX workbook.", category: "file", cloud_ids: ["creation"], required_tier: "free", tags: ["file", "utilities", "new"], icon: "Sheet", iconBg: "bg-emerald-800", priority: 14, isNew: true, engineType: "standalone", inputType: "file", outputType: "file", relatedTools: ["pdf-to-csv", "excel-to-csv"], relatedArticles: [], primaryKeyword: "pdf to excel converter", secondaryKeywords: ["pdf to xlsx", "extract pdf text to excel"], searchIntent: "action"
  },
  {
    id: "pdf-to-word", name: "PDF to Word Converter", slug: "pdf-to-word", description: "Extract PDF page text into a genuine editable DOCX with page breaks.", category: "file", cloud_ids: ["creation"], required_tier: "free", tags: ["file", "utilities", "new"], icon: "FileType2", iconBg: "bg-blue-800", priority: 13, isNew: true, engineType: "standalone", inputType: "file", outputType: "file", relatedTools: ["pdf-to-text", "pdf-to-xlsx"], relatedArticles: [], primaryKeyword: "pdf to word converter", secondaryKeywords: ["pdf to docx", "convert pdf text to word"], searchIntent: "action"
  },
  {
    id: "pdf-to-epub", name: "PDF to EPUB Converter", slug: "pdf-to-epub", description: "Build a genuine navigable EPUB 3 package from extracted PDF page text.", category: "file", cloud_ids: ["creation"], required_tier: "free", tags: ["file", "utilities", "new"], icon: "BookOpen", iconBg: "bg-violet-800", priority: 12, isNew: true, engineType: "standalone", inputType: "file", outputType: "file", relatedTools: ["pdf-to-word", "pdf-to-text"], relatedArticles: [], primaryKeyword: "pdf to epub converter", secondaryKeywords: ["convert pdf to ebook", "pdf epub"], searchIntent: "action"
  },
  {
    id: "upscale-image", name: "Upscale Image Online", slug: "upscale-image", description: "Enlarge images by 2x, 3x, or 4x with high-quality local interpolation.", category: "image", cloud_ids: ["creation"], required_tier: "free", tags: ["image", "utilities", "new"], icon: "Maximize2", iconBg: "bg-cyan-800", priority: 11, isNew: true, engineType: "standalone", inputType: "image", outputType: "image", relatedTools: ["unblur-image", "resize-image"], relatedArticles: [], primaryKeyword: "upscale image online", secondaryKeywords: ["enlarge image", "increase image resolution"], searchIntent: "action"
  },
  {
    id: "unblur-image", name: "Unblur Image Online", slug: "unblur-image", description: "Improve perceived clarity with adjustable full-resolution edge sharpening.", category: "image", cloud_ids: ["creation"], required_tier: "free", tags: ["image", "utilities", "new"], icon: "Focus", iconBg: "bg-orange-800", priority: 10, isNew: true, engineType: "standalone", inputType: "image", outputType: "image", relatedTools: ["upscale-image", "sharpen-image"], relatedArticles: [], primaryKeyword: "unblur image online", secondaryKeywords: ["fix blurry image", "photo clarity enhancer"], searchIntent: "action"
  },
  {
    id: "change-bg-photo", name: "Change Photo Background Color", slug: "change-bg-photo", description: "Replace a uniform image background color with adjustable tolerance.", category: "image", cloud_ids: ["creation"], required_tier: "free", tags: ["image", "utilities", "new"], icon: "PaintBucket", iconBg: "bg-pink-800", priority: 9, isNew: true, engineType: "standalone", inputType: "image", outputType: "image", relatedTools: ["remove-bg", "make-background-transparent"], relatedArticles: [], primaryKeyword: "change photo background color", secondaryKeywords: ["replace image background", "green screen background changer"], searchIntent: "action"
  },
  {
    id: "cleanup-picture", name: "Clean Up Picture", slug: "cleanup-picture", description: "Reduce isolated speckles and pixel noise with adjustable local median filtering.", category: "image", cloud_ids: ["creation"], required_tier: "free", tags: ["image", "utilities", "new"], icon: "Sparkles", iconBg: "bg-sky-700", priority: 8, isNew: true, engineType: "standalone", inputType: "image", outputType: "image", relatedTools: ["repair-defects", "sharpen-image"], relatedArticles: [], primaryKeyword: "clean up picture", secondaryKeywords: ["remove image speckles", "photo noise cleanup"], searchIntent: "action"
  },
  {
    id: "repair-defects", name: "Repair Small Photo Defects", slug: "repair-defects", description: "Reduce dust-like dots and isolated pixel defects without changing image dimensions.", category: "image", cloud_ids: ["creation"], required_tier: "free", tags: ["image", "utilities", "new"], icon: "Bandage", iconBg: "bg-rose-700", priority: 7, isNew: true, engineType: "standalone", inputType: "image", outputType: "image", relatedTools: ["cleanup-picture", "unblur-image"], relatedArticles: [], primaryKeyword: "repair small photo defects", secondaryKeywords: ["remove photo dust spots", "dead pixel photo repair"], searchIntent: "action"
  },
  {
    id: "colorize-photo", name: "Colorize Photo with a Custom Tint", slug: "colorize-photo", description: "Apply an adjustable monochrome tint while preserving pixel luminance.", category: "image", cloud_ids: ["creation"], required_tier: "free", tags: ["image", "creator", "new"], icon: "Palette", iconBg: "bg-amber-800", priority: 6, isNew: true, engineType: "standalone", inputType: "image", outputType: "image", relatedTools: ["grayscale-image", "cleanup-picture"], relatedArticles: [], primaryKeyword: "colorize black and white photo", secondaryKeywords: ["photo tint tool", "sepia photo maker"], searchIntent: "action"
  },
  {
    id: "jpg-to-svg", name: "JPG to SVG Converter", slug: "jpg-to-svg", description: "Package a JPG inside a self-contained SVG document without recompressing its pixels.", category: "image", cloud_ids: ["creation"], required_tier: "free", tags: ["image", "utilities", "new"], icon: "FileImage", iconBg: "bg-blue-800", priority: 5, isNew: true, engineType: "standalone", inputType: "image", outputType: "file", relatedTools: ["png-to-svg", "svg-to-png"], relatedArticles: [], primaryKeyword: "jpg to svg converter", secondaryKeywords: ["jpeg to svg", "embed jpg in svg"], searchIntent: "action"
  },
  {
    id: "png-to-svg", name: "PNG to SVG Converter", slug: "png-to-svg", description: "Embed a transparent PNG inside a standalone SVG document at its original dimensions.", category: "image", cloud_ids: ["creation"], required_tier: "free", tags: ["image", "utilities", "new"], icon: "FileImage", iconBg: "bg-teal-800", priority: 4, isNew: true, engineType: "standalone", inputType: "image", outputType: "file", relatedTools: ["jpg-to-svg", "svg-to-png"], relatedArticles: [], primaryKeyword: "png to svg converter", secondaryKeywords: ["convert png to svg", "embed png in svg"], searchIntent: "action"
  },
  {
    id: "aac-to-flac", name: "AAC to FLAC Converter", slug: "aac-to-flac", description: "Decode AAC audio into lossless FLAC privately with browser-based FFmpeg.", category: "video", cloud_ids: ["creation"], required_tier: "free", tags: ["video", "utilities", "new"], icon: "FileAudio", iconBg: "bg-emerald-800", priority: 5, isNew: true, engineType: "standalone", inputType: "file", outputType: "download", relatedTools: ["aac-to-wav", "aac-to-mp3"], relatedArticles: [], primaryKeyword: "aac to flac converter", secondaryKeywords: ["convert aac to flac", "aac audio converter"], searchIntent: "action"
  },
  {
    id: "aac-to-m4r", name: "AAC to M4R Converter", slug: "aac-to-m4r", description: "Create an Apple-compatible M4R ringtone file from AAC audio in your browser.", category: "video", cloud_ids: ["creation"], required_tier: "free", tags: ["video", "utilities", "new"], icon: "FileAudio", iconBg: "bg-violet-800", priority: 4, isNew: true, engineType: "standalone", inputType: "file", outputType: "download", relatedTools: ["aac-to-mp3", "audio-cutter"], relatedArticles: [], primaryKeyword: "aac to m4r converter", secondaryKeywords: ["aac ringtone converter", "convert aac to m4r"], searchIntent: "action"
  },
  {
    id: "aac-to-mp3", name: "AAC to MP3 Converter", slug: "aac-to-mp3", description: "Convert AAC audio to a compatible 192 kbps MP3 without uploading the file.", category: "video", cloud_ids: ["creation"], required_tier: "free", tags: ["video", "utilities", "new"], icon: "FileAudio", iconBg: "bg-blue-800", priority: 3, isNew: true, engineType: "standalone", inputType: "file", outputType: "download", relatedTools: ["aac-to-flac", "aac-to-wav"], relatedArticles: [], primaryKeyword: "aac to mp3 converter", secondaryKeywords: ["convert aac to mp3", "aac mp3 converter online"], searchIntent: "action"
  },
  {
    id: "aac-to-mp4", name: "AAC to MP4 Converter", slug: "aac-to-mp4", description: "Combine AAC audio with a black H.264 video track in a playable MP4.", category: "video", cloud_ids: ["creation"], required_tier: "free", tags: ["video", "utilities", "new"], icon: "Video", iconBg: "bg-slate-800", priority: 2, isNew: true, engineType: "standalone", inputType: "file", outputType: "download", relatedTools: ["aac-to-mp3", "m4a-to-mp4"], relatedArticles: [], primaryKeyword: "aac to mp4 converter", secondaryKeywords: ["turn aac into video", "aac audio to mp4"], searchIntent: "action"
  },
  {
    id: "aac-to-wav", name: "AAC to WAV Converter", slug: "aac-to-wav", description: "Decode AAC into uncompressed 16-bit PCM WAV locally in your browser.", category: "video", cloud_ids: ["creation"], required_tier: "free", tags: ["video", "utilities", "new"], icon: "FileAudio", iconBg: "bg-cyan-800", priority: 1, isNew: true, engineType: "standalone", inputType: "file", outputType: "download", relatedTools: ["aac-to-flac", "aac-to-mp3"], relatedArticles: [], primaryKeyword: "aac to wav converter", secondaryKeywords: ["convert aac to wav", "aac to pcm wav"], searchIntent: "action"
  },
  {
    id: "m4a-to-mp3", name: "M4A to MP3 Converter", slug: "m4a-to-mp3", description: "Convert M4A audio to a compatible 192 kbps MP3 locally in your browser.", category: "video", cloud_ids: ["creation"], required_tier: "free", tags: ["video", "utilities", "new"], icon: "FileAudio", iconBg: "bg-blue-700", priority: 6, isNew: true, engineType: "standalone", inputType: "file", outputType: "download", relatedTools: ["m4a-to-wav", "aac-to-mp3"], relatedArticles: [], primaryKeyword: "m4a to mp3 converter", secondaryKeywords: ["convert m4a to mp3", "m4a mp3 converter online"], searchIntent: "action"
  },
  {
    id: "m4a-to-mp4", name: "M4A to MP4 Converter", slug: "m4a-to-mp4", description: "Combine M4A audio with a static black H.264 video track in a playable MP4.", category: "video", cloud_ids: ["creation"], required_tier: "free", tags: ["video", "utilities", "new"], icon: "Video", iconBg: "bg-slate-700", priority: 5, isNew: true, engineType: "standalone", inputType: "file", outputType: "download", relatedTools: ["m4a-to-mp3", "aac-to-mp4"], relatedArticles: [], primaryKeyword: "m4a to mp4 converter", secondaryKeywords: ["turn m4a into video", "m4a audio to mp4"], searchIntent: "action"
  },
  {
    id: "m4a-to-wav", name: "M4A to WAV Converter", slug: "m4a-to-wav", description: "Decode M4A audio into uncompressed 16-bit PCM WAV without uploading it.", category: "video", cloud_ids: ["creation"], required_tier: "free", tags: ["video", "utilities", "new"], icon: "FileAudio", iconBg: "bg-cyan-700", priority: 4, isNew: true, engineType: "standalone", inputType: "file", outputType: "download", relatedTools: ["m4a-to-mp3", "ogg-to-wav"], relatedArticles: [], primaryKeyword: "m4a to wav converter", secondaryKeywords: ["convert m4a to wav", "m4a to pcm"], searchIntent: "action"
  },
  {
    id: "ogg-to-mp3", name: "OGG to MP3 Converter", slug: "ogg-to-mp3", description: "Convert OGG audio to a broadly compatible 192 kbps MP3 in your browser.", category: "video", cloud_ids: ["creation"], required_tier: "free", tags: ["video", "utilities", "new"], icon: "FileAudio", iconBg: "bg-indigo-700", priority: 3, isNew: true, engineType: "standalone", inputType: "file", outputType: "download", relatedTools: ["ogg-to-wav", "m4a-to-mp3"], relatedArticles: [], primaryKeyword: "ogg to mp3 converter", secondaryKeywords: ["convert ogg to mp3", "ogg vorbis to mp3"], searchIntent: "action"
  },
  {
    id: "ogg-to-wav", name: "OGG to WAV Converter", slug: "ogg-to-wav", description: "Decode OGG audio into standard uncompressed 16-bit PCM WAV locally.", category: "video", cloud_ids: ["creation"], required_tier: "free", tags: ["video", "utilities", "new"], icon: "FileAudio", iconBg: "bg-teal-700", priority: 2, isNew: true, engineType: "standalone", inputType: "file", outputType: "download", relatedTools: ["ogg-to-mp3", "m4a-to-wav"], relatedArticles: [], primaryKeyword: "ogg to wav converter", secondaryKeywords: ["convert ogg to wav", "ogg to pcm wav"], searchIntent: "action"
  },
  {
    id: "mov-to-mp3", name: "MOV to MP3 Converter", slug: "mov-to-mp3", description: "Extract a MOV soundtrack and encode it as a compatible 192 kbps MP3 locally.", category: "video", cloud_ids: ["creation"], required_tier: "free", tags: ["video", "utilities", "new"], icon: "FileAudio", iconBg: "bg-blue-700", priority: 11, isNew: true, engineType: "standalone", inputType: "file", outputType: "download", relatedTools: ["mov-to-wav", "mov-to-mp4"], relatedArticles: [], primaryKeyword: "mov to mp3 converter", secondaryKeywords: ["extract audio from mov", "quicktime to mp3"], searchIntent: "action"
  },
  {
    id: "mov-to-mp4", name: "MOV to MP4 Converter", slug: "mov-to-mp4", description: "Transcode MOV video into compatible H.264 MP4 with AAC audio in your browser.", category: "video", cloud_ids: ["creation"], required_tier: "free", tags: ["video", "utilities", "new"], icon: "Video", iconBg: "bg-slate-700", priority: 10, isNew: true, engineType: "standalone", inputType: "file", outputType: "download", relatedTools: ["mov-to-mp3", "webm-to-mp4"], relatedArticles: [], primaryKeyword: "mov to mp4 converter", secondaryKeywords: ["convert quicktime to mp4", "mov h264 converter"], searchIntent: "action"
  },
  {
    id: "mov-to-wav", name: "MOV to WAV Converter", slug: "mov-to-wav", description: "Extract MOV audio into uncompressed 16-bit PCM WAV without uploading the video.", category: "video", cloud_ids: ["creation"], required_tier: "free", tags: ["video", "utilities", "new"], icon: "FileAudio", iconBg: "bg-cyan-700", priority: 9, isNew: true, engineType: "standalone", inputType: "file", outputType: "download", relatedTools: ["mov-to-mp3", "webm-to-mp3"], relatedArticles: [], primaryKeyword: "mov to wav converter", secondaryKeywords: ["extract wav from mov", "mov audio converter"], searchIntent: "action"
  },
  {
    id: "webm-to-mp3", name: "WebM to MP3 Converter", slug: "webm-to-mp3", description: "Extract WebM audio and convert it into a compatible 192 kbps MP3 locally.", category: "video", cloud_ids: ["creation"], required_tier: "free", tags: ["video", "utilities", "new"], icon: "FileAudio", iconBg: "bg-indigo-700", priority: 8, isNew: true, engineType: "standalone", inputType: "file", outputType: "download", relatedTools: ["webm-to-mp4", "mov-to-mp3"], relatedArticles: [], primaryKeyword: "webm to mp3 converter", secondaryKeywords: ["extract audio from webm", "webm opus to mp3"], searchIntent: "action"
  },
  {
    id: "webm-to-mp4", name: "WebM to MP4 Converter", slug: "webm-to-mp4", description: "Transcode WebM into compatible H.264 MP4 with AAC audio on your device.", category: "video", cloud_ids: ["creation"], required_tier: "free", tags: ["video", "utilities", "new"], icon: "Video", iconBg: "bg-rose-700", priority: 7, isNew: true, engineType: "standalone", inputType: "file", outputType: "download", relatedTools: ["webm-to-mp3", "mov-to-mp4"], relatedArticles: [], primaryKeyword: "webm to mp4 converter", secondaryKeywords: ["convert webm to mp4", "webm h264 converter"], searchIntent: "action"
  },
  {
    id: "mp4-to-avi", name: "MP4 to AVI Converter", slug: "mp4-to-avi", description: "Transcode MP4 into genuine AVI with MPEG-4 video and MP3 audio locally.", category: "video", cloud_ids: ["creation"], required_tier: "free", tags: ["video", "utilities", "new"], icon: "Video", iconBg: "bg-zinc-700", priority: 16, isNew: true, engineType: "standalone", inputType: "file", outputType: "download", relatedTools: ["mp4-to-mov", "mp4-to-webm"], relatedArticles: [], primaryKeyword: "mp4 to avi converter", secondaryKeywords: ["convert mp4 to avi", "mp4 avi video converter"], searchIntent: "action"
  },
  {
    id: "mp4-to-mov", name: "MP4 to MOV Converter", slug: "mp4-to-mov", description: "Create a QuickTime MOV with H.264 video and AAC audio from an MP4.", category: "video", cloud_ids: ["creation"], required_tier: "free", tags: ["video", "utilities", "new"], icon: "Video", iconBg: "bg-slate-700", priority: 15, isNew: true, engineType: "standalone", inputType: "file", outputType: "download", relatedTools: ["mov-to-mp4", "mp4-to-avi"], relatedArticles: [], primaryKeyword: "mp4 to mov converter", secondaryKeywords: ["convert mp4 to quicktime", "mp4 mov converter online"], searchIntent: "action"
  },
  {
    id: "mp4-to-mp3", name: "MP4 to MP3 Converter", slug: "mp4-to-mp3", description: "Extract an MP4 soundtrack and encode it as a compatible 192 kbps MP3.", category: "video", cloud_ids: ["creation"], required_tier: "free", tags: ["video", "utilities", "new"], icon: "FileAudio", iconBg: "bg-blue-700", priority: 14, isNew: true, engineType: "standalone", inputType: "file", outputType: "download", relatedTools: ["mp4-to-wav", "mov-to-mp3"], relatedArticles: [], primaryKeyword: "mp4 to mp3 converter", secondaryKeywords: ["extract audio from mp4", "video to mp3"], searchIntent: "action"
  },
  {
    id: "mp4-to-wav", name: "MP4 to WAV Converter", slug: "mp4-to-wav", description: "Extract MP4 audio into uncompressed 16-bit PCM WAV on your device.", category: "video", cloud_ids: ["creation"], required_tier: "free", tags: ["video", "utilities", "new"], icon: "FileAudio", iconBg: "bg-cyan-700", priority: 13, isNew: true, engineType: "standalone", inputType: "file", outputType: "download", relatedTools: ["mp4-to-mp3", "mov-to-wav"], relatedArticles: [], primaryKeyword: "mp4 to wav converter", secondaryKeywords: ["extract wav from mp4", "mp4 audio converter"], searchIntent: "action"
  },
  {
    id: "mp4-to-webm", name: "MP4 to WebM Converter", slug: "mp4-to-webm", description: "Transcode MP4 to VP9 WebM with Opus audio privately in your browser.", category: "video", cloud_ids: ["creation"], required_tier: "free", tags: ["video", "utilities", "new"], icon: "Video", iconBg: "bg-emerald-700", priority: 12, isNew: true, engineType: "standalone", inputType: "file", outputType: "download", relatedTools: ["webm-to-mp4", "mp4-to-mov"], relatedArticles: [], primaryKeyword: "mp4 to webm converter", secondaryKeywords: ["convert mp4 to webm", "mp4 vp9 converter"], searchIntent: "action"
  },
  {
    id: "avi-to-gif", name: "AVI to GIF Converter", slug: "avi-to-gif", description: "Turn AVI video into a looping, palette-optimized animated GIF locally.", category: "video", cloud_ids: ["creation"], required_tier: "free", tags: ["video", "utilities", "new"], icon: "Images", iconBg: "bg-pink-700", priority: 21, isNew: true, engineType: "standalone", inputType: "file", outputType: "download", relatedTools: ["avi-to-mp4", "gif-maker"], relatedArticles: [], primaryKeyword: "avi to gif converter", secondaryKeywords: ["convert avi to animated gif", "avi gif maker"], searchIntent: "action"
  },
  {
    id: "avi-to-mkv", name: "AVI to MKV Converter", slug: "avi-to-mkv", description: "Transcode AVI to a modern Matroska file with H.264 video and AAC audio.", category: "video", cloud_ids: ["creation"], required_tier: "free", tags: ["video", "utilities", "new"], icon: "Video", iconBg: "bg-violet-700", priority: 20, isNew: true, engineType: "standalone", inputType: "file", outputType: "download", relatedTools: ["avi-to-mp4", "avi-to-mov"], relatedArticles: [], primaryKeyword: "avi to mkv converter", secondaryKeywords: ["convert avi to matroska", "avi mkv converter"], searchIntent: "action"
  },
  {
    id: "avi-to-mov", name: "AVI to MOV Converter", slug: "avi-to-mov", description: "Convert AVI into a QuickTime MOV with H.264 video and AAC audio locally.", category: "video", cloud_ids: ["creation"], required_tier: "free", tags: ["video", "utilities", "new"], icon: "Video", iconBg: "bg-slate-700", priority: 19, isNew: true, engineType: "standalone", inputType: "file", outputType: "download", relatedTools: ["avi-to-mp4", "mov-to-mp4"], relatedArticles: [], primaryKeyword: "avi to mov converter", secondaryKeywords: ["convert avi to quicktime", "avi mov converter"], searchIntent: "action"
  },
  {
    id: "avi-to-mp3", name: "AVI to MP3 Converter", slug: "avi-to-mp3", description: "Extract an AVI soundtrack and encode it as a compatible 192 kbps MP3.", category: "video", cloud_ids: ["creation"], required_tier: "free", tags: ["video", "utilities", "new"], icon: "FileAudio", iconBg: "bg-blue-700", priority: 18, isNew: true, engineType: "standalone", inputType: "file", outputType: "download", relatedTools: ["avi-to-mp4", "mp4-to-mp3"], relatedArticles: [], primaryKeyword: "avi to mp3 converter", secondaryKeywords: ["extract audio from avi", "avi audio converter"], searchIntent: "action"
  },
  {
    id: "avi-to-mp4", name: "AVI to MP4 Converter", slug: "avi-to-mp4", description: "Transcode AVI into compatible H.264 MP4 with AAC audio on your device.", category: "video", cloud_ids: ["creation"], required_tier: "free", tags: ["video", "utilities", "new"], icon: "Video", iconBg: "bg-orange-700", priority: 17, isNew: true, engineType: "standalone", inputType: "file", outputType: "download", relatedTools: ["avi-to-mov", "mp4-to-avi"], relatedArticles: [], primaryKeyword: "avi to mp4 converter", secondaryKeywords: ["convert avi to mp4", "avi h264 converter"], searchIntent: "action"
  },
  {
    id: "mkv-to-avi", name: "MKV to AVI Converter", slug: "mkv-to-avi", description: "Convert primary MKV streams to genuine AVI with MPEG-4 video and MP3 audio.", category: "video", cloud_ids: ["creation"], required_tier: "free", tags: ["video", "utilities", "new"], icon: "Video", iconBg: "bg-zinc-700", priority: 26, isNew: true, engineType: "standalone", inputType: "file", outputType: "download", relatedTools: ["mkv-to-mp4", "avi-to-mkv"], relatedArticles: [], primaryKeyword: "mkv to avi converter", secondaryKeywords: ["convert matroska to avi", "mkv avi converter"], searchIntent: "action"
  },
  {
    id: "mkv-to-gif", name: "MKV to GIF Converter", slug: "mkv-to-gif", description: "Turn the primary MKV video stream into a palette-optimized animated GIF.", category: "video", cloud_ids: ["creation"], required_tier: "free", tags: ["video", "utilities", "new"], icon: "Images", iconBg: "bg-pink-700", priority: 25, isNew: true, engineType: "standalone", inputType: "file", outputType: "download", relatedTools: ["mkv-to-mp4", "gif-maker"], relatedArticles: [], primaryKeyword: "mkv to gif converter", secondaryKeywords: ["convert mkv to animated gif", "matroska gif maker"], searchIntent: "action"
  },
  {
    id: "mkv-to-mov", name: "MKV to MOV Converter", slug: "mkv-to-mov", description: "Convert primary MKV streams into QuickTime MOV with H.264 video and AAC audio.", category: "video", cloud_ids: ["creation"], required_tier: "free", tags: ["video", "utilities", "new"], icon: "Video", iconBg: "bg-slate-700", priority: 24, isNew: true, engineType: "standalone", inputType: "file", outputType: "download", relatedTools: ["mkv-to-mp4", "mkv-to-avi"], relatedArticles: [], primaryKeyword: "mkv to mov converter", secondaryKeywords: ["convert mkv to quicktime", "mkv mov converter"], searchIntent: "action"
  },
  {
    id: "mkv-to-mp3", name: "MKV to MP3 Converter", slug: "mkv-to-mp3", description: "Extract the primary MKV soundtrack and encode it as a compatible 192 kbps MP3.", category: "video", cloud_ids: ["creation"], required_tier: "free", tags: ["video", "utilities", "new"], icon: "FileAudio", iconBg: "bg-blue-700", priority: 23, isNew: true, engineType: "standalone", inputType: "file", outputType: "download", relatedTools: ["mkv-to-mp4", "mp4-to-mp3"], relatedArticles: [], primaryKeyword: "mkv to mp3 converter", secondaryKeywords: ["extract audio from mkv", "matroska audio converter"], searchIntent: "action"
  },
  {
    id: "mkv-to-mp4", name: "MKV to MP4 Converter", slug: "mkv-to-mp4", description: "Transcode primary MKV streams into compatible H.264 MP4 with AAC audio.", category: "video", cloud_ids: ["creation"], required_tier: "free", tags: ["video", "utilities", "new"], icon: "Video", iconBg: "bg-orange-700", priority: 22, isNew: true, engineType: "standalone", inputType: "file", outputType: "download", relatedTools: ["mkv-to-mov", "webm-to-mp4"], relatedArticles: [], primaryKeyword: "mkv to mp4 converter", secondaryKeywords: ["convert mkv to mp4", "matroska h264 converter"], searchIntent: "action"
  },
  {
    id: "mov-to-avi", name: "MOV to AVI Converter", slug: "mov-to-avi", description: "Convert QuickTime MOV into genuine AVI with MPEG-4 video and MP3 audio.", category: "video", cloud_ids: ["creation"], required_tier: "free", tags: ["video", "utilities", "new"], icon: "Video", iconBg: "bg-zinc-700", priority: 31, isNew: true, engineType: "standalone", inputType: "file", outputType: "download", relatedTools: ["mov-to-mp4", "mp4-to-avi"], relatedArticles: [], primaryKeyword: "mov to avi converter", secondaryKeywords: ["convert quicktime to avi", "mov avi converter"], searchIntent: "action"
  },
  {
    id: "mov-to-gif", name: "MOV to GIF Converter", slug: "mov-to-gif", description: "Turn MOV video into a looping, palette-optimized animated GIF locally.", category: "video", cloud_ids: ["creation"], required_tier: "free", tags: ["video", "utilities", "new"], icon: "Images", iconBg: "bg-pink-700", priority: 30, isNew: true, engineType: "standalone", inputType: "file", outputType: "download", relatedTools: ["mov-to-mp4", "gif-maker"], relatedArticles: [], primaryKeyword: "mov to gif converter", secondaryKeywords: ["convert mov to animated gif", "quicktime gif maker"], searchIntent: "action"
  },
  {
    id: "webm-to-mov", name: "WebM to MOV Converter", slug: "webm-to-mov", description: "Transcode WebM into QuickTime MOV with H.264 video and AAC audio.", category: "video", cloud_ids: ["creation"], required_tier: "free", tags: ["video", "utilities", "new"], icon: "Video", iconBg: "bg-slate-700", priority: 29, isNew: true, engineType: "standalone", inputType: "file", outputType: "download", relatedTools: ["webm-to-mp4", "mov-to-mp4"], relatedArticles: [], primaryKeyword: "webm to mov converter", secondaryKeywords: ["convert webm to quicktime", "webm mov converter"], searchIntent: "action"
  },
  {
    id: "gif-to-mov", name: "GIF to MOV Converter", slug: "gif-to-mov", description: "Convert an animated GIF into a silent H.264 QuickTime MOV video.", category: "video", cloud_ids: ["creation"], required_tier: "free", tags: ["video", "utilities", "new"], icon: "Video", iconBg: "bg-purple-700", priority: 28, isNew: true, engineType: "standalone", inputType: "file", outputType: "download", relatedTools: ["gif-to-webm", "mov-to-gif"], relatedArticles: [], primaryKeyword: "gif to mov converter", secondaryKeywords: ["animated gif to quicktime", "gif video converter"], searchIntent: "action"
  },
  {
    id: "gif-to-webm", name: "GIF to WebM Converter", slug: "gif-to-webm", description: "Convert an animated GIF into a silent VP9 WebM video on your device.", category: "video", cloud_ids: ["creation"], required_tier: "free", tags: ["video", "utilities", "new"], icon: "Video", iconBg: "bg-emerald-700", priority: 27, isNew: true, engineType: "standalone", inputType: "file", outputType: "download", relatedTools: ["gif-to-mov", "webm-to-mp4"], relatedArticles: [], primaryKeyword: "gif to webm converter", secondaryKeywords: ["animated gif to webm", "gif vp9 converter"], searchIntent: "action"
  },
  {
    id: "from-gif", name: "GIF to MP4 Converter", slug: "from-gif", description: "Convert animated GIF into a compatible silent H.264 MP4 while preserving timing.", category: "video", cloud_ids: ["creation"], required_tier: "free", tags: ["video", "utilities", "new"], icon: "Video", iconBg: "bg-purple-700", priority: 36, isNew: true, engineType: "standalone", inputType: "file", outputType: "download", relatedTools: ["gif-to-mov", "gif-to-webm"], relatedArticles: [], primaryKeyword: "gif to mp4 converter", secondaryKeywords: ["animated gif to video", "convert gif to mp4"], searchIntent: "action"
  },
  {
    id: "mute", name: "Mute Video Online", slug: "mute", description: "Remove all audio and download a compatible silent H.264 MP4 privately.", category: "video", cloud_ids: ["creation"], required_tier: "free", tags: ["video", "utilities", "new"], icon: "VolumeX", iconBg: "bg-red-700", priority: 35, isNew: true, engineType: "standalone", inputType: "file", outputType: "download", relatedTools: ["extract-audio", "cutter"], relatedArticles: [], primaryKeyword: "mute video online", secondaryKeywords: ["remove audio from video", "make video silent"], searchIntent: "action"
  },
  {
    id: "extract-audio", name: "Extract Audio from Video", slug: "extract-audio", description: "Extract the primary video soundtrack into a compatible 192 kbps MP3 locally.", category: "video", cloud_ids: ["creation"], required_tier: "free", tags: ["video", "utilities", "new"], icon: "FileAudio", iconBg: "bg-blue-700", priority: 34, isNew: true, engineType: "standalone", inputType: "file", outputType: "download", relatedTools: ["mute", "mp4-to-wav"], relatedArticles: [], primaryKeyword: "extract audio from video", secondaryKeywords: ["video audio extractor", "video to mp3"], searchIntent: "action"
  },
  {
    id: "cutter", name: "Video Cutter Online", slug: "cutter", description: "Cut one exact video range by start time and duration, then download MP4.", category: "video", cloud_ids: ["creation"], required_tier: "free", tags: ["video", "utilities", "new"], icon: "Scissors", iconBg: "bg-orange-700", priority: 33, isNew: true, engineType: "standalone", inputType: "file", outputType: "download", relatedTools: ["mute", "resize"], relatedArticles: [], primaryKeyword: "video cutter online", secondaryKeywords: ["trim video by time", "cut video online"], searchIntent: "action"
  },
  {
    id: "resize", name: "Resize Video Online", slug: "resize", description: "Resize video width while retaining aspect ratio and download compatible H.264 MP4.", category: "video", cloud_ids: ["creation"], required_tier: "free", tags: ["video", "utilities", "new"], icon: "Scaling", iconBg: "bg-cyan-700", priority: 32, isNew: true, engineType: "standalone", inputType: "file", outputType: "download", relatedTools: ["cutter", "compress"], relatedArticles: [], primaryKeyword: "resize video online", secondaryKeywords: ["change video resolution", "scale video online"], searchIntent: "action"
  },
  {
    id: "compress", name: "Compress Video Online", slug: "compress", description: "Compress common video formats into adjustable H.264 MP4 privately in your browser.", category: "video", cloud_ids: ["creation"], required_tier: "free", tags: ["video", "utilities", "new"], icon: "Minimize2", iconBg: "bg-green-700", priority: 41, isNew: true, engineType: "standalone", inputType: "file", outputType: "download", relatedTools: ["compress-avi", "resize"], relatedArticles: [], primaryKeyword: "compress video online", secondaryKeywords: ["reduce video file size", "video compressor"], searchIntent: "action"
  },
  {
    id: "compress-avi", name: "Compress AVI Video", slug: "compress-avi", description: "Compress AVI into adjustable H.264 MP4 with browser-based processing.", category: "video", cloud_ids: ["creation"], required_tier: "free", tags: ["video", "utilities", "new"], icon: "Minimize2", iconBg: "bg-zinc-700", priority: 40, isNew: true, engineType: "standalone", inputType: "file", outputType: "download", relatedTools: ["avi-to-mp4", "compress"], relatedArticles: [], primaryKeyword: "compress avi video", secondaryKeywords: ["reduce avi size", "avi compressor online"], searchIntent: "action"
  },
  {
    id: "compress-mkv", name: "Compress MKV Video", slug: "compress-mkv", description: "Compress MKV into adjustable compatible H.264 MP4 locally.", category: "video", cloud_ids: ["creation"], required_tier: "free", tags: ["video", "utilities", "new"], icon: "Minimize2", iconBg: "bg-violet-700", priority: 39, isNew: true, engineType: "standalone", inputType: "file", outputType: "download", relatedTools: ["mkv-to-mp4", "compress"], relatedArticles: [], primaryKeyword: "compress mkv video", secondaryKeywords: ["reduce mkv size", "mkv compressor online"], searchIntent: "action"
  },
  {
    id: "compress-mov", name: "Compress MOV Video", slug: "compress-mov", description: "Compress QuickTime MOV into adjustable H.264 MP4 on your device.", category: "video", cloud_ids: ["creation"], required_tier: "free", tags: ["video", "utilities", "new"], icon: "Minimize2", iconBg: "bg-slate-700", priority: 38, isNew: true, engineType: "standalone", inputType: "file", outputType: "download", relatedTools: ["mov-to-mp4", "compress"], relatedArticles: [], primaryKeyword: "compress mov video", secondaryKeywords: ["reduce mov size", "quicktime compressor online"], searchIntent: "action"
  },
  {
    id: "add-subtitles", name: "Add Subtitles to Video", slug: "add-subtitles", description: "Add an SRT file as a selectable subtitle track in a compatible MP4.", category: "video", cloud_ids: ["creation"], required_tier: "free", tags: ["video", "utilities", "new"], icon: "Captions", iconBg: "bg-blue-700", priority: 37, isNew: true, engineType: "standalone", inputType: "multi", outputType: "download", relatedTools: ["cutter", "compress"], relatedArticles: [], primaryKeyword: "add subtitles to video", secondaryKeywords: ["add srt to mp4", "video subtitle tool"], searchIntent: "action"
  },
  {
    id: "mp4-to-gif", name: "MP4 to GIF Converter", slug: "mp4-to-gif", description: "Convert MP4 to a looping, palette-optimized animated GIF locally.", category: "video", cloud_ids: ["creation"], required_tier: "free", tags: ["video", "utilities", "new"], icon: "Images", iconBg: "bg-pink-700", priority: 46, isNew: true, engineType: "standalone", inputType: "file", outputType: "download", relatedTools: ["to-gif", "from-gif"], relatedArticles: [], primaryKeyword: "mp4 to gif converter", secondaryKeywords: ["convert mp4 to animated gif", "video gif maker"], searchIntent: "action"
  },
  {
    id: "mp4-to-ogg", name: "MP4 to OGG Converter", slug: "mp4-to-ogg", description: "Extract MP4 audio into open OGG Vorbis format on your device.", category: "video", cloud_ids: ["creation"], required_tier: "free", tags: ["video", "utilities", "new"], icon: "FileAudio", iconBg: "bg-indigo-700", priority: 45, isNew: true, engineType: "standalone", inputType: "file", outputType: "download", relatedTools: ["mp4-to-mp3", "ogg-to-mp3"], relatedArticles: [], primaryKeyword: "mp4 to ogg converter", secondaryKeywords: ["extract ogg from mp4", "mp4 vorbis converter"], searchIntent: "action"
  },
  {
    id: "to-gif", name: "Video to GIF Converter", slug: "to-gif", description: "Turn common video formats into looping, palette-optimized animated GIFs.", category: "video", cloud_ids: ["creation"], required_tier: "free", tags: ["video", "utilities", "new"], icon: "Images", iconBg: "bg-rose-700", priority: 44, isNew: true, engineType: "standalone", inputType: "file", outputType: "download", relatedTools: ["mp4-to-gif", "to-webp"], relatedArticles: [], primaryKeyword: "video to gif converter", secondaryKeywords: ["make animated gif from video", "convert video to gif"], searchIntent: "action"
  },
  {
    id: "to-webp", name: "Video to Animated WebP", slug: "to-webp", description: "Convert common video into a looping, full-color animated WebP locally.", category: "video", cloud_ids: ["creation"], required_tier: "free", tags: ["video", "utilities", "new"], icon: "Images", iconBg: "bg-emerald-700", priority: 43, isNew: true, engineType: "standalone", inputType: "file", outputType: "download", relatedTools: ["to-gif", "mp4-to-webm"], relatedArticles: [], primaryKeyword: "video to animated webp", secondaryKeywords: ["convert video to webp", "animated webp maker"], searchIntent: "action"
  },
  {
    id: "youtube-transcript", name: "Get a YouTube Transcript", slug: "youtube-transcript", description: "Retrieve available YouTube caption tracks as readable and copyable transcript text.", category: "writing", cloud_ids: ["creation"], required_tier: "free", tags: ["writing", "utilities", "new"], icon: "Captions", iconBg: "bg-red-700", priority: 42, isNew: true, engineType: "standalone", inputType: "url", outputType: "text", relatedTools: ["youtube-transcript-generator", "youtube-to-text"], relatedArticles: [], primaryKeyword: "youtube transcript", secondaryKeywords: ["get transcript from youtube", "copy youtube captions"], searchIntent: "action"
  },
  {
    id: "ai-rephraser", name: "AI Rephraser", slug: "ai-rephraser", description: "Rephrase text with fresh syntax while preserving facts, names, numbers, and uncertainty.", category: "writing", cloud_ids: ["creation"], required_tier: "free", tags: ["writing", "ai", "new"], icon: "RefreshCw", iconBg: "bg-indigo-700", priority: 51, isNew: true, engineType: "standalone", inputType: "text", outputType: "text", relatedTools: ["sentence-rewriter", "paragraph-rewriter"], relatedArticles: [], primaryKeyword: "ai rephraser", secondaryKeywords: ["rephrase text online", "rewrite wording"], searchIntent: "action"
  },
  {
    id: "article-rewriter", name: "Article Rewriter", slug: "article-rewriter", description: "Improve article flow while retaining headings, claims, citations, and qualifications.", category: "writing", cloud_ids: ["creation"], required_tier: "free", tags: ["writing", "ai", "new"], icon: "FilePenLine", iconBg: "bg-blue-700", priority: 50, isNew: true, engineType: "standalone", inputType: "text", outputType: "text", relatedTools: ["content-improver", "ai-rephraser"], relatedArticles: [], primaryKeyword: "article rewriter", secondaryKeywords: ["rewrite article online", "article editing tool"], searchIntent: "action"
  },
  {
    id: "content-improver", name: "Content Improver", slug: "content-improver", description: "Improve clarity, concision, transitions, and readability without adding unsupported claims.", category: "writing", cloud_ids: ["creation"], required_tier: "free", tags: ["writing", "ai", "new"], icon: "Sparkles", iconBg: "bg-emerald-700", priority: 49, isNew: true, engineType: "standalone", inputType: "text", outputType: "text", relatedTools: ["article-rewriter", "shorten-content"], relatedArticles: [], primaryKeyword: "content improver", secondaryKeywords: ["improve writing clarity", "content editing tool"], searchIntent: "action"
  },
  {
    id: "paragraph-rewriter", name: "Paragraph Rewriter", slug: "paragraph-rewriter", description: "Rewrite one paragraph for coherence and concise wording while preserving meaning.", category: "writing", cloud_ids: ["creation"], required_tier: "free", tags: ["writing", "ai", "new"], icon: "Pilcrow", iconBg: "bg-violet-700", priority: 48, isNew: true, engineType: "standalone", inputType: "text", outputType: "text", relatedTools: ["sentence-rewriter", "paragraph-completer"], relatedArticles: [], primaryKeyword: "paragraph rewriter", secondaryKeywords: ["rewrite paragraph online", "improve paragraph coherence"], searchIntent: "action"
  },
  {
    id: "sentence-rewriter", name: "Sentence Rewriter", slug: "sentence-rewriter", description: "Rewrite a sentence for clarity and natural rhythm without changing its factual meaning.", category: "writing", cloud_ids: ["creation"], required_tier: "free", tags: ["writing", "ai", "new"], icon: "Text", iconBg: "bg-amber-700", priority: 47, isNew: true, engineType: "standalone", inputType: "text", outputType: "text", relatedTools: ["paragraph-rewriter", "grammar-fixer"], relatedArticles: [], primaryKeyword: "sentence rewriter", secondaryKeywords: ["rewrite sentence online", "improve sentence wording"], searchIntent: "action"
  },
  {
    id: "paragraph-writer", name: "Paragraph Writer", slug: "paragraph-writer", description: "Turn supplied facts or notes into one coherent paragraph without invented details.", category: "writing", cloud_ids: ["creation"], required_tier: "free", tags: ["writing", "ai", "new"], icon: "Pilcrow", iconBg: "bg-blue-700", priority: 56, isNew: true, engineType: "standalone", inputType: "text", outputType: "text", relatedTools: ["paragraph-rewriter", "paragraph-completer"], relatedArticles: [], primaryKeyword: "paragraph writer", secondaryKeywords: ["write paragraph from notes", "paragraph generator"], searchIntent: "action"
  },
  {
    id: "paraphrasing", name: "Paraphrasing Tool", slug: "paraphrasing", description: "Paraphrase wording while preserving claims, citations, quotations, names, and numbers.", category: "writing", cloud_ids: ["creation"], required_tier: "free", tags: ["writing", "ai", "new"], icon: "RefreshCw", iconBg: "bg-indigo-700", priority: 55, isNew: true, engineType: "standalone", inputType: "text", outputType: "text", relatedTools: ["ai-rephraser", "article-rewriter"], relatedArticles: [], primaryKeyword: "paraphrasing tool", secondaryKeywords: ["paraphrase text online", "preserve meaning rewrite"], searchIntent: "action"
  },
  {
    id: "post-rewriter", name: "Post Rewriter", slug: "post-rewriter", description: "Rewrite post flow without adding unsupported urgency, hashtags, or engagement claims.", category: "writing", cloud_ids: ["creation"], required_tier: "free", tags: ["writing", "ai", "new"], icon: "MessageSquareText", iconBg: "bg-rose-700", priority: 54, isNew: true, engineType: "standalone", inputType: "text", outputType: "text", relatedTools: ["content-improver", "post-writer"], relatedArticles: [], primaryKeyword: "post rewriter", secondaryKeywords: ["rewrite social post", "improve blog post"], searchIntent: "action"
  },
  {
    id: "humanizer-ai", name: "AI Text Humanizer", slug: "humanizer-ai", description: "Analyze robotic writing patterns and create a more varied, natural editable draft.", category: "writing", cloud_ids: ["creation"], required_tier: "free", tags: ["writing", "ai", "new"], icon: "UserRound", iconBg: "bg-emerald-700", priority: 53, isNew: true, engineType: "standalone", inputType: "text", outputType: "text", relatedTools: ["ai-humanizer-free", "content-improver"], relatedArticles: [], primaryKeyword: "ai text humanizer", secondaryKeywords: ["humanize ai text", "natural writing editor"], searchIntent: "action"
  },
  {
    id: "youtube-to-text", name: "YouTube to Text", slug: "youtube-to-text", description: "Retrieve accessible YouTube caption tracks as readable and copyable text.", category: "writing", cloud_ids: ["creation"], required_tier: "free", tags: ["writing", "utilities", "new"], icon: "Captions", iconBg: "bg-red-700", priority: 52, isNew: true, engineType: "standalone", inputType: "url", outputType: "text", relatedTools: ["youtube-transcript", "youtube-transcript-generator"], relatedArticles: [], primaryKeyword: "youtube to text", secondaryKeywords: ["youtube captions to text", "convert youtube video to transcript"], searchIntent: "action"
  },
  {
    id: "audio-to-text", name: "Audio to Text", slug: "audio-to-text", description: "Transcribe supported audio files up to 25 MB into editable text.", category: "writing", cloud_ids: ["creation"], required_tier: "free", tags: ["writing", "video", "new"], icon: "AudioLines", iconBg: "bg-blue-700", priority: 61, isNew: true, engineType: "standalone", inputType: "file", outputType: "text", relatedTools: ["transcribe-podcast", "to-text"], relatedArticles: [], primaryKeyword: "audio to text", secondaryKeywords: ["transcribe audio online", "speech to text file"], searchIntent: "action"
  },
  {
    id: "to-text", name: "Video to Text", slug: "to-text", description: "Transcribe speech from supported video files up to 25 MB into editable text.", category: "writing", cloud_ids: ["creation"], required_tier: "free", tags: ["writing", "video", "new"], icon: "Captions", iconBg: "bg-violet-700", priority: 60, isNew: true, engineType: "standalone", inputType: "file", outputType: "text", relatedTools: ["audio-to-text", "youtube-to-text"], relatedArticles: [], primaryKeyword: "video to text", secondaryKeywords: ["transcribe video online", "video speech to text"], searchIntent: "action"
  },
  {
    id: "transcribe-podcast", name: "Transcribe a Podcast", slug: "transcribe-podcast", description: "Create an editable transcript from a podcast audio or video file up to 25 MB.", category: "writing", cloud_ids: ["creation"], required_tier: "free", tags: ["writing", "video", "new"], icon: "Podcast", iconBg: "bg-orange-700", priority: 59, isNew: true, engineType: "standalone", inputType: "file", outputType: "text", relatedTools: ["summarize-podcast", "audio-to-text"], relatedArticles: [], primaryKeyword: "podcast transcription", secondaryKeywords: ["transcribe podcast online", "podcast to text"], searchIntent: "action"
  },
  {
    id: "summarize-podcast", name: "Summarize a Podcast", slug: "summarize-podcast", description: "Transcribe podcast media and generate a constrained overview and key points.", category: "writing", cloud_ids: ["creation"], required_tier: "free", tags: ["writing", "ai", "new"], icon: "Podcast", iconBg: "bg-emerald-700", priority: 58, isNew: true, engineType: "standalone", inputType: "file", outputType: "text", relatedTools: ["transcribe-podcast", "summarize-youtube"], relatedArticles: [], primaryKeyword: "podcast summarizer", secondaryKeywords: ["summarize podcast audio", "podcast summary generator"], searchIntent: "action"
  },
  {
    id: "summarize-youtube", name: "Summarize YouTube Captions", slug: "summarize-youtube", description: "Retrieve accessible YouTube captions and generate an editable transcript-grounded summary.", category: "writing", cloud_ids: ["creation"], required_tier: "free", tags: ["writing", "ai", "new"], icon: "ListCollapse", iconBg: "bg-red-700", priority: 57, isNew: true, engineType: "standalone", inputType: "url", outputType: "text", relatedTools: ["youtube-transcript", "summarize-podcast"], relatedArticles: [], primaryKeyword: "summarize youtube video", secondaryKeywords: ["youtube transcript summarizer", "summarize youtube captions"], searchIntent: "action"
  },
  {
    id: "ai-art-generator", name: "AI Art Generator", slug: "ai-art-generator", description: "Generate an original square artistic image from a written visual description.", category: "ai", cloud_ids: ["creation"], required_tier: "free", tags: ["ai", "image", "new"], icon: "Palette", iconBg: "bg-purple-700", priority: 66, isNew: true, engineType: "standalone", inputType: "text", outputType: "image", relatedTools: ["ai-image-generator", "image-to-prompt"], relatedArticles: [], primaryKeyword: "ai art generator", secondaryKeywords: ["generate original ai art", "text to art"], searchIntent: "action"
  },
  {
    id: "ai-image-generator", name: "AI Image Generator", slug: "ai-image-generator", description: "Generate an original 1024×1024 image from a detailed text prompt.", category: "ai", cloud_ids: ["creation"], required_tier: "free", tags: ["ai", "image", "new"], icon: "Image", iconBg: "bg-pink-700", priority: 65, isNew: true, engineType: "standalone", inputType: "text", outputType: "image", relatedTools: ["ai-art-generator", "image-to-prompt"], relatedArticles: [], primaryKeyword: "ai image generator", secondaryKeywords: ["generate image from prompt", "text prompt image generator"], searchIntent: "action"
  },
  {
    id: "translate", name: "Translate Text Online", slug: "translate", description: "Translate editable text while preserving names, numbers, structure, and uncertainty.", category: "writing", cloud_ids: ["creation"], required_tier: "free", tags: ["writing", "ai", "new"], icon: "Languages", iconBg: "bg-blue-700", priority: 64, isNew: true, engineType: "standalone", inputType: "text", outputType: "text", relatedTools: ["image-translate", "pdf-translate"], relatedArticles: [], primaryKeyword: "translate text online", secondaryKeywords: ["ai translator", "translate writing"], searchIntent: "action"
  },
  {
    id: "image-translate", name: "Translate Text in an Image", slug: "image-translate", description: "Recognize visible image text and return an editable translation.", category: "writing", cloud_ids: ["creation"], required_tier: "free", tags: ["writing", "image", "ai", "new"], icon: "ScanText", iconBg: "bg-emerald-700", priority: 63, isNew: true, engineType: "standalone", inputType: "image", outputType: "text", relatedTools: ["translate", "pdf-translate"], relatedArticles: [], primaryKeyword: "translate text in image", secondaryKeywords: ["image translator", "ocr translate image"], searchIntent: "action"
  },
  {
    id: "pdf-translate", name: "Translate a PDF", slug: "pdf-translate", description: "Extract and translate embedded PDF text, then rebuild simple translated pages.", category: "file", cloud_ids: ["creation"], required_tier: "free", tags: ["file", "writing", "ai", "new"], icon: "Languages", iconBg: "bg-red-700", priority: 62, isNew: true, engineType: "standalone", inputType: "file", outputType: "download", relatedTools: ["pdf-to-text", "translate"], relatedArticles: [], primaryKeyword: "translate pdf", secondaryKeywords: ["pdf translator", "translate text based pdf"], searchIntent: "action"
  },
  {
    id: "make-background-transparent", name: "Transparent Background Maker", slug: "make-background-transparent", description: "Remove a selected solid background color with adjustable tolerance and export transparent PNG.", category: "image", cloud_ids: ["creation"], required_tier: "free", tags: ["image", "utilities", "new"], icon: "ScanLine", iconBg: "bg-indigo-700", priority: 59, isNew: true, engineType: "standalone", inputType: "image", outputType: "image", relatedTools: ["profile-photo", "add-image-overlay"], relatedArticles: [], primaryKeyword: "make background transparent", secondaryKeywords: ["transparent background maker", "remove solid background"], searchIntent: "action"
  },
  {
    id: "meme-maker", name: "Free Meme Maker", slug: "meme-maker", description: "Add scalable outlined top and bottom captions to any image and download a watermark-free PNG.", category: "creator", cloud_ids: ["creation"], required_tier: "free", tags: ["creator", "image", "new"], icon: "MessageSquareQuote", iconBg: "bg-rose-700", priority: 58, isNew: true, engineType: "standalone", inputType: "image", outputType: "image", relatedTools: ["text-image-generator", "collage-maker"], relatedArticles: [], primaryKeyword: "free meme maker", secondaryKeywords: ["meme generator", "add meme text to image"], searchIntent: "action"
  },
  {
    id: "image-to-text", name: "Image to Text Converter", slug: "image-to-text", description: "Extract visible words from JPG, PNG, or WebP images into editable text.", category: "image", cloud_ids: ["creation"], required_tier: "free", tags: ["image", "ai", "utilities", "new"], icon: "ScanText", iconBg: "bg-cyan-700", priority: 62, isNew: true, engineType: "standalone", inputType: "image", outputType: "text", relatedTools: ["image-translate", "pdf-to-text"], relatedArticles: [], primaryKeyword: "image to text converter", secondaryKeywords: ["ocr image online", "extract text from image"], searchIntent: "action"
  },
  {
    id: "remove-objects", name: "Remove Objects from Photos", slug: "remove-objects", description: "Remove a described distraction and reconstruct the surrounding scene.", category: "image", cloud_ids: ["creation"], required_tier: "free", tags: ["image", "ai", "new"], icon: "Eraser", iconBg: "bg-violet-700", priority: 61, isNew: true, engineType: "standalone", inputType: "image", outputType: "image", relatedTools: ["remove-person", "cleanup-picture"], relatedArticles: [], primaryKeyword: "remove objects from photos", secondaryKeywords: ["object remover online", "erase object from image"], searchIntent: "action"
  },
  {
    id: "remove-person", name: "Remove Person from Photo", slug: "remove-person", description: "Remove a clearly identified person and reconstruct the hidden background.", category: "image", cloud_ids: ["creation"], required_tier: "free", tags: ["image", "ai", "new"], icon: "UserRoundX", iconBg: "bg-fuchsia-700", priority: 60, isNew: true, engineType: "standalone", inputType: "image", outputType: "image", relatedTools: ["remove-objects", "remove-bg"], relatedArticles: [], primaryKeyword: "remove person from photo", secondaryKeywords: ["person remover online", "erase person from picture"], searchIntent: "action"
  },
  {
    id: "remove-text-photo", name: "Remove Text from Photo", slug: "remove-text-photo", description: "Remove authorized lettering or date stamps and reconstruct the obscured surface.", category: "image", cloud_ids: ["creation"], required_tier: "free", tags: ["image", "ai", "new"], icon: "RemoveFormatting", iconBg: "bg-red-700", priority: 59, isNew: true, engineType: "standalone", inputType: "image", outputType: "image", relatedTools: ["remove-objects", "image-to-text"], relatedArticles: [], primaryKeyword: "remove text from photo", secondaryKeywords: ["erase text from image", "remove date stamp"], searchIntent: "action"
  },
  {
    id: "gif-to-apng", name: "GIF to APNG Converter", slug: "gif-to-apng", description: "Convert an animated GIF into a genuine endlessly looping APNG in your browser.", category: "image", cloud_ids: ["creation"], required_tier: "free", tags: ["image", "utilities", "new"], icon: "Images", iconBg: "bg-teal-700", priority: 58, isNew: true, engineType: "standalone", inputType: "image", outputType: "image", relatedTools: ["gif-to-png", "gif-to-webm"], relatedArticles: [], primaryKeyword: "gif to apng converter", secondaryKeywords: ["convert gif to animated png", "gif apng online"], searchIntent: "action"
  },
  {
    id: "tiff-to-text", name: "TIFF to Text Converter", slug: "tiff-to-text", description: "Decode a TIFF scan and extract visible first-page words into editable text.", category: "image", cloud_ids: ["creation"], required_tier: "free", tags: ["image", "ai", "utilities", "new"], icon: "ScanText", iconBg: "bg-sky-700", priority: 57, isNew: true, engineType: "standalone", inputType: "image", outputType: "text", relatedTools: ["image-to-text", "tiff-to-png"], relatedArticles: [], primaryKeyword: "tiff to text converter", secondaryKeywords: ["tiff ocr", "extract text from tif"], searchIntent: "action"
  },
  {
    id: "tiff-to-svg", name: "TIFF to SVG Converter", slug: "tiff-to-svg", description: "Package the decoded first TIFF page inside a self-contained SVG document.", category: "image", cloud_ids: ["creation"], required_tier: "free", tags: ["image", "utilities", "new"], icon: "FileImage", iconBg: "bg-indigo-700", priority: 56, isNew: true, engineType: "standalone", inputType: "image", outputType: "image", relatedTools: ["tiff-to-png", "jpg-to-svg"], relatedArticles: [], primaryKeyword: "tiff to svg converter", secondaryKeywords: ["tif to svg", "raster tiff svg wrapper"], searchIntent: "action"
  },
  {
    id: "extract-images-from-pdf", name: "Extract Images from PDF", slug: "extract-images-from-pdf", description: "Export supported embedded PDF raster images as PNG files in a ZIP archive.", category: "file", cloud_ids: ["creation"], required_tier: "free", tags: ["file", "image", "utilities", "new"], icon: "Images", iconBg: "bg-amber-700", priority: 55, isNew: true, engineType: "standalone", inputType: "file", outputType: "file", relatedTools: ["pdf-to-jpg", "pdf-to-png"], relatedArticles: [], primaryKeyword: "extract images from pdf", secondaryKeywords: ["pdf image extractor", "download embedded pdf images"], searchIntent: "action"
  },
  {
    id: "pdf-to-powerpoint", name: "PDF to PowerPoint Converter", slug: "pdf-to-powerpoint", description: "Create a genuine PPTX with one proportionally fitted slide image per PDF page.", category: "file", cloud_ids: ["creation"], required_tier: "free", tags: ["file", "utilities", "new"], icon: "Presentation", iconBg: "bg-orange-700", priority: 54, isNew: true, engineType: "standalone", inputType: "file", outputType: "file", relatedTools: ["pdf-to-word", "pdf-to-png"], relatedArticles: [], primaryKeyword: "pdf to powerpoint converter", secondaryKeywords: ["pdf to pptx", "convert pdf pages to slides"], searchIntent: "action"
  },
  {
    id: "pdf-to-tiff", name: "PDF to TIFF Converter", slug: "pdf-to-tiff", description: "Render every PDF page as a genuine lossless TIFF and download an ordered ZIP.", category: "file", cloud_ids: ["creation"], required_tier: "free", tags: ["file", "image", "utilities", "new"], icon: "Files", iconBg: "bg-stone-700", priority: 53, isNew: true, engineType: "standalone", inputType: "file", outputType: "file", relatedTools: ["pdf-to-png", "tiff-to-pdf"], relatedArticles: [], primaryKeyword: "pdf to tiff converter", secondaryKeywords: ["convert pdf pages to tiff", "pdf tif images"], searchIntent: "action"
  },
  {
    id: "epub-to-pdf", name: "EPUB to PDF Converter", slug: "epub-to-pdf", description: "Follow an EPUB spine and paginate readable chapter text into a genuine PDF.", category: "file", cloud_ids: ["creation"], required_tier: "free", tags: ["file", "utilities", "new"], icon: "BookOpenText", iconBg: "bg-blue-700", priority: 52, isNew: true, engineType: "standalone", inputType: "file", outputType: "file", relatedTools: ["pdf-to-epub", "pdf-to-word"], relatedArticles: [], primaryKeyword: "epub to pdf converter", secondaryKeywords: ["convert epub ebook to pdf", "epub text pdf"], searchIntent: "action"
  },
  {
    id: "word-to-pdf", name: "Word to PDF Converter", slug: "word-to-pdf", description: "Extract DOCX paragraphs in order and paginate them into a genuine text-first PDF.", category: "file", cloud_ids: ["creation"], required_tier: "free", tags: ["file", "utilities", "new"], icon: "FileText", iconBg: "bg-blue-800", priority: 51, isNew: true, engineType: "standalone", inputType: "file", outputType: "file", relatedTools: ["pdf-to-word", "create-pdf"], relatedArticles: [], primaryKeyword: "word to pdf converter", secondaryKeywords: ["docx to pdf", "convert word document to pdf"], searchIntent: "action"
  },
  {
    id: "powerpoint-to-pdf", name: "PowerPoint to PDF Converter", slug: "powerpoint-to-pdf", description: "Extract PPTX slide text in numeric order and create a genuine text-first PDF.", category: "file", cloud_ids: ["creation"], required_tier: "free", tags: ["file", "utilities", "new"], icon: "Presentation", iconBg: "bg-red-700", priority: 50, isNew: true, engineType: "standalone", inputType: "file", outputType: "file", relatedTools: ["pdf-to-powerpoint", "create-pdf"], relatedArticles: [], primaryKeyword: "powerpoint to pdf converter", secondaryKeywords: ["pptx to pdf", "convert powerpoint slides to pdf"], searchIntent: "action"
  },
  {
    id: "website-technology-detector", name: "Website Technology Detector", slug: "website-technology-detector", description: "Detect supported website technologies from public headers and HTML signatures with evidence.", category: "utilities", cloud_ids: ["creation"], required_tier: "free", tags: ["utilities", "new"], icon: "ScanSearch", iconBg: "bg-cyan-800", priority: 49, isNew: true, engineType: "standalone", inputType: "url", outputType: "analysis", relatedTools: ["redirect-trace", "site-404-scanner"], relatedArticles: [], primaryKeyword: "website technology detector", secondaryKeywords: ["what technology does a website use", "cms detector"], searchIntent: "action"
  },
  {
    id: "redirect-trace", name: "Redirect Trace Tool", slug: "redirect-trace", description: "Trace public HTTP redirects with status, Location, destination, and response time per hop.", category: "utilities", cloud_ids: ["creation"], required_tier: "free", tags: ["utilities", "new"], icon: "Route", iconBg: "bg-emerald-800", priority: 48, isNew: true, engineType: "standalone", inputType: "url", outputType: "analysis", relatedTools: ["website-technology-detector", "site-404-scanner"], relatedArticles: [], primaryKeyword: "redirect trace tool", secondaryKeywords: ["http redirect checker", "follow redirect chain"], searchIntent: "action"
  },
  {
    id: "png-to-eps", name: "PNG to EPS Converter", slug: "png-to-eps", description: "Encode PNG pixels into a genuine Level 2 EPS PostScript colorimage program.", category: "image", cloud_ids: ["creation"], required_tier: "free", tags: ["image", "utilities", "new"], icon: "FileImage", iconBg: "bg-yellow-700", priority: 47, isNew: true, engineType: "standalone", inputType: "image", outputType: "file", relatedTools: ["png-to-svg", "png-to-pdf"], relatedArticles: [], primaryKeyword: "png to eps converter", secondaryKeywords: ["convert png to eps", "raster eps postscript"], searchIntent: "action"
  },
  {
    id: "psd-to-png", name: "PSD to PNG Converter", slug: "psd-to-png", description: "Decode the bounded PSD flattened composite and export a genuine lossless PNG.", category: "image", cloud_ids: ["creation"], required_tier: "free", tags: ["image", "utilities", "new"], icon: "Layers", iconBg: "bg-blue-700", priority: 46, isNew: true, engineType: "standalone", inputType: "file", outputType: "image", relatedTools: ["psd-to-jpg", "psd-to-pdf"], relatedArticles: [], primaryKeyword: "psd to png converter", secondaryKeywords: ["photoshop to png", "flatten psd png"], searchIntent: "action"
  },
  {
    id: "psd-to-jpg", name: "PSD to JPG Converter", slug: "psd-to-jpg", description: "Flatten the bounded PSD composite onto white and export a compatible JPG.", category: "image", cloud_ids: ["creation"], required_tier: "free", tags: ["image", "utilities", "new"], icon: "Layers", iconBg: "bg-sky-700", priority: 45, isNew: true, engineType: "standalone", inputType: "file", outputType: "image", relatedTools: ["psd-to-png", "psd-to-pdf"], relatedArticles: [], primaryKeyword: "psd to jpg converter", secondaryKeywords: ["photoshop to jpeg", "flatten psd jpg"], searchIntent: "action"
  },
  {
    id: "psd-to-pdf", name: "PSD to PDF Converter", slug: "psd-to-pdf", description: "Place the decoded flattened PSD composite inside a genuine single-page PDF.", category: "file", cloud_ids: ["creation"], required_tier: "free", tags: ["file", "image", "utilities", "new"], icon: "FileImage", iconBg: "bg-red-700", priority: 44, isNew: true, engineType: "standalone", inputType: "file", outputType: "file", relatedTools: ["psd-to-png", "png-to-pdf"], relatedArticles: [], primaryKeyword: "psd to pdf converter", secondaryKeywords: ["photoshop to pdf", "flatten psd pdf"], searchIntent: "action"
  },
  {
    id: "psd-to-svg", name: "PSD to SVG Converter", slug: "psd-to-svg", description: "Package the lossless flattened PSD composite inside a self-contained raster SVG.", category: "image", cloud_ids: ["creation"], required_tier: "free", tags: ["image", "utilities", "new"], icon: "FileCode2", iconBg: "bg-violet-700", priority: 43, isNew: true, engineType: "standalone", inputType: "file", outputType: "image", relatedTools: ["psd-to-png", "png-to-svg"], relatedArticles: [], primaryKeyword: "psd to svg converter", secondaryKeywords: ["photoshop to svg", "flatten psd svg"], searchIntent: "action"
  },
  {
    id: "vsdx-to-docx", name: "VSDX to DOCX Converter", slug: "vsdx-to-docx", description: "Extract readable Visio shape text by page into a genuine DOCX document.", category: "file", cloud_ids: ["creation"], required_tier: "free", tags: ["file", "utilities", "new"], icon: "Network", iconBg: "bg-blue-700", priority: 42, isNew: true, engineType: "standalone", inputType: "file", outputType: "file", relatedTools: ["vsdx-to-pdf", "word-to-pdf"], relatedArticles: [], primaryKeyword: "vsdx to docx converter", secondaryKeywords: ["visio to word", "extract visio text"], searchIntent: "action"
  },
  {
    id: "vsdx-to-jpg", name: "VSDX to JPG Converter", slug: "vsdx-to-jpg", description: "Render extracted Visio page text as ordered JPG cards in a ZIP archive.", category: "image", cloud_ids: ["creation"], required_tier: "free", tags: ["image", "file", "utilities", "new"], icon: "Network", iconBg: "bg-cyan-700", priority: 41, isNew: true, engineType: "standalone", inputType: "file", outputType: "file", relatedTools: ["vsdx-to-pdf", "pdf-to-jpg"], relatedArticles: [], primaryKeyword: "vsdx to jpg converter", secondaryKeywords: ["visio to jpg", "visio text images"], searchIntent: "action"
  },
  {
    id: "vsdx-to-pdf", name: "VSDX to PDF Converter", slug: "vsdx-to-pdf", description: "Extract readable Visio shape text and paginate it into a genuine PDF.", category: "file", cloud_ids: ["creation"], required_tier: "free", tags: ["file", "utilities", "new"], icon: "Network", iconBg: "bg-red-700", priority: 40, isNew: true, engineType: "standalone", inputType: "file", outputType: "file", relatedTools: ["vsdx-to-docx", "vsdx-to-pptx"], relatedArticles: [], primaryKeyword: "vsdx to pdf converter", secondaryKeywords: ["visio to pdf", "visio text pdf"], searchIntent: "action"
  },
  {
    id: "vsdx-to-pptx", name: "VSDX to PPTX Converter", slug: "vsdx-to-pptx", description: "Arrange extracted Visio page text on slides inside a genuine PPTX package.", category: "file", cloud_ids: ["creation"], required_tier: "free", tags: ["file", "utilities", "new"], icon: "Network", iconBg: "bg-orange-700", priority: 39, isNew: true, engineType: "standalone", inputType: "file", outputType: "file", relatedTools: ["vsdx-to-pdf", "pdf-to-powerpoint"], relatedArticles: [], primaryKeyword: "vsdx to pptx converter", secondaryKeywords: ["visio to powerpoint", "visio text slides"], searchIntent: "action"
  },
  {
    id: "unlock-pdf", name: "Unlock PDF with Known Password", slug: "unlock-pdf", description: "Open an authorized PDF with its current password and create an unencrypted flattened copy.", category: "file", cloud_ids: ["creation"], required_tier: "free", tags: ["file", "utilities", "new"], icon: "FileLock2", iconBg: "bg-emerald-700", priority: 38, isNew: true, engineType: "standalone", inputType: "file", outputType: "file", relatedTools: ["pdf-to-jpg", "compress-pdf"], relatedArticles: [], primaryKeyword: "unlock pdf with password", secondaryKeywords: ["remove known pdf password", "flatten encrypted pdf"], searchIntent: "action"
  },
  {
    id: "site-404-scanner",
    name: "Site 404 Scanner",
    slug: "site-404-scanner",
    description: "Scan a site for 404s, soft 404s, redirect problems, and broken links, then pinpoint the exact pages causing each issue.",
    category: "utilities",
    cloud_ids: ["creation"],
    required_tier: "free",
    tags: ["utilities", "new"],
    icon: "Search",
    iconBg: "bg-stone-500",
    priority: 86,
    isNew: true,
    engineType: "standalone",
    inputType: "url",
    outputType: "analysis",
    relatedTools: ["site-404-scanner"],
    relatedArticles: [],
    primaryKeyword: "404 scanner",
    secondaryKeywords: ["broken link checker", "site 404 checker", "soft 404 scanner", "redirect checker", "crawl broken links"],
    searchIntent: "action"
  }
];

export const CATEGORY_ORDER: ToolCategory[] = [
  "creator",
  "image",
  "video",
  "writing",
  "social",
  "business",
  "file",
  "calculators",
  "utilities",
  "ai"
];

export function getToolsByCategory(category: ToolCategory): Tool[] {
  return toolsRegistry
    .filter(tool => tool.category === category)
    .sort((a, b) => b.priority - a.priority);
}

export function getToolsByTag(tag: ToolTag): Tool[] {
  return toolsRegistry
    .filter(tool => tool.tags.includes(tag))
    .sort((a, b) => b.priority - a.priority);
}

export function getTrendingTools(): Tool[] {
  return toolsRegistry
    .filter(tool => tool.isTrending)
    .sort((a, b) => b.priority - a.priority);
}

export function getNewTools(): Tool[] {
  return toolsRegistry
    .filter(tool => tool.isNew)
    .sort((a, b) => b.priority - a.priority);
}

export function searchTools(query: string): Tool[] {
  const q = query.toLowerCase().trim();
  if (!q) return toolsRegistry.sort((a, b) => b.priority - a.priority);
  
  return toolsRegistry
    .filter(tool => 
      tool.name.toLowerCase().includes(q) ||
      tool.description.toLowerCase().includes(q) ||
      tool.tags.some(tag => tag.toLowerCase().includes(q))
    )
    .sort((a, b) => {
      const aNameMatch = a.name.toLowerCase().includes(q) ? 1 : 0;
      const bNameMatch = b.name.toLowerCase().includes(q) ? 1 : 0;
      if (aNameMatch !== bNameMatch) return bNameMatch - aNameMatch;
      return b.priority - a.priority;
    });
}

export function getAllToolsAlphabetically(): Tool[] {
  return [...toolsRegistry].sort((a, b) => a.name.localeCompare(b.name));
}

export function getToolCount(): number {
  return toolsRegistry.length;
}

// Validate registry at module load time - crash fast if misconfigured
import { assertValidToolsRegistry } from '@/lib/entitlements/validate';

if (typeof window === 'undefined') {
  // Only run on server to avoid duplicate checks
  assertValidToolsRegistry(toolsRegistry);
}
