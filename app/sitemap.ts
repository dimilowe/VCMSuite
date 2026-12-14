import type { MetadataRoute } from "next";
import { getSiteUrl } from "@/lib/site-url";
import { query } from "@/lib/db";

export const revalidate = 3600;

type IndexedUrlRow = {
  url: string;
  canonical: string | null;
  updated_at: Date | string | null;
};

const EXCLUDED_PATH_PREFIXES = [
  "/admin",
  "/api",
  "/login",
  "/signup",
  "/dashboard",
  "/settings",
  "/saved",
  "/workspace",
  "/claim-free",
  "/forgot-password",
  "/forgot-username",
  "/reset-password",
];

const EXCLUDED_PATHS = new Set([
  "/offers",
  "/tools/vocal-melody-extractor",
]);

const EXCLUDED_PATH_SUBTREES = [
  "/courses/",
];

function toSameSiteUrl(value: string, siteOrigin: string): string | null {
  try {
    const parsed = new URL(value, siteOrigin);
    if (parsed.origin !== siteOrigin || parsed.search || parsed.hash) return null;
    const pathname = parsed.pathname.replace(/\/+$/, "").toLowerCase() || "/";
    if (
      EXCLUDED_PATH_PREFIXES.some(
        (prefix) => pathname === prefix || pathname.startsWith(`${prefix}/`),
      ) ||
      EXCLUDED_PATHS.has(pathname) ||
      EXCLUDED_PATH_SUBTREES.some((prefix) => pathname.startsWith(prefix)) ||
      /^\/tools\/resource-box\/[^/]+\/(?:embed|success)$/.test(pathname)
    ) {
      return null;
    }
    return parsed.toString();
  } catch {
    return null;
  }
}

function toDate(value: Date | string | null): Date | undefined {
  if (!value) return undefined;
  const date = value instanceof Date ? value : new Date(value);
  return Number.isNaN(date.getTime()) ? undefined : date;
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const siteOrigin = new URL(getSiteUrl()).origin;
  const result = await query(
    `SELECT url, canonical, updated_at
     FROM global_urls
     WHERE is_indexed = true
     ORDER BY url ASC`
  );

  const urls = new Map<string, MetadataRoute.Sitemap[number]>();
  const homepageUrl = `${siteOrigin}/`;
  urls.set(homepageUrl, { url: homepageUrl });

  let skipped = 0;
  for (const row of result.rows as IndexedUrlRow[]) {
    const sitemapUrl = toSameSiteUrl(row.canonical || row.url, siteOrigin);
    if (!sitemapUrl) {
      skipped += 1;
      continue;
    }

    const lastModified = toDate(row.updated_at);
    urls.set(sitemapUrl, {
      url: sitemapUrl,
      ...(lastModified ? { lastModified } : {}),
    });
  }

  if (skipped > 0) {
    console.warn(`[sitemap] Skipped ${skipped} invalid, external, or non-public indexed URLs.`);
  }

  return [...urls.values()];
}
