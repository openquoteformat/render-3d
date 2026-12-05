// Shared pieces of the furniture builders: materials (lacquer, stone, wood, brushed steel, mirror), handles, taps, a sink
// and the interior context (floor, back wall, skirting).
//
// Frame of every wall furniture: x = width (centred), y up from the floor, z = depth with the WALL at z = 0 and the front at +z.

import { MaterialSet, box, boxFromCorners, cylinder, decal, group, sphere } from '../scene.js';
import { shade } from '../colors.js';

export const T = 18; // board thickness (mm)

/** Adds a body colour; a glossy finish gets a clear coat (lacquer). */
export function addBody(mats, key, c, extra = {}) {
  mats.add(key, c, { ...(c.finish === 'gloss' ? { clearcoat: 0.9 } : {}), ...extra });
  return key;
}

/** Concrete look for a mid grey, quartz speckle otherwise. */
function stoneTexture(hex) {
  const n = parseInt(hex.slice(1), 16);
  const ch = [(n >> 16) & 255, (n >> 8) & 255, n & 255];
  const max = Math.max(...ch), min = Math.min(...ch);
  const sat = max ? (max - min) / max : 0;
  const lum = (ch[0] + ch[1] + ch[2]) / 765;
  return sat < 0.12 && lum > 0.3 && lum < 0.72 ? 'concrete' : 'quartz';
}

/** Worktop / basin surface: `textured` reads as stone (quartz or concrete), `wood` as butcher block, `gloss` as lacquered or glazed. */
export function addSurface(mats, key, c, extra = {}) {
  const tex = c.finish === 'textured' ? stoneTexture(c.hex) : undefined;
  mats.add(key, c, { ...(c.finish === 'gloss' ? { clearcoat: 1 } : {}), ...(tex ? { tex, rough: 0.45 } : {}), ...extra });
  return key;
}

/** Brushed stainless steel, polished chrome, black metal, mirror, emissive LED, rubber. */
export function addHardware(mats) {
  mats.add('inox', { hex: '#c9ccd0', finish: 'satin' }, { metal: true, tex: 'brushed', rough: 0.38 });
  mats.add('chrome', { hex: '#e4e7ea', finish: 'gloss' }, { metal: true, rough: 0.12, envIntensity: 2.2 });
  mats.add('blackmetal', { hex: '#22252a', finish: 'satin' }, { metal: true, rough: 0.5 });
  mats.add('mirror', { hex: '#ffffff', finish: 'gloss' }, { tex: 'mirror', metalness: 0.85, rough: 0.04, envIntensity: 3.4 });
  mats.add('dark', { hex: '#17191b', finish: 'matt' });
  mats.add('led', { hex: '#fff1d2', finish: 'matt' }, { emissive: true });
}

/**
 * Handle at centre (cx, cy) on a front whose outer face is at z. `vertical` or horizontal bar of length L; `knob`; `gola` draws
 * nothing (the groove is part of the front). Material 'inox'.
 */
export function handleNodes(kind, name, cx, cy, z, { vertical = false, L = 160, mat = 'inox' } = {}) {
  if (kind === 'gola') return [];
  if (kind === 'knob') {
    return [
      cylinder(`${name}.stem`, { radius: 5, height: 16, axis: 'z', segments: 16 }, [cx, cy, z + 8], mat, 'handle'),
      cylinder(`${name}.knob`, { radius: 16, height: 14, axis: 'z', segments: 28 }, [cx, cy, z + 22], mat, 'handle'),
    ];
  }
  const ax = vertical ? 'y' : 'x';
  const d = L / 2 - 16;
  const post = (s) => cylinder(`${name}.post${s}`, { radius: 4, height: 24, axis: 'z', segments: 12 }, vertical ? [cx, cy + s * d, z + 12] : [cx + s * d, cy, z + 12], mat, 'handle');
  return [
    cylinder(`${name}.bar`, { radius: 6, height: L, axis: ax, segments: 20 }, [cx, cy, z + 28], mat, 'handle'),
    post(-1),
    post(1),
  ];
}

/** Front panel (door or drawer) of thickness 18 whose outer face is at z: returns a box. `gap` is trimmed from every side. */
export function front(name, x0, y0, x1, y1, z, mat, part = 'front') {
  return boxFromCorners(name, x0, y0, z - T, x1, y1, z, mat, part);
}

