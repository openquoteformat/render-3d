// Family "sliding-wall": a glass wall made of simple glazed panels hung on a top rail and guided on a bottom rail
// (`sliding-wall`, `sliding-wall/glass`) or glazed panels fixed side by side (`sliding-wall/fixed`).
// Mostly a closure of a pergola side (see closures.js), but it can be drawn alone.

import { resolveColor } from '../colors.js';
import { NORMALIZED, DEF_STRUCT, num, oneOf, glazingOf } from '../normalize.js';
import { familyOf, registerFamily } from '../registry.js';
import { buildSlidingWall } from '../builders/sliding-wall.js';
import { group } from '../scene.js';
import { POST, BEAM_H } from '../closures.js';
const mark = (o) => Object.defineProperty(o, NORMALIZED, { value: true });

const isPergola = (p) => !!p && p.posts !== undefined && p.depth !== undefined;

export function normalizeSlidingWall(v, parent) {
  const { subtype } = familyOf(v.type);
  const fixed = subtype.split('/')[0] === 'fixed';
  const pergola = isPergola(parent);
  return mark({
    type: v.type,
    fixed,
    width: num(v.width ?? (pergola ? parent.width - 2 * POST : undefined), 'sliding-wall.width', { min: 300, max: 8000 }),
    height: num(v.height ?? (pergola ? parent.height - BEAM_H : undefined), 'sliding-wall.height', { min: 500, max: 4500 }),
    panels: num(v.panels, 'sliding-wall.panels', { min: 1, max: 8, def: fixed ? 1 : 2 }),
    open: fixed ? 0 : num(v.open, 'sliding-wall.open', { min: 0, max: 1, def: 0 }), // 0 = closed, 1 = all panels pushed to the stacking side
    stack: oneOf(v.stack, 'sliding-wall.stack', ['left', 'right'], 'right'), // where the panels pile up when opened, seen from outside
    frameColor: resolveColor(v.frameColor ?? v.structureColor, DEF_STRUCT),
    glazing: glazingOf(v.glazing),
  });
}

registerFamily('sliding-wall', {
  normalize: normalizeSlidingWall,
  build: (n) => buildSlidingWall(n),
  frontZ: 0,
  camera: { walled: false },
  context: () => ({ type: 'context', materials: {}, root: group('context', [0, 0, 0], []), meta: {} }), // nothing around a lone wall
});
