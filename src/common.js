// Common members of `visual` recommended by OQF 0.1 (section 12.1.1) plus the reserved `fidelity` (section 12.1).
// Pure module (no three.js, no DOM). `normalizeCommon(visual)` validates them; `withCommonGeometry(visual)` lets the
// ordered dimensions and the environment mounting feed the family fields; the other helpers are used by the builders.
//
// The renderer is autonomous: it decides itself how to draw from these members. What the specification does not
// describe is drawn as a generic, non-contractual picture.

import { VisualError, resolveColor } from './colors.js';

/** The three values of the reserved member `visual.fidelity`. */
export const FIDELITIES = ['realistic', 'similar', 'example'];

/** The places of the 3 x 3 anchor grid, seen from the exterior. */
export const ANCHORS = ['top-left', 'top', 'top-right', 'left', 'center', 'right', 'bottom-left', 'bottom', 'bottom-right'];

/** Values of `environment.support` this renderer draws (any other word is accepted and ignored). */
export const SUPPORTS = ['house', 'wall', 'terrace', 'road', 'ground', 'roof', 'window-opening'];

/** The faces of a product a side name can resolve to (renderer convention, see VISUAL-FIELDS.md). */
export const FACES = ['front', 'back', 'left', 'right', 'top', 'bottom'];
const FACE_ALIASES = { exterior: 'front', interior: 'back', outside: 'front', inside: 'back' };

/** The three layers of dimensions. */
export const LAYERS = ['opening', 'ordered', 'overall'];

const isObj = (x) => x !== null && typeof x === 'object' && !Array.isArray(x);

function mm(v, field, max = 20000) {
  if (typeof v !== 'number' || !Number.isFinite(v) || v < 0 || v > max) throw new VisualError(`${field} must be a number of millimetres between 0 and ${max}, got ${JSON.stringify(v)}`);
  return v;
}

function layerOf(v, name) {
  if (v === undefined || v === null) return null;
  if (!isObj(v)) throw new VisualError(`visual.${name} must be an object { width, height, depth? }`);
  const out = {};
  for (const k of ['width', 'height', 'depth']) {
    if (v[k] === undefined || v[k] === null) continue;
    const n = mm(v[k], `visual.${name}.${k}`);
    if (n <= 0) throw new VisualError(`visual.${name}.${k} must be greater than 0, got ${n}`);
    out[k] = n;
  }
  return Object.keys(out).length ? out : null;
}

function environmentOf(e) {
  if (e === undefined || e === null) return null;
  if (!isObj(e)) throw new VisualError('visual.environment must be an object');
  const out = {};
  if (e.support !== undefined) {
    if (typeof e.support !== 'string' || !e.support) throw new VisualError(`visual.environment.support must be a text, got ${JSON.stringify(e.support)}`);
    out.support = e.support;
  }
  if (e.reveals !== undefined) {
    if (!isObj(e.reveals)) throw new VisualError('visual.environment.reveals must be an object { left, right }');
    const r = {};
    for (const k of ['left', 'right']) if (e.reveals[k] !== undefined) r[k] = mm(e.reveals[k], `visual.environment.reveals.${k}`, 5000);
    out.reveals = r;
  }
  if (e.lintel !== undefined) out.lintel = mm(e.lintel, 'visual.environment.lintel', 5000);
  if (e.depth !== undefined) out.depth = mm(e.depth, 'visual.environment.depth', 3000);
  if (e.mounting !== undefined) {
    if (typeof e.mounting !== 'string' || !e.mounting) throw new VisualError(`visual.environment.mounting must be a text, got ${JSON.stringify(e.mounting)}`);
    out.mounting = e.mounting;
  }
  if (e.wallFinish !== undefined) {
    try { out.wallFinish = resolveColor(e.wallFinish); } catch (err) { throw new VisualError(`visual.environment.wallFinish is not a colour (${err.message})`); }
  }
  return out;
}

