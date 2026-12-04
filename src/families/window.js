// Family "window": normalisation + registration (see registry.js and AGENTS.md, "Adding a product family").

import { VisualError, resolveColor } from '../colors.js';
import { NORMALIZED, DEF_STRUCT, DEF_WHITE, num, oneOf, glazingOf, flip, materialOf, handleOf } from '../normalize.js';
import { familyOf, registerFamily } from '../registry.js';
import { buildWindow } from '../builders/window.js';
const mark = (o) => Object.defineProperty(o, NORMALIZED, { value: true });

const OPENINGS = ['fixed', 'casement', 'tilt-turn', 'tilt', 'sliding'];
const SUBTYPE_OPENING = { fixed: 'fixed', casement: 'casement', 'tilt-turn': 'tilt-turn', tilt: 'tilt', sliding: 'sliding' };

/** Glazing bars: `rows` x `cols` panes per leaf; 0 or 1 in a direction = no bar that way, nothing in both = no muntins. */
function muntinsOf(m) {
  if (!m) return null;
  const rows = Math.max(1, num(m.rows, 'window.muntins.rows', { min: 0, max: 8, def: 1 }));
  const cols = Math.max(1, num(m.cols, 'window.muntins.cols', { min: 0, max: 8, def: 1 }));
  return rows === 1 && cols === 1 ? null : { rows, cols };
}

export function normalizeWindow(v) {
  const { subtype } = familyOf(v.type);
  const width = num(v.width, 'window.width', { min: 300, max: 6000 });
  const height = num(v.height, 'window.height', { min: 300, max: 4000 });
  let leaves = v.leaves;
  if (leaves === undefined) {
    leaves = [{ opening: SUBTYPE_OPENING[subtype.split('/')[0]] ?? 'fixed', hinge: 'left' }];
  }
  if (!Array.isArray(leaves) || leaves.length < 1 || leaves.length > 6) {
    throw new VisualError('window.leaves must be an array of 1 to 6 leaves');
  }
  const interiorHanded = v.handedness === 'interior';
  let list = leaves.map((l, i) => {
    const opening = oneOf(l.opening, `window.leaves[${i}].opening`, OPENINGS, 'fixed');
    return {
      opening,
      hinge: oneOf(l.hinge, `window.leaves[${i}].hinge`, ['left', 'right'], 'left'),
      // For a tilt-turn leaf `open` is shown as the tilted position unless mode is "turn".
      mode: oneOf(l.mode, `window.leaves[${i}].mode`, ['turn', 'tilt'], opening === 'tilt-turn' || opening === 'tilt' ? 'tilt' : 'turn'),
      open: num(l.open, `window.leaves[${i}].open`, { min: 0, max: 1, def: 0 }),
    };
  });
  if (interiorHanded) list = list.reverse().map((l) => ({ ...l, hinge: flip(l.hinge) }));
  const material = materialOf(v.material, 'window.material', 'pvc');
  return mark({
    type: v.type,
    width,
    height,
    leaves: list,
    interior: resolveColor(v.interiorColor, DEF_WHITE),
    exterior: resolveColor(v.exteriorColor, DEF_WHITE),
    glazing: glazingOf(v.glazing),
    material,
    hinges: v.hinges !== false,
    handle: handleOf(v.handle, 'window.handle', { height, defHeight: Math.round(height * 0.5), style: 'lever', material }),
    muntins: muntinsOf(v.muntins),
    sill: num(v.sill, 'window.sill', { min: 0, max: 3000, def: 900 }),
  });
}


registerFamily('window', {
  normalize: normalizeWindow,
  build: (n) => buildWindow(n),
  frontZ: 20, // z of the wall front plane the product sits in
  faceZ: 25, // z of the exterior face of the frame (a shutter box in the opening sets the wall plane in front of it)
  camera: { walled: true },
  context: 'wall', // wall with an opening
});
