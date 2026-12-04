// Shared builder of the "rolling" products: roller shutter, zip screen, interior roller blind. Each is a BOX that
// holds a rolled curtain, two side GUIDES (channels the curtain edges run in), the CURTAIN (slats or fabric) and a BOTTOM
// BAR. Families only differ by their curtain and by the numbers in PRODUCTS below.
//
// Frame (mm): x right as seen from the exterior, y up from the FLOOR OF THE OPENING (the product is placed on the sill
// height), z outwards, z = 0 on the FAÇADE PLANE (the wall front); the wall body is at z < 0. A blind is the exception: its
// z = 0 is the interior face of the window frame it hangs in.
//
// Mountings (`mounting`):
//   facade      box fixed on the façade above the opening, guides on the façade beside the opening
//   reveal      box under the lintel inside the opening (« sous linteau / en tableau »), guides fixed in the reveals
//   integrated  box on the head of the window frame (monobloc / tunnel), guides on the window frame
//   interior    box on the room side above the opening, only slats and guides show outside (traditional / inside box)
//   beam        (screen) box under a pergola beam, guides at both ends
//   sash        (blind) box and curtain hung on the window sash
//
// Pure: no three.js. Anything a test or a host may want to check goes in `meta`.

import { MaterialSet, box, boxFromCorners, cylinder, extrusion, group } from '../scene.js';
import { boxShapeSection, guideSection, railSection, slatSection } from '../profiles.js';

export const BASE = 1.5; // top of the appui (sill slab) above the floor of the opening: the bottom bar rests on it
export const FG = 20; // gap between the top of the opening and a façade box
const GAP = 1; // clearance between a part and a reveal
const SKIN = 26; // depth of a plaster (« à crépir ») box in front of the wall
const RAIL_H = 45; // final rail of a shutter
const SEAL_H = 4;

/** Numbers per product: standard box sizes, roll core, play around the roll, guide channels, engagement of the curtain in them. */
export const PRODUCTS = {
  shutter: {
    sizes: [137, 150, 165, 180, 205, 250], core: 60, play: 12, engage: 17,
    reveal: { w: 24, d: 50, slot: 14, vExt: 34, vInt: 16 }, // back on the reveal: 24 deep into the opening, 50 wide
    face: { w: 45, d: 44, slot: 14, vExt: 31, vInt: 13 }, // back on the façade or the window frame: 45 wide, 44 proud
  },
  screen: {
    sizes: [85, 100, 115, 130, 150], core: 70, play: 12, engage: 16, layer: 1.1,
    reveal: { w: 38, d: 42, slot: 9, vExt: 27, vInt: 15 },
    face: { w: 38, d: 42, slot: 9, vExt: 27, vInt: 15 },
  },
  blind: {
    sizes: [40, 50, 60, 70], core: 25, play: 6, engage: 6, layer: 0.8,
    reveal: { w: 12, d: 20, slot: 5, vExt: 10, vInt: 10 },
    face: { w: 12, d: 20, slot: 5, vExt: 10, vInt: 10 },
  },
};

/** Outer diameter of a roll of a curtain `drop` long and `layer` thick on a core of diameter `core` (equal cross-section areas). */
export const rollDiameter = (drop, layer, core) => Math.sqrt(core * core + (4 * drop * layer) / Math.PI);

/** Smallest standard box size that holds the roll plus its play (or the exact value rounded up to 5 mm when none fits). */
export function standardBoxSize(sizes, roll, play) {
  const need = roll + play;
  return sizes.find((s) => s >= need) ?? Math.ceil(need / 5) * 5;
}

/**
 * All the coordinates of a rolling product, from a normalised visual. Pure and shared by the builder, the context
 * (`fit`) and the tests. See the header for the frame.
 */
