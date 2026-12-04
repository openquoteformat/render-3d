// Cross-sections (profiles) of joinery members, per material family, and the helpers that sweep them
// into frames. Pure: sections are lists of [u, v] points (millimetres), see extrude.js for the conventions:
// u runs from the OUTER edge of the member towards the opening, v is the depth (z, towards the exterior).
//
// Three material families give three different looks:
//   pvc   thick, rounded edges, a stepped rebate and a visible rounded glazing bead
//   alu   slim, crisp edges (a 1 mm bevel catches the light), flat faces, a thin shadow groove, square slim bead
//   wood  deep, chamfered edges, wide members, chamfered bead

import { roundedPolygon } from './extrude.js';
import { extrusion } from './scene.js';

export const MATERIAL_FAMILIES = ['pvc', 'alu', 'wood'];

/**
 * Window joinery sizes per material. `recess` is how far the sash faces are set back from the frame faces,
 * `lip` the depth of the frame rebate step on the exterior side, `glassT` the thickness of a double-glazing unit.
 */
export const WINDOW_JOINERY = {
  pvc: { frameW: 62, frameD: 70, sashW: 58, fixedW: 34, r: 4, rn: 4, lip: 9, recess: 7, bead: 'round', glassT: 24 },
  alu: { frameW: 46, frameD: 60, sashW: 42, fixedW: 26, r: 1.2, rn: 1, lip: 8, recess: 7, bead: 'square', glassT: 22 },
  wood: { frameW: 68, frameD: 78, sashW: 62, fixedW: 42, r: 3.5, rn: 1, lip: 10, recess: 8, bead: 'chamfer', glassT: 26 },
};

/** Door joinery sizes per material: frame width/depth, leaf stile / top rail / bottom rail widths. */
export const DOOR_JOINERY = {
  pvc: { frameW: 70, frameD: 80, stile: 105, top: 105, bottom: 150, r: 4, rn: 4, lip: 9, leafD: 64, bead: 'round', glassT: 24 },
  alu: { frameW: 56, frameD: 70, stile: 90, top: 90, bottom: 130, r: 1.2, rn: 1, lip: 8, leafD: 56, bead: 'square', glassT: 24 },
  wood: { frameW: 78, frameD: 90, stile: 120, top: 120, bottom: 170, r: 3.5, rn: 1, lip: 10, leafD: 68, bead: 'chamfer', glassT: 26 },
};

/** Angle (degrees) of the mitre cut of a member of width `self` that meets a member of width `other`. 45 when equal. */
export const mitreAngle = (self, other) => (Math.atan(other / self) * 180) / Math.PI;

const poly = (pts) => roundedPolygon(pts);

/** Outer frame (dormant) member: stepped rebate on the exterior side, rounded or bevelled outer edges. */
export function frameSection(sp, w, z0, z1) {
  const step = w - Math.min(18, w * 0.3);
  const pts = [
    [0, z0, sp.r, sp.rn],
    [0, z1, sp.r, sp.rn],
    [step, z1],
  ];
  if (sp.bead === 'square') pts.splice(2, 0, [w / 2 - 1.2, z1], [w / 2 - 1.2, z1 - 1.6], [w / 2 + 1.2, z1 - 1.6], [w / 2 + 1.2, z1]); // alu: thin shadow groove
  pts.push([step, z1 - sp.lip], [w, z1 - sp.lip], [w, z0, 1.2, 1]);
  return poly(pts);
}

/**
 * Sash (opening leaf or fixed glazing frame) member. The glass pane (thickness `t`) is centred on `gz`; the
 * interior side has a notch where the glazing bead sits, the exterior side a chamfer down to the glass.
 */
export function sashSection(sp, w, z0, z1, gz, t = sp.glassT) {
  const notch = Math.min(16, w * 0.35);
  return poly([
    [0, z0, sp.r, sp.rn],
    [0, z1, sp.r, sp.rn],
    [w - 8, z1],
    [w, z1 - 8],
    [w, gz + t / 2],
    [w, gz - t / 2],
    [w - notch, gz - t / 2],
    [w - notch, z0, 1, 1],
  ]);
}

/** Glazing bead (interior): fills the notch of the sash and overlaps the glass edge by 4 mm. */
export function beadSection(sp, w, z0, gz, t = sp.glassT) {
  const notch = Math.min(16, w * 0.35);
  const top = gz - t / 2 - 0.4; // 0.4 mm below the glass face: no coplanar faces
  const face = z0 + 1.5;
  if (sp.bead === 'square') return poly([[w - notch - 1, top], [w + 3, top], [w + 3, face, 0.8, 1], [w - notch - 1, face]]);
  if (sp.bead === 'chamfer') return poly([[w - notch - 1, top], [w + 4, top], [w + 4, top - 5, 2, 1], [w - 3, face, 3, 1], [w - notch - 1, face]]);
  return poly([[w - notch - 1, top], [w + 4, top], [w + 4, top - 4, 1.5, 2], [w - 4, face, 5, 4], [w - notch - 1, face]]); // pvc: rounded
}

