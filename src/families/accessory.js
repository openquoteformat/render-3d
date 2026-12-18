// Family "accessory": a small thing put on another product at an anchor (OQF `placement`): motor, light, sensor or any other.
// It is a component (or an item of a `sides` entry) of the product it sits on. `type`: `accessory/motor`, `accessory/light`,
// `accessory/sensor`, `accessory/generic` (any other sub-type draws a generic box).

import { VisualError, resolveColor } from '../colors.js';
import { NORMALIZED, num } from '../normalize.js';
import { familyOf, registerFamily } from '../registry.js';
import { ACCESSORY_SIZE, buildAccessory } from '../builders/accessory.js';
import { group } from '../scene.js';
import { anchorPoint, placementOf, resolveFace, pickMedia } from '../common.js';

const mark = (o) => Object.defineProperty(o, NORMALIZED, { value: true });
const BODY = { hex: '#c9ccd0', finish: 'metallic' };

export function normalizeAccessory(v, parent) {
  const { subtype } = familyOf(v.type);
  const kind = ACCESSORY_SIZE[subtype.split('/')[0]] ? subtype.split('/')[0] : 'generic';
  const [dw, dh, dd] = ACCESSORY_SIZE[kind];
  const s = v.size ?? {};
  const size = [
    num(s.width ?? v.width, 'accessory.width', { min: 5, max: 1000, def: dw }),
    num(s.height ?? v.height, 'accessory.height', { min: 5, max: 1000, def: dh }),
    num(s.depth ?? v.depth, 'accessory.depth', { min: 5, max: 1000, def: dd }),
  ];
  const placement = placementOf(v.placement, 'accessory.placement') ?? {};
  // The side is named as in the entry of the parent: a face word, or a name the parent's `sides` maps to a face.
  const face = resolveFace(placement.side, parent?.common);
  const media = pickMedia(v.media);
  return mark({
    type: v.type,
    kind,
    size,
    color: resolveColor(v.color, BODY),
    anchor: placement.anchor ?? 'center',
    side: placement.side ?? null,
    face: face ?? 'front', // a name nothing maps to is drawn on the front, and said so (`sideKnown`)
    sideKnown: face !== null,
    normal: anchorPoint(face ?? 'front', 'center', { min: [0, 0, 0], max: [0, 0, 0] }).normal,
    media: media.model || media.fallback ? media : null,
  });
}

registerFamily('accessory', {
  normalize: normalizeAccessory,
  build: (n) => buildAccessory(n),
  frontZ: 0,
  camera: { walled: false },
  context: () => ({ type: 'context', materials: {}, root: group('context', [0, 0, 0], []), meta: {} }), // nothing around a lone accessory
  // Where the accessory goes on its parent: the anchor point of the face, from the bounds of the parent's drawing.
  anchor: (child, parent, parentFamily, mount, ctx) => ctx?.bounds ? anchorPoint(child.face, child.anchor, ctx.bounds).position : null,
});
