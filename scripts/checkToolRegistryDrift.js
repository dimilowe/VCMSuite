#!/usr/bin/env node

const fs = require("fs");
const path = require("path");

const root = process.cwd();
const registryPath = path.join(root, "data", "toolsRegistry.ts");
const manifestPath = path.join(root, "generated", "toolRouteManifest.ts");
const appToolsDir = path.join(root, "app", "tools");
const appApiToolsDir = path.join(root, "app", "api", "tools");

const strictAll = process.argv.includes("--strict-all");

function read(filePath) {
  return fs.readFileSync(filePath, "utf8");
}

function listDirs(dirPath) {
  if (!fs.existsSync(dirPath)) return [];
  return fs
    .readdirSync(dirPath, { withFileTypes: true })
    .filter((entry) => entry.isDirectory())
    .map((entry) => entry.name);
}

function walkFiles(dirPath) {
  if (!fs.existsSync(dirPath)) return [];

  const out = [];
  const stack = [dirPath];

  while (stack.length > 0) {
    const current = stack.pop();
    for (const entry of fs.readdirSync(current, { withFileTypes: true })) {
      const fullPath = path.join(current, entry.name);
      if (entry.isDirectory()) {
        stack.push(fullPath);
      } else {
        out.push(fullPath);
      }
    }
  }

  return out;
}

function extractRegistrySlugs(source) {
  return [...source.matchAll(/slug:\s*"([^"]+)"/g)].map((match) => match[1]);
}

function extractManifestSlugs(source) {
  return [...source.matchAll(/"slug":\s*"([^"]+)"/g)].map((match) => match[1]);
}

function getToolServerGateSlugs() {
  const slugs = new Set();

  for (const slug of listDirs(appToolsDir)) {
    const pagePath = path.join(appToolsDir, slug, "page.tsx");
    if (!fs.existsSync(pagePath)) continue;

    const source = read(pagePath);
    const matches = source.matchAll(/<ToolServerGate\s+slug=["']([^"']+)["']/g);
    for (const match of matches) {
      slugs.add(match[1]);
    }
  }

  return slugs;
}

function getGatedApiSlugs() {
  const slugs = new Set();

  for (const slug of listDirs(appApiToolsDir)) {
    const toolDir = path.join(appApiToolsDir, slug);
    const files = walkFiles(toolDir).filter((file) => file.endsWith(".ts") || file.endsWith(".tsx"));
    const hasGate = files.some((file) => {
      const source = read(file);
      return source.includes("gateToolForRequest(") || source.includes("withToolGate(");
    });

    if (hasGate) {
      slugs.add(slug);
    }
  }

  return slugs;
}

function printList(title, values) {
  if (values.length === 0) return;

  console.error(`\n${title}`);
  for (const value of values) {
    console.error(`  - ${value}`);
  }
}

const registrySlugs = extractRegistrySlugs(read(registryPath));
const manifestSlugs = extractManifestSlugs(read(manifestPath));
const registrySet = new Set(registrySlugs);
const manifestSet = new Set(manifestSlugs);

const routeMissingFromRegistry = manifestSlugs.filter((slug) => !registrySet.has(slug));
const registryMissingRoute = registrySlugs.filter((slug) => !manifestSet.has(slug));

const gatedSlugs = new Set([...getToolServerGateSlugs(), ...getGatedApiSlugs()]);
const gatedMissingFromRegistry = routeMissingFromRegistry.filter((slug) => gatedSlugs.has(slug));

if (gatedMissingFromRegistry.length > 0) {
  printList("Gated route-backed tools missing from data/toolsRegistry.ts:", gatedMissingFromRegistry);
  console.error("\nAdd these tools to data/toolsRegistry.ts or they may fail with Tool not found when the DB row is missing.");
  process.exit(1);
}

if (strictAll && routeMissingFromRegistry.length > 0) {
  printList("Route-backed tools missing from data/toolsRegistry.ts:", routeMissingFromRegistry);
  console.error("\nRun without --strict-all to fail only on gated tool drift.");
  process.exit(1);
}

if (routeMissingFromRegistry.length > 0) {
  printList("Warning: route-backed tools not present in data/toolsRegistry.ts:", routeMissingFromRegistry);
}

if (registryMissingRoute.length > 0) {
  printList("Warning: registry tools without direct app/tools route:", registryMissingRoute);
}

console.log(
  `Tool registry drift check passed. registry=${registrySlugs.length}, manifest=${manifestSlugs.length}, gatedMissing=0, routeMissing=${routeMissingFromRegistry.length}`
);
