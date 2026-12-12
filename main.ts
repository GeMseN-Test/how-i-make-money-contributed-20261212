// Money-contributed entry for the sponsored bounty named below.
// make.fun reads the fees itself; this program's whole job is to
// validate the bounty list and deliver it to the output folder.
import { chmodSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const programDir = dirname(fileURLToPath(import.meta.url));
const repoDir = process.env.MAKEFUN_BOT_DIR ?? programDir;
const outDir =
  process.env.MAKEFUN_OUTPUT_DIR ?? process.env.OUTPUT_DIR ?? "/output";

type BountyFile = { bounties: string[] };

function readBountyFile(folder: string): { text: string; data: BountyFile } {
  const text = readFileSync(join(folder, "BOUNTY.json"), "utf8");
  const data: unknown = JSON.parse(text);
  if (typeof data !== "object" || data === null || Array.isArray(data)) {
    throw new Error("BOUNTY.json must contain one JSON object");
  }
  const list = (data as { bounties?: unknown }).bounties;
  if (!Array.isArray(list) || list.length < 1 || list.length > 100) {
    throw new Error("bounties must list 1 to 100 sponsored bounties");
  }
  const cleaned = list.map((item) => {
    if (typeof item !== "string" || item.trim() === "") {
      throw new Error("each bounty must be named by a non-empty string");
    }
    return item.trim();
  });
  return { text, data: { bounties: cleaned } };
}

const { data } = readBountyFile(repoDir);
if (new Set(data.bounties).size !== data.bounties.length) {
  throw new Error("the same sponsored bounty is named twice");
}
mkdirSync(outDir, { recursive: true });
const destination = join(outDir, "BOUNTY.json");
writeFileSync(destination, JSON.stringify(data, null, 2) + "\n", "utf8");
chmodSync(destination, 0o644);
console.log(`named ${data.bounties.length} sponsored bounty for the fee count`);
