// PURE helpers to animate between two configured items: numbers are interpolated, everything else must be equal.
// (No three.js, no DOM; the plugin drives the clock.)

const isObj = (x) => x && typeof x === 'object';

/** True when `a` and `b` have the same shape and differ only by numbers (and at least one number differs). */
export function canTween(a, b) {
  let numeric = false;
  const same = (x, y) => {
    if (typeof x === 'number' && typeof y === 'number') { if (x !== y) numeric = true; return true; }
    if (!isObj(x) || !isObj(y)) return x === y;
    if (Array.isArray(x) !== Array.isArray(y)) return false;
    const kx = Object.keys(x), ky = Object.keys(y);
    if (kx.length !== ky.length) return false;
    return kx.every((k) => Object.hasOwn(y, k) && same(x[k], y[k]));
  };
  return same(a, b) && numeric;
}

/** Item at fraction t (0..1) between `a` and `b` (only meaningful when canTween(a, b)). Returns a fresh object. */
export function lerpItem(a, b, t) {
  const rec = (x, y) => {
    if (typeof x === 'number' && typeof y === 'number') return x === y ? x : x + (y - x) * t;
    if (!isObj(x)) return x;
    if (Array.isArray(x)) return x.map((v, i) => rec(v, y[i]));
    return Object.fromEntries(Object.keys(x).map((k) => [k, rec(x[k], y[k])]));
  };
  return rec(a, b);
}

/** Smooth start and end. */
export const easeInOut = (t) => (t < 0.5 ? 2 * t * t : 1 - (-2 * t + 2) ** 2 / 2);
