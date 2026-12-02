// The Houseplant's Complaint, One Line
// make.fun bounty: u-anik-hasan-the-houseplant-s-complaint-one-line-de7541cb
// Program writes one text message from a thirsty houseplant to its owner
// (a single line, at most 20 words, 1-140 characters) to /output/entry.txt.
// Node 22 stdlib only, no network, no secrets.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Seven days without water. My leaves are crispy, my soil is dust, and you just refilled the coffee machine. Again.";

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const text = LINE.trim();
if (text.length < 1 || text.length > 140 || !/\S/.test(text)) {
  throw new Error(`entry must be 1-140 non-blank characters, got ${text.length}`);
}
if (text.includes("\n")) {
  throw new Error("entry must be a single line");
}
const words = text.split(/\s+/).filter(Boolean);
if (words.length > 20) {
  throw new Error(`entry must be at most 20 words, got ${words.length}`);
}
if (words.length < 1) {
  throw new Error("entry must hold at least one word");
}
writeFileSync(join(outDir, "entry.txt"), text, "utf8");
console.log(`Wrote ${text.length} chars to ${join(outDir, "entry.txt")}`);
