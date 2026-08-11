import fs from "node:fs";
import path from "node:path";

const inventory = process.argv[2] || "docs/tinywow-tool-inventory.csv";
const root = process.cwd();

function parseCsv(text) {
  const rows = [];
  let row = [], cell = "", quoted = false;
  for (let i = 0; i < text.length; i++) {
    const char = text[i];
    if (quoted) {
      if (char === '"' && text[i + 1] === '"') { cell += '"'; i++; }
      else if (char === '"') quoted = false;
      else cell += char;
    } else if (char === '"') quoted = true;
    else if (char === ",") { row.push(cell); cell = ""; }
    else if (char === "\n") { row.push(cell); rows.push(row); row = []; cell = ""; }
    else if (char !== "\r") cell += char;
  }
  if (cell || row.length) { row.push(cell); rows.push(row); }
  return rows;
}

const [headers, ...data] = parseCsv(fs.readFileSync(inventory, "utf8"));
const rows = data
  .filter(row => row.length === headers.length)
  .map(row => Object.fromEntries(headers.map((key, i) => [key, row[i]])));
const allowed = new Set(["completed", "existing", "excluded", "excluded-technical"]);
const errors = [];

if (rows.length !== 268) errors.push(`Expected 268 inventory rows; found ${rows.length}.`);
for (const row of rows) if (!allowed.has(row.status)) errors.push(`${row.source_path}: unresolved status ${row.status}`);

const sitemap = fs.readFileSync(path.join(root, "app/sitemap.ts"), "utf8");
const registry = fs.readFileSync(path.join(root, "data/toolsRegistry.ts"), "utf8");
const completed = rows.filter(row => row.status === "completed");
const canonicals = new Set();

function routeSourceWithToolComponents(pagePath, seen = new Set()) {
  if (seen.has(pagePath) || !fs.existsSync(pagePath)) return "";
  seen.add(pagePath);
  const source = fs.readFileSync(pagePath, "utf8");
  let combined = source;
  for (const match of source.matchAll(/from\s*["']@\/components\/tools\/([^"']+)["']/g)) {
    const component = path.join(root, "components/tools", `${match[1]}.tsx`);
    combined += `\n${routeSourceWithToolComponents(component, seen)}`;
  }
  return combined;
}

for (const row of completed) {
  const canonical = row.vcm_path;
  const relative = canonical.replace(/^\//, "");
  const pagePath = path.join(root, "app", relative, "page.tsx");
  if (!fs.existsSync(pagePath)) { errors.push(`${row.source_path}: missing ${relative}/page.tsx`); continue; }
  const source = fs.readFileSync(pagePath, "utf8");
  if (!/export const metadata|export const generateMetadata/.test(source)) errors.push(`${canonical}: missing exported metadata`);
  if (!/title\s*:/.test(source)) errors.push(`${canonical}: missing metadata title`);
  if (!/description\s*:/.test(source)) errors.push(`${canonical}: missing metadata description`);
  const declaredCanonical = source.match(/canonical\s*:\s*["']([^"']+)["']/)?.[1];
  if (declaredCanonical !== canonical) errors.push(`${canonical}: metadata canonical is ${declaredCanonical || "missing"}`);
  const renderedSource = routeSourceWithToolComponents(pagePath);
  if (!/<h1\b/i.test(renderedSource)) errors.push(`${canonical}: no H1 found in page or imported tool-page components`);
  if (!/DedicatedToolSeo|application\/ld\+json|FAQPage/.test(renderedSource)) errors.push(`${canonical}: no dedicated SEO/structured-content component found`);
  if (!sitemap.includes(canonical)) errors.push(`${canonical}: missing sitemap entry`);
  const slug = canonical.split("/").filter(Boolean).at(-1);
  if (slug && !registry.includes(`slug: "${slug}"`) && !registry.includes(`slug: '${slug}'`)) errors.push(`${canonical}: missing tools registry slug`);
  canonicals.add(canonical);
}

for (const row of rows.filter(row => row.status.startsWith("excluded"))) {
  const relative = row.vcm_path.replace(/^\//, "");
  const pagePath = path.join(root, "app", relative, "page.tsx");
  if (fs.existsSync(pagePath)) errors.push(`${row.source_path}: excluded route unexpectedly has an indexable page at ${row.vcm_path}`);
}

const counts = Object.fromEntries([...allowed].map(status => [status, rows.filter(row => row.status === status).length]));
if (errors.length) {
  console.error(`TinyWow completion audit failed with ${errors.length} issue(s):`);
  for (const error of errors) console.error(`  - ${error}`);
  process.exit(1);
}
console.log(`TinyWow completion audit passed. rows=${rows.length}, uniqueCompletedCanonicals=${canonicals.size}, completed=${counts.completed}, existing=${counts.existing}, excluded=${counts.excluded}, excludedTechnical=${counts["excluded-technical"]}`);
