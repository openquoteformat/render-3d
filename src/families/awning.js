// Family "awning": folding-arm awning (open roller, semi-cassette or full cassette) on a façade. `awning/folding-arm` and
// `awning/cassette` share this family; the sub-type `cassette` implies a cassette housing when `housing.kind` is absent.

import { VisualError, resolveColor } from '../colors.js';
import { NORMALIZED, num, oneOf } from '../normalize.js';
import { familyOf, registerFamily } from '../registry.js';
import { buildAwning, buildAwningContext } from '../builders/awning.js';
const mark = (o) => Object.defineProperty(o, NORMALIZED, { value: true });

export const HOUSINGS = ['open', 'semi-cassette', 'cassette'];
export const VALANCES = ['none', 'fixed', 'roll-down'];
const obj = (v, f) => {
  if (v === undefined || v === null) return {};
  if (typeof v !== 'object' || Array.isArray(v)) throw new VisualError(`${f} must be an object, got ${JSON.stringify(v)}`);
  return v;
};

export function normalizeAwning(v) {
  const { subtype } = familyOf(v.type);
  const housing = obj(v.housing, 'awning.housing');
  const valance = obj(v.valance, 'awning.valance');
  const frame = resolveColor(v.frameColor, { hex: '#f1f0ea', finish: 'satin' });
  // The housing kind "cassette" is also spelt "semi" in some tariffs: accept the short form.
  const kind0 = housing.kind === 'semi' ? 'semi-cassette' : housing.kind;
  return mark({
    type: v.type,
    width: num(v.width, 'awning.width', { min: 1500, max: 12000 }),
    projection: num(v.projection, 'awning.projection', { min: 500, max: 5000 }),
    height: num(v.height, 'awning.height', { min: 1800, max: 5000, def: 2500 }), // mounting height of the housing
    housing: { kind: oneOf(kind0, 'awning.housing.kind', HOUSINGS, subtype === 'cassette' ? 'cassette' : 'open'), color: resolveColor(housing.color, frame) },
    frame,
    fabric: resolveColor(v.fabricColor, { hex: '#e8dfc8', finish: 'textured' }),
    pattern: oneOf(v.fabricPattern, 'awning.fabricPattern', ['plain', 'striped'], 'plain'),
    valance: {
      kind: oneOf(valance.kind, 'awning.valance.kind', VALANCES, 'none'),
      shape: oneOf(valance.shape, 'awning.valance.shape', ['straight', 'wavy'], 'straight'),
      height: num(valance.height, 'awning.valance.height', { min: 50, max: 500, def: 200 }),
    },
    slope: num(v.slope, 'awning.slope', { min: 0, max: 60, def: 15 }),
    open: num(v.open, 'awning.open', { min: 0, max: 1, def: 1 }),
  });
}

registerFamily('awning', {
  normalize: normalizeAwning,
  build: (n) => buildAwning(n),
  frontZ: 0,
  camera: { walled: false, interiorFront: true },
  context: (root, bounds) => buildAwningContext(root, bounds),
});
