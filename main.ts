// The Worst Excuse for Replying "k" to a Three-Paragraph Message.
// Writes one funny one-line excuse to /output/entry.txt (1-280 chars, UTF-8).
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const ENTRY =
  "I read all three paragraphs, nodded along like your therapist, then my thumbs went on strike and 'k' was the only word the union would authorise.";

const outPath = process.env.OUTPUT_PATH ?? "/output/entry.txt";
mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, ENTRY, "utf8");
console.log(`Wrote ${[...ENTRY].length} chars to ${outPath}`);
