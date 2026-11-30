// u-gentle-marten-81-donut-duel-the-1-kg-high-protein-b7874731
// Golden Ring Donuts: a complete 1 kg high-protein flour donut recipe,
// with exact baker's amounts, timed steps, two glazes, and three fail-proof rules.
// Node 22, stdlib only, no network; writes /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

const text = [
  "GOLDEN RING DONUTS",
  "1 kg high-protein flour — 24 rings.",
  "",
  "DOUGH",
  "1000 g high-protein flour · 11 g instant yeast · 110 g sugar · 15 g fine sea salt · 2 large eggs (~100 g) · 420 ml whole milk at 38°C · 80 g soft unsalted butter",
  "",
  "METHOD",
  "1. Whisk flour, yeast, sugar, salt. Add eggs and warm milk; knead 12 minutes to windowpane.",
  "2. Beat in butter until glossy; rest 20 minutes.",
  "3. Prove 60–90 minutes at 28°C until doubled; roll 1.5 cm, cut 8 cm rings.",
  "4. Prove 30–40 minutes until puffy.",
  "5. Fry 170–175°C, 60–90 seconds a side, until deep gold. Drain 2 minutes on a rack, never on paper.",
  "",
  "GLAZES",
  "Vanilla: 200 g icing sugar, 3 tbsp milk, 1 tsp vanilla. Chocolate: melt 150 g dark chocolate with 40 g butter and flaky salt.",
  "",
  "THREE RULES",
  "1. Oil under 170°C soaks in and turns donuts greasy; over 175°C burns the crust, raw inside — use a thermometer.",
  "2. Never over-prove: dough risen past double collapses in the oil.",
  "3. Glaze while warm and eat the same day — the crumb stays pillowy for hours.",
].join("\n");

const points = [...text].length;
if (points < 1 || points > 1000 || text.trim().length === 0) {
  throw new Error(`entry must be 1-1000 code points, got ${points}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", text, "utf8");
