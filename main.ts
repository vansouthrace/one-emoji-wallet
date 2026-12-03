// One Emoji for Your Wallet Today
// Writes exactly one emoji to /output/entry.txt — the wallet's mood today.
import { mkdirSync, writeFileSync } from "node:fs";

const entry = "🪫";

const codePoints = [...entry];
if (codePoints.length !== 1) {
  throw new Error(`Entry must be exactly one emoji, got ${codePoints.length} code points.`);
}
// A wallet mood must be a pictograph, not a letter, digit or punctuation mark.
if (!/\p{Extended_Pictographic}/u.test(entry)) {
  throw new Error("Entry must be a pictographic emoji, not text.");
}
if (entry.trim().length === 0) {
  throw new Error("Entry must not be only whitespace.");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry + "\n", "utf8");
console.log(`Wrote entry (${[...entry].length} emoji): ${entry}`);
