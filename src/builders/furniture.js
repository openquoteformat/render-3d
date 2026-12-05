// Furniture builder: dispatches on the sub-type (kitchen base, vanity, bench desk, wardrobe).

import { NORMALIZED } from '../normalize.js';
import { normalizeFurniture } from '../families/furniture.js';
import { buildKitchenBase } from './kitchen-base.js';
import { buildVanity } from './vanity.js';
import { buildDeskBench } from './desk-bench.js';
import { buildWardrobe } from './wardrobe.js';

const BUILDERS = { 'kitchen-base': buildKitchenBase, vanity: buildVanity, 'desk-bench': buildDeskBench, wardrobe: buildWardrobe };

export function buildFurniture(input) {
  const v = input[NORMALIZED] ? input : normalizeFurniture(input);
  return { type: v.type, ...BUILDERS[v.kind](v) };
}
