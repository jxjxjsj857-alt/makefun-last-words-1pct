/**
 * Last Words at 1 Percent.
 *
 * The phone confesses on its deathbed: it was never really dying. The
 * 1% battery icon lingers far longer than 1% should, so the phone uses
 * that borrowed time for one last act of tough love — it faked its own
 * death just to get its owner to put it down and go outside for once.
 * The joke flips the tired "begging the charger" move: the phone is not
 * afraid of dying, it staged the whole thing, and its last words are a
 * smug "You're welcome." The detail is true to a real phone (1% that
 * hangs on for forty minutes) and the voice is the phone's own.
 */
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "I've been at 1% for forty minutes — I wasn't dying, I just wanted you to put me down and go outside for once. You're welcome.";

const outDir =
  process.env.MAKEFUN_OUTPUT_DIR || process.env.OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, ENTRY, "utf-8");
console.log(`wrote ${outPath} (${[...ENTRY].length} characters)`);
