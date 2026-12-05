// Family "insect-screen": fixed or hinged frame, pleated screen, roller screen, in a window opening.

import { resolveColor } from '../colors.js';
import { NORMALIZED, num, oneOf } from '../normalize.js';
import { familyOf, registerFamily } from '../registry.js';
import { buildInsectScreen } from '../builders/insect-screen.js';
import { buildContext } from '../builders/context.js';
const mark = (o) => Object.defineProperty(o, NORMALIZED, { value: true });

export const MESH_KINDS = ['standard', 'fine', 'pollen', 'pet'];

export function normalizeInsectScreen(v, parent) {
  const { subtype } = familyOf(v.type);
  return mark({
    type: v.type,
    kind: ['fixed', 'pleated', 'roller'].includes(subtype) ? subtype : 'fixed',
    width: num(v.width ?? parent?.width, 'insect-screen.width', { min: 200, max: 4000 }),
    height: num(v.height ?? parent?.height, 'insect-screen.height', { min: 200, max: 3200 }),
    frame: resolveColor(v.frameColor, { hex: '#f1f0ea', finish: 'satin' }),
    meshKind: oneOf(v.meshKind, 'insect-screen.meshKind', MESH_KINDS, 'standard'),
    mesh: resolveColor(v.meshColor, { hex: '#4a4f52', finish: 'matt' }),
    hinge: v.hinge === undefined || v.hinge === null ? null : oneOf(v.hinge, 'insect-screen.hinge', ['left', 'right']),
    open: num(v.open, 'insect-screen.open', { min: 0, max: 1, def: 0 }),
    sill: num(parent?.sill ?? v.sill, 'insect-screen.sill', { min: 0, max: 3000, def: 900 }),
  });
}

registerFamily('insect-screen', {
  normalize: normalizeInsectScreen,
  build: (n) => buildInsectScreen(n),
  frontZ: 0,
  camera: { walled: true },
  needsContext: true,
  // A wall opening of the screen's size, with a window set back in it (the screen stands in the reveal).
  context: (root, bounds, frontZ, opts = {}) => buildContext('wall', 'insect-screen', root, bounds, frontZ, { ...opts, appui: true, window: { z: -70, w: root.width, h: root.height } }),
});