/** Single-lever tap: body, spout (forward = +z) and lever. `tall` for a kitchen gooseneck. Position: foot centre (x, y, z). */
export function tapNodes(name, x, y, z, { tall = false, mat = 'chrome' } = {}) {
  const H = tall ? 240 : 120, L = tall ? 170 : 105;
  return [
    cylinder(`${name}.base`, { radius: 22, height: 10, axis: 'y', segments: 28 }, [x, y + 5, z], mat, 'tap'),
    cylinder(`${name}.body`, { radius: tall ? 14 : 17, height: H, axis: 'y', segments: 24 }, [x, y + H / 2, z], mat, 'tap'),
    sphere(`${name}.elbow`, [tall ? 13 : 12, tall ? 13 : 12, tall ? 13 : 12], [x, y + H, z], mat, 'tap'),
    cylinder(`${name}.spout`, { radius: tall ? 10 : 11, height: L, axis: 'z', segments: 20 }, [x, y + H, z + L / 2], mat, 'tap'),
    cylinder(`${name}.tip`, { radius: tall ? 10 : 11, height: tall ? 70 : 24, axis: 'y', segments: 20 }, [x, y + H - (tall ? 35 : 12), z + L], mat, 'tap'),
    box(`${name}.lever`, [48, 9, 11], [x + 30, y + H * 0.55, z], mat, 'tap'),
  ];
}

/**
 * Horizontal slab (worktop, basin top) with `holes` (rectangles {x0,x1,z0,z1}) cut out, drawn as boxes around the holes.
 * Spans x0..x1, z0..z1, y .. y+t; the 'edge' of every piece shares the material.
 */
export function slabWithHoles(name, x0, x1, z0, z1, y, t, holes, mat, part) {
  if (!holes.length) return [boxFromCorners(name, x0, y, z0, x1, y + t, z1, mat, part)];
  const out = [];
  const hs = [...holes].sort((a, b) => a.x0 - b.x0);
  // Front and back strips across the whole width, then the pieces between and beside the holes.
  const zb = Math.min(...hs.map((h) => h.z0)), zf = Math.max(...hs.map((h) => h.z1));
  if (zb > z0) out.push(boxFromCorners(`${name}.back`, x0, y, z0, x1, y + t, zb, mat, part));
  if (z1 > zf) out.push(boxFromCorners(`${name}.front`, x0, y, zf, x1, y + t, z1, mat, part));
  let x = x0;
  hs.forEach((h, i) => {
    if (h.x0 > x) out.push(boxFromCorners(`${name}.part${i}`, x, y, zb, h.x0, y + t, zf, mat, part));
    x = h.x1;
  });
  if (x1 > x) out.push(boxFromCorners(`${name}.part${hs.length}`, x, y, zb, x1, y + t, zf, mat, part));
  return out;
}

/** Stainless sink bowl under a hole of the worktop (`top` = worktop surface): four walls, a floor, a drain and a thin rim. */
export function sinkBowl(name, hole, top, depth) {
  const cx = (hole.x0 + hole.x1) / 2, cz = (hole.z0 + hole.z1) / 2;
  const y0 = top - depth, th = 3;
  return [
    boxFromCorners(`${name}.floor`, hole.x0, y0, hole.z0, hole.x1, y0 + th, hole.z1, 'inox', 'sink'),
    boxFromCorners(`${name}.wallL`, hole.x0, y0, hole.z0, hole.x0 + th, top - 1, hole.z1, 'inox', 'sink'),
    boxFromCorners(`${name}.wallR`, hole.x1 - th, y0, hole.z0, hole.x1, top - 1, hole.z1, 'inox', 'sink'),
    boxFromCorners(`${name}.wallB`, hole.x0, y0, hole.z0, hole.x1, top - 1, hole.z0 + th, 'inox', 'sink'),
    boxFromCorners(`${name}.wallF`, hole.x0, y0, hole.z1 - th, hole.x1, top - 1, hole.z1, 'inox', 'sink'),
    cylinder(`${name}.drain`, { radius: 22, height: 2, axis: 'y', segments: 24 }, [cx, y0 + th + 1, cz], 'dark', 'sink'),
    // Rim: a flat 14 mm lip standing 2 mm above the worktop.
    boxFromCorners(`${name}.rimL`, hole.x0 - 14, top, hole.z0 - 14, hole.x0, top + 2, hole.z1 + 14, 'inox', 'sink'),
    boxFromCorners(`${name}.rimR`, hole.x1, top, hole.z0 - 14, hole.x1 + 14, top + 2, hole.z1 + 14, 'inox', 'sink'),
    boxFromCorners(`${name}.rimB`, hole.x0, top, hole.z0 - 14, hole.x1, top + 2, hole.z0, 'inox', 'sink'),
    boxFromCorners(`${name}.rimF`, hole.x0, top, hole.z1, hole.x1, top + 2, hole.z1 + 14, 'inox', 'sink'),
  ];
}

