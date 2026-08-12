import { NextResponse } from "next/server";
import { query } from "@/lib/db";
import { generatedToolRouteManifest } from "@/generated/toolRouteManifest";

export async function GET() {
  const toolsBySlug = new Map<string, { slug: string; name: string; icon: string; priority: number }>(
    generatedToolRouteManifest.map((tool) => [tool.slug, {
      slug: tool.slug,
      name: tool.name,
      icon: tool.icon || "Wrench",
      priority: tool.priority ?? 1000,
    }]),
  );

  try {
    const result = await query(
      `SELECT slug, name, icon, priority
       FROM tools
       WHERE in_directory = true
       ORDER BY priority DESC NULLS LAST, name ASC`
    );

    for (const row of result.rows as { slug: string; name: string; icon: string | null; priority: number | null }[]) {
      toolsBySlug.set(row.slug, {
        slug: row.slug,
        name: row.name || row.slug,
        icon: row.icon || "Wrench",
        priority: row.priority ?? toolsBySlug.get(row.slug)?.priority ?? 1000,
      });
    }
  } catch (error) {
    console.error("Error fetching tools for search:", error);
  }

  const tools = [...toolsBySlug.values()]
    .sort((a, b) => a.priority - b.priority || a.name.localeCompare(b.name))
    .map(({ priority: _priority, ...tool }) => tool);
  return NextResponse.json({ tools }, { headers: { "Cache-Control": "public, max-age=300, stale-while-revalidate=3600" } });
}
