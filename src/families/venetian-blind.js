// Family "venetian-blind": external venetian blind (brise-soleil orientable) hung in front of a window, in side guides.

import { VisualError, resolveColor } from '../colors.js';
import { NORMALIZED, num, oneOf } from '../normalize.js';
import { familyOf, registerFamily } from '../registry.js';
import { buildVenetianBlind, headrailHeight } from '../builders/venetian-blind.js';
import { buildContext } from '../builders/context.js';
const mark = (o) => Object.defineProperty(o, NORMALIZED, { value: true });

export const SLAT_PROFILES = ['flat', 'c-shaped', 'z-shaped', 's-shaped'];
export const COVERS = ['none', 'fascia', 'box'];
const DEF = { hex: '#e9e8e2', finish: 'satin' };

export function normalizeVenetianBlind(v, parent) {
  familyOf(v.type);
  const hr = v.headrail === undefined || v.headrail === null ? {} : v.headrail;
  if (typeof hr !== 'object' || Array.isArray(hr)) throw new VisualError(`venetian-blind.headrail must be an object, got ${JSON.stringify(v.headrail)}`);
  const slatColor = resolveColor(v.slatColor, DEF);
  return mark({
    type: v.type,
    width: num(v.width ?? parent?.width, 'venetian-blind.width', { min: 300, max: 6000 }),
    height: num(v.height ?? parent?.height, 'venetian-blind.height', { min: 400, max: 5000 }),
    slatProfile: oneOf(v.slatProfile, 'venetian-blind.slatProfile', SLAT_PROFILES, 'c-shaped'),
    slatWidth: num(v.slatWidth, 'venetian-blind.slatWidth', { min: 40, max: 130, def: 80 }),
    slatColor,
    guideColor: resolveColor(v.guideColor, slatColor),
    headrail: { cover: oneOf(hr.cover, 'venetian-blind.headrail.cover', COVERS, 'fascia'), color: resolveColor(hr.color, slatColor) },
    tilt: num(v.tilt, 'venetian-blind.tilt', { min: 0, max: 90, def: 45 }),
    open: num(v.open, 'venetian-blind.open', { min: 0, max: 1, def: 0 }),
    sill: num(parent?.sill ?? v.sill, 'venetian-blind.sill', { min: 0, max: 3000, def: 900 }),
  });
}

registerFamily('venetian-blind', {
  normalize: normalizeVenetianBlind,
  build: (n) => buildVenetianBlind(n),
  frontZ: 0,
  camera: { walled: true },
  needsContext: true,
  // The headrail sits on the façade above the window opening: the opening is as high as the curtain.
  context: (root, bounds, frontZ, opts = {}) => {
    const r = { ...root, width: root.width - 80, height: root.height - headrailHeight(root) };
    return buildContext('wall', 'venetian-blind', r, bounds, frontZ, { ...opts, appui: true, window: { z: -70, w: r.width, h: r.height } });
  },
});
