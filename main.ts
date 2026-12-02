import { writeFileSync, mkdirSync } from 'node:fs';
import { join, dirname } from 'node:path';

// One line, at most 1000 characters, written to the output dir.
const ENTRY =
  "Upgrade one pack (instant ramen; keep the noodles, use half the seasoning). Broth: 500 ml water, 1 tbsp white miso, 1 tsp toasted sesame oil, 1 grated garlic clove, 2 ginger slices; simmer 3 min. Protein: brown 100 g ground pork 3 min in the pot first; finish with 1 egg, lid on, off heat, 2 min. Vegetables: 80 g napa cabbage (stems 2 min ahead), 30 g carrot coins, 1 sliced scallion. Finish: half the seasoning packet, 1 tsp rice vinegar, chili crisp to taste, toasted sesame. Variations: (1) miso-butter corn \u2014 +60 g corn, +10 g butter; (2) cold-night curry \u2014 +1/2 tsp curry powder, +1 tbsp coconut milk. Tips: undercook noodles 1 min, they finish in the broth; season after tasting, the miso carries the salt; add vinegar off the heat so the broth stays bright.";

const out = process.env.MAKEFUN_OUTPUT_DIR || '/output';
mkdirSync(out, { recursive: true });
writeFileSync(join(out, 'entry.txt'), ENTRY, 'utf8');
console.log('entry.txt written:', ENTRY.length, 'chars');