/** Fixed mullion between two sashes (symmetrical, rounded). `mw` is its width. */
export function mullionSection(sp, mw, z0, z1) {
  return poly([[0, z0, sp.r * 0.6, sp.rn], [0, z1, sp.r * 0.6, sp.rn], [mw, z1, sp.r * 0.6, sp.rn], [mw, z0, sp.r * 0.6, sp.rn]]);
}

/** Door leaf frame member (stile or rail): ring face at z1, the infill panel sits 5 mm lower on the exterior, flush inside. */
export function leafSection(sp, w, z0, z1) {
  return poly([[0, z0, sp.r, sp.rn], [0, z1, sp.r, sp.rn], [w - 6, z1], [w, z1 - 5], [w, z0, 1, 1]]);
}

/** Aluminium weather drip (rejet d'eau) clipped under an outward bottom rail: sticks out 6 mm with a rounded nose. */
export function dripSection(z1, out = 6, h = 24) {
  return poly([[0, z1 - 2], [0, z1 + out, 2, 2], [h, z1 + out, 3, 2], [h, z1 - 2]]);
}

/** Sill (bavette): flat support under the frame, sloped front with a drip nose, upstand not needed. u up from the underside. */
export function sillSection(zBack, zFront) {
  return poly([[0, zBack], [0, zFront, 1, 1], [5, zFront + 3, 1.5, 2], [10, zFront - 1], [31, zFront - 40], [31, zBack]]);
}

/**
 * Rolling-product guide: U channel (back wall, two flanges, return lips leaving a slot). u runs across from the BACK of the
 * channel (u = 0) to its open end (u = w); v is the depth (z). The slot is `slot` mm wide and centred on v = `slotC`
 * (default the middle), so the curtain can run nearer to the front or to the back of the rail.
 */
export function guideSection(w, d, slotC = d / 2, slot = 14, t = 2.4) {
  const lipA = slotC - slot / 2, lipB = d - slotC - slot / 2;
  return [
    [0, 0], [w, 0], [w, lipA], [w - t, lipA], [w - t, t], [t, t], [t, d - t], [w - t, d - t], [w - t, d - lipB], [w, d - lipB], [w, d], [0, d],
  ];
}

/** Roller-shutter slat: a thin curved lamella, convex towards the exterior, `h` high (u down from the top edge), centred on z. */
export function slatSection(h, zc, bulge = 1.6, thick = 8.5) {
  const N = 6;
  const front = [], back = [];
  for (let i = 0; i <= N; i++) {
    const u = (h * i) / N;
    const bump = bulge * Math.sin((Math.PI * i) / N);
    front.push([u, zc + thick / 2 + bump]);
    back.push([u, zc - thick / 2 + bump]);
  }
  // A small interlocking hook at the bottom edge.
  return [...front, [h + 0.8, zc + thick / 2 - 0.6], [h + 0.8, zc - thick / 2 - 1.6], ...back.reverse()];
}

/** Final rail of a shutter: a rounded flat bar `h` high (u down from its top edge), `d` deep, centred on z. */
export function railSection(h, d, zc) {
  return poly([[0, zc - d / 2, 3, 3], [0, zc + d / 2, 3, 3], [h, zc + d / 2, 4, 3], [h, zc - d / 2, 4, 3]]);
}

/** Roller-shutter box with a rounded front: u down from the top, v from the wall (0) to the front `d`. */
export function boxSection(h, d, r) {
  return poly([[0, 0], [0, d, r, 8], [h, d, Math.min(r * 0.6, h / 3), 6], [h, 0]]);
}

/** Box front shapes of a roller shutter (`visual.box.shape`). */
export const BOX_SHAPES = ['round', 'half-round', 'chamfered', 'square', 'rounded'];

/** Points of a circular arc, centre [cu, cv], radii (ru, rv), from angle a0 to a1 (radians), N segments, ends included. */
const arc = (cu, cv, ru, rv, a0, a1, N) => Array.from({ length: N + 1 }, (_, i) => {
  const a = a0 + ((a1 - a0) * i) / N;
  return [cu + ru * Math.cos(a), cv + rv * Math.sin(a)];
});

/**
 * Section of a rolling-product box for a front `shape`. Frame as boxSection: u runs DOWN from the top of the box
 * (0 .. h), v from the wall (0) to the front (d). The wall side is always the straight edge v = 0; the curtain
 * leaves the box at its bottom.
 *   square      sharp rectangle (« droit »)
 *   chamfered   rectangle whose TOP-FRONT corner is cut at 45 degrees (« pan coupé »); legs `opts.chamfer`, default h / 3
 *   rounded     rectangular top, BOTTOM-FRONT edge rounded with a quarter-round of radius `opts.radius`, default h / 2 (« 1/4 de rond »)
 *   round       TOP-FRONT edge rounded with a quarter-round of radius `opts.radius`, default the height, flat bottom (« rond »)
 *   half-round  half ellipse of height h on the front
 * Radii and legs are clamped to the box height and depth.
 */
