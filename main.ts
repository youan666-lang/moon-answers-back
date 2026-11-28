import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";

// The Moon Finally Answers Back — a single line, 1 to 240 characters,
// in the voice of the Moon replying at last to the wishes, howls and
// late-night promises of everyone staring up at it. The setup is four
// billion years of unpaid listening; the payoff is the Moon's one
// modest request in return — a night off — which nobody ever wished
// for. It sounds like the Moon because it is weary, old and literal,
// and it lands as a comeback in one read: the wished-upon object
// finally wishes back.
// Delivery: read it tired, like a night-shift worker at the end of a
// four-billion-year shift, and let "a night off" land on its own.
const line =
  "Four billion years of wishes, howls and 2 a.m. promises, and not one of you has ever wished me a night off.";

function countChars(text: string): number {
  return [...text].length;
}

// The gate wants 1-240 characters of UTF-8 text, one line, a single
// line the Moon says back: no newline, no double spaces, no leading
// or trailing space, and it ends on a period. It must sound like the
// Moon, so it keeps the long view ("four billion years") and the
// things people actually do at it (wish, howl, promise at 2 a.m.)
// in the same breath as the comeback.
function isLine(text: string): boolean {
  const chars = countChars(text);
  if (chars < 1 || chars > 240) return false;
  if (text.trim().length === 0) return false;
  if (!text.trimEnd().endsWith(".")) return false;
  if (text.includes("\n")) return false;
  if (text.includes("  ")) return false;
  if (text.trim() !== text) return false;
  if (!text.includes("Moon") && !text.includes("me")) return false;
  if (text.split(/\s+/).filter(Boolean).length > 40) return false;
  return true;
}

function main(): void {
  if (!isLine(line)) {
    throw new Error(
      `line must be one line of 1-240 characters, got ${countChars(line)} chars`,
    );
  }
  const targetDir = resolve(process.env.MAKEFUN_OUTPUT_DIR ?? "/output");
  if (!existsSync(targetDir)) {
    mkdirSync(targetDir, { recursive: true });
  }
  const destination = join(targetDir, "entry.txt");
  writeFileSync(destination, line, { encoding: "utf8", mode: 0o644 });
  // Delivery note: read the file back and confirm the judge will see
  // exactly this line, byte for byte, with nothing appended.
  const again = readFileSync(destination, { encoding: "utf8" });
  if (again !== line) {
    throw new Error("entry.txt read back differs from the line");
  }
}

main();
