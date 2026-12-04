// Gate builder (swing and sliding driveway gates).
//
// Local frame: origin on the ground at the centre of the opening (between the posts), x to the right as seen from
// the exterior, y up, z towards the exterior. Posts stand at x = +-(W/2 + POST/2); swing leaves are hinged on them.
// A leaf is a frame (bottom rail, top rail following the top shape, two stiles) + an infill. The top shape
// `arched` raises the middle by RISE; its top rail is a chain of short tilted boxes.

import { NORMALIZED } from '../normalize.js';
import { normalizeGate } from '../families/gate.js';
import { shade } from '../colors.js';
import { MaterialSet, box, decal, group } from '../scene.js';

export const POST = 200; // square post section
const BAR = 50; // frame member section
const T = 40; // leaf thickness
const GAP = 25; // clearance between the leaf and the post / ground
const MAX_SWING = (95 * Math.PI) / 180;

/** Height of the top edge at x (gate frame) for a gate of width W, height H. */
export const topY = (shape, W, H, x) => (shape === 'arched' ? H + archRise(W) * (1 - (2 * x / W) ** 2) : H);
export const archRise = (W) => Math.min(350, Math.round(W * 0.07));

/** Widths of the leaves: one, or two (equal or 40 / 60). Left to right. */
export const leafWidths = (W, leaves, split) => {
  const w = W - 2 * GAP;
  if (leaves === 1) return [w];
  const a = split === 'unequal' ? 0.4 : 0.5;
  return [w * a - GAP / 2, w * (1 - a) - GAP / 2];
};

/**
 * One leaf in its own frame: x from 0 to `lw` (origin on the hinge edge, `dir` = +1 when the leaf extends towards +x).
 * `x0` is the x of the leaf's hinge edge in the gate frame (to evaluate the top shape). Returns nodes.
 */
