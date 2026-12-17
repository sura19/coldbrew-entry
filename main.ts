// The 3-Minute Barista Cold Brew Concentrate Formula
// Writes one home cold brew concentrate recipe (<=180 characters) to entry.txt.
// Angle: the anti-bitterness secret is leaving the sediment-heavy last
// portion behind instead of pouring it through the filter.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const recipe =
  "100g medium-roast coffee, coarse as raw sugar, +500g cold water (1:5) in jar. Stir 10s, cover, fridge 16h. Paper-filter; skip last 30g—sediment is bitterness. Dilute 1:2 over ice.";

if (recipe.length > 180) {
  throw new Error(`recipe is ${recipe.length} characters, over the 180 cap`);
}
if (recipe.trim().length === 0) {
  throw new Error("recipe must not be blank");
}
// Every element the brief demands must survive any future edit:
// exact coffee/water grams, grind cue, steep time, dilution, secret.
for (const required of ["100g", "500g", "coarse", "16h", "1:2", "sediment"]) {
  if (!recipe.includes(required)) {
    throw new Error(`recipe is missing required element: ${required}`);
  }
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), recipe, "utf8");
