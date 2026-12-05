// Procedural textures: pure pixel generators (no canvas, no DOM, no randomness beyond a fixed seed), so they run the same
// in a browser, in Node (tests) and in a worker. Every texture tiles seamlessly.
//
//   TEXTURES[name] = { size, tile, grain?, map, bump, paint(x, y, size) -> luminance 0..1 }
//   renderTexture(name) -> { size, data: Uint8Array (RGBA, grey) }
//
// `tile` is the real-world size in mm that one repeat of the texture covers; `grain` marks textures with a direction
// (the grain runs along u: the mapper turns it along the longest side of a face); `map` / `bump` say how the material uses it
// (colour map multiplied with the base colour, and / or bump map).

// --- seeded noise -----------------------------------------------------------------------------

/** Integer hash to [0, 1). */
function hash(ix, iy, seed) {
  let h = Math.imul(ix | 0, 374761393) ^ Math.imul(iy | 0, 668265263) ^ Math.imul(seed | 0, 2147483647);
  h = Math.imul(h ^ (h >>> 13), 1274126177);
  h ^= h >>> 16;
  return (h >>> 0) / 4294967296;
}

const smooth = (t) => t * t * (3 - 2 * t);
const mod = (a, n) => ((a % n) + n) % n;

/** Value noise on a lattice that wraps every `px` x `py` cells (u, v in cell units). */
function vnoise(u, v, px, py, seed) {
  const x0 = Math.floor(u), y0 = Math.floor(v);
  const fx = smooth(u - x0), fy = smooth(v - y0);
  const a = hash(mod(x0, px), mod(y0, py), seed), b = hash(mod(x0 + 1, px), mod(y0, py), seed);
  const c = hash(mod(x0, px), mod(y0 + 1, py), seed), d = hash(mod(x0 + 1, px), mod(y0 + 1, py), seed);
  return a + (b - a) * fx + (c - a) * fy + (a - b - c + d) * fx * fy;
}

/** Fractal noise over the unit square, tiling: `cx` x `cy` base cells, `oct` octaves. Range about 0..1. */
function fbm(u, v, cx, cy, oct, seed) {
  let sum = 0, amp = 0.5, tot = 0;
  for (let o = 0; o < oct; o++) {
    const f = 2 ** o;
    sum += amp * vnoise(u * cx * f, v * cy * f, cx * f, cy * f, seed + o * 17);
    tot += amp;
    amp *= 0.5;
  }
  return sum / tot;
}

const clamp01 = (x) => (x < 0 ? 0 : x > 1 ? 1 : x);

// --- wood ----------------------------------------------------------------------------------------

/** Grain along u: growth rings warped by noise, long fibres and small pores. Luminance 0.74..0.98. */
function woodLum(u, v, seed, rings = 48) {
  const warp = fbm(u, v, 2, 3, 4, seed) * 2.4 + fbm(u, v, 1, 2, 2, seed + 5) * 1.5; // rings wander along the board
  const r = v * rings + warp;
  const ring = 0.5 + 0.5 * Math.sin(r * Math.PI * 2);
  const late = ring ** 2.5; // thin darker late-wood line of each ring
  const fibre = fbm(u, v, 4, 160, 3, seed + 9); // long thin streaks
  const flame = fbm(u, v, 1, 6, 3, seed + 13); // broad figure
  const pore = vnoise(u * 240, v * 90, 240, 90, seed + 3) > 0.9 ? 0.05 : 0; // small dark pores
  return clamp01(0.98 - 0.1 * late - 0.14 * fibre - 0.09 * flame - pore);
}

/** Parquet: 8 rows of planks, joints staggered per row, each plank with its own tone and grain. */
function parquetLum(u, v, size, seed) {
  const rows = 8;
  const row = Math.floor(v * rows);
  const vr = v * rows - row;
  const off = hash(row, 0, seed + 1);
  const pu = mod(u + off, 1); // two planks per row and per repeat
  const plank = Math.floor(pu * 2);
  const ur = pu * 2 - plank;
  const tone = 0.9 + 0.1 * hash(row, plank, seed + 2);
  const grain = woodLum(mod(ur * 0.5 + hash(row, plank, seed + 4), 1), mod(vr * 0.25 + hash(row, plank, seed + 6), 1), seed + row, 3);
  const joint = Math.min(ur, 1 - ur) * (size / 2) < 1.4 || Math.min(vr, 1 - vr) * (size / rows) < 1.2; // pixel-wide dark joints
  return joint ? 0.5 : clamp01(grain * tone);
}

// --- stone, ceramic, metal ---------------------------------------------------------------------------

