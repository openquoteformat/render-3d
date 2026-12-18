// Family registry: the core (builders/index.js, viewer.js) knows no family by name; every product
// family registers itself here from src/families/<name>.js.
//
//   registerFamily(name, {
//     normalize(visual, parent?) -> normalised visual   validates + defaults, marks the result (NORMALIZED)
//     build(normalised)          -> description          pure scene-graph description (see scene.js)
//     frontZ?   number           z of the wall plane the product sits in (default 0); components mount there
//     camera?   { walled }       framing hint: `walled` = leave room around a product set in a wall
//     context?  string | fn      'wall' | 'wall-void' | 'terrace' (built-in house context), or
//                                (root, bounds, frontZ, userOptions) -> description for a custom context
//     fit?      (normalised) -> { recess, topExtra, wall }  what a COMPONENT needs from its parent window: the façade plane moves
//                                `recess` in front of the window face, the opening grows by `topExtra`, the wall is `wall` thick
//     faceZ?    number           z of the outer face of the product (a window): where `fit.recess` is counted from
//     anchor?   (child, parent, parentFamily, mount, ctx) -> [x, y, z] | null   places the product on a given parent itself; `ctx.bounds` = bounds of
//                                the parent's drawing in its own frame ({ min, max }, mm)
//   })
//
// `name` is the first segment of `visual.type` ("window/casement" -> "window").

import { VisualError } from './colors.js';

const families = new Map();

/** Names of the registered families, in registration order (live array: do not mutate). */
export const FAMILIES = [];

/** Registers (or replaces) a product family. */
export function registerFamily(name, def) {
  if (typeof name !== 'string' || !name || name.includes('/')) throw new TypeError('family name must be a non-empty string without "/"');
  if (!def || typeof def.normalize !== 'function' || typeof def.build !== 'function') {
    throw new TypeError(`family "${name}" needs normalize(visual) and build(normalised) functions`);
  }
  if (!families.has(name)) FAMILIES.push(name);
  families.set(name, { frontZ: 0, camera: { walled: true }, context: 'wall', ...def, name });
}

/** The definition of a family, or undefined. */
export const getFamily = (name) => families.get(name);

/** True when the first segment of `type` names a registered family. */
export const isKnownType = (type) => typeof type === 'string' && families.has(type.split('/')[0]);

/** Family = first segment of the hierarchical `type` ("window/casement" -> "window"). Throws VisualError. */
export function familyOf(type) {
  if (typeof type !== 'string' || !type) {
    throw new VisualError('visual.type is required (e.g. "window/casement")');
  }
  const [family, ...rest] = type.split('/');
  if (!families.has(family)) {
    throw new VisualError(`Unknown visual type "${type}". Supported families: ${FAMILIES.join(', ')}`);
  }
  return { family, subtype: rest.join('/') };
}
