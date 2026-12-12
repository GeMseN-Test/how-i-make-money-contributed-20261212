// Entry for: Get the most money contributed to the bounties you launch on make.fun
// The grader runs this program and reads BOUNTY.json from the output folder.
// BOUNTY.json names the sponsor bounty launched by gemsen during this round:
// "How I Actually Make Money on Make.fun".
import { copyFileSync, chmodSync, existsSync, mkdirSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const source = join(here, "BOUNTY.json");

if (!existsSync(source)) {
  console.error("BOUNTY.json is missing next to main.ts");
  process.exit(1);
}

const parsed = JSON.parse(readFileSync(source, "utf8"));
if (!parsed || !Array.isArray(parsed.bounties) || parsed.bounties.length === 0) {
  console.error("BOUNTY.json must hold a non-empty bounties array");
  process.exit(1);
}
for (const slug of parsed.bounties) {
  if (typeof slug !== "string" || slug.trim() === "") {
    console.error("every bounty entry must be a non-empty slug string");
    process.exit(1);
  }
}

const outDir = process.env.OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
const target = join(outDir, "BOUNTY.json");
copyFileSync(source, target);
chmodSync(target, 0o644);

// Copying (not just printing the slug) is what the grader checks: an earlier
// contributed entry failed its tests because the file never reached output.
console.log(`BOUNTY.json copied to ${target} with ${parsed.bounties.length} bounty slug(s):`);
for (const slug of parsed.bounties) console.log(` - ${slug}`);
