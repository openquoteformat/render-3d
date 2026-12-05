// Car builder: a generic, fictitious four-door saloon (4600 x 1820 x 1450 mm, wheelbase 2750 mm). No brand, no badge.
//
// The car heads towards +x, its right side is at +z (the default camera sees the front and the right side), x = 0 is the middle of the
// car, y = 0 the ground. The paint work is made of extrusions of SIDE PROFILES (a 2D silhouette in the x-y plane swept across the width),
// stacked as slices: the profile of each slice from the middle outwards is shrunk a little (rounded shoulders: `dy` on top and bottom, `dx`
// at the two ends, which rounds the nose and the tail in plan). The glass house is another stack; pillars and roof are the same slices
// clipped to bands and drawn slightly proud of the glass, so the windows stay dark between them.

import { MaterialSet, box, boxFromCorners, cylinder, decal, extrusion, group, sphere, torus, tube } from '../scene.js';
import { roundedPolygon } from '../extrude.js';
import { normalizeCar } from '../families/car.js';
import { NORMALIZED } from '../normalize.js';

export const CAR = { length: 4600, width: 1820, wheelbase: 2750, tyreOuter: 650 };
const L2 = 2300, XF = 1400, XR = -1350, R = 325, ARCH = 355, WZ = 790; // half length, axle x, tyre radius, wheel arch radius, wheel centre z
const RV = 120, RP = 420, CRV = 170, CRP = 300; // rounding radius (elevation, plan) of the body and of the glass house

/** Slice borders across the half width: fine steps (equal angles) where the section is rounded in elevation or in plan. */
function borders(half, rv, rp, nv, np, extra = []) {
  const zs = [0, ...extra];
  for (let k = 0; k <= nv; k++) zs.push(half - rv + rv * Math.sin((k / nv) * Math.PI / 2));
  for (let k = 0; k <= np; k++) zs.push(half - rp + rp * Math.sin((k / np) * Math.PI / 2));
  zs.sort((a, b) => a - b);
  return zs.filter((z, i) => i === 0 || z - zs[i - 1] > 3);
}
const BODY_Z = borders(910, RV, RP, 10, 28); // lower body
const CAB_Z = borders(730, CRV, CRP, 8, 18, [280]); // glass house
const BELT = 975;

const sq = (x) => x * x;
const rnd = (z, half, r) => (z > half - r ? r - Math.sqrt(Math.max(0, r * r - sq(z - (half - r)))) : 0);
const dyBody = (z) => rnd(z, 910, RV), dxBody = (z) => rnd(z, 910, RP);
const dyCab = (z) => rnd(z, 730, CRV), dxCab = (z) => rnd(z, 730, CRP);
/** x of the front (or rear) face of the body at `z` (the face is stepped: each slice has the value of its outer edge). */
function faceDx(z) {
  for (let i = 0; i < BODY_Z.length - 1; i++) if (z <= BODY_Z[i + 1]) return dxBody(BODY_Z[i + 1]);
  return dxBody(910);
}

// --- 2D silhouettes (x, y), counter-clockwise ----------------------------------------------------

/** Lower body: sills, wheel arches, nose, hood, belt line, deck, tail. `dy` / `dx` shrink the silhouette (see above). */
export function bodyPoly(dy, dx) {
  const yb = 175 + dy, ra = ARCH + dy, h = 325 - yb;
  const ox = Math.sqrt(ra * ra - h * h), beta = Math.atan2(h, ox);
  const arch = (xa) => {
    const out = [];
    const N = 24;
    for (let i = 0; i <= N; i++) {
      const t = Math.PI + beta - (i / N) * (Math.PI + 2 * beta); // from the rear foot over the top to the front foot
      out.push([xa + ra * Math.cos(t), 325 + ra * Math.sin(t), 0]);
    }
    return out;
  };
  const pts = [[-L2 + dx, yb, 80, 5], ...arch(XR), ...arch(XF),
    [L2 - dx, yb, 90, 5], [L2 - dx, 650 - dy * 0.6, 0], [L2 - 32 - dx, 805 - dy, 70, 5],
    [900, BELT - dy, 0], [-1450, BELT - dy, 0], [-2255 + dx, 950 - dy, 80, 5], [-L2 + dx, 800 - dy * 0.6, 60, 4]];
  return roundedPolygon(pts);
}

