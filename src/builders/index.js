// Dispatch from a visual (or a whole configured item) to scene-graph descriptions.
//
//   buildVisual(visual)       -> description of ONE product (no components)
//   buildScene(itemOrVisual)  -> { products:[{key, family, visual, description, offset}], bounds }
//
// `key` identifies a product instance in the item tree: "root" or "components/<id>/<index>".
// Keys are what the viewer uses to rebuild only the part that changed.

import '../families/index.js'; // registers the built-in families
import { familyOf, getFamily, isKnownType } from '../registry.js';
import { VisualError, warn } from '../colors.js';
import { boundsOf, group } from '../scene.js';
import { buildWindow } from './window.js';
import { buildRollerShutter } from './shutter.js';
import { buildPergola } from './pergola.js';
import { buildDoor } from './door.js';
import { buildGate } from './gate.js';
import { buildScreen } from './screen.js';
import { buildBlind } from './blind.js';
import { buildSlidingWall } from './sliding-wall.js';
import { buildContext, GROUND_KINDS } from './context.js';
import { planClosures } from '../closures.js';
import { normalizeCommon, withCommonGeometry, contextOptionsOf, resolveFace } from '../common.js';
import { NORMALIZED } from '../normalize.js';

export { buildWindow, buildRollerShutter, buildPergola, buildDoor, buildGate, buildScreen, buildBlind, buildSlidingWall, buildContext };

/** z of the wall front plane of a family (from its registration). */
const frontZ = (family) => getFamily(family)?.frontZ ?? 0;

/** Members without which nothing can be drawn: the type and the dimensions. Every other member is optional. */
const REQUIRED = new Set(['type', 'width', 'height', 'depth']);

/** Removes the member at `segs` (["box", "kind"], ["leaves", 0, "opening"]) from a copy of `v`; null when it is not there. */
function without(v, segs) {
  const [head, ...rest] = segs;
  if (v === null || typeof v !== 'object' || !(head in v)) return null;
  const copy = Array.isArray(v) ? [...v] : { ...v };
  if (!rest.length) {
    if (Array.isArray(copy)) return null; // never remove an array element (it would shift the others)
    delete copy[head];
    return copy;
  }
  const inner = without(v[head], rest);
  if (inner === null) return null;
  copy[head] = inner;
  return copy;
}

/** Paths of the colour members of a visual (keys ending in "colour" / "color", and "tint"), at any depth. */
function colourPaths(v, prefix = []) {
  const out = [];
  if (v === null || typeof v !== 'object' || Array.isArray(v)) return out;
  for (const [k, x] of Object.entries(v)) {
    if (/colou?r$/i.test(k) || k === 'tint') out.push([...prefix, k]);
    else out.push(...colourPaths(x, [...prefix, k]));
  }
  return out;
}

const COLOUR_ERROR = /^(Invalid colour|Invalid hex colour|Unknown finish|Colour needs)/;

/**
 * Normalises a visual according to its (registered) family. `parent` is the normalised parent, if any.
 *
 * Tolerant of real-world visuals: an optional member that is invalid (out of range, wrong type, unknown value) is dropped with
 * a console warning and the rest is drawn with that member's default (only the offending leaf of a nested member goes:
 * `box.kind`, not the whole `box`); unknown members are ignored. Only a missing or unknown `type`, or missing / invalid
 * dimensions, throw a VisualError.
 */