// --- interior context ----------------------------------------------------------------------------------

const FLOORS = {
  'kitchen-base': { tex: 'tile', hex: '#d3cdc1', finish: 'satin', tileMM: 900 },
  vanity: { tex: 'tile', hex: '#b9bdbf', finish: 'satin', tileMM: 900 },
  wardrobe: { tex: 'parquet', hex: '#e2c595', finish: 'satin' },
  'desk-bench': { tex: 'concrete', hex: '#b7bbbc', finish: 'matt' },
};

/**
 * Floor, back wall (not for the open-plan bench) and skirting around a furniture item.
 * @param opts  `wallColor` (hex), `floorColor` (hex)
 */
export function buildInteriorContext(root, bounds, opts = {}) {
  const mats = new MaterialSet();
  const kind = root.kind;
  const fl = FLOORS[kind];
  const wall = kind !== 'desk-bench';
  mats.add('floor', { hex: opts.floorColor ?? fl.hex, finish: fl.finish }, { tex: fl.tex, ...(fl.tileMM ? { tileMM: fl.tileMM } : {}) });
  const wallHex = opts.wallColor ?? '#ece9e3';
  if (kind === 'vanity') mats.add('wall', { hex: opts.wallColor ?? '#e4e6e5', finish: 'gloss' }, { tex: 'tile', tileMM: 900, clearcoat: 0.5 });
  else mats.add('wall', { hex: wallHex, finish: 'matt' });
  mats.add('skirting', { hex: '#f4f3ef', finish: 'satin' });
  mats.add('splash', { hex: '#efede7', finish: 'gloss' }, { tex: 'tile', tileMM: 560, clearcoat: 0.6 });
  mats.add('contact', { hex: '#000000', finish: 'matt' }, { role: 'shadow', opacity: 0.3 });
  const x0 = bounds.min[0] - 2400, x1 = bounds.max[0] + 2400;
  const zBack = wall ? -200 : bounds.min[2] - 2400, zFront = bounds.max[2] + 2600;
  const children = [boxFromCorners('floor', x0, -30, zBack, x1, 0, zFront, 'floor', 'floor')];
  if (wall) {
    const top = Math.max(2600, bounds.max[1] + 500);
    children.push(boxFromCorners('wall', x0, 0, -200, x1, top, 0, 'wall', 'wall'));
    // Skirting on either side of the furniture (hidden behind it elsewhere).
    const fx0 = -root.width / 2, fx1 = root.width / 2;
    children.push(boxFromCorners('skirting.left', x0, 0, 0, fx0, 90, 12, 'skirting', 'skirting'));
    children.push(boxFromCorners('skirting.right', fx1, 0, 0, x1, 90, 12, 'skirting', 'skirting'));
    children.push(decal('wall.contact', [x1 - x0, 500], [x1 - x0 - 500, 0.01], [(x0 + x1) / 2, 0.8, 40], 'contact', { axis: 'y' }));
  }
  if (kind === 'kitchen-base' && root.worktop.present) {
    const ty = root.plinth + root.height + root.worktop.thickness;
    children.push(boxFromCorners('splashback', -root.width / 2, ty, 0, root.width / 2, ty + 560, 12, 'splash', 'splashback'));
  }
  // Soft contact shadow of the furniture on the floor (a wall-hung vanity casts only a faint one).
  const footW = root.width, footD = root.depth ?? 600;
  children.push(decal('contact.furniture', [footW + 520, footD + 520], [footW, footD * 0.92], [0, 0.6, kind === 'desk-bench' ? 0 : footD / 2], 'contact', { axis: 'y' }));
  return { type: 'context', materials: mats.map, root: group('context', [0, 0, 0], children), meta: { family: 'furniture', kind } };
}

export { shade, MaterialSet, group };
