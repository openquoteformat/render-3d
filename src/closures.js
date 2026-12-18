// Closures of a pergola: zip screens and sliding / fixed walls drawn between the posts of ANY of its four sides.
// Pure module (no three.js, no DOM). `planClosures` reads the root pergola (normalised) and the visuals that may be
// closures (components and items of `sides`), and says for each one where it stands, how it is turned and how large it is.
//
// Product frame of the pergola: x right (exterior view), y up, z outwards, front at +z (see builders/pergola.js).
// A closure is drawn in ITS OWN frame (x = its width as seen from outside, z = outwards, z = 0 under the middle of the
// beam); the plan gives the translation and the rotation about y that put that frame on the wanted face:
//   front  : turn 0,     at z = +depth/2 - beam/2,  local x = world x
//   back   : turn pi,    at z = -depth/2 + beam/2,  local x = -world x
//   right  : turn pi/2,  at x = +width/2 - beam/2,  local x = -world z
//   left   : turn -pi/2, at x = -width/2 + beam/2,  local x = +world z
// Several closures on one face are laid side by side, left to right as seen from outside, in the order given.

import { familyOf, isKnownType } from './registry.js';
import { resolveFace, withCommonGeometry } from './common.js';

/** Sizes of the pergola builder (posts and beams); kept equal to builders/pergola.js. */
export const POST = 120;
export const BEAM_H = 190;
export const BEAM_W = 140;

/** Families drawn as closures of a pergola. */
export const CLOSURE_FAMILIES = ['screen', 'sliding-wall'];

const MIN_WIDTH = 300;
const TURN = { front: 0, back: Math.PI, right: Math.PI / 2, left: -Math.PI / 2 };
const r1 = (x) => Math.round(x * 10) / 10;

/** Free span of a face between the posts, as [lo, hi] along the local x of that face (centre = 0), in mm. */
export function faceSpan(p, face) {
  const lateral = face === 'left' || face === 'right';
  const half = (lateral ? p.depth : p.width) / 2 - POST;
  let lo = -half, hi = half;
  // A wall-mounted pergola (2 posts) has no post at the back: its side spans run up to the wall.
  if (lateral && p.posts === 2) {
    if (face === 'left') lo = -p.depth / 2; // local x runs towards the front: the back end is the low end
    else hi = p.depth / 2;
  }
  return [lo, hi];
}

/** Translation (without y) of the local origin of a closure whose centre is at `cx` along its face. */
function placeOnFace(p, face, cx) {
  switch (face) {
    case 'back': return [0 - cx, -p.depth / 2 + BEAM_W / 2];
    case 'right': return [p.width / 2 - BEAM_W / 2, 0 - cx];
    case 'left': return [-p.width / 2 + BEAM_W / 2, cx];
    default: return [cx, p.depth / 2 - BEAM_W / 2];
  }
}

/** Face (and whether it was known) a closure asks for: `placement.side` (a face word or a name of the pergola's `sides`), else `mount`. */
export function faceOfClosure(visual, rootCommon) {
  const side = visual.placement?.side;
  if (typeof side === 'string' && side) {
    const face = resolveFace(side, rootCommon);
    return face && TURN[face] !== undefined ? { face, side, sideKnown: true } : { face: 'front', side, sideKnown: false }; // unknown name or top / bottom: the front
  }
  const m = visual.mount;
  return { face: TURN[m] !== undefined ? m : 'front', side: null, sideKnown: true };
}

/**
 * Plan of the closures of a pergola.
 * @param root     the normalised pergola (width, depth, height, posts, common)
 * @param visuals  raw visuals of the children of the pergola (components and items of `sides`), in drawing order
 * @returns Map from each closure visual (the same object) to
 *   { visual (effective: width, height, mounting set), face, side, sideKnown, position:[x,y,z], turn, width, height,
 *     requestedWidth, requestedHeight, index, count }
 */
export function planClosures(root, visuals) {
  const plans = new Map();
  if (!root || root.posts === undefined || root.depth === undefined) return plans;
  const clearH = root.height - BEAM_H;
  const byFace = new Map();
  for (const visual of visuals) {
    if (!visual || typeof visual !== 'object' || !isKnownType(visual.type)) continue;
    const family = familyOf(visual.type).family;
    if (!CLOSURE_FAMILIES.includes(family)) continue;
    const where = faceOfClosure(visual, root.common);
    const v0 = withCommonGeometry(visual); // `ordered` may give the size
    const item = { visual, v0, family, ...where, rw: Number.isFinite(v0.width) ? v0.width : null, rh: Number.isFinite(v0.height) ? v0.height : null };
    if (!byFace.has(where.face)) byFace.set(where.face, []);
    byFace.get(where.face).push(item);
  }
  for (const [face, items] of byFace) {
    const [lo, hi] = faceSpan(root, face);
    const span = hi - lo;
    // Widths: those given, the others share what is left; together they never exceed the span (all shrink in proportion).
    const known = items.reduce((s, it) => s + (it.rw ?? 0), 0);
    const nGapless = items.filter((it) => it.rw === null).length;
    const share = nGapless ? Math.max(MIN_WIDTH, (span - known) / nGapless) : 0;
    let widths = items.map((it) => it.rw ?? share);
    const total = widths.reduce((s, w) => s + w, 0);
    if (total > span) widths = widths.map((w) => w * span / total);
    widths = widths.map((w) => r1(Math.max(MIN_WIDTH, w)));
    const used = widths.reduce((s, w) => s + w, 0);
    // The group of closures sits at the left, the right or the middle of the face, from the anchor of the first one.
    const a = items[0].visual.placement?.anchor ?? 'center';
    const start = a.endsWith('left') || a === 'left' ? lo : a.endsWith('right') || a === 'right' ? hi - used : lo + (span - used) / 2;
    let cursor = start;
    items.forEach((it, i) => {
      const w = widths[i];
      const h = r1(Math.min(it.rh ?? clearH, clearH)); // never taller than the room under the beam
      const cx = cursor + w / 2;
      cursor += w;
      const [x, z] = placeOnFace(root, face, cx);
      // A screen hangs from the beam (its top is under it); a wall stands on the floor.
      const y = it.family === 'screen' ? clearH - h : 0;
      const eff = { ...it.v0, width: w, height: h };
      if (it.family === 'screen') eff.mounting = 'beam';
      plans.set(it.visual, {
        visual: eff, face, side: it.side, sideKnown: it.sideKnown, position: [r1(x), y, r1(z)], turn: TURN[face],
        width: w, height: h, requestedWidth: it.rw, requestedHeight: it.rh, index: i, count: items.length,
      });
    });
  }
  return plans;
}