export function normalizeVisual(visual, parent) {
  if (!visual || typeof visual !== 'object') throw new TypeError('visual must be an object');
  const { family } = familyOf(visual.type);
  let v = withCommonGeometry(visual); // `ordered` and `environment.mounting` feed the members the profile does not give
  // The common members (OQF 12.1.1: fidelity, environment, placement, opening / ordered / overall, sides, media) are validated
  // with the same tolerance; the result is kept on the normalised visual as a non-enumerable `common`.
  const normalizeAll = (x) => {
    const n = getFamily(family).normalize(x, parent);
    if (!n.common) Object.defineProperty(n, 'common', { value: normalizeCommon(x), enumerable: false, writable: true });
    return n;
  };
  for (let attempt = 0; attempt < 32; attempt++) {
    try {
      return normalizeAll(v);
    } catch (e) {
      // The message names the offending field: "window.muntins.rows must be ...", "gate.leaves[0].opening must be ..."
      const m = e instanceof VisualError && /^[\w-]+\.([\w.\[\]]+)\s/.exec(e.message);
      const segs = m ? [...m[1].matchAll(/(\w+)|\[(\d+)\]/g)].map((x) => (x[1] !== undefined ? x[1] : Number(x[2]))) : [];
      let next = segs.length && !REQUIRED.has(segs[0]) ? without(v, segs) : null;
      let name = m && m[1];
      if (!next && e instanceof VisualError && COLOUR_ERROR.test(e.message)) {
        // A colour error does not name its field: drop the first colour member whose removal changes the outcome.
        for (const path of colourPaths(v)) {
          const trial = without(v, path);
          if (!trial) continue;
          let changed = false;
          try { normalizeAll(trial); changed = true; } catch (e2) { changed = e2.message !== e.message; }
          if (changed) { next = trial; name = path.join('.'); break; }
        }
      }
      if (!next) throw e;
      warn(`${v.type}: ignoring invalid optional member "${name}" (${e.message})`);
      v = next;
    }
  }
  return normalizeAll(v);
}

/** Builds the description of a single (already normalisable) visual. */
export function buildVisual(visual, parent) {
  const { family } = familyOf(visual.type);
  return getFamily(family).build(normalizeVisual(visual, parent));
}

/** Accepts a configured item ({visual, components}) or a bare visual ({type,...}). */
export function toItem(x) {
  if (!x || typeof x !== 'object') throw new TypeError('show() expects an OQF configured item or a visual object');
  if (x.visual) return x;
  if (x.type) return { visual: x, components: [] };
  throw new TypeError('Object has neither "visual" nor "type": cannot draw it');
}

/**
 * Offset of a component relative to its parent, from the component's `mount`.
 * Parent dimensions come from the normalised parent visual.
 */
export function mountOffset(childVisual, child, parent, parentFamily, wallZ, ctx) {
  const mount = childVisual.mount ?? 'front';
  const fz = wallZ ?? frontZ(parentFamily);
  const pw = parent.span ?? parent.width ?? parent.depth ?? 0; // `span`: footprint incl. posts (gate)
  const cw = child.span ?? child.width ?? 0;
  let off;
  switch (mount) {
    case 'top':
    case 'front': off = [0, 0, fz]; break; // covers the parent opening, in front of the wall
    case 'left': off = [-(pw / 2 + cw / 2), 0, fz]; break;
    case 'right': off = [pw / 2 + cw / 2, 0, fz]; break;
    case 'back': off = [0, 0, fz - 300]; break;
    default: off = [0, 0, fz];
  }
  // A family may place itself on a given parent (a blind inside a window, a screen under a pergola beam).
  const own = getFamily(familyOf(childVisual.type).family)?.anchor?.(child, parent, parentFamily, mount, ctx);
  if (own) off = own;
  const extra = Array.isArray(childVisual.offset) ? childVisual.offset : [0, 0, 0];
  return off.map((v, i) => v + (Number(extra[i]) || 0));
}

/** Items of the `sides` of a root as components (id `side-<name>-<i>`, the side name put in their `placement`). */
function sidesComponents(common) {
  const comps = [];
  for (const [name, side] of Object.entries(common?.sides ?? {})) {
    side.items.forEach((it, i) => {
      const visual = it.visual && typeof it.visual === 'object' ? it.visual : it;
      if (typeof visual.type !== 'string') return;
      comps.push({ id: `side-${name}-${i}`, instances: [{ visual: { ...visual, placement: { ...visual.placement, side: name } } }] });
    });
  }
  return comps;
}

