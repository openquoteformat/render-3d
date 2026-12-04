// Pergola builder (bioclimatic louvre roof).
//
// Local frame: origin on the ground at the centre of the footprint.
// x = width, z = depth (front at +z), y = up.
// 4 posts: free standing. 2 posts: posts at the front; the back beam is fixed on a wall
// (the wall itself is context, drawn by the scene builder).

import { NORMALIZED } from '../normalize.js';
import { normalizePergola } from '../families/pergola.js';
import { MaterialSet, box, group, light } from '../scene.js';

const POST = 120; // square post section
const BEAM_W = 140; // beam thickness
const BEAM_H = 190; // beam height
const BLADE_PITCH = 200;
const BLADE_W = 196;
const BLADE_T = 28;

export function buildPergola(input) {
  const v = input[NORMALIZED] ? input : normalizePergola(input);
  const { width: W, depth: D, height: H } = v;
  const mats = new MaterialSet();
  mats.add('structure', v.structure);
  mats.add('blade', v.blade);
  mats.add('led', { hex: v.ledColor, finish: 'matt' }, { emissive: true });
  const children = [];

  // Posts.
  const px = W / 2 - POST / 2;
  const pz = D / 2 - POST / 2;
  const postPositions = v.posts === 4 ? [[-px, pz], [px, pz], [-px, -pz], [px, -pz]] : [[-px, pz], [px, pz]];
  postPositions.forEach(([x, z], i) => {
    children.push(box(`post${i}`, [POST, H - BEAM_H, POST], [x, (H - BEAM_H) / 2, z], 'structure', 'post'));
  });

  // Perimeter beams (their top is at y = H).
  const by = H - BEAM_H / 2;
  children.push(box('beam.front', [W, BEAM_H, BEAM_W], [0, by, D / 2 - BEAM_W / 2], 'structure', 'beam'));
  children.push(box('beam.back', [W, BEAM_H, BEAM_W], [0, by, -D / 2 + BEAM_W / 2], 'structure', 'beam'));
  for (const s of [-1, 1]) {
    children.push(box(`beam.side${s}`, [BEAM_W, BEAM_H, D - 2 * BEAM_W], [s * (W / 2 - BEAM_W / 2), by, 0], 'structure', 'beam'));
  }

  // Louvre blades between the side beams, pivoting around their own axis (parallel to x).
  const innerW = W - 2 * BEAM_W;
  const innerD = D - 2 * BEAM_W;
  const n = Math.max(1, Math.floor(innerD / BLADE_PITCH));
  const margin = (innerD - n * BLADE_PITCH) / 2;
  const angle = (v.bladeAngle * Math.PI) / 180;
  for (let i = 0; i < n; i++) {
    const z = -innerD / 2 + margin + BLADE_PITCH / 2 + i * BLADE_PITCH;
    const parts = [box(`blade${i}.body`, [innerW - 4, BLADE_T, BLADE_W], [0, 0, 0], 'blade', 'blade')];
    // Raised lips on both long edges give the blade a profile (and make the louvres readable).
    for (const e of [-1, 1]) parts.push(box(`blade${i}.lip${e}`, [innerW - 4, 16, 14], [0, BLADE_T / 2 + 5, e * (BLADE_W / 2 - 7)], 'blade', 'blade'));
    if (v.led === 'blades') {
      // Light strip under the front edge of each blade.
      parts.push(box(`blade${i}.led`, [innerW - 60, 10, 12], [0, -BLADE_T / 2 - 4, BLADE_W / 2 - 16], 'led', 'led'));
    }
    children.push(group(`blade${i}`, [0, H - BEAM_H / 2 - 10, z], parts, [angle, 0, 0]));
  }

  // Perimeter LED strips on the inner faces of the beams (visible from below and from the side).
  if (v.led === 'perimeter') {
    const y = H - BEAM_H * 0.35;
    children.push(box('led.front', [innerW, 22, 8], [0, y, D / 2 - BEAM_W - 4], 'led', 'led'));
    children.push(box('led.back', [innerW, 22, 8], [0, y, -D / 2 + BEAM_W + 4], 'led', 'led'));
    for (const s of [-1, 1]) {
      children.push(box(`led.side${s}`, [8, 22, innerD], [s * (W / 2 - BEAM_W - 4), y, 0], 'led', 'led'));
    }
  }
  // A few real lights so the floor picks up some glow.
  if (v.led !== 'none') {
    const y = H - BEAM_H - 120;
    for (const [sx, sz] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) {
      children.push(light(`light${sx}${sz}`, [sx * W * 0.3, y, sz * D * 0.3], v.ledColor, 0.5, 4500));
    }
  }

  return {
    type: v.type,
    materials: mats.map,
    root: group('pergola', [0, 0, 0], children),
    meta: {
      width: W,
      depth: D,
      height: H,
      postCount: postPositions.length,
      wallMounted: v.posts === 2,
      bladeCount: n,
      bladeAngle: v.bladeAngle,
      led: v.led,
      hasLed: v.led !== 'none',
    },
  };
}