export function layoutOf(n) {
  const P = PRODUCTS[n.product];
  const W = n.width, H = n.height, m = n.mounting;
  const plaster = n.box.kind === 'plaster';
  const layer = n.product === 'shutter' ? (n.slat.material === 'pvc' ? 11 : 9) : P.layer;
  const roll = rollDiameter(H, layer, P.core);
  const bh = n.box.height ?? n.box.size ?? standardBoxSize(P.sizes, roll, P.play);
  const bd = plaster ? SKIN : n.box.depth ?? n.box.size ?? bh;
  const ext = n.rollDirection === 'exterior';
  const onFace = m === 'facade' || m === 'integrated';
  let G = onFace ? P.face : P.reveal;
  if (plaster) G = { w: 45, d: 30, slot: 14, vExt: 15, vInt: 15 };
  const v = ext ? G.vExt : G.vInt; // slot position across the guide depth, from its back
  const L = { product: n.product, mounting: m, W, H, bh, bd, roll, guide: G, engage: P.engage, base: BASE, capT: plaster ? 0 : 6 };

  // `Wt` total width of the box, `bz0` z of its back, `guideBack` x of the back of a guide (towards the outside), `guideZ` z of the back of a guide.
  let Wt, bz0, by1, yTop, guideBack, guideZ, guideY1, recess = 0, topExtra = 0, wall = 240;
  const mm = n.product === 'blind' ? (m === 'sash' ? 'sash' : 'blindReveal') : m; // a blind hangs inside the window
  switch (mm) {
    case 'reveal':
      Wt = W - 4; bz0 = -2 - bd; by1 = H - 0.5; yTop = by1 - bh;
      guideBack = W / 2 - GAP; guideZ = -2 - G.d; guideY1 = yTop;
      recess = bd + 12; wall = recess + 105;
      break;
    case 'integrated': {
      recess = 60; // the window face is 60 behind the façade
      const zw = -recess;
      Wt = W - 4; bz0 = zw + G.d - bd; by1 = H + 0.5 + bh; yTop = H;
      guideBack = W / 2; guideZ = zw + 0.3; guideY1 = H;
      topExtra = bh + 1; wall = Math.max(240, bd + 90);
      break;
    }
    case 'interior': {
      recess = 100; wall = recess + 105;
      Wt = W + 60; bz0 = -wall - bd; by1 = H + bh; yTop = H;
      guideBack = W / 2 - GAP; guideZ = -2 - G.d; guideY1 = H;
      break;
    }
    case 'beam':
      Wt = W; bz0 = -bd / 2; by1 = H; yTop = H - bh;
      guideBack = W / 2; guideZ = -G.d / 2; guideY1 = yTop; L.base = 0;
      break;
    case 'sash': case 'blindReveal': {
      Wt = m === 'sash' ? W - 120 : W - 4; bz0 = -4 - bd; by1 = m === 'sash' ? H - 60 : H; yTop = by1 - bh;
      guideBack = Wt / 2; guideZ = 0; guideY1 = yTop; L.base = 60;
      break;
    }
    default: // facade
      Wt = W + 2 * G.w; bz0 = 0.3; by1 = H + FG + bh; yTop = H + FG;
      guideBack = W / 2 + G.w; guideZ = 0.3; guideY1 = yTop;
      recess = 60; wall = 240; // the window is set back 60 mm in the reveal
      break;
  }
  // The blind has its own names for the two mountings.
  const innerX = onFace && m !== 'integrated' ? W / 2 : guideBack - G.w; // x of the open end of a guide
  const guided = n.product !== 'blind' || n.guides;
  const cw = guided ? 2 * (innerX + P.engage) : Wt - 8; // curtain width: its edges engage in the guides
  const zc = n.product === 'blind' ? bz0 + bd - 8 : guideZ + v; // z of the curtain plane
  if (n.product === 'blind') guideZ = zc - v;
  Object.assign(L, {
    Wt, bz0, by1, bz1: bz0 + bd, yTop, guideBack, guideZ, guideY1, innerX, cw, zc, wall,
    drop: yTop - L.base, interiorZ: -wall,
  });
  L.fit = {
    mounting: m, recess, topExtra, wall, needsWall: m !== 'beam',
    /** Options of the wall context built around this product; `placeholder` adds a window set back in the opening. */
    context: (wallZ, placeholder) => ({
      wallThickness: wall, topExtra, appui: true,
      ...(placeholder ? { window: { z: wallZ - recess - 25, w: W, h: H } } : {}),
    }),
  };
  return L;
}

