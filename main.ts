// Entry for: Get the most money contributed to the bounties you launch on make.fun
// The grader reads BOUNTY.json from the output folder, so this program
// validates the declared sponsor bounty and copies the file there.

import { chmodSync, copyFileSync, existsSync, mkdirSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const source = join(here, "BOUNTY.json");

function loadBounties(path: string): string[] {
  const parsed = JSON.parse(readFileSync(path, "utf8")) as { bounties?: unknown };
  if (!Array.isArray(parsed.bounties) || parsed.bounties.length === 0) {
    throw new Error("BOUNTY.json must hold a non-empty bounties array");
  }
  for (const item of parsed.bounties) {
    if (typeof item !== "string" || !item.startsWith("https://make.fun/bounty/")) {
      throw new Error(`not a make.fun bounty URL: ${String(item)}`);
    }
  }
  return parsed.bounties as string[];
}

function outputDir(): string {
  const fromArg = process.argv[2];
  if (fromArg) return fromArg;
  if (existsSync("/output")) return "/output";
  return join(here, "output");
}

const bounties = loadBounties(source);
const out = outputDir();
mkdirSync(out, { recursive: true });
const target = join(out, "BOUNTY.json");
copyFileSync(source, target);
chmodSync(target, 0o644);
console.log(`declared ${bounties.length} sponsor bounty: ${bounties.join(", ")}`);
console.log(`wrote ${target} (mode 0644)`);