function leafNodes(v, x0, dir, lw, name) {
  const { width: W, height: H, topShape: shape, infill, slatDirection } = v;
  const y0 = GAP + 40; // bottom of the leaf (above the ground, over the track for sliding)
  const top = (lx) => topY(shape, W, H, x0 + dir * lx) - 20; // top edge of the leaf at local x
  const gx = (lx) => dir * lx; // local x -> frame x (relative to the hinge edge)
  const out = [];
  const bar = (n, x, y, w, h, mat = 'frame', part = 'frame') => out.push(box(`${name}.${n}`, [w, h, T], [gx(x), y, 0], mat, part));
  // Stiles and bottom rail.
  const stile = (n, lx) => { const h = top(lx) - y0; bar(n, lx, y0 + h / 2, BAR, h); };
  stile('stile.hinge', BAR / 2);
  stile('stile.free', lw - BAR / 2);
  bar('rail.bottom', lw / 2, y0 + BAR / 2, lw, BAR);
  // Top rail: straight, or a chain of tilted boxes following the arch.
  if (shape === 'straight') bar('rail.top', lw / 2, top(lw / 2) - BAR / 2, lw, BAR);
  else {
    const n = Math.max(4, Math.round(lw / 150));
    for (let i = 0; i < n; i++) {
      const xa = (lw * i) / n, xb = (lw * (i + 1)) / n;
      const ya = top(xa) - BAR / 2, yb = top(xb) - BAR / 2;
      const len = Math.hypot(xb - xa, yb - ya) + 4;
      const ang = Math.atan2(yb - ya, xb - xa) * dir; // mirrored with the leaf direction
      out.push(group(`${name}.rail.top${i}`, [gx((xa + xb) / 2), (ya + yb) / 2, 0], [box('b', [len, BAR, T], [0, 0, 0], 'frame', 'frame')], [0, 0, ang]));
    }
  }
  // Infill, between the stiles and the rails.
  const ix0 = BAR, ix1 = lw - BAR, iy0 = y0 + BAR;
  const iw = ix1 - ix0;
  const topIn = (lx) => top(lx) - BAR; // top of the infill area
  const bars = (nameP, from, count, yTo) => { // vertical bars between ix0 and ix1
    const pitch = iw / count;
    for (let i = 0; i < count; i++) { const x = ix0 + pitch * (i + 0.5); const h = yTo(x) - iy0; if (h > 20) out.push(box(`${name}.${nameP}${i}`, [20, h, 20], [gx(x), iy0 + h / 2, 0], 'infill', 'bar')); }
  };
  const columns = (yFrom, yTo, nameP, th) => { // solid panel as thin columns (follows the arch)
    const cw = 40, n = Math.max(1, Math.ceil(iw / cw));
    for (let i = 0; i < n; i++) {
      const x = ix0 + (iw * (i + 0.5)) / n;
      const h = yTo(x) - yFrom; if (h > 5) out.push(box(`${name}.${nameP}${i}`, [iw / n + 0.5, h, th], [gx(x), yFrom + h / 2, 0], 'infill', 'panel'));
    }
  };
  const hslats = (yFrom, yMax, nameP) => { // horizontal slats, clipped to the area under the top edge
    const pitch = 110, h = 90;
    for (let y = yFrom + h / 2, i = 0; y + h / 2 <= yMax(0); y += pitch, i++) {
      // x extent where the area is high enough for this slat (top edge >= y + h/2).
      let a = ix0, b = ix1;
      if (shape === 'arched') { a = ix1; b = ix0; for (let x = ix0; x <= ix1; x += 20) if (topIn(x) >= y + h / 2) { a = Math.min(a, x); b = Math.max(b, x); } }
      if (b - a > 40) out.push(box(`${name}.${nameP}${i}`, [b - a, h, 20], [gx((a + b) / 2), y, 0], 'infill', 'slat'));
    }
  };
  const lowTop = () => Math.min(topIn(ix0), topIn(ix1)); // top of the infill at its lower edge
  if (infill === 'bars') bars('bar', 0, Math.max(3, Math.round(iw / 120)), topIn);
  else if (infill === 'solid') columns(iy0, topIn, 'panel', 24);
  else if (infill === 'mesh') {
    bars('wire', 0, Math.max(4, Math.round(iw / 60)), topIn);
    for (let y = iy0 + 50, i = 0; y < lowTop(); y += 100, i++) out.push(box(`${name}.wireh${i}`, [iw, 8, 12], [gx((ix0 + ix1) / 2), y, 0], 'infill', 'bar'));
  } else if (infill === 'slats') {
    if (slatDirection === 'vertical') { // vertical boards with a small gap
      const n = Math.max(3, Math.round(iw / 110)), pitch = iw / n;
      for (let i = 0; i < n; i++) { const x = ix0 + pitch * (i + 0.5); const h = topIn(x) - iy0; out.push(box(`${name}.slat${i}`, [pitch - 12, h, 20], [gx(x), iy0 + h / 2, 0], 'infill', 'slat')); }
    } else hslats(iy0, lowTop, 'slat');
  } else if (infill === 'semi-open') { // solid lower part, bars above
    const split = iy0 + (lowTop() - iy0) * 0.4;
    columns(iy0, () => split, 'lower', 24);
    out.push(box(`${name}.midrail`, [iw, 30, T - 10], [gx((ix0 + ix1) / 2), split + 15, 0], 'frame', 'frame'));
    const pitch = iw / Math.max(3, Math.round(iw / 120));
    for (let x = ix0 + pitch / 2; x < ix1; x += pitch) { const h = topIn(x) - (split + 30); if (h > 20) out.push(box(`${name}.upper${Math.round(x)}`, [20, h, 20], [gx(x), split + 30 + h / 2, 0], 'infill', 'bar')); }
  }
  return out;
}

