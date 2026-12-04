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
import { boundsOf } from '../scene.js';
import { buildWindow } from './window.js';
import { buildRollerShutter } from './shutter.js';
import { buildPergola } from './pergola.js';
import { buildDoor } from './door.js';
import { buildGate } from './gate.js';
import { buildScreen } from './screen.js';
import { buildBlind } from './blind.js';
import { buildContext } from './context.js';

export { buildWindow, buildRollerShutter, buildPergola, buildDoor, buildGate, buildScreen, buildBlind, buildContext };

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
  let v = visual;
  for (let attempt = 0; attempt < 32; attempt++) {
    try {
      return getFamily(family).normalize(v, parent);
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
          try { getFamily(family).normalize(trial, parent); changed = true; } catch (e2) { changed = e2.message !== e.message; }
          if (changed) { next = trial; name = path.join('.'); break; }
        }
      }
      if (!next) throw e;
      warn(`${v.type}: ignoring invalid optional member "${name}" (${e.message})`);
      v = next;
    }
  }
  return getFamily(family).normalize(v, parent);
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
export function mountOffset(childVisual, child, parent, parentFamily, wallZ) {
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
  const own = getFamily(familyOf(childVisual.type).family)?.anchor?.(child, parent, parentFamily, mount);
  if (own) off = own;
  const extra = Array.isArray(childVisual.offset) ? childVisual.offset : [0, 0, 0];
  return off.map((v, i) => v + (Number(extra[i]) || 0));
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
  // Components that need room in the wall (a shutter in the reveal, a box over a window...) say so through the `fit` of their
  // family: the façade plane then moves forward of the parent window, which stays put (so the window is set back).
  const fits = [];
  for (const comp of item.components ?? []) {
    for (const inst of comp.instances ?? []) {
      if (!inst.visual || !isKnownType(inst.visual.type)) continue;
      const fam = getFamily(familyOf(inst.visual.type).family);
      if (fam.fit) fits.push(fam.fit(normalizeVisual(inst.visual, root)));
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
  const walkComponents = (comps, parentNorm, parentFamily, parentOffset, prefix) => {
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
        const norm = normalizeVisual(visual, parentNorm);
        const key = `${prefix}components/${comp.id}/${idx}`;
        const off = mountOffset(visual, norm, parentNorm, parentFamily, parentFamily === family && hint ? wallZ : undefined).map((v, i) => v + parentOffset[i]);
        products.push({ key, family: familyOf(visual.type).family, visual, description: buildVisual(visual, parentNorm), offset: off, norm });
        walkComponents(inst.components, norm, familyOf(visual.type).family, off, `${key}/`);
      });
    }
  };
  walkComponents(item.components, root, family, rootOffset, '');

  const bounds = unionBounds(products);
  if (opts.context !== false && opts.context !== null) {
    // The context is built in scene coordinates (the opening sits at the root's sill height).
    const ctxDef = getFamily(family).context;
    const userOpts = typeof opts.context === 'object' ? opts.context : {};
    const hintOpts = hint ? { wallThickness: Math.max(hint.wall, 200), topExtra: hint.topExtra, appui: true } : {};
    const ctx = typeof ctxDef === 'function' ? ctxDef(root, bounds, frontZ(family), userOpts) : buildContext(ctxDef, family, root, bounds, wallZ, { ...userOpts, ...hintOpts });
    products.push({ key: 'context', family: 'context', visual: null, description: ctx, offset: [0, 0, 0] });
  }
  for (const p of products) delete p.norm;
  if (skipped.length) console.warn(`render-3d: ${skipped.length} component(s) not drawn (unsupported type): ${skipped.map((k) => k.type).join(', ')}`);
  return { products, bounds, family, skipped };
}

/** True when the item (root or a component) is a product that cannot be read without its wall (rolling products): thumbnails then keep a small wall. */
export function needsContext(x) {
  const item = toItem(x);
  const flag = (visual) => { try { return !!getFamily(familyOf(visual.type).family)?.needsContext; } catch { return false; } };
  return flag(item.visual) || (item.components ?? []).some((c) => (c.instances ?? []).some((i) => i.visual && flag(i.visual)));
}
