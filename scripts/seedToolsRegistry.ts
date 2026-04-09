import { loadEnvConfig } from "@next/env";

loadEnvConfig(process.cwd());

async function main() {
  const mod = await import("./migrateToolsToDb");
  const result = await mod.migrateToolsToDatabase();

  console.log("\nSeed complete.");
  console.log(JSON.stringify(result, null, 2));
}

main().catch((error) => {
  console.error("Tool registry seed failed:", error);
  process.exit(1);
});
