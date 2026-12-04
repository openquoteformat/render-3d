// Input validation and defaulting for the `visual` object of each product family.
// Every function returns a fresh, fully-defaulted object (colours resolved to
// {hex, finish}) or throws a VisualError with a message that names the field.

import { VisualError, resolveColor } from './colors.js';

/** Marks objects already produced by a normalize* function (so builders do not normalise twice). */
export const NORMALIZED = Symbol('normalized');
const mark = (o) => Object.defineProperty(o, NORMALIZED, { value: true });

// `familyOf` and the list of families live in registry.js (re-exported here for existing imports).
export { FAMILIES, familyOf } from './registry.js';

// --- small field helpers ---------------------------------------------------

export function num(v, field, { min = -Infinity, max = Infinity, def } = {}) {
  if (v === undefined || v === null) {
    if (def !== undefined) return def;
    throw new VisualError(`${field} is required (a number in millimetres)`);
  }
  if (typeof v !== 'number' || !Number.isFinite(v)) throw new VisualError(`${field} must be a finite number, got ${JSON.stringify(v)}`);
  if (v < min || v > max) throw new VisualError(`${field} must be between ${min} and ${max}, got ${v}`);
  return v;
}

export function oneOf(v, field, allowed, def) {
  if (v === undefined || v === null) {
    if (def !== undefined) return def;
    throw new VisualError(`${field} is required (one of ${allowed.join(', ')})`);
  }
  if (!allowed.includes(v)) throw new VisualError(`${field} must be one of ${allowed.join(', ')}, got ${JSON.stringify(v)}`);
  return v;
}

export function glazingOf(g) {
  g = g ?? {};
  return {
    tint: g.tint ? resolveColor(g.tint) : null,
    gloss: num(g.gloss, 'glazing.gloss', { min: 0, max: 1, def: 0.7 }),
    frosted: !!g.frosted,
  };
}

export const DEF_STRUCT = { hex: '#383e42', finish: 'satin' };
export const DEF_WHITE = { hex: '#f1f0ea', finish: 'satin' };

/** Swaps left/right so that interior-handed input is converted to exterior-handed. */
export const flip = (side) => (side === 'left' ? 'right' : 'left');



/** Joinery material families (see profiles.js). */
export const MATERIALS = ['pvc', 'alu', 'wood'];

/** `visual.material`: pvc | alu | wood, `def` when absent. */
export const materialOf = (v, field, def) => oneOf(v, field, MATERIALS, def);

/**
 * `handle` of a window or door: height (mm), style (lever | bar) and colour. Without a colour the handle is
 * white on PVC and silver (metal) otherwise; a given colour is drawn as satin metal.
 */
export function handleOf(h, field, { height, defHeight, style, material }) {
  h = h ?? {};
  const given = h.color !== undefined && h.color !== null;
  const def = material === 'pvc' ? { hex: '#ecebe6', finish: 'satin' } : { hex: '#c4c8cc', finish: 'satin' };
  return {
    height: num(h.height, `${field}.height`, { min: 0, max: height, def: defHeight }),
    style: oneOf(h.style, `${field}.style`, ['lever', 'bar'], style),
    color: resolveColor(h.color, def),
    metal: given || material !== 'pvc',
  };
}
