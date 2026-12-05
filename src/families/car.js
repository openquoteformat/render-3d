// Family "car": normalisation + registration (see registry.js and AGENTS.md, "Adding a product family").
// Sub-type: `car/sedan` (a generic, fictitious four-door saloon: no brand, no badge). No width / height / depth: the size is that of the car.
//
// A tariff may send every colour member as `{ hex: null }` (no value): `roofColor` and `mirrorColor` then follow the body colour,
// the wheel colour takes the default of its style. Numbers and enumerations may also be null (default).

import { VisualError, resolveColor } from '../colors.js';
import { NORMALIZED, oneOf } from '../normalize.js';
import { familyOf, registerFamily } from '../registry.js';
import { buildCar, buildCarContext } from '../builders/car.js';
const mark = (o) => Object.defineProperty(o, NORMALIZED, { value: true });

export const WHEEL_STYLES = ['steel-cover', 'alloy-5', 'alloy-twin', 'alloy-sport'];
export const BODY_FINISHES = ['gloss', 'metallic', 'matt'];
/** Wheel colour when the tariff gives none. */
export const WHEEL_DEFAULT_COLOR = { 'steel-cover': '#b9bcc0', 'alloy-5': '#c9ccd0', 'alloy-twin': '#6d7176', 'alloy-sport': '#222326' };

function bool(v, field, def) {
  if (v === undefined || v === null) return def;
  if (typeof v !== 'boolean') throw new VisualError(`${field} must be true or false, got ${JSON.stringify(v)}`);
  return v;
}

/** A colour member that may be absent or `{ hex: null }`: null means "none given". */
function hasColor(c) {
  if (c === undefined || c === null) return false;
  if (typeof c === 'object' && !Array.isArray(c) && (c.hex === undefined || c.hex === null) && (c.ral === undefined || c.ral === null)) return false;
  return true;
}

/** Optional colour: null when absent, else a resolved { hex, finish }. */
function optColor(c, finish) {
  if (!hasColor(c)) return null;
  return typeof c === 'string' ? resolveColor(c) : resolveColor({ finish, ...c }, { hex: '#808080', finish });
}

export function normalizeCar(v) {
  const { subtype } = familyOf(v.type);
  const trim = oneOf(v.trim, 'car.trim', ['essential', 'medium', 'premium'], 'medium');
  const w = v.wheels && typeof v.wheels === 'object' && !Array.isArray(v.wheels) ? v.wheels : {};
  if (v.wheels !== undefined && v.wheels !== null && w !== v.wheels) throw new VisualError(`car.wheels must be an object, got ${JSON.stringify(v.wheels)}`);
  const style = oneOf(w.style, 'car.wheels.style', WHEEL_STYLES, { essential: 'steel-cover', medium: 'alloy-5', premium: 'alloy-twin' }[trim]);
  let bodyFinish = oneOf(typeof v.bodyColor === 'object' ? v.bodyColor?.finish : undefined, 'car.bodyColor.finish', BODY_FINISHES, 'gloss');
  const body = hasColor(v.bodyColor) ? (typeof v.bodyColor === 'string' ? resolveColor(v.bodyColor) : resolveColor({ ...v.bodyColor, finish: bodyFinish })) : { hex: '#8f969c', finish: bodyFinish };
  bodyFinish = body.finish;
  const wheelColor = optColor(w.color, 'satin');
  return mark({
    type: v.type,
    subtype: subtype || 'sedan',
    trim,
    bodyColor: body,
    roof: oneOf(v.roof, 'car.roof', ['standard', 'sunroof', 'panoramic'], 'standard'),
    roofColor: optColor(v.roofColor, bodyFinish === 'matt' ? 'matt' : 'gloss'), // null: the roof has the body colour
    wheels: {
      diameter: oneOf(w.diameter, 'car.wheels.diameter', [16, 17, 18, 19], { essential: 16, medium: 17, premium: 18 }[trim]),
      style,
      color: wheelColor ?? { hex: WHEEL_DEFAULT_COLOR[style], finish: 'satin' },
    },
    headlights: oneOf(v.headlights, 'car.headlights', ['halogen', 'led'], trim === 'premium' ? 'led' : 'halogen'),
    tintedWindows: bool(v.tintedWindows, 'car.tintedWindows', false),
    roofBars: bool(v.roofBars, 'car.roofBars', false),
    towbar: bool(v.towbar, 'car.towbar', false),
    mirrorColor: optColor(v.mirrorColor, bodyFinish === 'matt' ? 'matt' : 'gloss'), // null: same colour as the body
    chromeTrim: bool(v.chromeTrim, 'car.chromeTrim', false),
  });
}

registerFamily('car', {
  normalize: normalizeCar,
  build: (n) => buildCar(n),
  frontZ: 0,
  camera: { walled: false, interiorFront: true },
  context: (root, bounds) => buildCarContext(root, bounds),
});
