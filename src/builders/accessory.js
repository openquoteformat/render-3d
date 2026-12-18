// Builder of a small accessory (motor, light, sensor, generic) put on a product at an anchor (OQF `placement`).
// Pure: visual (normalised) -> description. The model is drawn with its back on the product face: the origin is the
// anchor point, +z (before the group rotation) is the outward normal of the face, the rotation turns it onto the real face.

import { MaterialSet, box, cylinder, group, sphere, glow } from '../scene.js';
import { rotationFor } from '../common.js';

/** Default size (width, height, depth, mm) of each kind. */
export const ACCESSORY_SIZE = {
  motor: [90, 90, 160],
  light: [80, 80, 70],
  sensor: [60, 60, 45],
  generic: [80, 80, 80],
  heater: [900, 70, 60], // a radiant bar: long along x, hung under a beam
};

/** Builds the accessory. `v` is the normalised visual (see families/accessory.js). */
export function buildAccessory(v) {
  const mats = new MaterialSet();
  const [w, h, d] = v.size;
  mats.add('body', v.color);
  mats.add('dark', { hex: '#2b2f33', finish: 'matt' });
  mats.add('lens', { hex: '#fff2c9', finish: 'matt' }, { emissive: true });
  // Heating element of a heater: dull orange by day, glowing in the evening lighting.
  mats.add('element', { hex: '#ff7a2e', finish: 'matt' }, { emissive: true, led: true });
  const parts = [];
  switch (v.kind) {
    case 'motor': // a tube motor head: a cylinder along the normal and a darker end cap
      parts.push(cylinder('motor.body', { radius: Math.min(w, h) / 2, height: d * 0.8, axis: 'z' }, [0, 0, d * 0.4], 'body', 'motor'));
      parts.push(cylinder('motor.cap', { radius: Math.min(w, h) / 2 - 8, height: d * 0.2, axis: 'z' }, [0, 0, d * 0.9], 'dark', 'motor'));
      break;
    case 'light': // a short stem and a glowing dome
      parts.push(cylinder('light.stem', { radius: Math.min(w, h) * 0.18, height: d * 0.4, axis: 'z' }, [0, 0, d * 0.2], 'body', 'light'));
      parts.push(sphere('light.lens', [w / 2, h / 2, d * 0.45], [0, 0, d * 0.55], 'lens', 'light'));
      break;
    case 'sensor': // a plate with a small dark lens
      parts.push(box('sensor.plate', [w, h, d * 0.5], [0, 0, d * 0.25], 'body', 'sensor'));
      parts.push(sphere('sensor.lens', [w * 0.28, h * 0.28, d * 0.4], [0, 0, d * 0.5], 'dark', 'sensor'));
      break;
    case 'heater': // a housing with a glowing element along its outer face, and a soft orange halo
      parts.push(box('heater.body', [w, h, d * 0.7], [0, 0, d * 0.35], 'body', 'heater'));
      parts.push(box('heater.element', [w * 0.85, h * 0.35, d * 0.2], [0, 0, d * 0.7 + 1], 'element', 'heater'));
      parts.push(glow('heater.glow', [0, 0, d * 0.9], [w * 1.1, w * 0.55], '#ff8a3c', 0.35, { facing: 'camera' }));
      break;
    default: // a plain box
      parts.push(box('accessory.body', [w, h, d], [0, 0, d / 2], 'body', 'accessory'));
  }
  const root = group(`accessory.${v.kind}`, [0, 0, 0], parts, rotationFor(v.normal));
  return { type: 'accessory', materials: mats.map, root, meta: { kind: v.kind, face: v.face, anchor: v.anchor, size: v.size, media: v.media, sideKnown: v.sideKnown } };
}