export function buildGate(input) {
  const v = input[NORMALIZED] ? input : normalizeGate(input);
  const { width: W, height: H } = v;
  const mats = new MaterialSet();
  mats.add('frame', v.color);
  mats.add('infill', { hex: v.color.hex, finish: v.color.finish }); // same colour; a separate key so a host can recolour it
  mats.add('post', { hex: shade(v.color.hex, 1.0), finish: v.color.finish });
  mats.add('motor', { hex: '#2d3238', finish: 'matt' });
  mats.add('track', { hex: '#8d9296', finish: 'satin' }, { metal: true });
  const children = [];
  const leafNames = [];
  const postH = Math.max(H, topY(v.topShape, W, H, 0)) + 150;

  if (v.posts) {
    for (const s of [-1, 1]) {
      children.push(box(`post${s}`, [POST, postH, POST], [s * (W / 2 + POST / 2), postH / 2, 0], 'post', 'post'));
      children.push(box(`post${s}.cap`, [POST + 30, 30, POST + 30], [s * (W / 2 + POST / 2), postH + 15, 0], 'post', 'post'));
    }
  }

  if (!v.sliding) {
    const widths = leafWidths(W, v.leaves, v.split);
    const dirs = v.leaves === 2 ? [1, -1] : [v.hinge === 'left' ? 1 : -1];
    // Single leaf on the right: widths[0] extends towards -x from the right post.
    const hingeX = v.leaves === 2 ? [-W / 2 + GAP, W / 2 - GAP] : [v.hinge === 'left' ? -W / 2 + GAP : W / 2 - GAP];
    const lw = v.leaves === 2 ? [widths[0], widths[1]] : widths;
    const dir = v.opening === 'inward' ? 1 : -1; // inward swings towards -z
    lw.forEach((w, i) => {
      const d = dirs[i];
      const nodes = leafNodes(v, hingeX[i], d, w, `leaf${i}`);
      // Pivot at the hinge edge. Same sign convention as the door: hinge left + inward => positive rotation about y.
      const rotY = dir * d * v.open * MAX_SWING;
      children.push(group(`leaf${i}`, [hingeX[i], 0, 0], nodes, [0, rotY, 0]));
      leafNames.push(`leaf${i}`);
      // Two hinge pins on the post side.
      children.push(...[0.18, 0.8].map((k, j) => box(`hinge${i}.${j}`, [40, 120, 40], [hingeX[i] - d * 18, H * k, 0], 'motor', 'hinge')));
    });
    if (v.motor) {
      // One arm operator per leaf: a motor housing on the post and an arm to the leaf.
      lw.forEach((w, i) => {
        const x = hingeX[i] - dirs[i] * 100;
        children.push(box(`motor${i}`, [140, 260, 110], [x, H * 0.5, -150 * dir], 'motor', 'motor'));
      });
    }
  } else {
    // Sliding leaf: as wide as the opening plus an overlap, behind the posts, rolling on a track to the side `opening`.
    const slide = v.opening === 'left' ? -1 : 1;
    const lw = W + 400;
    const travel = lw - 150;
    const zBack = -POST / 2 - T / 2 - 20;
    const nodes = leafNodes({ ...v, width: lw }, -lw / 2, 1, lw, 'leaf0'); // closed: centred on the opening, the overlap passes behind the posts
    children.push(group('leaf0', [-lw / 2 + slide * v.open * travel, 0, zBack], nodes));
    leafNames.push('leaf0');
    // The rail runs under the closed leaf and on to where the leaf currently is.
    const shift = v.open * travel;
    children.push(box('track', [lw + shift, 20, 70], [slide * shift / 2, 10, zBack], 'track', 'track'));
    if (v.motor) children.push(box('motor0', [260, 300, 160], [-slide * (W / 2 - 100), 150, zBack - 140], 'motor', 'motor'));
  }

  return {
    type: v.type,
    materials: mats.map,
    root: group('gate', [0, 0, 0], children),
    meta: {
      sliding: v.sliding, leafCount: v.leaves, leaves: leafNames, width: W, height: H, topShape: v.topShape, infill: v.infill,
      posts: v.posts, motor: v.motor, open: v.open, rise: v.topShape === 'arched' ? archRise(W) : 0,
    },
  };
}

/** Driveway ground only (no wall: a wall plane beside the posts would dominate the picture), so the gate reads as the subject. */
export function buildGateContext(root) {
  const mats = new MaterialSet();
  mats.add('ground', { hex: '#b9bcbe', finish: 'textured' });
  mats.add('contact', { hex: '#000000', finish: 'matt' }, { role: 'shadow', opacity: 0.3 });
  const W = root.span;
  const children = [
    box('ground', [W + 3000, 30, 3600], [0, -15, 900], 'ground', 'deck'),
    decal('contact.gate', [W + 500, 700], [W - 200, 100], [0, 0.6, 0], 'contact', { axis: 'y' }),
  ];
  return { type: 'context', materials: mats.map, root: group('context', [0, 0, 0], children), meta: { family: 'gate' } };
}