/** `placement` of a visual: `{ anchor?, side? }`. */
export function placementOf(p, field = 'visual.placement') {
  if (p === undefined || p === null) return null;
  if (!isObj(p)) throw new VisualError(`${field} must be an object { anchor, side }`);
  const out = {};
  if (p.anchor !== undefined) {
    if (!ANCHORS.includes(p.anchor)) throw new VisualError(`${field}.anchor must be one of ${ANCHORS.join(', ')}, got ${JSON.stringify(p.anchor)}`);
    out.anchor = p.anchor;
  }
  if (p.side !== undefined) {
    if (typeof p.side !== 'string' || !p.side || p.side.length > 64) throw new VisualError(`${field}.side must be a text (the name of the side in the entry), got ${JSON.stringify(p.side)}`);
    out.side = p.side;
  }
  return out;
}

function sidesOf(s) {
  if (s === undefined || s === null) return null;
  if (!isObj(s)) throw new VisualError('visual.sides must be an object whose keys are the names of the sides');
  const out = {};
  for (const [name, val] of Object.entries(s)) {
    // A side is a list of items, or an object { face?, items? } (`face`: which face of the product the name stands for).
    const entry = Array.isArray(val) ? { items: val } : isObj(val) ? val : null;
    if (!entry) throw new VisualError(`visual.sides.${name} must be a list of items or an object`);
    const o = { items: [] };
    if (entry.face !== undefined && FACES.includes(FACE_ALIASES[entry.face] ?? entry.face)) o.face = FACE_ALIASES[entry.face] ?? entry.face;
    for (const it of Array.isArray(entry.items) ? entry.items : []) if (isObj(it)) o.items.push(it);
    out[name] = o;
  }
  return out;
}

/** A media entry `{ path, role?, fallback?, label? }` (spec section 2.4); an invalid entry is left out. */
export function mediaOf(m) {
  if (!Array.isArray(m)) return null;
  const safe = (p) => typeof p === 'string' && p && !p.startsWith('/') && !p.split('/').includes('..');
  const out = [];
  for (const e of m) {
    if (!isObj(e) || !safe(e.path)) continue;
    const o = { path: e.path };
    if (typeof e.role === 'string') o.role = e.role;
    if (safe(e.fallback)) o.fallback = e.fallback;
    if (typeof e.label === 'string') o.label = e.label;
    out.push(o);
  }
  return out.length ? out : null;
}

/**
 * Validates the common members of a visual. Returns { fidelity, environment, placement, opening, ordered, overall, sides, media }
 * (each null when absent). An invalid member throws a VisualError that names it ("visual.environment.lintel must be ...").
 * The `opening` member is read only when it is an object: some profiles use `opening` for a text (a door swings `inward`).
 */
export function normalizeCommon(v) {
  let fidelity = null;
  if (v.fidelity !== undefined && v.fidelity !== null) {
    if (!FIDELITIES.includes(v.fidelity)) throw new VisualError(`visual.fidelity must be one of ${FIDELITIES.join(', ')}, got ${JSON.stringify(v.fidelity)}`);
    fidelity = v.fidelity;
  }
  return {
    fidelity,
    environment: environmentOf(v.environment),
    placement: placementOf(v.placement),
    opening: isObj(v.opening) ? layerOf(v.opening, 'opening') : null,
    ordered: layerOf(v.ordered, 'ordered'),
    overall: layerOf(v.overall, 'overall'),
    sides: sidesOf(v.sides),
    media: mediaOf(v.media),
  };
}

/**
 * Lets the common members feed the members of the family: `ordered` gives `width`, `height`, `depth` when the visual has none
 * of its own (the names of the profile prevail), and `environment.mounting` gives `mounting`. Returns the same visual when
 * nothing applies, else a shallow copy. Never throws: a bad value is left to the validators.
 */
export function withCommonGeometry(v) {
  const o = isObj(v.ordered) ? v.ordered : null;
  const mounting = isObj(v.environment) && typeof v.environment.mounting === 'string' ? v.environment.mounting : null;
  let copy = null;
  for (const k of ['width', 'height', 'depth']) {
    if (o && v[k] === undefined && typeof o[k] === 'number' && Number.isFinite(o[k])) (copy ??= { ...v })[k] = o[k];
  }
  if (mounting && v.mounting === undefined) (copy ??= { ...v }).mounting = mounting;
  return copy ?? v;
}

