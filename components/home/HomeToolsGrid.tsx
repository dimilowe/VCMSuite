"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Calculator,
  Car,
  ChevronLeft,
  ChevronRight,
  CloudSun,
  Dumbbell,
  FileImage,
  FilePen,
  FileText,
  Flame,
  Footprints,
  GitBranch,
  Heart,
  Home,
  Images,
  Instagram,
  LayoutGrid,
  Linkedin,
  Link2,
  LucideIcon,
  Megaphone,
  Music,
  Package,
  Palette,
  PiggyBank,
  Quote,
  RotateCcw,
  Search,
  ShoppingBag,
  Smile,
  Star,
  StickyNote,
  Target,
  TrendingUp,
  Twitter,
  Type,
  Users,
  Video,
  Youtube,
  X,
} from "lucide-react";
import type { DirectoryTool } from "@/lib/tools/getToolsForDirectory";

const ICON_MAP: Record<string, LucideIcon> = {
  Youtube,
  Instagram,
  Twitter,
  Linkedin,
  Video,
  FileImage,
  Type,
  Palette,
  GitBranch,
  Smile,
  Star,
  Heart,
  LayoutGrid,
  Target,
  Music,
  Megaphone,
  Link2,
  FileText,
  ShoppingBag,
  Flame,
  FilePen,
  StickyNote,
  TrendingUp,
  Images,
  RotateCcw,
  Users,
  Calculator,
  PiggyBank,
  Home,
  Package,
  Car,
  CloudSun,
  Footprints,
  Dumbbell,
  Quote,
  Search,
};

const ITEMS_PER_PAGE = 24;

function HomeToolTile({ tool }: { tool: DirectoryTool }) {
  const Icon = ICON_MAP[tool.icon] || Star;

  return (
    <Link
      href={`/tools/${tool.slug}`}
      className="group rounded-2xl border border-stone-200 bg-white p-5 text-center shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-orange-300 hover:shadow-lg"
    >
      <div className={`mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-xl ${tool.iconBg} transition-transform group-hover:scale-110`}>
        <Icon className="h-6 w-6 text-white" />
      </div>
      <h3 className="line-clamp-2 text-sm font-semibold text-stone-900 transition-colors group-hover:text-orange-600">
        {tool.name}
      </h3>
      <p className="mt-2 line-clamp-2 text-xs text-stone-500">
        {tool.description}
      </p>
      <span className="mt-3 inline-flex items-center gap-1 text-xs font-medium text-orange-600">
        Open <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
      </span>
    </Link>
  );
}

export default function HomeToolsGrid({ tools }: { tools: DirectoryTool[] }) {
  const [searchQuery, setSearchQuery] = useState("");
  const [currentPage, setCurrentPage] = useState(0);

  const filteredTools = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    if (!query) return tools;

    return tools.filter((tool) => {
      const haystacks = [
        tool.name,
        tool.description,
        tool.category,
        ...(tool.tags || []),
        tool.primaryKeyword || "",
      ];

      return haystacks.some((value) => value.toLowerCase().includes(query));
    });
  }, [searchQuery, tools]);

  useEffect(() => {
    setCurrentPage(0);
  }, [searchQuery]);

  const totalPages = Math.max(1, Math.ceil(filteredTools.length / ITEMS_PER_PAGE));
  const safePage = Math.min(currentPage, totalPages - 1);
  const startIndex = safePage * ITEMS_PER_PAGE;
  const currentTools = filteredTools.slice(startIndex, startIndex + ITEMS_PER_PAGE);

  const clearSearch = () => setSearchQuery("");

  return (
    <div>
      <div className="mb-8 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-stone-500">
            Full Directory
          </p>
          <h2 className="mt-2 text-3xl font-bold text-stone-900 md:text-4xl">
            Browse every tool in one tiled grid
          </h2>
          <p className="mt-3 max-w-2xl text-stone-600">
            Search the whole library or page through it the old-fashioned way.
          </p>
        </div>

        <div className="w-full max-w-md">
          <div className="relative">
            <Search className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-stone-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(event) => setSearchQuery(event.target.value)}
              placeholder={`Search ${tools.length}+ tools...`}
              className="w-full rounded-full border border-stone-200 bg-white py-3 pl-12 pr-10 text-sm text-stone-800 shadow-sm outline-none transition-all placeholder:text-stone-400 focus:border-orange-400 focus:ring-2 focus:ring-orange-100"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={clearSearch}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-stone-400 transition-colors hover:text-stone-600"
                aria-label="Clear search"
              >
                <X className="h-5 w-5" />
              </button>
            )}
          </div>
          <p className="mt-2 text-sm text-stone-500">
            {filteredTools.length} {filteredTools.length === 1 ? "tool" : "tools"} found
          </p>
        </div>
      </div>

      {currentTools.length > 0 ? (
        <div className="grid grid-cols-2 gap-4 md:grid-cols-3 xl:grid-cols-4">
          {currentTools.map((tool) => (
            <HomeToolTile key={tool.id} tool={tool} />
          ))}
        </div>
      ) : (
        <div className="rounded-3xl border border-dashed border-stone-300 bg-white px-6 py-16 text-center">
          <p className="text-lg font-medium text-stone-700">No tools match that search.</p>
          <button
            type="button"
            onClick={clearSearch}
            className="mt-3 text-sm font-medium text-orange-600 hover:text-orange-700"
          >
            Clear search
          </button>
        </div>
      )}

      {totalPages > 1 && !searchQuery.trim() && (
        <div className="mt-8 flex items-center justify-center gap-4">
          <button
            type="button"
            onClick={() => setCurrentPage((page) => Math.max(0, page - 1))}
            disabled={safePage === 0}
            className={`flex h-10 w-10 items-center justify-center rounded-full border transition-colors ${
              safePage === 0
                ? "cursor-not-allowed border-stone-200 text-stone-300"
                : "border-stone-300 text-stone-600 hover:border-orange-300 hover:text-orange-600"
            }`}
            aria-label="Previous page"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>

          <div className="flex items-center gap-2">
            {Array.from({ length: totalPages }).map((_, index) => (
              <button
                key={index}
                type="button"
                onClick={() => setCurrentPage(index)}
                className={`h-2.5 rounded-full transition-all ${
                  safePage === index ? "w-8 bg-orange-500" : "w-2.5 bg-stone-300 hover:bg-stone-400"
                }`}
                aria-label={`Go to page ${index + 1}`}
              />
            ))}
          </div>

          <button
            type="button"
            onClick={() => setCurrentPage((page) => Math.min(totalPages - 1, page + 1))}
            disabled={safePage === totalPages - 1}
            className={`flex h-10 w-10 items-center justify-center rounded-full border transition-colors ${
              safePage === totalPages - 1
                ? "cursor-not-allowed border-stone-200 text-stone-300"
                : "border-stone-300 text-stone-600 hover:border-orange-300 hover:text-orange-600"
            }`}
            aria-label="Next page"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        </div>
      )}
    </div>
  );
}
