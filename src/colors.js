// Colour handling: RAL table, colour resolution and finish normalisation.
// Pure module (no three.js, no DOM) so it can be tested with `node --test`.

/**
 * Approximate sRGB values of common RAL Classic colours.
 * RAL is a physical colour system: these hex values are screen approximations
 * good enough for a preview, not colour-accurate references.
 */
export const RAL = {
  1013: '#eae6ca', 1014: '#dfcea1', 1015: '#e6d6b8', 1021: '#f3da0b',
  2004: '#e75b12',
  3000: '#ab2524', 3003: '#8d1d2c', 3004: '#6b1c23', 3020: '#cc0605',
  5003: '#1d1e33', 5010: '#0e294b', 5014: '#6c7c98', 5024: '#5d9b9b',
  6005: '#2f4538', 6009: '#27352a', 6021: '#89ac76',
  7012: '#4d5645', 7015: '#4f5358', 7016: '#383e42', 7021: '#2f3234',
  7022: '#4c4a44', 7024: '#474a51', 7030: '#8b8c7a', 7032: '#b8b799',
  7035: '#cbd0cc', 7036: '#7d7f7d', 7038: '#b4b8b0', 7039: '#6c6960',
  7040: '#9da3a6', 7044: '#cac4b0',
  8003: '#7e4b26', 8011: '#5a3826', 8014: '#49392d', 8016: '#4c2f27',
  8017: '#45322e', 8019: '#3d3635',
  9001: '#fdf4e3', 9002: '#d7d5cb', 9003: '#ecece7', 9005: '#0e0e10',
  9006: '#a5a5a5', 9007: '#8f8f8c', 9010: '#f1ece1', 9011: '#1c1c1c',
  9016: '#f1f0ea', 9017: '#1e1e1e',
};

export const FINISHES = ['matt', 'satin', 'gloss', 'textured', 'wood', 'metallic'];
export const NEUTRAL_GREY = '#808080';

/** Error thrown for invalid input (unknown type, bad colour, bad number...). */
export class VisualError extends Error {
  constructor(message) {
    super(message);
    this.name = 'VisualError';
  }
}

/** Warnings are routed here so tests and hosts can intercept them. */
export const warnings = {
  handler: (msg) => console.warn(`[render-3d] ${msg}`),
};
export function warn(msg) {
  warnings.handler(msg);
}

const HEX = /^#?([0-9a-f]{6})$/i;
const HEX3 = /^#?([0-9a-f]{3})$/i;

/** Normalises "#abc" / "abcdef" / "#ABCDEF" to "#abcdef", or null. */
export function normalizeHex(s) {
  if (typeof s !== 'string') return null;
  const m6 = HEX.exec(s.trim());
  if (m6) return '#' + m6[1].toLowerCase();
  const m3 = HEX3.exec(s.trim());
  if (m3) return '#' + [...m3[1]].map((c) => c + c).join('').toLowerCase();
  return null;
}

/**
 * Resolves a colour value to `{ hex, finish }`.
 * Accepted: `{ral:"7016"}`, `{hex:"#383e42"}`, each with optional `finish`;
 * also the shorthand strings "ral:7016" and "#383e42".
 * An unknown RAL gives a neutral grey and a warning. A missing colour gives `fallback`.
 */
export function resolveColor(c, fallback = { hex: NEUTRAL_GREY, finish: 'satin' }) {
  if (c === undefined || c === null) return { ...fallback };
  if (typeof c === 'string') {
    const m = /^ral:?\s*(\d{4})$/i.exec(c.trim());
    c = m ? { ral: m[1] } : { hex: c };
  }
  if (typeof c !== 'object' || Array.isArray(c)) {
    throw new VisualError(`Invalid colour: ${JSON.stringify(c)}`);
  }
  let finish = c.finish ?? fallback.finish ?? 'satin';
  if (!FINISHES.includes(finish)) {
    throw new VisualError(`Unknown finish "${finish}" (expected one of ${FINISHES.join(', ')})`);
  }
  if (c.ral !== undefined) {
    const hex = RAL[String(c.ral)];
    if (!hex) {
      warn(`Unknown RAL ${c.ral}: using neutral grey`);
      return { hex: NEUTRAL_GREY, finish, ral: String(c.ral), unknown: true };
    }
    return { hex, finish, ral: String(c.ral) };
  }
  if (c.hex !== undefined) {
    const hex = normalizeHex(c.hex);
    if (!hex) throw new VisualError(`Invalid hex colour: ${JSON.stringify(c.hex)}`);
    return { hex, finish };
  }
  throw new VisualError(`Colour needs "ral" or "hex": ${JSON.stringify(c)}`);
}

/** Multiplies each channel of a hex colour by `k` (k<1 darkens, k>1 lightens, clamped). */
export function shade(hex, k) {
  const n = parseInt(hex.slice(1), 16);
  const ch = [(n >> 16) & 255, (n >> 8) & 255, n & 255].map((v) => Math.max(0, Math.min(255, Math.round(v * k))));
  return '#' + ch.map((v) => v.toString(16).padStart(2, '0')).join('');
}