/** The description of a closure turned onto its face (rotation about y) and tagged with where it stands (`meta.placed`). */
function placedOnFace(description, plan) {
  const root = plan.turn ? group('closure', [0, 0, 0], [description.root], [0, plan.turn, 0]) : description.root;
  const { face, side, sideKnown, width, height, requestedWidth, requestedHeight, index, count } = plan;
  return { ...description, root, meta: { ...description.meta, placed: { face, side, sideKnown, width, height, requestedWidth, requestedHeight, index, count } } };
}

/**
 * Kind of context an `environment.support` asks for, when it is not the one of the family: a flat slab ('ground', 'road',
 * 'roof', or 'deck' for a terrace under a product that has no terrace of its own). Null = the family's own context.
 */
function contextKindFor(ctxDef, fam, support) {
  const walled = ctxDef === 'wall' || ctxDef === 'wall-void' || fam.needsContext;
  if (['ground', 'road', 'roof'].includes(support)) return support; // asked for explicitly: it replaces any context
  if (typeof ctxDef === 'function' && !fam.needsContext) return null; // a custom context stays as it is
  if (support === 'terrace' && walled) return 'deck';
  return null;
}

/** Union bounds of products placed in the scene. */
function unionBounds(products) {
  const min = [Infinity, Infinity, Infinity];
  const max = [-Infinity, -Infinity, -Infinity];
  for (const p of products) {
    const b = boundsOf(p.description);
    for (let i = 0; i < 3; i++) {
      min[i] = Math.min(min[i], b.min[i] + p.offset[i]);
      max[i] = Math.max(max[i], b.max[i] + p.offset[i]);
    }
  }
  return { min, max };
}

/**
 * Builds every product of an item: the root and, recursively, its components.
 * @param opts.context  add a wall/terrace product named "context" (default true); an object `{ wallColor?, walls? }` tunes it (see buildContext)
 */
