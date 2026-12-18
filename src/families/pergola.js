// Family "pergola": normalisation + registration (see registry.js and AGENTS.md, "Adding a product family").

import { VisualError, resolveColor } from '../colors.js';
import { NORMALIZED, DEF_STRUCT, DEF_WHITE, num, oneOf, glazingOf, flip } from '../normalize.js';
import { familyOf, registerFamily } from '../registry.js';
import { buildPergola } from '../builders/pergola.js';
const mark = (o) => Object.defineProperty(o, NORMALIZED, { value: true });

export function normalizePergola(v) {
  familyOf(v.type);
  const posts = v.posts ?? 4;
  if (posts !== 2 && posts !== 4) throw new VisualError(`pergola.posts must be 2 or 4, got ${JSON.stringify(v.posts)}`);
  // `led`: none, a strip round the inside of the beams (`perimeter`), a strip under each blade (`blades`) or both (`all`).
  const led = oneOf(v.led, 'pergola.led', ['none', 'perimeter', 'blades', 'all'], 'none');
  // Roof: louvres (default), a stretched fabric (`pergola/retractable`, `pergola/folding`) or fixed panels (`pergola/fixed-roof`); `roof` says it outright.
  const roof = oneOf(v.roof, 'pergola.roof', ['louvres', 'fabric', 'panel'], /retractable|folding/.test(v.type) ? 'fabric' : /fixed/.test(v.type) ? 'panel' : 'louvres');
  const ledHex = v.ledColor ? resolveColor(v.ledColor).hex : '#ffd9a0';
  // Roof colour of the `fabric` and `panel` roofs (the louvres take `bladeColor`): ivory canvas / blue-grey glass by default; a `matt` finish makes a panel opaque.
  const roofColor = v.roofColor ? resolveColor(v.roofColor) : null;
  return mark({
    type: v.type,
    width: num(v.width, 'pergola.width', { min: 1500, max: 12000 }),
    depth: num(v.depth, 'pergola.depth', { min: 1500, max: 8000 }),
    height: num(v.height, 'pergola.height', { min: 1800, max: 4500 }),
    posts,
    structure: resolveColor(v.structureColor, DEF_STRUCT),
    blade: resolveColor(v.bladeColor, DEF_STRUCT),
    bladeAngle: num(v.bladeAngle, 'pergola.bladeAngle', { min: 0, max: 90, def: 0 }),
    roof,
    led,
    ledColor: ledHex,
    // The LEDs change colour slowly (RGB light) instead of keeping `ledColor`.
    ledCycle: v.ledCycle === true,
    // Recessed spots under the front beam (a count, drawn up to 12) and intermediate posts across the front face (a count, up to 6).
    spots: Math.round(num(v.spots, 'pergola.spots', { min: 0, max: 200, def: 0 })),
    midPosts: Math.round(num(v.midPosts, 'pergola.midPosts', { min: 0, max: 6, def: 0 })),
    roofColor,
  });
}


registerFamily('pergola', {
  normalize: normalizePergola,
  build: (n) => buildPergola(n),
  frontZ: 0,
  camera: { walled: false, interiorFront: true },
  context: 'terrace',
});
