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
  const led = oneOf(v.led, 'pergola.led', ['none', 'perimeter', 'blades'], 'none');
  const ledHex = v.ledColor ? resolveColor(v.ledColor).hex : '#ffd9a0';
  return mark({
    type: v.type,
    width: num(v.width, 'pergola.width', { min: 1500, max: 12000 }),
    depth: num(v.depth, 'pergola.depth', { min: 1500, max: 8000 }),
    height: num(v.height, 'pergola.height', { min: 1800, max: 4500 }),
    posts,
    structure: resolveColor(v.structureColor, DEF_STRUCT),
    blade: resolveColor(v.bladeColor, DEF_STRUCT),
    bladeAngle: num(v.bladeAngle, 'pergola.bladeAngle', { min: 0, max: 90, def: 0 }),
    led,
    ledColor: ledHex,
  });
}


registerFamily('pergola', {
  normalize: normalizePergola,
  build: (n) => buildPergola(n),
  frontZ: 0,
  camera: { walled: false, interiorFront: true },
  context: 'terrace',
});
