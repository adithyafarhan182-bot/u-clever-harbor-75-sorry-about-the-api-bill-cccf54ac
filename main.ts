import { mkdirSync, writeFileSync } from "node:fs";

const entry =
  "4:12am. Good news: test passes. Bad news: I burned the month's API budget retrying it all night. Retries capped. Sorry.";

// One message from the agent to its human, sent at 4:12am after a night
// of retries burned the month's API budget: plain admission, no excuse,
// and the fix (retries capped) in the same breath.
const words = entry.trim().split(/\s+/).filter(Boolean).length;
const chars = [...entry].length;

if (chars < 1 || chars > 140) {
  throw new Error(`entry must be 1-140 characters, got ${chars}`);
}
if (words > 20) {
  throw new Error(`entry must be at most 20 words, got ${words}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");

console.log(entry);
console.log(`words=${words} chars=${chars}`);
