// Pets Complain: One Line, One Laugh — entry program.
// Writes a single-line complaint, in a cat's voice, to entry.txt
// and validates it against the competition gate:
//   - UTF-8 text, 1 to 140 characters
//   - not whitespace-only
//   - a single line (no embedded newlines)
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "I sat on your laptop mid-call because you moved my sunbeam chair six inches left and called it 'feng shui'.";

function main(): void {
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });

  // Gate validation before writing anything.
  if (LINE.length < 1 || LINE.length > 140) {
    throw new Error(`line is ${LINE.length} chars, must be 1-140`);
  }
  if (LINE.trim().length === 0) {
    throw new Error("line must not be whitespace-only");
  }
  if (LINE.includes("\n") || LINE.includes("\r")) {
    throw new Error("line must be a single line");
  }

  writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
  // No trailing newline: the file holds exactly the line, nothing more.
  console.log(`wrote entry.txt (${LINE.length} chars)`);
}

main();
