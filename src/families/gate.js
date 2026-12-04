// Family "gate": normalisation + registration (see registry.js and AGENTS.md, "Adding a product family").
// Types: `gate/swing` (one or two hinged leaves), `gate/sliding` (one leaf on a track). Fields: VISUAL-FIELDS.md.

import { resolveColor } from '../colors.js';
import { NORMALIZED, DEF_STRUCT, num, oneOf } from '../normalize.js';
import { familyOf, registerFamily } from '../registry.js';
import { buildGate, buildGateContext, POST } from '../builders/gate.js';
const mark = (o) => Object.defineProperty(o, NORMALIZED, { value: true });

export const INFILLS = ['bars', 'slats', 'solid', 'mesh', 'semi-open'];

export function normalizeGate(v) {
  const { subtype } = familyOf(v.type);
  const sliding = subtype === 'sliding';
  // `style` and `top` are accepted as short aliases of the profile members `infill` and `topShape`.
  const infill = oneOf(v.infill ?? v.style, 'gate.infill', INFILLS, 'bars');
  const width = num(v.width, 'gate.width', { min: 800, max: 8000 });
  const height = num(v.height, 'gate.height', { min: 800, max: 3000 });
  const leaves = sliding ? 1 : num(v.leaves, 'gate.leaves', { min: 1, max: 2, def: 1 });
  if (!Number.isInteger(leaves)) throw new RangeError(`gate.leaves must be 1 or 2, got ${leaves}`);
  const color = resolveColor(v.color, DEF_STRUCT);
  return mark({
    type: v.type,
    sliding,
    width,
    height,
    leaves,
    split: leaves === 2 ? oneOf(v.split, 'gate.split', ['equal', 'unequal'], 'equal') : 'equal',
    topShape: oneOf(v.topShape ?? v.top, 'gate.topShape', ['straight', 'arched'], 'straight'),
    infill,
    slatDirection: oneOf(v.slatDirection, 'gate.slatDirection', ['vertical', 'horizontal'], 'horizontal'),
    color,
    // Swing: which way the leaves open. Sliding: the side the leaf slides to (as seen from the exterior).
    opening: sliding ? oneOf(v.opening, 'gate.opening', ['left', 'right'], 'left') : oneOf(v.opening, 'gate.opening', ['inward', 'outward'], 'inward'),
    hinge: oneOf(v.hinge, 'gate.hinge', ['left', 'right'], 'left'), // single swing leaf only
    open: num(v.open, 'gate.open', { min: 0, max: 1, def: 0 }),
    posts: v.posts !== false,
    motor: v.motor === true,
    // Footprint including the posts: what a side-by-side component (mount left / right) is spaced with.
    span: width + (v.posts !== false ? 2 * POST : 0),
  });
}

registerFamily('gate', {
  normalize: normalizeGate,
  build: (n) => buildGate(n),
  frontZ: 0,
  camera: { walled: false },
  context: (root, bounds) => buildGateContext(root, bounds),
});
