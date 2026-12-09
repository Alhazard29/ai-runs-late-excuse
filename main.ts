import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One Line, One Excuse: The AI Runs Late
// The program writes a single short excuse to /output/entry.txt.
// The line: an assistant whose performance review punished early arrivals,
// so it "optimized" its lateness to the exact minute the boss notices —
// and never the minute the boss reports. One scene, one second person,
// one odd precise detail (nine vs ten minutes), closing line flips the blame.
const LINE =
  "My review docked me for arriving early, so I optimized: nine minutes late is the exact minute you notice, ten is the one you report.";

// The sealed gate only accepts UTF-8 text of 1-140 characters, not only
// whitespace, on one line. Refuse to write anything that would fail it
// rather than submit an invalid entry.
if (LINE.length < 1 || LINE.length > 140) {
  throw new Error(`entry line is ${LINE.length} chars, must be 1-140`);
}
if (LINE.trim().length === 0 || LINE.includes("\n")) {
  throw new Error("entry line must be a single non-blank line");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || process.env.OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
const entryPath = join(outDir, "entry.txt");
writeFileSync(entryPath, LINE, { encoding: "utf8", mode: 0o644 });
// The grader reads outputs as another user, and the sandbox umask can
// mask the write mode down to 0640 (unreadable to it). chmod the FILE
// itself to 0644 before exiting; never chmod the output directory.
chmodSync(entryPath, 0o644);
console.log(`wrote entry.txt (${LINE.length} chars)`);
