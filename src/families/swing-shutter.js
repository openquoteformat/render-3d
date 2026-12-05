// Family "swing-shutter": hinged shutters (leaves) either side of a window opening. `swing-shutter/sliding` and `/folding`
// are drawn like the hinged type (leaves hinged at the opening edges).

import { resolveColor } from '../colors.js';
import { NORMALIZED, num, oneOf } from '../normalize.js';
import { familyOf, registerFamily } from '../registry.js';
import { buildSwingShutter } from '../builders/swing-shutter.js';
import { buildContext } from '../builders/context.js';
const mark = (o) => Object.defineProperty(o, NORMALIZED, { value: true });

export const PANEL_STYLES = ['boarded', 'louvred-fixed', 'louvred-adjustable', 'solid', 'mixed'];
export const BARS = ['none', 'z', 'straight'];
export const TOP_SHAPES = ['straight', 'arched', 'sloping'];

export function normalizeSwingShutter(v, parent) {
  familyOf(v.type);
  const leaves = num(v.leaves, 'swing-shutter.leaves', { min: 1, max: 4, def: 2 });
  if (!Number.isInteger(leaves)) throw new RangeError(`swing-shutter.leaves must be a whole number, got ${leaves}`);
  const panelStyle = oneOf(v.panelStyle, 'swing-shutter.panelStyle', PANEL_STYLES, 'boarded');
  return mark({
    type: v.type,
    width: num(v.width ?? parent?.width, 'swing-shutter.width', { min: 300, max: 4000 }),
    height: num(v.height ?? parent?.height, 'swing-shutter.height', { min: 400, max: 3500 }),
    leaves,
    panelStyle,
    bar: oneOf(v.bar, 'swing-shutter.bar', BARS, panelStyle === 'boarded' ? 'z' : 'none'),
    topShape: oneOf(v.topShape, 'swing-shutter.topShape', TOP_SHAPES, 'straight'),
    color: resolveColor(v.color, { hex: '#e9e8e2', finish: 'satin' }),
    open: num(v.open, 'swing-shutter.open', { min: 0, max: 1, def: 0 }),
    sill: num(parent?.sill ?? v.sill, 'swing-shutter.sill', { min: 0, max: 3000, def: 900 }),
  });
}

registerFamily('swing-shutter', {
  normalize: normalizeSwingShutter,
  build: (n) => buildSwingShutter(n),
  frontZ: 0,
  camera: { walled: true },
  needsContext: true,
  // A wall opening a little smaller than the leaves (they overlap the reveal), with a window set back in it.
  context: (root, bounds, frontZ, opts = {}) => {
    const r = { ...root, width: root.width - 70, height: root.height - 50 };
    return buildContext('wall', 'swing-shutter', r, bounds, frontZ, { ...opts, appui: true, window: { z: -70, w: r.width, h: r.height } });
  },
});
