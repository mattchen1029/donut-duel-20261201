import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// 1 KG HIGH-PROTEIN DONUTS — one complete recipe for 1 kg of strong flour.
// Baker's percentages: yeast 1%, sugar 11%, salt 1.8%, butter 9%,
// liquid (milk + eggs) 57% hydration — proportions a baker would trust.
const RECIPE = `1 KG HIGH-PROTEIN DONUTS — about 24

DOUGH
1000 g high-protein flour, 10 g instant yeast, 110 g sugar, 18 g salt, 3 eggs (150 g), 420 ml warm milk (35°C), 90 g soft butter.

1. Mix flour, yeast, sugar and salt. Add eggs and milk; knead 10 min until smooth. Add butter; knead 8 min more until soft, stretchy and passing the windowpane test. Rest dough 15 min — strong flour needs this to relax.
2. Shape into 24 balls, flatten, cut holes. Proof 60–75 min at 28°C until doubled and puffy; a gentle poke springs back slowly.
3. Fry in oil at 175°C, 60–90 sec per side, until deep golden. Drain 2 min on a rack, never on paper.

TOPPINGS
• Vanilla glaze: whisk 200 g icing sugar, 3 tbsp milk, 1 tsp vanilla; dip warm donuts.
• Cinnamon sugar: toss hot donuts in 100 g sugar + 2 tsp cinnamon.

TIPS
1. Oil below 170°C soaks in — keep it 175–180°C.
2. Never over-proof: collapsed donuts fry flat and dense.
3. Fry 3–4 at a time so the oil stays hot and the centres stay soft.`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const length = [...RECIPE].length;
if (length < 1 || length > 1000 || RECIPE.trim().length === 0) {
  throw new Error(`Recipe must be 1–1000 non-blank characters, got ${length}`);
}
console.log(`Writing 1 kg high-protein donut recipe (${length} characters) to ${outDir}`);
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), RECIPE, "utf8");
console.log("Done.");