function concreteLum(u, v, seed) {
  const cloud = fbm(u, v, 3, 3, 5, seed);
  const fine = vnoise(u * 128, v * 128, 128, 128, seed + 4);
  const pit = vnoise(u * 48, v * 48, 48, 48, seed + 8) > 0.93 ? 0.12 : 0;
  return clamp01(0.74 + 0.2 * cloud + 0.06 * fine - pit);
}

function quartzLum(u, v, seed) {
  const fine = vnoise(u * 256, v * 256, 256, 256, seed);
  const fleck = vnoise(u * 100, v * 100, 100, 100, seed + 2);
  const cloud = fbm(u, v, 4, 4, 3, seed + 5);
  const f = fleck > 0.88 ? -0.14 : fleck < 0.1 ? 0.06 : 0;
  return clamp01(0.9 + 0.06 * (fine - 0.5) + 0.05 * (cloud - 0.5) + f);
}

/** Ceramic tiles: `n` x `n` tiles per repeat separated by grout. */
function tileLum(u, v, size, seed, n = 2) {
  const gu = u * n, gv = v * n;
  const iu = Math.floor(gu), iv = Math.floor(gv);
  const du = (gu - iu) * (size / n), dv = (gv - iv) * (size / n);
  const edge = Math.min(du, size / n - du, dv, size / n - dv);
  if (edge < 1.8) return 0.58 + 0.06 * vnoise(u * 64, v * 64, 64, 64, seed); // grout
  const tone = 0.93 + 0.07 * hash(iu, iv, seed);
  return clamp01(tone - 0.04 * fbm(u, v, 3, 3, 2, seed + 1));
}

/** Brushed steel: fine streaks along u. */
function brushedLum(u, v, size, seed) {
  const row = Math.floor(v * size);
  const streak = hash(row, 0, seed) * 0.6 + hash(row >> 2, 1, seed) * 0.4;
  const along = vnoise(u * 4, v * size * 0.5, 4, size / 2, seed + 3);
  return clamp01(0.8 + 0.14 * streak + 0.06 * along - 0.04);
}

/** Mirror: a clean silvered surface with two soft diagonal reflections. */
function mirrorLum(u, v) {
  const d = mod(u + v, 1);
  const band = (c, w) => Math.exp(-(((d - c) / w) ** 2));
  return clamp01(0.82 + 0.16 * band(0.3, 0.05) + 0.1 * band(0.62, 0.02) - 0.05 * v);
}

// --- soft goods ---------------------------------------------------------------------------------------

/** Pebbled leather (saddle, grips): Worley cells darker along their borders. */
function leatherLum(u, v, seed) {
  const n = 16;
  const x = u * n, y = v * n;
  const cx = Math.floor(x), cy = Math.floor(y);
  let d1 = 9, d2 = 9;
  for (let j = -1; j <= 1; j++) {
    for (let i = -1; i <= 1; i++) {
      const gx = cx + i, gy = cy + j;
      const px = gx + hash(mod(gx, n), mod(gy, n), seed), py = gy + hash(mod(gx, n), mod(gy, n), seed + 7);
      const d = Math.hypot(px - x, py - y);
      if (d < d1) { d2 = d1; d1 = d; } else if (d < d2) d2 = d;
    }
  }
  return clamp01(0.62 + 0.38 * Math.min(1, (d2 - d1) * 2.2));
}

/** Woven fabric: crossing threads, 4 px per thread pair. */
function fabricLum(u, v, size, seed) {
  const x = Math.floor(u * size), y = Math.floor(v * size);
  const over = ((x >> 1) + (y >> 1)) % 2 === 0;
  const t = over ? Math.abs(Math.sin(((y % 2) + 0.5) * 1.5)) : Math.abs(Math.sin(((x % 2) + 0.5) * 1.5));
  return clamp01(0.74 + 0.14 * t + 0.08 * hash(x, y, seed));
}

// --- tyre tread (bump maps: bright = raised) -----------------------------------------------------------

/** u runs around the tyre, v across the tread. */
function treadRoad(u, v, size, seed) {
  const c = Math.abs(v - 0.5);
  const groove = Math.abs(c - 0.2) < 0.012 ? 0.2 : 0.85; // two fine circumferential grooves
  return groove * (0.92 + 0.08 * hash(Math.floor(u * size), Math.floor(v * size), seed));
}
function treadTouring(u, v, size, seed) {
  const c = Math.abs(v - 0.5); // chevrons: diagonal grooves mirrored on both sides of the centre line
  const k = mod(u * 8 + (v < 0.5 ? c : -c) * 2.4, 1);
  const groove = k < 0.2 && c > 0.05 ? 0.2 : 0.85;
  return groove * (0.94 + 0.06 * hash(Math.floor(u * size), Math.floor(v * size), seed));
}
function treadStudded(u, v) {
  const gx = u * 12, gy = v * 14; // staggered studs, 12 around the repeat, 14 rows across
  const row = Math.floor(gy);
  const dx = mod(gx + (row % 2) * 0.5, 1) - 0.5, dy = mod(gy, 1) - 0.5;
  return Math.hypot(dx, dy) < 0.26 ? 1 : 0.35;
}

