// Family "bicycle": normalisation + registration (see registry.js and AGENTS.md, "Adding a product family").
// Sub-type: `bicycle/city` (a diamond-frame road or city bike). No width / height / depth: the size follows from the frame size and the wheels.

import { VisualError, resolveColor } from '../colors.js';
import { NORMALIZED, oneOf } from '../normalize.js';
import { familyOf, registerFamily } from '../registry.js';
import { buildBicycle, buildBicycleContext } from '../builders/bicycle.js';
const mark = (o) => Object.defineProperty(o, NORMALIZED, { value: true });

function bool(v, field, def) {
  if (v === undefined || v === null) return def;
  if (typeof v !== 'boolean') throw new VisualError(`${field} must be true or false, got ${JSON.stringify(v)}`);
  return v;
}

export function normalizeBicycle(v) {
  const { subtype } = familyOf(v.type);
  const usage = oneOf(v.usage, 'bicycle.usage', ['city', 'race'], 'city');
  const wheel = oneOf(v.wheelDiameter, 'bicycle.wheelDiameter', [26, 28], 28);
  return mark({
    type: v.type,
    subtype: subtype || 'city',
    frameSize: oneOf(v.frameSize, 'bicycle.frameSize', ['s', 'm', 'l'], 'm'),
    wheelDiameter: wheel,
    outerDiameter: wheel === 26 ? 660 : 700, // tyre included
    color: resolveColor(v.color, { hex: '#2f6f8f', finish: 'gloss' }),
    usage,
    // A race bike has no mudguards, whatever is asked.
    mudguards: usage === 'city' && bool(v.mudguards, 'bicycle.mudguards', true),
    panniers: oneOf(v.panniers, 'bicycle.panniers', [0, 1, 2], 0),
    rim: oneOf(v.rim, 'bicycle.rim', ['alu', 'carbon'], 'alu'),
    dynamo: bool(v.dynamo, 'bicycle.dynamo', false),
    tyre: oneOf(v.tyre, 'bicycle.tyre', ['road', 'touring', 'studded'], usage === 'race' ? 'road' : 'touring'),
  });
}

registerFamily('bicycle', {
  normalize: normalizeBicycle,
  build: (n) => buildBicycle(n),
  frontZ: 0,
  camera: { walled: false, interiorFront: true },
  context: (root, bounds) => buildBicycleContext(root, bounds),
});