/**
 * Options of the house/terrace context that an `environment` asks for (merged under the options of the viewer, which prevail).
 * `opening`: the hole in the wall, when the visual gives one. Reveals are the wall beside the opening, `lintel` the wall above it.
 */
export function contextOptionsOf(common) {
  const env = common?.environment;
  const out = {};
  if (env) {
    if (env.support) out.support = env.support;
    if (env.wallFinish) out.wallColor = env.wallFinish.hex;
    if (env.depth) out.wallThickness = env.depth;
    if (env.reveals) out.reveals = env.reveals;
    if (env.lintel !== undefined) out.lintel = env.lintel;
  }
  if (common?.opening?.width && common.opening.height) out.opening = { width: common.opening.width, height: common.opening.height };
  return out;
}

/** Face of a product a side name stands for: a face word, a face given in the parent's `sides`, else null (unknown name). */
export function resolveFace(side, parentCommon) {
  if (side === undefined || side === null) return 'front';
  const declared = parentCommon?.sides?.[side]?.face;
  if (declared) return declared;
  const w = FACE_ALIASES[side] ?? side;
  return FACES.includes(w) ? w : null;
}

/**
 * Point of a face of a box for an anchor of the 3 x 3 grid, and the outward normal of that face.
 * `bounds` = { min:[x,y,z], max:[x,y,z] } (millimetres, product frame). The grid is read as seen from outside the face
 * (front: from the exterior; right: looking at the right face; top: from above with the front at the bottom of the picture).
 */
export function anchorPoint(face, anchor, bounds) {
  const a = ANCHORS.includes(anchor) ? anchor : 'center';
  const col = a.endsWith('left') || a === 'left' ? 0 : a.endsWith('right') || a === 'right' ? 2 : 1; // 0 left, 1 middle, 2 right
  const row = a.startsWith('top') ? 0 : a.startsWith('bottom') ? 2 : 1; // 0 top, 1 middle, 2 bottom
  const [x0, y0, z0] = bounds.min, [x1, y1, z1] = bounds.max;
  const lerp = (lo, hi, t) => lo + (hi - lo) * (t / 2);
  const y = lerp(y1, y0, row); // row 0 = top
  switch (face) {
    case 'back': return { position: [lerp(x1, x0, col), y, z0], normal: [0, 0, -1] }; // seen from behind, left is +x
    case 'right': return { position: [x1, y, lerp(z1, z0, col)], normal: [1, 0, 0] }; // seen from the right, left is the front
    case 'left': return { position: [x0, y, lerp(z0, z1, col)], normal: [-1, 0, 0] };
    case 'top': return { position: [lerp(x0, x1, col), y1, lerp(z0, z1, row)], normal: [0, 1, 0] }; // row 0 = the back
    case 'bottom': return { position: [lerp(x0, x1, col), y0, lerp(z1, z0, row)], normal: [0, -1, 0] };
    default: return { position: [lerp(x0, x1, col), y, z1], normal: [0, 0, 1] };
  }
}

/** Euler rotation [rx, ry, rz] that turns +z (the model's front) onto the given outward normal. */
export function rotationFor(normal) {
  const [nx, ny, nz] = normal;
  if (nz < 0) return [0, Math.PI, 0];
  if (nx > 0) return [0, Math.PI / 2, 0];
  if (nx < 0) return [0, -Math.PI / 2, 0];
  if (ny > 0) return [-Math.PI / 2, 0, 0];
  if (ny < 0) return [Math.PI / 2, 0, 0];
  return [0, 0, 0];
}

/**
 * Images and model of a visual or an item, from its `media`. Returns { model, fallback, photo } (paths or null):
 * `model` = the first `role: "model"` (glTF), `fallback` = its `fallback` image, else the `fallback` of any entry,
 * `photo` = the first `role: "photo"`.
 */
export function pickMedia(media) {
  const list = mediaOf(media) ?? []; // unsafe paths are left out
  const model = list.find((m) => m?.role === 'model') ?? null;
  const photo = list.find((m) => m?.role === 'photo') ?? null;
  const fb = model?.fallback ?? list.find((m) => typeof m?.fallback === 'string')?.fallback ?? null;
  return { model: model?.path ?? null, fallback: fb, photo: photo?.path ?? null };
}