/** Awning stripes: alternating light and shaded bands across u (a pair every `tile` mm), over a fine weave. */
function stripesLum(u, v, size, seed) {
  const band = mod(u * 2, 2) < 1 ? 1 : 0.58;
  const x = Math.floor(u * size), y = Math.floor(v * size);
  return clamp01(band * (0.94 + 0.06 * ((x + y) % 2)) - 0.03 * hash(x, y, seed));
}

/** Asphalt: dark binder with light aggregate grains and a few patches of wear. Luminance 0.55..0.95. */
function asphaltLum(u, v, seed) {
  const cloud = fbm(u, v, 4, 4, 4, seed);
  const fine = vnoise(u * 200, v * 200, 200, 200, seed + 3);
  const grain = vnoise(u * 90, v * 90, 90, 90, seed + 6);
  const stone = grain > 0.82 ? 0.14 : grain < 0.12 ? -0.1 : 0;
  return clamp01(0.74 + 0.16 * (cloud - 0.5) + 0.14 * (fine - 0.5) + stone);
}

/** Metallic paint flakes: a near-uniform field with sparse brighter and darker specks (colour map, multiplied with the paint). */
function flakeLum(u, v, seed) {
  const a = vnoise(u * 64, v * 64, 64, 64, seed);
  const b = vnoise(u * 160, v * 160, 160, 160, seed + 4);
  const speck = a > 0.9 ? 0.1 : a < 0.08 ? -0.1 : 0;
  return clamp01(0.9 + 0.05 * (b - 0.5) + speck);
}

export const TEXTURES = {
  asphalt: { size: 256, tile: 1400, map: true, bump: 0.7, paint: (x, y, s) => asphaltLum(x / s, y / s, 111) },
  flake: { size: 128, tile: 160, map: true, bump: 0, paint: (x, y, s) => flakeLum(x / s, y / s, 121) },
  stripes: { size: 128, tile: 240, map: true, bump: 0.15, paint: (x, y, s) => stripesLum(x / s, y / s, s, 101) },
  wood: { size: 256, tile: 900, grain: true, map: true, bump: 0.25, paint: (x, y, s) => woodLum(x / s, y / s, 11) },
  parquet: { size: 512, tile: 1120, map: true, bump: 0.35, paint: (x, y, s) => parquetLum(x / s, y / s, s, 23) },
  tile: { size: 256, tile: 1200, map: true, bump: 0.6, paint: (x, y, s) => tileLum(x / s, y / s, s, 31) },
  concrete: { size: 256, tile: 1600, map: true, bump: 0.5, paint: (x, y, s) => concreteLum(x / s, y / s, 41) },
  quartz: { size: 256, tile: 500, map: true, bump: 0.1, paint: (x, y, s) => quartzLum(x / s, y / s, 51) },
  brushed: { size: 256, tile: 400, grain: true, map: true, bump: 0.08, paint: (x, y, s) => brushedLum(x / s, y / s, s, 61) },
  mirror: { size: 128, tile: 1000, map: true, bump: 0, paint: (x, y, s) => mirrorLum(x / s, y / s) },
  leather: { size: 128, tile: 70, map: true, bump: 0.5, paint: (x, y, s) => leatherLum(x / s, y / s, 71) },
  fabric: { size: 64, tile: 24, map: true, bump: 0.3, paint: (x, y, s) => fabricLum(x / s, y / s, s, 81) },
  'tread-road': { size: 128, tile: 100, map: false, bump: 1, paint: (x, y, s) => treadRoad(x / s, y / s, s, 91) },
  'tread-touring': { size: 128, tile: 100, map: false, bump: 1.4, paint: (x, y, s) => treadTouring(x / s, y / s, s, 92) },
  'tread-studded': { size: 128, tile: 100, map: false, bump: 2, paint: (x, y, s) => treadStudded(x / s, y / s) },
};

/** Grey RGBA pixels of a named texture (null for an unknown name). */
export function renderTexture(name) {
  const t = TEXTURES[name];
  if (!t) return null;
  const { size } = t;
  const data = new Uint8Array(size * size * 4);
  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const g = Math.round(clamp01(t.paint(x + 0.5, y + 0.5, size)) * 255);
      const i = (y * size + x) * 4;
      data[i] = data[i + 1] = data[i + 2] = g;
      data[i + 3] = 255;
    }
  }
  return { size, data };
}
