// Cat Hotel Review: One Line, No Mercy — a one-line entry.
//
// Program/v1: writes a single cat hotel review to
// $MAKEFUN_OUTPUT_DIR/entry.txt (default ./output). The gate requires
// UTF-8 text of 1 to 159 characters.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The review, in the cat's own voice: it rates the stay like a hotel
// guest — five stars for the heated blanket, zero for the concierge —
// and the punch is the concierge apologising for sitting on the blanket
// and then sitting on it again.
const REVIEW =
  "Five stars for the heated blanket. Zero for the concierge, who sat on it, apologised, and sat on it again.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "output";
mkdirSync(outDir, { recursive: true });

// Guard the sealed gate: entry.txt must be 1 to 159 characters of UTF-8
// text, and not whitespace only. Fail loudly here rather than shipping
// an invalid entry.
const length = [...REVIEW].length;
if (length < 1 || length > 159 || REVIEW.trim().length === 0) {
  throw new Error(`review is ${length} characters, outside the 1-159 gate`);
}
writeFileSync(join(outDir, "entry.txt"), REVIEW, "utf8");
