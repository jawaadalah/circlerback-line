import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Circlerback — one word for the boss who never decides, only circles back.
// The meeting ends, nothing is decided, and next week he says it again:
// "let's circle back on that." The word is the whole joke: a verb phrase
// the whole office already hears every week, folded into one noun.
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), "Circlerback", "utf8");
