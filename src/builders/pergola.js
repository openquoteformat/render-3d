// Pergola builder (bioclimatic louvre roof).
//
// Local frame: origin on the ground at the centre of the footprint.
// x = width, z = depth (front at +z), y = up.
// 4 posts: free standing. 2 posts: posts at the front; the back beam is fixed on a wall
// (the wall itself is context, drawn by the scene builder).

import { NORMALIZED } from '../normalize.js';
import { normalizePergola } from '../families/pergola.js';
import { MaterialSet, box, group, light, glow } from '../scene.js';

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
  // `led`: lit by the evening lighting only (dim by day); `cycle`: the colour moves slowly through the hues (RGB light).
  mats.add('led', { hex: v.ledColor, finish: 'matt' }, { emissive: true, led: true, ...(v.ledCycle ? { cycle: true } : {}) });
  const onBlades = v.led === 'blades' || v.led === 'all';
  const onPerimeter = v.led === 'perimeter' || v.led === 'all';
  const flags = { led: true, cycle: v.ledCycle };
  const children = [];

  // Posts.
  const px = W / 2 - POST / 2;
  const pz = D / 2 - POST / 2;
  const postPositions = v.posts === 4 ? [[-px, pz], [px, pz], [-px, -pz], [px, -pz]] : [[-px, pz], [px, pz]];
  postPositions.forEach(([x, z], i) => {
    children.push(box(`post${i}`, [POST, H - BEAM_H, POST], [x, (H - BEAM_H) / 2, z], 'structure', 'post'));
  });

  // Intermediate posts across the front face, evenly spaced between the corner posts.
  for (let i = 1; i <= v.midPosts; i++) {
    children.push(box(`post.mid${i}`, [POST, H - BEAM_H, POST], [-W / 2 + (i * W) / (v.midPosts + 1), (H - BEAM_H) / 2, pz], 'structure', 'post'));
  }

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
  const louvres = v.roof === 'louvres';
  const n = louvres ? Math.max(1, Math.floor(innerD / BLADE_PITCH)) : 0;
  const margin = (innerD - n * BLADE_PITCH) / 2;
  const angle = (v.bladeAngle * Math.PI) / 180;
  // Fabric or panel roof: one sheet between the beams (a stretched canvas with a few cross bars, or a translucent panel
  // with its glazing bars), instead of the louvres. Not a manufacturing model: it tells the families apart at a glance.
  if (!louvres) {
    const fabric = v.roof === 'fabric';
    const roofDefault = fabric ? { hex: '#ece6d8', finish: 'matt' } : { hex: '#9db4bf', finish: 'gloss' };
    mats.add('roof', v.roofColor ?? roofDefault, fabric ? {} : { role: 'glass', gloss: 0.7 });
    children.push(box('roof.sheet', [innerW, fabric ? 10 : 24, innerD], [0, H - BEAM_H / 2 + 10, 0], 'roof', 'roof'));
    const bars = Math.max(2, Math.round(innerD / 700));
    for (let i = 1; i < bars; i++) {
      children.push(box(`roof.bar${i}`, [innerW, fabric ? 14 : 30, 40], [0, H - BEAM_H / 2 + (fabric ? 20 : 26), -innerD / 2 + (i * innerD) / bars], 'structure', 'roofbar'));
    }
  }
  for (let i = 0; i < n; i++) {
    const z = -innerD / 2 + margin + BLADE_PITCH / 2 + i * BLADE_PITCH;
    const parts = [box(`blade${i}.body`, [innerW - 4, BLADE_T, BLADE_W], [0, 0, 0], 'blade', 'blade')];
    // Raised lips on both long edges give the blade a profile (and make the louvres readable).
    for (const e of [-1, 1]) parts.push(box(`blade${i}.lip${e}`, [innerW - 4, 16, 14], [0, BLADE_T / 2 + 5, e * (BLADE_W / 2 - 7)], 'blade', 'blade'));
    if (onBlades) {
      // Light strip under the front edge of each blade.
      parts.push(box(`blade${i}.led`, [innerW - 60, 10, 12], [0, -BLADE_T / 2 - 4, BLADE_W / 2 - 16], 'led', 'led'));
    }
    children.push(group(`blade${i}`, [0, H - BEAM_H / 2 - 10, z], parts, [angle, 0, 0]));
    // Soft halo under the lit blade (a flat additive sheet, seen only in the evening lighting).
    if (onBlades) children.push(glow(`blade${i}.glow`, [0, H - BEAM_H - 40, z + BLADE_W / 2 - 16], [innerW * 0.9, 520], v.ledColor, 0.3, { facing: 'down', cycle: v.ledCycle }));
  }

  // Perimeter LED strips on the inner faces of the beams (visible from below and from the side).
  if (onPerimeter) {
    const y = H - BEAM_H * 0.35;
    children.push(box('led.front', [innerW, 22, 8], [0, y, D / 2 - BEAM_W - 4], 'led', 'led'));
    children.push(box('led.back', [innerW, 22, 8], [0, y, -D / 2 + BEAM_W + 4], 'led', 'led'));
    for (const s of [-1, 1]) {
      children.push(box(`led.side${s}`, [8, 22, innerD], [s * (W / 2 - BEAM_W - 4), y, 0], 'led', 'led'));
    }
    // Halos of the four strips, under the beams.
    children.push(glow('led.front.glow', [0, y - 120, D / 2 - BEAM_W - 160], [innerW * 0.9, 480], v.ledColor, 0.22, { facing: 'down', cycle: v.ledCycle }));
    children.push(glow('led.back.glow', [0, y - 120, -D / 2 + BEAM_W + 160], [innerW * 0.9, 480], v.ledColor, 0.22, { facing: 'down', cycle: v.ledCycle }));
    for (const s of [-1, 1]) children.push(glow(`led.side${s}.glow`, [s * (W / 2 - BEAM_W - 160), y - 120, 0], [480, innerD * 0.9], v.ledColor, 0.22, { facing: 'down', cycle: v.ledCycle }));
  }

  // Recessed spots in the front beam: small lit discs under it, evenly spaced (at most 12 drawn).
  const spotCount = Math.min(v.spots, 12);
  for (let i = 0; i < spotCount; i++) {
    const x = -innerW / 2 + ((i + 0.5) * innerW) / spotCount;
    children.push(box(`spot${i}`, [70, 6, 70], [x, H - BEAM_H - 3, D / 2 - BEAM_W / 2], 'led', 'led'));
    children.push(glow(`spot${i}.glow`, [x, H - BEAM_H - 40, D / 2 - BEAM_W / 2], [420, 420], v.ledColor, 0.3, { facing: 'down', cycle: v.ledCycle }));
  }

  const lit = v.led !== 'none' || spotCount > 0;
  if (lit) {
    // A few real lights so the floor picks up some glow (off by day, on in the evening lighting).
    const y = H - BEAM_H - 120;
    for (const [sx, sz] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) {
      children.push(light(`light${sx}${sz}`, [sx * W * 0.3, y, sz * D * 0.3], v.ledColor, 0.5, 4500, flags));
    }
    // Pool of light on the ground under the roof.
    children.push(glow('floor.glow', [0, 4, 0], [W * 0.95, D * 0.95], v.ledColor, 0.35, { facing: 'up', cycle: v.ledCycle }));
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
      roof: v.roof,
      bladeAngle: v.bladeAngle,
      led: v.led,
      hasLed: lit,
      ledCycle: v.ledCycle,
      spotCount,
      midPostCount: v.midPosts,
    },
  };
}
