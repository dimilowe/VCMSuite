import type { Metadata } from "next";
import Link from "next/link";
import HomeToolsGrid from "@/components/home/HomeToolsGrid";
import { ArrowRight } from "lucide-react";
import { HeroSearch } from "@/components/hero-search";
import { PillarCollections } from "@/components/tools/PillarCollections";
import { getAllIndexedPillars } from "@/lib/cms/getPillarBySlug";
import { getToolsForDirectory, type DirectoryTool } from "@/lib/tools/getToolsForDirectory";

export const metadata: Metadata = {
  title: "VCM Suite - Free Online Tools",
  description: "Explore free online tools for creators, businesses, and everyday workflows.",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "VCM Suite - Free Online Tools",
    description: "Explore free online tools for creators, businesses, and everyday workflows.",
    url: "/",
    type: "website",
    siteName: "VCM Suite",
  },
};

export const revalidate = 300;

function generateSchemaMarkup(tools: DirectoryTool[]) {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": "https://vcmsuite.com/",
        url: "https://vcmsuite.com/",
        name: "VCM Suite - Free Online Tools",
        description: "Explore free online tools for creators, businesses, and everyday workflows.",
        isPartOf: {
          "@type": "WebSite",
          name: "VCM Suite",
          url: "https://vcmsuite.com",
        },
      },
      {
        "@type": "ItemList",
        name: "Featured VCM Suite Tools",
        numberOfItems: Math.min(12, tools.length),
        itemListElement: tools.slice(0, 12).map((tool, index) => ({
          "@type": "ListItem",
          position: index + 1,
          item: {
            "@type": "SoftwareApplication",
            name: tool.name,
            description: tool.description,
            url: `https://vcmsuite.com/tools/${tool.slug}`,
            applicationCategory: "WebApplication",
            offers: {
              "@type": "Offer",
              price: "0",
              priceCurrency: "USD",
            },
          },
        })),
      },
    ],
  };
}

export default async function HomePage() {
  const tools = await getToolsForDirectory();
  const pillars = await getAllIndexedPillars();
  const schema = generateSchemaMarkup(tools);
  const toolCount = tools.length;

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />

      <div className="min-h-screen bg-[radial-gradient(circle_at_top,_#fff7ed,_#fff_35%,_#f5f5f4_100%)]">
        <section className="px-4 pb-12 pt-12 md:pb-16 md:pt-20">
          <div className="mx-auto max-w-6xl">
            <div className="grid gap-10 lg:grid-cols-[1.2fr_0.8fr] lg:items-center">
              <div>
                <p className="inline-flex rounded-full border border-orange-200 bg-orange-50 px-4 py-2 text-sm font-semibold text-orange-700">
                  Free tools. Fast workflows. No storefront detour.
                </p>
                <h1 className="mt-5 max-w-4xl text-5xl font-bold tracking-tight text-stone-950 md:text-7xl">
                  A tools-first site for creators, operators, and everyday work.
                </h1>
                <p className="mt-5 max-w-2xl text-lg leading-8 text-stone-600">
                  Search, open, and use {toolCount}+ practical tools across image editing, AI helpers,
                  calculators, file utilities, writing, and workflow cleanup.
                </p>
                <div className="mt-8">
                  <HeroSearch />
                </div>
                <div className="mt-8 flex flex-wrap gap-3 text-sm text-stone-600">
                  <span className="rounded-full border border-stone-200 bg-white px-4 py-2 shadow-sm">
                    {toolCount}+ live tools
                  </span>
                  <span className="rounded-full border border-stone-200 bg-white px-4 py-2 shadow-sm">
                    Free to use
                  </span>
                  <span className="rounded-full border border-stone-200 bg-white px-4 py-2 shadow-sm">
                    Searchable by task
                  </span>
                </div>
              </div>

              <div className="rounded-[2rem] border border-stone-200 bg-white p-8 shadow-xl shadow-stone-200/50">
                <p className="text-sm font-semibold uppercase tracking-[0.2em] text-stone-500">
                  Full Directory
                </p>
                <h2 className="mt-3 text-3xl font-bold text-stone-900">
                  Jump straight into the complete tool library.
                </h2>
                <p className="mt-4 text-stone-600">
                  Browse the full inventory instead of category highlights. Everything lives in one searchable grid now.
                </p>
                <div className="mt-8 flex flex-wrap gap-3">
                  <Link
                    href="/tools"
                    className="inline-flex items-center gap-2 rounded-full bg-orange-500 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-orange-600"
                  >
                    Browse tools <ArrowRight className="h-4 w-4" />
                  </Link>
                  <Link
                    href="/tools/all"
                    className="inline-flex items-center gap-2 rounded-full border border-stone-200 px-5 py-3 text-sm font-semibold text-stone-700 transition-colors hover:border-orange-300 hover:text-orange-600"
                  >
                    View all pages
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="px-4 pb-8">
          <div className="mx-auto max-w-6xl">
            {pillars.length > 0 && <PillarCollections pillars={pillars} />}
          </div>
        </section>

        <section className="px-4 py-8 md:py-12">
          <div className="mx-auto max-w-6xl">
            <HomeToolsGrid tools={tools} />
          </div>
        </section>

        <section className="px-4 py-16">
          <div className="mx-auto flex max-w-5xl flex-col items-center rounded-[2rem] border border-stone-200 bg-white px-8 py-10 text-center shadow-sm">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-stone-500">
              Keep Exploring
            </p>
            <h2 className="mt-3 text-3xl font-bold text-stone-900 md:text-4xl">
              Browse the full directory, jump into Answers, or explore new ideas.
            </h2>
            <p className="mt-4 max-w-2xl text-stone-600">
              The tools directory is the center of the site now. The store still exists, but it no longer leads the experience.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <Link
                href="/tools/all"
                className="inline-flex items-center gap-2 rounded-full bg-orange-500 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-orange-600"
              >
                Browse all tools <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/answers"
                className="rounded-full border border-stone-200 px-5 py-3 text-sm font-semibold text-stone-700 transition-colors hover:border-orange-300 hover:text-orange-600"
              >
                Go to Answers
              </Link>
              <Link
                href="/ideas"
                className="rounded-full border border-stone-200 px-5 py-3 text-sm font-semibold text-stone-700 transition-colors hover:border-orange-300 hover:text-orange-600"
              >
                Explore Ideas
              </Link>
            </div>
          </div>
        </section>
      </div>
    </>
  );
}