/** Glass house: windscreen, roof with a slight crown, rear window. Returns the polygon and its key points. */
export function cabinGeom(dy, dx) {
  const w0 = [984 - dx, 880], w1 = [234 - dx, 1413 - dy], p3 = [-290, 1440 - dy], r1 = [-816 + dx, 1413 - dy], r0 = [-1466 + dx, 880];
  const poly = roundedPolygon([[...w0, 0], [...w1, 110, 6], [...p3, 0], [...r1, 110, 6], [...r0, 0]]);
  return { poly, w0, w1, p3, r1, r0 };
}

/** Keeps the part of a convex polygon where n.p >= c (null when nothing is left). */
function clip(poly, nx, ny, c) {
  if (!poly) return null;
  const out = [];
  for (let i = 0; i < poly.length; i++) {
    const a = poly[i], b = poly[(i + 1) % poly.length];
    const da = nx * a[0] + ny * a[1] - c, db = nx * b[0] + ny * b[1] - c;
    if (da >= 0) out.push(a);
    if (da >= 0 !== db >= 0) {
      const t = da / (da - db);
      out.push([a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]);
    }
  }
  return out.length >= 3 ? out : null;
}
const unit = (a, b) => { const d = [b[0] - a[0], b[1] - a[1]], l = Math.hypot(...d); return [d[0] / l, d[1] / l]; };
/** Roof height (top of the crown) at x. */
const roofY = (x) => (x > -290 ? 1440 + ((x + 290) / 524) * (1413 - 1440) : 1440 + ((x + 290) / -526) * (1413 - 1440));

/** A band that follows the nose (or the tail) in plan: from z = za to zb (signed), x between `xo(z)` and `xo(z) - th` (nose: th > 0, tail: th < 0), y in [y0, y1]. */
function planBand(name, za, zb, xo, th, y0, y1, mat, part) {
  const zs = [];
  for (let k = 0; k <= 12; k++) zs.push(za + ((zb - za) * k) / 12);
  const section = [...zs.map((z) => [z, xo(Math.abs(z))]), ...zs.reverse().map((z) => [z, xo(Math.abs(z)) - th])];
  return extrusion(name, { section, from: [0, y0, 0], axis: [0, 1, 0], inward: [0, 0, 1], up: [1, 0, 0], length: y1 - y0 }, mat, part);
}
const noseX = (z) => L2 - dxBody(z) + 2, tailX = (z) => -L2 + dxBody(z) - 2;

/** A silhouette swept across z in [z0, z1]. */
const slice = (name, poly, z0, z1, mat, part) => extrusion(name, { section: poly, from: [0, 0, z0], axis: [0, 0, 1], inward: [1, 0, 0], up: [0, 1, 0], length: z1 - z0 }, mat, part);

/** Emits the slices of a stack: the middle one across the whole width, the others on both sides. `polyOf(i)` -> polygon or null. */
function stack(out, name, zs, polyOf, mat, part, { from = 0, extra = 0 } = {}) {
  for (let i = from; i < zs.length - 1; i++) {
    const poly = polyOf(i);
    if (!poly) continue;
    const z1 = zs[i + 1] + extra;
    if (i === 0) out.push(slice(`${name}.${i}`, poly, -z1, z1, mat, part));
    else for (const s of [1, -1]) out.push(slice(`${name}.${i}${s > 0 ? 'r' : 'l'}`, poly, s > 0 ? zs[i] : -z1, s > 0 ? z1 : -zs[i], mat, part));
  }
}

// --- wheels ---------------------------------------------------------------------------------------