export function boxShapeSection(shape, h, d, opts = {}) {
  const N = opts.segments ?? 24;
  switch (shape) {
    case 'square':
      return [[0, 0], [0, d], [h, d], [h, 0]];
    case 'chamfered': {
      const c = Math.min(opts.chamfer ?? h / 3, d, h); // 45 degrees: equal legs
      return [[0, 0], [0, d - c], [c, d], [h, d], [h, 0]];
    }
    case 'rounded': {
      const r = Math.min(opts.radius ?? h / 2, d, h); // centre (h - r, d - r); from the vertical front (u = h - r) down to the flat bottom (u = h)
      return [[0, 0], [0, d], ...arc(h - r, d - r, r, r, Math.PI / 2, 0, N), [h, 0]];
    }
    case 'half-round': {
      const ry = h / 2, rx = Math.min(d, h / 2);
      const pts = [[0, 0], [0, d - rx]];
      for (let i = 1; i < N; i++) {
        const a = (Math.PI * i) / N;
        pts.push([ry - ry * Math.cos(a), d - rx + rx * Math.sin(a)]);
      }
      pts.push([h, d - rx], [h, 0]);
      return pts;
    }
    default: { // round: radius ~ height (limited by the depth); centre (r, d - r)
      const r = Math.min(opts.radius ?? h, d, h);
      return [[0, 0], ...arc(r, d - r, r, r, Math.PI, Math.PI / 2, N), [h, d], [h, 0]];
    }
  }
}

/** Rounded rectangle section a x b (u in [0,a], v in [v0, v0+b]) for levers, plates and bars. */
export function roundedRect(a, b, v0, r, n = 3) {
  return poly([[0, v0, r, n], [0, v0 + b, r, n], [a, v0 + b, r, n], [a, v0, r, n]]);
}

const DIRS = {
  bottom: (r) => ({ from: [r.x0, r.y0, 0], axis: [1, 0, 0], inward: [0, 1, 0], length: r.x1 - r.x0 }),
  right: (r) => ({ from: [r.x1, r.y0, 0], axis: [0, 1, 0], inward: [-1, 0, 0], length: r.y1 - r.y0 }),
  top: (r) => ({ from: [r.x1, r.y1, 0], axis: [-1, 0, 0], inward: [0, -1, 0], length: r.x1 - r.x0 }),
  left: (r) => ({ from: [r.x0, r.y1, 0], axis: [0, -1, 0], inward: [1, 0, 0], length: r.y1 - r.y0 }),
};
const ORDER = ['bottom', 'right', 'top', 'left'];

/**
 * Four mitred members forming a rectangular ring in the xy plane: outer rectangle `rect` ({x0,y0,x1,y1}),
 * member widths `widths` ({bottom,right,top,left}), `sectionAt(w)` giving the section of a member of width w.
 * `omit` lists members left out (a door frame has no bottom bar): their neighbours end square.
 * A bi-colour ring passes `ext`/`int` materials and the depth `zSplit` where they meet.
 */
export function frameRing(name, rect, widths, sectionAt, { ext, int, zSplit, part, omit = [] }) {
  const out = [];
  ORDER.forEach((k, i) => {
    if (omit.includes(k)) return;
    const prev = ORDER[(i + 3) % 4], next = ORDER[(i + 1) % 4];
    const a0 = omit.includes(prev) ? 0 : mitreAngle(widths[k], widths[prev]);
    const a1 = omit.includes(next) ? 0 : mitreAngle(widths[k], widths[next]);
    const d = DIRS[k](rect);
    out.push(extrusion(`${name}.${k}`, { ...d, section: sectionAt(widths[k]), mitre: [a0, a1], ...(int ? { split: zSplit } : {}) }, ext, part, int));
  });
  return out;
}

/** Raised rib on the exterior face around a glazed opening of a door (u from the outer edge, base at zBase, `h` high). */
export function ribSection(zBase, h) {
  return poly([[0, zBase], [0, zBase + h * 0.55, 1, 1], [3, zBase + h, 1.5, 2], [20, zBase + h, 1.5, 2], [22, zBase + h * 0.5], [22, zBase]]);
}

/** Interior bead of a glazed door leaf: a chunky rounded block between the leaf face and the glass (u of the hole edge = w). */
export function doorBeadSection(w, zFace, zGlass) {
  return poly([[w - 8, zGlass], [w + 4, zGlass], [w + 4, zFace + 4, 1.5, 2], [w - 2, zFace, 2, 2], [w - 8, zFace]]);
}
