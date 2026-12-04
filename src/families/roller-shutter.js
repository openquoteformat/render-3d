// Family "roller-shutter": normalisation + registration (see registry.js and AGENTS.md, "Adding a product family").
// The geometry is the shared rolling builder (builders/rolling.js); a shutter is a slatted curtain.

import { resolveColor } from '../colors.js';
import { NORMALIZED, DEF_WHITE, num, oneOf } from '../normalize.js';
import { familyOf, registerFamily } from '../registry.js';
import { BOX_SHAPES } from '../profiles.js';
import { buildRollerShutter } from '../builders/shutter.js';
import { layoutOf } from '../builders/rolling.js';
import { buildContext } from '../builders/context.js';
import { commonRolling, MOUNTINGS, SIDES } from './rolling-fields.js';
const mark = (o) => Object.defineProperty(o, NORMALIZED, { value: true });

const BOX_KINDS = ['external', 'integrated', 'renovation', 'plaster'];
const OPERATIONS = ['strap', 'crank', 'motor', 'solar'];
const SLAT_MATERIALS = ['alu', 'pvc'];
export { BOX_SHAPES, MOUNTINGS };

/** Mounting implied by the kind of box when `mounting` is absent. */
const DEF_MOUNTING = { renovation: 'reveal', integrated: 'integrated', external: 'facade', plaster: 'facade' };

/** `parent` (a normalised window/door) supplies default width/height/sill when this is a component. */
export function normalizeShutter(v, parent) {
  const { subtype: sub } = familyOf(v.type); // "roller-shutter/renovation" implies the box kind
  const common = commonRolling({ ...v, box: { ...v.box, kind: v.box?.kind ?? (BOX_KINDS.includes(sub) ? sub : undefined) } }, 'roller-shutter', {
    kinds: BOX_KINDS, defKind: 'external', mountings: MOUNTINGS, defMounting: (k) => DEF_MOUNTING[k],
  });
  const slat = v.slat ?? {};
  const slatMaterial = oneOf(slat.material, 'roller-shutter.slat.material', SLAT_MATERIALS, 'alu');
  return mark({
    type: v.type,
    product: 'shutter',
    width: num(v.width ?? parent?.width, 'roller-shutter.width', { min: 300, max: 6000 }),
    height: num(v.height ?? parent?.height, 'roller-shutter.height', { min: 300, max: 4000 }),
    ...common,
    slatColor: resolveColor(v.slatColor, DEF_WHITE),
    finalRailColor: resolveColor(v.finalRailColor ?? v.guideColor, DEF_WHITE), // « lame finale »: the colour of the guides unless given
    slat: {
      material: slatMaterial,
      height: num(slat.height, 'roller-shutter.slat.height', { min: 30, max: 70, def: slatMaterial === 'alu' ? 40 : 50 }), // visible height of one slat, mm
    },
    operation: oneOf(v.operation, 'roller-shutter.operation', OPERATIONS, 'motor'),
    operationSide: oneOf(v.operationSide, 'roller-shutter.operationSide', SIDES, 'right'), // as seen from the exterior
    sill: num(parent?.sill ?? v.sill, 'roller-shutter.sill', { min: 0, max: 3000, def: 900 }),
  });
}

registerFamily('roller-shutter', {
  normalize: normalizeShutter,
  build: (n) => buildRollerShutter(n),
  frontZ: 0, // z of the façade plane
  camera: { walled: true },
  needsContext: true, // meaningless without a wall opening: thumbnails keep a small wall
  fit: (n) => layoutOf(n).fit, // what the wall around the shutter must provide (see builders/rolling.js)
  // Wall with an opening, reveals of the depth the mounting needs, lintel, appui and, when the shutter has no parent window, a placeholder window.
  context: (root, bounds, frontZ, opts = {}) => buildContext('wall', 'roller-shutter', root, bounds, frontZ, { ...opts, ...layoutOf(root).fit.context(frontZ, true) }),
});