/** A half ring (annulus) of radii ri..ro, starting at angle a0, as a section. */
function halfRing(ri, ro, a0, N = 28) {
  const pts = [];
  for (let i = 0; i <= N; i++) { const a = a0 + (i / N) * Math.PI; pts.push([ro * Math.cos(a), ro * Math.sin(a)]); }
  for (let i = N; i >= 0; i--) { const a = a0 + (i / N) * Math.PI; pts.push([ri * Math.cos(a), ri * Math.sin(a)]); }
  return pts;
}
const ringAt = (name, ri, ro, z0, z1, mat, part) =>
  [0, Math.PI].map((a0, k) => extrusion(`${name}.${k}`, { section: halfRing(ri, ro, a0), from: [0, 0, z0], axis: [0, 0, 1], inward: [1, 0, 0], up: [0, 1, 0], length: z1 - z0 }, mat, part));

/** A spoke: a quad from radius r0 to r1 (the outer end turned by `skew` radians), w0 / w1 wide. */
function spoke(a, r0, r1, w0, w1, skew = 0) {
  const P0 = [r0 * Math.cos(a), r0 * Math.sin(a)], P1 = [r1 * Math.cos(a + skew), r1 * Math.sin(a + skew)];
  const d = unit(P0, P1), n = [-d[1], d[0]];
  return [[P0[0] + (n[0] * w0) / 2, P0[1] + (n[1] * w0) / 2], [P1[0] + (n[0] * w1) / 2, P1[1] + (n[1] * w1) / 2], [P1[0] - (n[0] * w1) / 2, P1[1] - (n[1] * w1) / 2], [P0[0] - (n[0] * w0) / 2, P0[1] - (n[1] * w0) / 2]];
}
const face = (name, poly, z0, z1, mat, part) => extrusion(name, { section: poly, from: [0, 0, z0], axis: [0, 0, 1], inward: [1, 0, 0], up: [0, 1, 0], length: z1 - z0 }, mat, part);

