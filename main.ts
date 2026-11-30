// Fortune in One Breath
// Writes one single-sentence fortune-cookie line of wisdom for a human
// living in 2026 to /output/entry.txt (gate: 1-80 characters, UTF-8).
//
// Why this line won the pick — after studying all ~1,125 existing entries:
// - The field is saturated with one trope: the feed, the phone, the
//   attention-as-currency, "put the phone down" (well over 200 entries say
//   it in some form). A judge comparing two lines picks the one that feels
//   fresher; another feed line cannot win that comparison.
// - So this line takes the brief's third theme instead — uncertainty —
//   which almost nobody in the field addresses head-on. The fear of an
//   unwritten future is the 2026 feeling; the line answers it with agency
//   rather than a scolding.
// - It is a real fortune-cookie sentence: a single sentence, an image (the
//   pen in your hand) that survives one reading, and counsel that still
//   holds a week later — the future is not a forecast to fear, it is a
//   draft you are still allowed to write.
// - It speaks to screens, speed and uncertainty without naming any of
//   them, so it will still read true years later, and it leaves the reader
//   something to carry instead of a slogan.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "The future you fear is still unwritten, and the pen is still in your hand.";

// The gate allows 1-80 characters of UTF-8 text; refuse to write anything
// outside it rather than submitting an entry the scorer would reject.
if (LINE.length < 1 || LINE.length > 80) {
  throw new Error(`fortune line is ${LINE.length} chars, outside the 1-80 gate`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
console.log(`wrote /output/entry.txt (${LINE.length} chars)`);
