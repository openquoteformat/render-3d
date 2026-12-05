// External venetian blind builder: headrail (none / fascia / box) on the façade, side guides, a stack of tilting slats
// (flat, C, Z or S profile) on two ladder cords, and a bottom bar.
//
// Frame: the curtain is [-W/2, W/2] x [0, H] (the headrail is its top), the wall front plane is z = 0 and the blind hangs in front.
// `open` raises the curtain (0 = down, 1 = gathered under the headrail); `tilt` is the slat angle from horizontal (0 = horizontal, outer edge down when tilted).

import { NORMALIZED } from '../normalize.js';
import { normalizeVenetianBlind } from '../families/venetian-blind.js';
import { MaterialSet, box, group } from '../scene.js';

const RAIL = { none: { h: 70, d: 80 }, fascia: { h: 115, d: 100 }, box: { h: 175, d: 150 } };
const GUIDE = 34; // visible width of a side guide
const SLAT_Z = 60; // distance of the slat plane in front of the wall

/** Height of the headrail of a normalised visual. */
export const headrailHeight = (v) => RAIL[v.headrail.cover].h;

// Slat sections as chains of segment angles (degrees, rising towards the outer edge).
const PROFILES = { flat: [0], 'c-shaped': [16, 0, -16], 'z-shaped': [-45, 0, -45], 's-shaped': [28, 0, -28, 0] };

export function buildVenetianBlind(input) {
  const v = input[NORMALIZED] ? input : normalizeVenetianBlind(input);
  const { width: W, height: H } = v;
  const rail = RAIL[v.headrail.cover];
  const mats = new MaterialSet();
  mats.add('slat', v.slatColor, v.slatColor.finish === 'gloss' ? { clearcoat: 0.8 } : {});
  mats.add('guide', v.guideColor);
  mats.add('rail', v.headrail.color);
  mats.add('cord', { hex: '#2a2c2e', finish: 'matt' });
  mats.add('rubber', { hex: '#1b1d1f', finish: 'matt' });
  mats.add('none', { hex: '#000000', finish: 'matt' }, { invisible: true });
  const c = [box('bounds', [W, H, 2], [0, H / 2, 30], 'none', 'bounds')];

  const top = H - rail.h; // underside of the headrail
  // Headrail: a plain rail, or a fascia / closed box in front of the stack, with end caps.
  c.push(box('headrail', [W, rail.h, rail.d], [0, H - rail.h / 2, rail.d / 2], 'rail', 'headrail'));
  if (v.headrail.cover === 'box') c.push(box('headrail.lip', [W - 10, 14, 24], [0, top + 7, rail.d + 6], 'rail', 'headrail'));
  // Guides: U channels either side, from the headrail to the ground.
  for (const s of [-1, 1]) {
    c.push(box(`guide${s}`, [GUIDE, top, 46], [s * (W / 2 - GUIDE / 2), top / 2, 23 + 10], 'guide', 'guide'));
    c.push(box(`guide${s}.slot`, [8, top - 20, 4], [s * (W / 2 - GUIDE / 2 - 4), top / 2, 56], 'rubber', 'guide'));
  }

  // Slats: pitch is 0.85 of the width (they overlap when tilted); raising packs them in 9 mm each under the rail.
  const sw = v.slatWidth, pitch0 = sw * 0.85;
  const curtain = top - 40; // length of the lowered curtain between the rail and the bottom bar
  const n = Math.max(2, Math.floor(curtain / pitch0));
  const stack = n * 9;
  const len = curtain * (1 - v.open) + stack * v.open; // current length of the curtain
  const tilt = (Math.min(v.tilt, 82) * Math.PI) / 180;
  const sl = W - 2 * (GUIDE - 8) - 4; // slat length: the ends engage in the guides
  const angles = PROFILES[v.slatProfile];
  const t = 2.4; // sheet thickness
  const nSeg = angles.length, segL = sw / nSeg;
  for (let i = 0; i < n; i++) {
    const y = top - 20 - (i + 0.5) * (len / n);
    // Build the section as a chain of straight segments in the (z, y) plane, then centre it on its own mid point.
    const segs = [];
    let z = 0, yy = 0;
    angles.forEach((deg, k) => {
      const a = (deg * Math.PI) / 180;
      const cz = z + (Math.cos(a) * segL) / 2, cy = yy + (Math.sin(a) * segL) / 2;
      segs.push(group(`slat${i}.seg${k}`, [0, cy, cz], [box(`slat${i}.seg${k}.sheet`, [sl, t, segL + 0.6], [0, 0, 0], 'slat', 'slat')], [-a, 0, 0]));
      z += Math.cos(a) * segL;
      yy += Math.sin(a) * segL;
    });
    const mz = z / 2, my = yy / 2;
    segs.forEach((g) => { g.position = [0, g.position[1] - my, g.position[2] - mz]; });
    // Tilt about the slat's own axis (x): the outer edge (+z) goes down.
    c.push(group(`slat${i}`, [0, y, SLAT_Z], segs, [tilt, 0, 0]));
  }
  // Ladder cords (two) down the curtain, and the bottom bar.
  const yb = top - 20 - len; // bottom of the last slat
  for (const s of [-1, 1]) c.push(box(`cord${s}`, [6, top - yb, 4], [s * (W / 2 - 150), (top + yb) / 2, SLAT_Z + sw * 0.5 * Math.sin(tilt) + 2], 'cord', 'cord'));
  c.push(box('bottom.bar', [sl, 28, 44], [0, yb - 14, SLAT_Z], 'rail', 'bar'));
  c.push(box('bottom.seal', [sl, 6, 30], [0, yb - 31, SLAT_Z], 'rubber', 'bar'));

  return {
    type: v.type,
    materials: mats.map,
    root: group('venetian-blind', [0, 0, 0], c),
    meta: {
      width: W,
      height: H,
      slatCount: n,
      slatProfile: v.slatProfile,
      slatWidth: sw,
      headrail: v.headrail.cover,
      headrailHeight: rail.h,
      tilt: v.tilt,
      open: v.open,
      curtainLength: Math.round(len),
    },
  };
}