/** One wheel in its own frame: z = outwards, the origin at the hub. */
function wheelNodes(name, v) {
  const D = v.wheels.diameter, style = v.wheels.style;
  const rimR = D * 12.7; // rim radius (inch diameter / 2)
  const a = (205 + (D - 16) * 8) / 2; // half tyre width
  const c = [];
  // Tyre: a flat-sided ring with three steps of rounding on each shoulder, a plain tread between.
  c.push(...ringAt(`${name}.tyre.tread`, rimR + 2, R, -(a - 26), a - 26, 'tyre', 'tyre'));
  for (const s of [1, -1]) {
    const bands = [[a - 26, a - 15, R - 2.4], [a - 15, a - 7, R - 8.3], [a - 7, a, R - 26]];
    bands.forEach(([z0, z1, ro], k) => c.push(...ringAt(`${name}.tyre.s${s}${k}`, rimR + 2, ro, s > 0 ? z0 : -z1, s > 0 ? z1 : -z0, 'tyre', 'tyre')));
  }
  // Inside of the wheel, brake disc and caliper (seen between the spokes).
  c.push(cylinder(`${name}.well`, { radius: rimR, height: 8, axis: 'z', segments: 40 }, [0, 0, 28], 'wheeldark', 'rim'));
  c.push(cylinder(`${name}.brake`, { radius: rimR * 0.76, height: 16, axis: 'z', segments: 40 }, [0, 0, 46], 'brake', 'brake'));
  c.push(group(`${name}.caliper`, [0, 0, 0], [box(`${name}.caliper.body`, [rimR * 0.32, 60, 34], [rimR * 0.62, 0, 56], 'caliper', 'brake')], [0, 0, (-35 * Math.PI) / 180]));
  c.push(torus(`${name}.lip`, { radius: rimR - 3, tube: 7, axis: 'z', segments: 48 }, [0, 0, a - 12], style === 'alloy-sport' ? 'chrome' : 'wheel', 'rim'));
  const Z0 = 70, Z1 = 90; // the spokes sit well behind the sidewall plane (z = a)
  const hub = (r, cap) => {
    c.push(cylinder(`${name}.hub`, { radius: r, height: 18, axis: 'z', segments: 28 }, [0, 0, Z1 + 1], 'wheel', 'hub'));
    c.push(cylinder(`${name}.cap`, { radius: cap, height: 8, axis: 'z', segments: 24 }, [0, 0, Z1 + 8], 'wheeldark', 'hub'));
    for (let k = 0; k < 5; k++) {
      const t = (k / 5) * 2 * Math.PI + 0.3;
      c.push(cylinder(`${name}.nut${k}`, { radius: 7, height: 7, axis: 'z', segments: 10 }, [(r - 12) * Math.cos(t), (r - 12) * Math.sin(t), Z1 + 8], 'chrome', 'hub'));
    }
  };
  const ro = rimR - 6;
  if (style === 'steel-cover') {
    // Plastic wheel cover: a shallow dome, a raised ring, ten slots and a centre cap.
    c.push(cylinder(`${name}.cover`, { radius: rimR * 0.97, radiusEnd: rimR * 0.9, height: 14, axis: 'z', segments: 48 }, [0, 0, Z1 - 2], 'wheel', 'spoke'));
    c.push(torus(`${name}.cover.ring`, { radius: rimR * 0.8, tube: 5, axis: 'z', segments: 40 }, [0, 0, Z1 + 6], 'wheel', 'spoke'));
    for (let k = 0; k < 10; k++) {
      const t = (k / 10) * 2 * Math.PI;
      c.push(group(`${name}.slot${k}`, [0, 0, 0], [box(`${name}.slot${k}.b`, [rimR * 0.2, 17, 4], [rimR * 0.62, 0, Z1 + 6], 'wheeldark', 'spoke')], [0, 0, t]));
    }
    c.push(cylinder(`${name}.cover.centre`, { radius: 46, radiusEnd: 38, height: 14, axis: 'z', segments: 24 }, [0, 0, Z1 + 8], 'wheel', 'hub'));
    c.push(cylinder(`${name}.cover.dot`, { radius: 24, height: 5, axis: 'z', segments: 20 }, [0, 0, Z1 + 16], 'wheeldark', 'hub'));
  } else if (style === 'alloy-5') {
    for (let k = 0; k < 5; k++) c.push(face(`${name}.spoke${k}`, spoke((k / 5) * 2 * Math.PI + 0.55, 30, ro, 74, 104), Z0, Z1, 'wheel', 'spoke'));
    hub(62, 30);
  } else if (style === 'alloy-twin') {
    for (let k = 0; k < 5; k++) for (const o of [-0.19, 0.19]) c.push(face(`${name}.spoke${k}${o < 0 ? 'a' : 'b'}`, spoke((k / 5) * 2 * Math.PI + o + 0.55, 36, ro, 24, 32), Z0, Z1, 'wheel', 'spoke'));
    hub(54, 28);
  } else {
    // sport: fourteen slim blades swept like a turbine, a chrome lip, an outer ring.
    for (let k = 0; k < 14; k++) c.push(face(`${name}.spoke${k}`, spoke((k / 14) * 2 * Math.PI, 40, ro, 22, 36, 0.42), Z0 + 4, Z1 + 4, 'wheel', 'spoke'));
    c.push(...ringAt(`${name}.rimring`, ro - 10, ro + 2, Z0 + 4, Z1 + 4, 'wheel', 'rim'));
    hub(48, 26);
  }
  return c;
}

// --- the car --------------------------------------------------------------------------------------