export function buildScene(x, opts = {}) {
  const item = toItem(x);
  const { family } = familyOf(item.visual.type);
  const root = normalizeVisual(item.visual);
  // Items listed in the `sides` of the root (OQF 12.1.1) are drawn as components put on the named side.
  const sideComps = sidesComponents(root.common);
  // Zip screens and walls of a pergola stand between the posts of the face they are on (any of the four), side by side.
  const closures = family === 'pergola'
    ? planClosures(root, [...(item.components ?? []), ...sideComps].flatMap((c) => (c.instances ?? []).map((i) => i.visual)))
    : new Map();
  const effective = (visual) => closures.get(visual)?.visual ?? visual; // the visual with the size the closure gets on its face
  // Components that need room in the wall (a shutter in the reveal, a box over a window...) say so through the `fit` of their
  // family: the façade plane then moves forward of the parent window, which stays put (so the window is set back).
  const fits = [];
  for (const comp of item.components ?? []) {
    for (const inst of comp.instances ?? []) {
      if (!inst.visual || !isKnownType(inst.visual.type)) continue;
      const fam = getFamily(familyOf(inst.visual.type).family);
      if (fam.fit) fits.push(fam.fit(normalizeVisual(effective(inst.visual), root)));
    }
  }
  const hint = fits.length ? { recess: Math.max(...fits.map((f) => f.recess ?? 0)), topExtra: Math.max(...fits.map((f) => f.topExtra ?? 0)), wall: Math.max(...fits.map((f) => f.wall ?? 0)) } : null;
  const fam0 = getFamily(family);
  const wallZ = hint && fam0.faceZ !== undefined ? fam0.faceZ + hint.recess : frontZ(family); // window face + recess
  const rootOffset = [0, root.sill ?? 0, 0];
  const products = [];
  const skipped = []; // components whose family this renderer does not draw yet (e.g. "screen/zip")
  products.push({ key: 'root', family, visual: item.visual, description: buildVisual(item.visual), offset: rootOffset, norm: root });

  // Components (one level of nesting is enough for the supported families; recursion handles more).
  const walkComponents = (comps, parentNorm, parentFamily, parentOffset, prefix, parentDesc) => {
    for (const comp of comps ?? []) {
      (comp.instances ?? []).forEach((inst, idx) => {
        const visual = inst.visual;
        if (!visual) return;
        const key0 = `${prefix}components/${comp.id}/${idx}`;
        // A sub-product of an unsupported family must not break the whole scene: it is skipped and reported.
        if (!isKnownType(visual.type)) {
          skipped.push({ key: key0, type: visual.type ?? null });
          return;
        }
        const plan = parentNorm === root ? closures.get(visual) : undefined; // a closure of the root pergola
        const eff = plan ? plan.visual : visual;
        const norm = normalizeVisual(eff, parentNorm);
        const key = `${prefix}components/${comp.id}/${idx}`;
        const extra = Array.isArray(visual.offset) ? visual.offset : [0, 0, 0];
        const off = (plan
          ? plan.position.map((v, i) => v + (Number(extra[i]) || 0))
          : mountOffset(visual, norm, parentNorm, parentFamily, parentFamily === family && hint ? wallZ : undefined, { bounds: boundsOf(parentDesc) })
        ).map((v, i) => v + parentOffset[i]);
        let description = buildVisual(eff, parentNorm);
        if (plan) description = placedOnFace(description, plan);
        products.push({ key, family: familyOf(visual.type).family, visual, description, offset: off, norm });
        walkComponents(inst.components, norm, familyOf(visual.type).family, off, `${key}/`, description);
      });
    }
  };
  walkComponents(item.components, root, family, rootOffset, '', products[0].description);
  walkComponents(sideComps, root, family, rootOffset, '', products[0].description);

  const bounds = unionBounds(products);
  if (opts.context !== false && opts.context !== null) {
    // The context is built in scene coordinates (the opening sits at the root's sill height).
    const fam = getFamily(family);
    const ctxDef = fam.context;
    // What the visual says of its surroundings (`environment`, `opening`) is the base; the options of the viewer prevail.
    const envOpts = contextOptionsOf(root.common);
    const userOpts = typeof opts.context === 'object' ? opts.context : {};
    const wallThickness = Math.max(hint?.wall ?? 0, hint ? 200 : 0, envOpts.wallThickness ?? 0) || undefined;
    const hintOpts = hint ? { wallThickness, topExtra: hint.topExtra, appui: true } : {};
    const kind = contextKindFor(ctxDef, fam, envOpts.support);
    let ctx;
    if (kind && GROUND_KINDS.includes(kind)) ctx = buildContext(kind, family, root, bounds, wallZ, { ...envOpts, ...userOpts });
    else if (typeof ctxDef === 'function') ctx = ctxDef(root, bounds, frontZ(family), { ...envOpts, ...userOpts });
    else {
      // A wall-mounted pergola on a house or a wall stands against it: the back wall.
      const walls = ctxDef === 'terrace' && !userOpts.walls && ['house', 'wall'].includes(envOpts.support) ? { walls: ['back'] } : {};
      ctx = buildContext(ctxDef, family, root, bounds, wallZ, { ...envOpts, ...walls, ...userOpts, ...hintOpts });
    }
    products.push({ key: 'context', family: 'context', visual: null, description: ctx, offset: [0, 0, 0] });
  }
  for (const p of products) delete p.norm;
  if (skipped.length) console.warn(`render-3d: ${skipped.length} component(s) not drawn (unsupported type): ${skipped.map((k) => k.type).join(', ')}`);
  return { products, bounds, family, skipped, common: root.common };
}

/** True when the item (root or a component) is a product that cannot be read without its wall (rolling products): thumbnails then keep a small wall. */
export function needsContext(x) {
  const item = toItem(x);
  const flag = (visual) => { try { return !!getFamily(familyOf(visual.type).family)?.needsContext; } catch { return false; } };
  return flag(item.visual) || (item.components ?? []).some((c) => (c.instances ?? []).some((i) => i.visual && flag(i.visual)));
}
