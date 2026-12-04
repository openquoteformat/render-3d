// Family "blind": interior roller blind (cassette or bare roll, fabric, optional side guides). Hangs inside a window.

import { resolveColor } from '../colors.js';
import { NORMALIZED, DEF_WHITE, num, oneOf } from '../normalize.js';
import { familyOf, registerFamily } from '../registry.js';
import { WINDOW_JOINERY } from '../profiles.js';
import { buildBlind } from '../builders/blind.js';
import { buildContext } from '../builders/context.js';
import { commonRolling } from './rolling-fields.js';
const mark = (o) => Object.defineProperty(o, NORMALIZED, { value: true });

const BOX_KINDS = ['cassette', 'none'];
const MOUNTINGS = ['reveal', 'sash'];
const DEF_FABRIC = { hex: '#d9d4c7', finish: 'textured' };
const PVC_FACE_Z = 25 - WINDOW_JOINERY.pvc.frameD; // interior face of a default window frame

export function normalizeBlind(v, parent) {
  familyOf(v.type);
  const common = commonRolling(v, 'blind', { kinds: BOX_KINDS, defKind: 'cassette', mountings: MOUNTINGS, minBox: 30, defMounting: () => 'reveal' });
  return mark({
    type: v.type,
    product: 'blind',
    width: num(v.width ?? parent?.width, 'blind.width', { min: 300, max: 3000 }),
    height: num(v.height ?? parent?.height, 'blind.height', { min: 300, max: 3500 }),
    ...common,
    fabricColor: resolveColor(v.fabricColor, DEF_FABRIC),
    openness: num(v.openness, 'blind.openness', { min: 0, max: 100, def: 0 }),
    finalRailColor: resolveColor(v.finalRailColor ?? v.fabricColor, DEF_FABRIC),
    guides: !!v.guides, // optional side guides (a tensioned blind)
    parentMaterial: parent?.material ?? 'pvc',
    sill: num(parent?.sill ?? v.sill, 'blind.sill', { min: 0, max: 3000, def: 900 }),
  });
}

registerFamily('blind', {
  normalize: normalizeBlind,
  build: (n) => buildBlind(n),
  frontZ: PVC_FACE_Z, // z 0 of a blind is the interior face of the window frame
  camera: { walled: true },
  needsContext: true, // meaningless without a wall opening: thumbnails keep a small wall
  anchor: (child, parent, parentFamily) => (parentFamily === 'window' ? [0, 0, 25 - WINDOW_JOINERY[parent.material ?? 'pvc'].frameD] : null),
  // Stand-alone: a wall with a placeholder window (origin z = 0) and the blind hanging inside it.
  context: (root, bounds, frontZ, opts = {}) => buildContext('wall', 'blind', root, bounds, 20, { ...opts, window: { z: 0, w: root.width, h: root.height } }),
});