export function buildCar(input) {
  const v = input[NORMALIZED] ? input : normalizeCar(input);
  const body = v.bodyColor;
  const mats = new MaterialSet();
  const paintExtra = body.finish === 'gloss' ? { clearcoat: 1 } : {};
  mats.add('paint', body, paintExtra);
  mats.add('roofpaint', v.roofColor ?? body, paintExtra);
  mats.add('mirrorpaint', v.mirrorColor ?? body, paintExtra);
  const glassHex = v.tintedWindows ? '#07090c' : '#33424e';
  mats.add('glass', { hex: glassHex, finish: 'gloss' }, { clearcoat: 1, metalness: 0.3, rough: 0.05, envIntensity: v.tintedWindows ? 1.7 : 2.2 });
  mats.add('roofglass', { hex: '#06080b', finish: 'gloss' }, { clearcoat: 1, metalness: 0.3, rough: 0.05, envIntensity: 2 });
  mats.add('tyre', { hex: '#1b1c1e', finish: 'matt' }, { rough: 0.92 });
  mats.add('wheel', v.wheels.color, { metal: true, rough: 0.35, envIntensity: 1.6 });
  mats.add('wheeldark', { hex: '#0c0d0f', finish: 'matt' });
  mats.add('brake', { hex: '#7d8186', finish: 'satin' }, { metal: true, rough: 0.5 });
  mats.add('caliper', v.wheels.style === 'alloy-sport' ? { hex: '#b3202a', finish: 'gloss' } : { hex: '#3b3e42', finish: 'satin' });
  mats.add('chrome', { hex: '#e4e7ea', finish: 'gloss' }, { metal: true, rough: 0.12, envIntensity: 2.4 });
  mats.add('dark', { hex: '#17181a', finish: 'matt' });
  mats.add('grille', { hex: '#101113', finish: 'satin' }, { rough: 0.6 });
  mats.add('under', { hex: '#0b0c0e', finish: 'matt' });
  mats.add('handle', v.trim === 'essential' ? { hex: '#17181a', finish: 'matt' } : v.trim === 'premium' ? { hex: '#e4e7ea', finish: 'gloss' } : body, v.trim === 'premium' ? { metal: true, rough: 0.15, envIntensity: 2.2 } : paintExtra);
  mats.add('lens', v.headlights === 'led' ? { hex: '#2b3036', finish: 'gloss' } : { hex: '#d3d8dc', finish: 'gloss' }, { clearcoat: 1, rough: 0.08 });
  mats.add('led', { hex: '#f2fbff', finish: 'matt' }, { emissive: true });
  mats.add('bulb', { hex: '#ffe9a8', finish: 'matt' }, { emissive: true });
  mats.add('tail', { hex: '#7a0c14', finish: 'gloss' }, { clearcoat: 1, rough: 0.12 });
  mats.add('tailglow', { hex: '#ff2a1f', finish: 'matt' }, { emissive: true });
  mats.add('plate', { hex: '#d9dadb', finish: 'satin' });
  mats.add('alu', { hex: '#c6c9cc', finish: 'satin' }, { metal: true, tex: 'brushed', rough: 0.35 });
  mats.add('towsteel', { hex: '#2a2c2f', finish: 'satin' }, { metal: true, rough: 0.5 });
  const c = [];

  // --- lower body ---
  stack(c, 'body', BODY_Z, (i) => bodyPoly(dyBody(BODY_Z[i + 1]), dxBody(BODY_Z[i + 1])), 'paint', 'body');

  // --- glass house ---
  const cabParams = (i) => [dyCab(CAB_Z[i + 1]), dxCab(CAB_Z[i + 1])];
  stack(c, 'glass', CAB_Z, (i) => cabinGeom(...cabParams(i)).poly, 'glass', 'glass');
  // Pillars (A, B, C): the same slices clipped to bands, a little proud of the glass, only where the windows are (outside the windscreen).
  const P0 = CAB_Z.findIndex((z) => z >= 559); // first slice with pillars (z >= 560, outside the windscreen)
  const pillar = (which) => (i) => {
    const [dy, dx] = cabParams(i);
    const g = cabinGeom(dy - 3, dx - 3), nom = cabinGeom(0, dx - 3); // the bands follow the nominal lines of the screen and of the rear window
    if (which === 'A') { const d = unit(nom.w0, nom.w1), n = [d[1], -d[0]]; return clip(g.poly, n[0], n[1], n[0] * nom.w0[0] + n[1] * nom.w0[1] - 90); }
    if (which === 'C') { const d = unit(nom.r0, nom.r1), n = [-d[1], d[0]]; return clip(g.poly, n[0], n[1], n[0] * nom.r0[0] + n[1] * nom.r0[1] - 140); }
    return clip(clip(g.poly, 1, 0, -195), -1, 0, 105);
  };
  for (const w of ['A', 'B', 'C']) stack(c, `pillar${w}`, CAB_Z, pillar(w), 'paint', 'pillar', { from: P0, extra: 3 });
  // Roof: the top band of each slice, over the whole width, or around an opening (sunroof, panoramic roof).
  const open = v.roof === 'panoramic' ? { xr: -700, xf: 120, zmax: 560 } : v.roof === 'sunroof' ? { xr: -440, xf: -20, zmax: 280 } : null;
  const roofBand = (i, inflate, cutBase) => {
    const [dy, dx] = cabParams(i);
    const g = cabinGeom(dy - inflate, dx - inflate);
    return clip(g.poly, 0, 1, cutBase);
  };
  const roofPiece = (xlo, xhi) => (i) => {
    let p = roofBand(i, 6, 1335);
    if (xlo !== null) p = clip(p, 1, 0, xlo);
    if (xhi !== null) p = clip(p, -1, 0, -xhi);
    return p;
  };
  const opened = (i) => open && CAB_Z[i + 1] <= open.zmax + 0.5;
  stack(c, 'roof', CAB_Z, (i) => (opened(i) ? null : roofPiece(null, null)(i)), 'roofpaint', 'roof', { extra: 3 });
  if (open) {
    stack(c, 'roof.front', CAB_Z, (i) => (opened(i) ? roofPiece(open.xf, null)(i) : null), 'roofpaint', 'roof', { extra: 3 });
    stack(c, 'roof.rear', CAB_Z, (i) => (opened(i) ? roofPiece(null, open.xr)(i) : null), 'roofpaint', 'roof', { extra: 3 });
    stack(c, 'roof.glass', CAB_Z, (i) => (opened(i) ? clip(clip(roofBand(i, 3, 1425), 1, 0, open.xr), -1, 0, -open.xf) : null), 'roofglass', 'roofglass', { extra: 2 });
  }
  if (v.chromeTrim) {
    // Window trim: a bright strip along the sill of the side windows (both sides), above the belt line.
    for (const s of [1, -1]) {
      const [dy, dx] = cabParams(CAB_Z.length - 2);
      const g = cabinGeom(dy - 8, dx - 8);
      const p = clip(clip(g.poly, 0, 1, BELT + 4), 0, -1, -(BELT + 26));
      if (p) c.push(slice(`trim.belt${s > 0 ? 'r' : 'l'}`, p, s > 0 ? 712 : -738, s > 0 ? 738 : -712, 'chrome', 'chrome'));
    }
  }

  // --- under body, wheel wells, wheels ---
  c.push(boxFromCorners('underbody', -1980, 60, -690, 1980, 190, 690, 'under', 'under'));
  const wells = [];
  const wellPoly = (xa) => {
    const pts = [];
    for (let i = 0; i <= 28; i++) { const t = Math.PI * (i / 28); pts.push([xa + 360 * Math.cos(t), 325 + 360 * Math.sin(t)]); }
    return pts; // upper half disc, closed along its diameter (y = 325)
  };
  for (const s of [1, -1]) for (const [k, xa] of [['f', XF], ['r', XR]]) {
    const poly = [...wellPoly(xa), [xa + 360, 190], [xa - 360, 190]];
    wells.push(slice(`wheelwell.${k}${s > 0 ? 'r' : 'l'}`, poly, s > 0 ? 628 : -652, s > 0 ? 652 : -628, 'wheeldark', 'wheelwell'));
  }
  c.push(...wells);
  for (const s of [1, -1]) for (const [k, xa] of [['f', XF], ['r', XR]]) {
    const w = group(`wheel.${k}${s > 0 ? 'r' : 'l'}`, [xa, R, s * WZ], wheelNodes(`wheel.${k}${s > 0 ? 'r' : 'l'}`, v), s > 0 ? [0, 0, 0] : [0, Math.PI, 0]);
    c.push(w);
  }

  // --- front: grille, splitter, headlights, fog lights ---
  c.push(box('splitter', [26, 56, 1200], [L2 - 12, 215, 0], 'dark', 'bumper'));
  c.push(box('grille.lower', [14, 150, 960], [L2 - 1, 430, 0], 'grille', 'grille'));
  c.push(box('grille.upper', [14, 36, 880], [L2 - 1, 612, 0], 'grille', 'grille'));
  if (v.trim !== 'essential' || v.chromeTrim) for (const y of [395, 430, 465]) c.push(box(`grille.slat${y}`, [5, 5, 940], [L2 + 6, y, 0], 'chrome', 'chrome'));
  if (v.trim === 'premium') {
    c.push(box('grille.bar', [7, 14, 900], [L2 + 4, 585, 0], 'chrome', 'chrome'));
    for (const s of [1, -1]) c.push(cylinder(`fog${s}`, { radius: 30, height: 12, axis: 'x', segments: 24 }, [L2 - faceDx(640) - 4, 285, s * 640], 'led', 'led'));
  }
  const led = v.headlights === 'led';
  for (const s of [1, -1]) {
    // Lens: a band wrapped round the corner, a little proud of the stepped nose; a smaller piece on the rounded outer corner.
    c.push(planBand(`headlight.lens${s}.a`, s * 485, s * 850, noseX, 24, 630, 728, 'lens', 'headlight'));
    c.push(planBand(`headlight.lens${s}.b`, s * 850, s * 900, noseX, 24, 630, 684, 'lens', 'headlight'));
    if (led) {
      c.push(planBand(`headlight.drl${s}.a`, s * 500, s * 850, (z) => noseX(z) + 3, 3, 700, 710, 'led', 'led'));
      c.push(planBand(`headlight.drl${s}.b`, s * 500, s * 840, (z) => noseX(z) + 3, 3, 664, 670, 'led', 'led'));
    } else {
      // Halogen: one round reflector with a bulb, in a chrome ring.
      const fx = noseX(690) + 3;
      c.push(cylinder(`headlight.ring${s}`, { radius: 42, height: 6, axis: 'x', segments: 28 }, [fx, 680, s * 690], 'chrome', 'headlight'));
      c.push(cylinder(`headlight.bulb${s}`, { radius: 24, height: 8, axis: 'x', segments: 24 }, [fx + 2, 680, s * 690], 'bulb', 'headlight'));
    }
    // Wrap-around: a small side marker light.
    c.push(box(`headlight.side${s}`, [150, 40, 6], [L2 - faceDx(900) - 110, 650, s * 913], 'lens', 'headlight'));
  }

  // --- rear: tail lights, bumper, towbar ---
  c.push(box('rear.bumper', [26, 60, 1200], [-L2 + 12, 215, 0], 'dark', 'bumper'));
  c.push(box('rear.plate', [6, 110, 520], [-L2 - 2, 470, 0], 'plate', 'plate')); // blank: no text
  c.push(box('rear.plate.frame', [4, 120, 530], [-L2 - 0.5, 470, 0], 'dark', 'plate'));
  if (v.chromeTrim) c.push(box('rear.chrome', [6, 12, 900], [-L2 - 3, 790, 0], 'chrome', 'chrome'));
  for (const s of [1, -1]) {
    c.push(planBand(`taillight${s}.a`, s * 485, s * 850, tailX, -16, 695, 775, 'tail', 'taillight'));
    c.push(planBand(`taillight${s}.b`, s * 850, s * 900, tailX, -16, 695, 745, 'tail', 'taillight'));
    if (led) c.push(planBand(`taillight.led${s}`, s * 500, s * 845, (z) => tailX(z) - 3, -3, 738, 746, 'tailglow', 'led'));
    c.push(box(`taillight.side${s}`, [150, 40, 6], [-L2 + faceDx(900) + 100, 760, s * 913], 'tail', 'taillight'));
  }
  if (v.towbar) {
    c.push(tube('towbar.beam', [-2090, 300, -520], [-2090, 300, 520], 24, 'towsteel', 'towbar'));
    c.push(tube('towbar.arm', [-2090, 300, 0], [-2395, 300, 0], 22, 'towsteel', 'towbar'));
    c.push(tube('towbar.neck', [-2395, 300, 0], [-2395, 372, 0], 17, 'towsteel', 'towbar'));
    c.push(sphere('towbar.ball', [26, 26, 26], [-2395, 398, 0], 'chrome', 'towbar'));
    c.push(box('towbar.plate', [14, 70, 120], [-2380, 330, 0], 'towsteel', 'towbar'));
  }

  // --- flanks: shut lines, handles, sill, mirrors ---
  for (const s of [1, -1]) {
    const zf = s * 911;
    for (const [x, y0] of [[640, 300], [-150, 300], [-1000, 690]]) c.push(boxFromCorners(`shut${s}.${x}`, x - 1.5, y0, zf - 1, x + 1.5, 853, zf + 1, 'under', 'shutline'));
    for (const x of [-20, -330]) c.push(box(`handle${s}.${x}`, [150, 18, 14], [x, 803, s * 917], 'handle', 'handle'));
    if (v.trim === 'essential') c.push(box(`sill${s}`, [1700, 44, 8], [25, 322, s * 913], 'dark', 'sill'));
    else if (v.trim === 'premium') c.push(box(`sill${s}`, [1700, 12, 6], [25, 312, s * 912], 'chrome', 'chrome'));
    // Mirror: a stalk and a rounded housing, set at the base of the A pillar.
    c.push(box(`mirror.stalk${s}`, [56, 24, 84], [640, 1010, s * 790], 'mirrorpaint', 'mirror'));
    c.push(sphere(`mirror${s}`, [66, 46, 36], [615, 1040, s * 855], 'mirrorpaint', 'mirror'));
  }

  // --- roof bars: two rails and two cross bars ---
  if (v.roofBars) {
    for (const s of [1, -1]) {
      const xs = [0, -290, -620];
      for (let k = 0; k < 2; k++) c.push(tube(`roofbar.rail${s}.${k}`, [xs[k], roofY(xs[k]) + 20, s * 545], [xs[k + 1], roofY(xs[k + 1]) + 20, s * 545], 14, 'alu', 'roofbar'));
      for (const x of [0, -620]) c.push(box(`roofbar.foot${s}.${x}`, [70, 18, 40], [x, roofY(x) + 12, s * 545], 'dark', 'roofbar'));
    }
    for (const x of [-80, -540]) c.push(tube(`roofbar.cross${x}`, [x, roofY(x) + 58, -600], [x, roofY(x) + 58, 600], 14, 'alu', 'roofbar'));
    for (const x of [-80, -540]) for (const s of [1, -1]) c.push(box(`roofbar.clip${s}.${x}`, [46, 44, 40], [x, roofY(x) + 40, s * 545], 'dark', 'roofbar'));
  }

  return {
    materials: mats.map,
    root: group('car', [0, 0, 0], c),
    meta: {
      kind: 'car',
      trim: v.trim,
      length: CAR.length,
      width: CAR.width,
      wheelbase: XF - XR,
      roof: v.roof,
      bodyFinish: body.finish,
      bicolour: !!v.roofColor,
      wheelDiameter: v.wheels.diameter,
      wheelStyle: v.wheels.style,
      tyreOuter: CAR.tyreOuter,
      headlights: v.headlights,
      tintedWindows: v.tintedWindows,
      roofBars: v.roofBars,
      towbar: v.towbar,
      chromeTrim: v.chromeTrim,
    },
  };
}

/** Ground only: asphalt, soft contact shadows under the tyres and the body. */
export function buildCarContext(root, bounds) {
  const mats = new MaterialSet();
  mats.add('road', { hex: '#a2a5a8', finish: 'matt' }, { tex: 'asphalt', rough: 0.95 });
  mats.add('contact', { hex: '#000000', finish: 'matt' }, { role: 'shadow', opacity: 0.4 });
  const x0 = bounds.min[0] - 9000, x1 = bounds.max[0] + 9000, z0 = bounds.min[2] - 9000, z1 = bounds.max[2] + 9000;
  const cx = (bounds.min[0] + bounds.max[0]) / 2, cz = (bounds.min[2] + bounds.max[2]) / 2;
  const children = [
    boxFromCorners('road', x0, -30, z0, x1, 0, z1, 'road', 'floor'),
    decal('contact.body', [CAR.length + 700, CAR.width + 700], [CAR.length - 500, CAR.width - 380], [cx, 0.5, cz], 'contact', { axis: 'y' }),
  ];
  return { type: 'context', materials: mats.map, root: group('context', [0, 0, 0], children), meta: { family: 'car' } };
}