/** Point of the front face of a box section at depth `u` below the top, and the outward tilt angle (rotation about x). */
export function frontPointAt(section, u) {
  let best = null;
  for (let i = 0; i < section.length; i++) {
    const a = section[i], b = section[(i + 1) % section.length];
    if ((a[0] - u) * (b[0] - u) <= 0 && a[0] !== b[0]) {
      const t = (u - a[0]) / (b[0] - a[0]);
      const vv = a[1] + (b[1] - a[1]) * t;
      if (!best || vv > best.v) {
        // Tangent going DOWN the front: dy = -du, dz = dv.
        const sgn = b[0] > a[0] ? 1 : -1;
        const dy = -(b[0] - a[0]) * sgn, dz = (b[1] - a[1]) * sgn;
        best = { v: vv, angle: Math.atan2(-dz, -dy) };
      }
    }
  }
  return best ?? { v: section.reduce((m, p) => Math.max(m, p[1]), 0), angle: 0 };
}

/**
 * Builds a rolling product. `n` is the normalised visual of a family (see families/roller-shutter.js, screen.js, blind.js).
 */
export function buildRolling(n) {
  const L = layoutOf(n);
  const P = PRODUCTS[n.product];
  const { W, H, bh, bd, Wt, yTop, cw, zc, guide: G } = L;
  const mats = new MaterialSet();
  mats.add('box', n.box.color);
  mats.add('guide', n.guideColor);
  mats.add('finalrail', n.finalRailColor ?? n.guideColor);
  const children = [];
  const none = n.box.kind === 'none'; // a blind may have a bare roll instead of a cassette

  // ---- box ---------------------------------------------------------------------------------------------------------
  const boxSec = boxShapeSection(n.box.shape, bh, bd, { radius: n.box.radius ?? undefined, chamfer: n.box.chamfer ?? undefined });
  // Section: u down from the top (y = by1), v from the back of the box (z = bz0) to the front. The extrusion `from` carries the z offset.
  const bodyX0 = -Wt / 2 + L.capT;
  const bodyLen = Wt - 2 * L.capT;
  if (!none) {
    children.push(extrusion('box', { from: [bodyX0, L.by1, L.bz0], axis: [1, 0, 0], inward: [0, -1, 0], length: bodyLen, section: boxSec }, 'box', 'box'));
    if (L.capT) {
      for (const s of [-1, 1]) { // end caps (joues): the box section, in the guide colour
        children.push(extrusion(`box.cap${s}`, { from: [s < 0 ? -Wt / 2 : Wt / 2 - L.capT, L.by1, L.bz0], axis: [1, 0, 0], inward: [0, -1, 0], length: L.capT, section: boxSec }, 'guide', 'box'));
      }
    }
    if (n.box.kind === 'plaster') {
      mats.add('box.slot', { hex: '#2a2d30', finish: 'matt' });
      children.push(boxFromCorners('box.slot', -Wt / 2 + 20, yTop + 2, L.bz1, Wt / 2 - 20, yTop + 16, L.bz1 + 0.6, 'box.slot', 'box-slot'));
    }
  } else {
    // Bare roll: a tube with the curtain wound on it, between two small brackets.
    mats.add('bracket', { hex: '#c9ccce', finish: 'satin' }, { metal: true });
    const r = L.roll / 2;
    children.push(cylinder('roll', { radius: r, height: Wt - 16, axis: 'x', segments: 28 }, [0, yTop + r + 2, zc - r], n.product === 'blind' ? 'fabric' : 'box', 'roll'));
    for (const s of [-1, 1]) children.push(boxFromCorners(`bracket${s}`, s < 0 ? -Wt / 2 : Wt / 2 - 8, yTop - 4, zc - r * 2 - 4, s < 0 ? -Wt / 2 + 8 : Wt / 2, yTop + 2 * r + 6, zc + 8, 'bracket', 'bracket'));
  }

  // ---- guides (U channels, the slot faces the curtain) -------------------------------------------------------------
  const gSec = guideSection(G.w, G.d, n.rollDirection === 'exterior' ? G.vExt : G.vInt, G.slot);
  const guided = n.product !== 'blind' || n.guides;
  if (guided) {
    for (const s of [-1, 1]) {
      children.push(extrusion(`guide${s < 0 ? 'L' : 'R'}`, { from: [s * L.guideBack, L.base, L.guideZ], axis: [0, 1, 0], inward: [-s, 0, 0], length: L.guideY1 - L.base, section: gSec }, 'guide', 'guide'));
    }
  }

  // ---- curtain -----------------------------------------------------------------------------------------------------
  const slats = n.product === 'shutter';
  const barH = slats ? RAIL_H : n.product === 'screen' ? 42 : 20;
  const barD = slats ? 15 : n.product === 'screen' ? 32 : 8;
  const seal = slats ? SEAL_H : 0;
  const barTotal = barH + seal;
  // Bottom of the curtain (lower edge of the bar or its seal): `open` lifts it; the bar stops just under the box when fully open.
  const yb = L.base + Math.min(L.drop * n.open, L.drop - barTotal);
  const slatsBottom = yb + barTotal;
  let slatCount = 0;
  if (slats) {
    const pitch0 = n.slat.height;
    slatCount = Math.max(0, Math.min(200, Math.floor((yTop - slatsBottom) / pitch0)));
    const pitch = slatCount > 0 ? (yTop - slatsBottom) / slatCount : pitch0;
    mats.add('slat', n.slatColor);
    mats.add('slot', { hex: '#1b1e21', finish: 'matt' });
    if (slatCount > 0) {
      children.push(boxFromCorners('curtain.back', -cw / 2, slatsBottom, zc - 6.5, cw / 2, yTop, zc - 4.5, 'slot', 'curtain-back')); // dark gaps between the slats
    }
    const pvc = n.slat.material === 'pvc';
    const slatSec = slatSection(Math.max(10, pitch - 2.5), zc, pvc ? 0.8 : 1.6, pvc ? 10 : 8.5); // one shared section for every slat
    for (let i = 0; i < slatCount; i++) {
      children.push(extrusion(`slat${i}`, { from: [-cw / 2, yTop - 0.5 - i * pitch, 0], axis: [1, 0, 0], inward: [0, -1, 0], length: cw, section: slatSec }, 'slat', 'slat'));
    }
    if (slatCount > 0) { // brush seal where the curtain leaves the box
      children.push(boxFromCorners('curtain.exit', -cw / 2, yTop - 2.5, zc - 7, cw / 2, yTop - 0.2, zc + 7, 'slot', 'curtain-exit'));
    }
    mats.add('seal', { hex: '#17191b', finish: 'matt' });
    children.push(boxFromCorners('seal', -cw / 2 + 6, yb, zc - 5, cw / 2 - 6, yb + SEAL_H, zc + 5, 'seal', 'seal'));
  } else {
    const fcol = n.fabricColor;
    const op = n.openness ?? 0; // % of openness of the fabric: a see-through look, capped so that it stays readable
    const fh = yTop - slatsBottom;
    // Woven look (a screen fabric is a mesh, not a plain pane), one thread pair about 18 mm on the screen face.
    mats.add('fabric', fcol, { ...(op > 0 ? { opacity: Math.max(0.45, 1 - (op / 100) * 3.5) } : {}), weave: { cell: 18, w: cw, h: Math.max(fh, 1) } });
    if (fh > 1) children.push(box('fabric', [cw, fh, 1.6], [0, slatsBottom + fh / 2, zc], 'fabric', 'fabric'));
  }
  // Bottom bar (« lame finale » of a shutter): a flat bar, in the final-rail colour.
  const barTop = yb + barTotal;
  children.push(extrusion('rail', { from: [-cw / 2, barTop, 0], axis: [1, 0, 0], inward: [0, -1, 0], length: cw, section: railSection(barH, barD, zc) }, 'finalrail', 'rail'));

  // ---- operation ---------------------------------------------------------------------------------------------------
  const parts = [];
  const sx = n.operationSide === 'left' ? -1 : 1;
  if (n.operation === 'strap' || n.operation === 'crank') {
    mats.add('fitting', { hex: '#eceae4', finish: 'satin' });
    mats.add('strap', { hex: '#8d8f8c', finish: 'matt' });
    mats.add('crank', { hex: '#a9adb0', finish: 'satin' }, { metal: true });
    const xo = sx * (Wt / 2 + 130), zi = L.interiorZ; // on the interior face of the wall, beside the opening
    const sill = n.sill ?? 900;
    if (n.operation === 'strap') {
      const ys = Math.min(Math.max(1100 - sill, 150), H - 200); // winder plate about 1.1 m above the floor
      children.push(box('strap.plate', [64, 280, 12], [xo, ys, zi - 6], 'fitting', 'operation'));
      children.push(box('strap.belt', [22, 560, 2.5], [xo, ys - 120 - 200, zi - 13.5], 'strap', 'operation'));
      parts.push('strap.plate', 'strap.belt');
    } else {
      const yr = Math.min(Math.max(1700 - sill, 500), H - 80); // crank exit high on the wall, the rod hangs down to the hand
      children.push(cylinder('crank.rosette', { radius: 26, height: 8, axis: 'z', segments: 24 }, [xo, yr, zi - 4], 'fitting', 'operation'));
      children.push(box('crank.joint', [16, 24, 40], [xo, yr - 6, zi - 28], 'crank', 'operation'));
      children.push(cylinder('crank.rod', { radius: 5, height: 900, axis: 'y', segments: 10 }, [xo, yr - 6 - 450, zi - 44], 'crank', 'operation'));
      children.push(cylinder('crank.arm', { radius: 5.5, height: 110, axis: 'x', segments: 10 }, [xo + 55, yr - 6 - 900, zi - 44], 'crank', 'operation'));
      children.push(cylinder('crank.grip', { radius: 11, height: 90, axis: 'z', segments: 14 }, [xo + 110, yr - 6 - 900, zi - 44 - 40], 'fitting', 'operation'));
      parts.push('crank.rosette', 'crank.joint', 'crank.rod', 'crank.arm', 'crank.grip');
    }
  } else if (n.operation === 'solar' && !none && n.mounting !== 'interior') {
    mats.add('solar', { hex: '#1d2a44', finish: 'gloss' });
    mats.add('solar.frame', { hex: '#b8bcbf', finish: 'satin' }, { metal: true });
    const pw = Math.min(190, Wt * 0.4), ph = Math.min(bh * 0.55, 120);
    const f = frontPointAt(boxSec, bh * 0.5);
    const pos = [sx * (Wt / 2 - pw / 2 - 40), L.by1 - bh * 0.5, L.bz0 + f.v];
    children.push(group('solar', pos, [
      box('solar.frame', [pw + 6, ph + 6, 3], [0, 0, 1.5], 'solar.frame', 'solar'),
      box('solar.panel', [pw, ph, 3], [0, 0, 3.2], 'solar', 'solar'),
    ], [f.angle, 0, 0]));
    parts.push('solar');
  }

  return {
    type: n.type,
    materials: mats.map,
    root: group(n.product === 'shutter' ? 'roller-shutter' : n.product === 'screen' ? 'screen' : 'blind', [0, 0, 0], children),
    meta: {
      width: W,
      height: H,
      mounting: n.mounting,
      rollDirection: n.rollDirection,
      boxKind: n.box.kind,
      boxShape: n.box.shape,
      boxHeight: bh,
      boxDepth: bd,
      boxWidth: Wt,
      boxFrame: { x0: -Wt / 2, x1: Wt / 2, y0: L.by1 - bh, y1: L.by1, z0: L.bz0, z1: L.bz1 },
      rollDiameter: Math.round(L.roll * 10) / 10,
      guide: { x0: L.guideBack, w: G.w, d: G.d, z0: L.guideZ, y0: L.base, y1: L.guideY1, innerX: L.innerX },
      curtain: { yTop, yBottom: yb, width: cw, z: zc },
      drop: L.drop,
      openFraction: n.open,
      coveredHeight: L.drop * (1 - n.open),
      slatCount,
      operation: n.operation,
      operationSide: n.operationSide,
      operationParts: parts,
      fit: { mounting: L.mounting, recess: L.fit.recess, topExtra: L.fit.topExtra, wall: L.fit.wall },
    },
  };
}
