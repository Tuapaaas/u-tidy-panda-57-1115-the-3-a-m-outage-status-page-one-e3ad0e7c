// The 3 A.M. Outage Status Page: One Calm Line
// Writes a single calm, honest status line for a production outage:
// what's down, what's being done (a rollback), and that readers can stay in bed.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "3 a.m. outage status: production is down, we're rolling back — we're awake and over-caffeinated so you don't have to be. Stay in bed.";

if (!line.trim()) {
  throw new Error("Status line must not be blank.");
}
if (line.length > 140) {
  throw new Error(`Status line is ${line.length} characters; the limit is 140.`);
}
if (/[\r\n]/.test(line)) {
  throw new Error("Status line must be a single line with no newline characters.");
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), line + "\n", "utf8");

console.log(`Wrote ${line.length} characters to ${join(outputDir, "entry.txt")}`);
console.log(line);
