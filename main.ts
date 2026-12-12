// The Funniest One-Line Excuse Your Wi-Fi Gave for Dropping
// Entry program: writes the one-line excuse to /output/entry.txt
// (OUTPUT_DIR may override the directory for local runs).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Final: landlord voice, blinking amber light as eviction notice,
// expired IP lease, and the printer paying rent in toner — punchline last.
const line =
  "I'm not flaky, I'm a landlord: that blinking amber light was your eviction notice — your IP lease expired, so the printer got your address, first month's rent paid in toner.";

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
console.log(line);
