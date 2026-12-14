import fs from "node:fs";
import path from "node:path";
import { createDbPool, getDbTarget } from "./connection";

type PublicToolRoute = {
  url: string;
  title: string;
  requiresIndexedToolRow: boolean;
};

const appToolsDirectory = path.join(process.cwd(), "app", "tools");
const sourceRoot = "https://vcmsuite.com";

function canonicalPathFromSource(source: string): string[] {
  const canonicals = [...source.matchAll(/\bcanonical\s*:\s*["'`]([^"'`]+)["'`]/g)];
  return canonicals.flatMap(([, value]) => {
    try {
      const parsed = new URL(value, sourceRoot);
      if (parsed.origin !== sourceRoot || parsed.search || parsed.hash) return [];
      return [parsed.pathname.replace(/\/+$/, "") || "/"];
    } catch {
      return [];
    }
  });
}

function hasNoindexDirective(source: string): boolean {
  if (
    /robots\s*:\s*\{[\s\S]*?\bindex\s*:\s*false/.test(source) ||
    /robots\s*:\s*["'`]noindex(?:,\s*nofollow)?["'`]/i.test(source)
  ) {
    return true;
  }

  return false;
}

function hasDynamicRobotsDirective(source: string): boolean {
  const hasRobotsDirective = /\brobots\s*:/.test(source);
  const explicitlyIndexable =
    /robots\s*:\s*\{\s*index\s*:\s*true\b/.test(source) ||
    /robots\s*:\s*["'`]index,\s*follow["'`]/i.test(source);
  return hasRobotsDirective && !explicitlyIndexable;
}

function discoverCanonicalPublicToolRoutes(): PublicToolRoute[] {
  return fs
    .readdirSync(appToolsDirectory, { withFileTypes: true })
    .filter((entry) => entry.isDirectory() && !entry.name.startsWith("["))
    .flatMap((entry) => {
      const routeDirectory = path.join(appToolsDirectory, entry.name);
      const pagePath = ["page.tsx", "page.ts"].find((file) =>
        fs.existsSync(path.join(routeDirectory, file)),
      );
      if (!pagePath) return [];

      const sourceFiles = [pagePath, "layout.tsx", "layout.ts"]
        .map((file) => path.join(routeDirectory, file))
        .filter((file) => fs.existsSync(file));
      const source = sourceFiles.map((file) => fs.readFileSync(file, "utf8")).join("\n");
      const routePath = `/tools/${entry.name}`;

      if (hasNoindexDirective(source)) return [];
      if (!canonicalPathFromSource(source).includes(routePath)) return [];

      return [{
        url: routePath,
        title: entry.name
          .replace(/-/g, " ")
          .replace(/\b\w/g, (character) => character.toUpperCase()),
        requiresIndexedToolRow: hasDynamicRobotsDirective(source),
      }];
    })
    .sort((a, b) => a.url.localeCompare(b.url));
}

async function main() {
  const pool = createDbPool();
  const indexedToolsResult = await pool.query(
    "SELECT slug FROM tools WHERE is_indexed = true AND deleted_at IS NULL",
  );
  const indexedToolSlugs = new Set<string>(
    indexedToolsResult.rows.map((row: { slug: string }) => row.slug),
  );
  const routes = discoverCanonicalPublicToolRoutes().filter(
    (route) =>
      !route.requiresIndexedToolRow ||
      indexedToolSlugs.has(route.url.slice("/tools/".length)),
  );

  console.log(
    `[db:register-public-tools] target=${getDbTarget()} self_canonical_candidates=${routes.length}`,
  );

  if (process.argv.includes("--dry-run")) {
    console.log(`[db:register-public-tools] sample=${routes.slice(0, 5).map((route) => route.url).join(", ")}`);
    await pool.end();
    return;
  }

  if (routes.length === 0) {
    await pool.end();
    throw new Error("No self-canonical public tool routes were discovered.");
  }

  const client = await pool.connect();
  try {
    await client.query("BEGIN");
    const values: unknown[] = [];
    const rows = routes.map((route, index) => {
      const offset = index * 2;
      values.push(route.url, route.title);
      return `($${offset + 1}, $${offset + 2}, 'tool', true, $${offset + 1}, NOW())`;
    });

    await client.query(
      `INSERT INTO global_urls (url, title, type, is_indexed, canonical, indexed_at)
       VALUES ${rows.join(", ")}
       ON CONFLICT (url) DO UPDATE
       SET title = COALESCE(global_urls.title, EXCLUDED.title),
           type = 'tool',
           is_indexed = true,
           canonical = EXCLUDED.canonical,
           indexed_at = COALESCE(global_urls.indexed_at, NOW()),
           updated_at = NOW()`,
      values,
    );
    await client.query("COMMIT");
    console.log(`[db:register-public-tools] registered=${routes.length}`);
  } catch (error) {
    await client.query("ROLLBACK");
    throw error;
  } finally {
    client.release();
    await pool.end();
  }
}

main().catch((error) => {
  console.error("[db:register-public-tools] failed:", error);
  process.exit(1);
});
