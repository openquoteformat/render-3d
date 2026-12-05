// Folding-arm awning builder: housing (open roller with brackets, semi-cassette or full cassette), two or three folding arms,
// a canvas (plain or striped) from the roller to the front bar, a valance (fixed or roll-down, straight or wavy).
//
// Frame: the façade is the plane z = 0, the awning projects towards +z; x is centred on the awning, y = 0 on the terrace.
// `height` is the mounting height of the housing; `slope` drops the front bar by projection x tan(slope);
// `open` runs from 0 (retracted: arms folded, canvas rolled) to 1 (fully extended).

import { NORMALIZED } from '../normalize.js';
import { normalizeAwning } from '../families/awning.js';
import { MaterialSet, box, boxFromCorners, cylinder, group, tube, decal } from '../scene.js';
import { buildWindow } from './window.js';
import { shade } from '../colors.js';

const HOUSING = { cassette: { h: 165, d: 170 }, 'semi-cassette': { h: 140, d: 135 }, open: { h: 0, d: 0 } };

export function buildAwning(input) {
  const v = input[NORMALIZED] ? input : normalizeAwning(input);
  const { width: W, projection: P, height: HM } = v;
  const mats = new MaterialSet();
  mats.add('frame', v.frame, { metal: false });
  mats.add('housing', v.housing.color, v.housing.color.finish === 'gloss' ? { clearcoat: 0.8 } : {});
  mats.add('fabric', v.fabric, v.pattern === 'striped' ? { tex: 'stripes' } : { tex: 'fabric', tileMM: 20 });
  mats.add('fabric.under', { hex: shade(v.fabric.hex, 0.82), finish: 'matt' }, v.pattern === 'striped' ? { tex: 'stripes' } : {});
  mats.add('hardware', { hex: '#8f9498', finish: 'satin' }, { metal: true, rough: 0.4 });
  mats.add('dark', { hex: '#222427', finish: 'matt' });
  const c = [];
  const hk = HOUSING[v.housing.kind];

  // Geometry in the (z, y) plane. A: the arm base on the wall (just under the housing); B: the front bar.
  const yTopH = HM; // top of the housing
  const A = [hk.d ? hk.d * 0.55 : 90, yTopH - (hk.h ? hk.h * 0.78 : 80)];
  const drop = Math.tan((v.slope * Math.PI) / 180);
  const fz = 130 + (P - 130) * v.open; // front bar z (a retracted awning keeps its bar at the housing)
  const B = [fz, Math.max(500, A[1] - (fz - A[0]) * drop)];
  const dz = B[0] - A[0], dy = B[1] - A[1], d = Math.max(1, Math.hypot(dz, dy));
  const armLen = Math.hypot(P - A[0], (P - A[0]) * drop) * 1.0; // full arm length
  // Elbow: the arm is two segments of armLen / 2 and bulges upwards when the awning is not fully extended.
  const half = armLen / 2;
  const bulge = d >= 2 * half ? 0 : Math.sqrt(half * half - (d / 2) * (d / 2));
  const mid = [A[0] + dz / 2, A[1] + dy / 2];
  const nrm = [-dy / d, dz / d]; // perpendicular, pointing up when dz > 0
  const lift = Math.min(0.3 * bulge, 420); // the elbows rise a little as the arms fold (they are not drawn fully folded)
  const E = [mid[0] + nrm[0] * lift, mid[1] + nrm[1] * lift];

  // Housing.
  if (v.housing.kind === 'open') {
    // Bare roller tube between two wall brackets, canvas wound on it.
    const rr = 38 + 34 * (1 - v.open);
    for (const s of [-1, 1]) c.push(box(`bracket${s}`, [70, 200, 110], [s * (W / 2 - 35), yTopH - 100, 55], 'housing', 'bracket'));
    c.push(cylinder('roller', { radius: rr, height: W - 140, axis: 'x', segments: 32 }, [0, yTopH - 70, 110 + rr * 0.1], v.open < 0.99 ? 'fabric.under' : 'hardware', 'roller'));
    c.push(cylinder('roller.tube', { radius: 38, height: W - 70, axis: 'x', segments: 24 }, [0, yTopH - 70, 110 + 3], 'hardware', 'roller'));
  } else {
    // Closed or semi-closed housing: a box on the wall; the semi-cassette lacks the underside, the cassette has a slot for the canvas.
    c.push(box('housing.back', [W, hk.h, 14], [0, yTopH - hk.h / 2, 7], 'housing', 'housing'));
    c.push(box('housing.top', [W, 14, hk.d], [0, yTopH - 7, hk.d / 2], 'housing', 'housing'));
    c.push(box('housing.front', [W, hk.h - 30, 14], [0, yTopH - 30 - (hk.h - 30) / 2 + 15 * (v.housing.kind === 'cassette' ? 0 : 0), hk.d - 7], 'housing', 'housing'));
    for (const s of [-1, 1]) c.push(box(`housing.cap${s}`, [14, hk.h, hk.d], [s * (W / 2 - 7), yTopH - hk.h / 2, hk.d / 2], 'housing', 'housing'));
    if (v.housing.kind === 'cassette') c.push(box('housing.bottom', [W - 28, 14, hk.d * 0.6], [0, yTopH - hk.h + 7, hk.d * 0.3], 'housing', 'housing'));
    else c.push(cylinder('roller', { radius: 40 + 20 * (1 - v.open), height: W - 40, axis: 'x', segments: 28 }, [0, yTopH - hk.h * 0.5, hk.d * 0.5], v.open < 0.99 ? 'fabric.under' : 'hardware', 'roller'));
  }

  // Canvas: a sheet from the roller (A) to the front bar (B), `d` long; striped canvas shows the stripes on its upper face.
  const cw = W - 80;
  if (d > 20) {
    const ang = Math.atan2(dy, dz); // rotation about x: local z axis (length) towards (z, y) = (cos, sin)
    c.push(group('canvas', [0, (A[1] + B[1]) / 2 + 2, (A[0] + B[0]) / 2], [box('canvas.sheet', [cw, 3, d], [0, 0, 0], 'fabric', 'canvas')], [-ang, 0, 0]));
  }
  // Front bar (load bar).
  c.push(box('front.bar', [W - 30, 62, 62], [0, B[1] - 20, B[0]], 'frame', 'bar'));
  for (const s of [-1, 1]) c.push(box(`front.cap${s}`, [20, 70, 70], [s * (W / 2 - 25), B[1] - 20, B[0]], 'frame', 'bar'));

  // Arms: 2, or 3 on a wide awning; each is two segments joined by an elbow.
  const arms = W > 5200 ? 3 : 2;
  const xs = arms === 2 ? [-1, 1].map((s) => s * (W / 2 - Math.max(260, W * 0.14))) : [-1, 0, 1].map((s) => s * (W / 2 - 300));
  xs.forEach((x, i) => {
    c.push(tube(`arm${i}.upper`, [x, A[1], A[0]], [x, E[1], E[0]], 17, 'frame', 'arm', 14));
    c.push(tube(`arm${i}.lower`, [x, E[1], E[0]], [x, B[1] - 6, B[0]], 15, 'frame', 'arm', 14));
    c.push(cylinder(`arm${i}.elbow`, { radius: 22, height: 40, axis: 'x', segments: 20 }, [x, E[1], E[0]], 'hardware', 'arm'));
    c.push(box(`arm${i}.mount`, [90, 150, 40], [x, A[1] + 10, A[0] - 30], 'frame', 'bracket'));
  });

  // Valance on the front bar.
  const va = v.valance;
  let valanceH = 0;
  if (va.kind !== 'none') {
    valanceH = va.kind === 'roll-down' ? va.height : va.height;
    const y0 = B[1] - 50, zv = B[0] + 33;
    if (va.shape === 'wavy') {
      const strip = Math.max(20, valanceH - 45);
      c.push(box('valance.strip', [W - 40, strip, 3], [0, y0 - strip / 2, zv], 'fabric', 'valance'));
      const sc = Math.max(1, Math.round((W - 40) / 150)), cw2 = (W - 40) / sc;
      for (let k = 0; k < sc; k++) c.push(cylinder(`valance.scallop${k}`, { radius: cw2 / 2 - 1, radiusEnd: cw2 / 2 - 1, height: 3, axis: 'z', segments: 24 }, [-(W - 40) / 2 + (k + 0.5) * cw2, y0 - strip, zv], 'fabric', 'valance'));
    } else {
      c.push(box('valance.strip', [W - 40, valanceH, 3], [0, y0 - valanceH / 2, zv], 'fabric', 'valance'));
    }
    if (va.kind === 'roll-down') c.push(box('valance.bar', [W - 60, 24, 24], [0, y0 - valanceH - 12, zv], 'frame', 'bar'));
  }

  return {
    type: v.type,
    materials: mats.map,
    root: group('awning', [0, 0, 0], c),
    meta: {
      width: W,
      projection: P,
      height: HM,
      housing: v.housing.kind,
      armCount: arms,
      pattern: v.pattern,
      valance: va.kind,
      valanceShape: va.shape,
      slope: v.slope,
      open: v.open,
      frontBarZ: Math.round(B[0]),
      frontBarY: Math.round(B[1]),
    },
  };
}

/** A façade wall with a patio door, and the terrace floor in front of it. */
export function buildAwningContext(root, bounds) {
  const mats = new MaterialSet();
  mats.add('wall', { hex: '#e2dfd8', finish: 'textured' });
  mats.add('deck', { hex: '#9a8f82', finish: 'matt' }, { tex: 'tile', tileMM: 1200 });
  mats.add('contact', { hex: '#000000', finish: 'matt' }, { role: 'shadow', opacity: 0.3 });
  const x0 = bounds.min[0] - 2000, x1 = bounds.max[0] + 2000;
  const children = [
    boxFromCorners('wall', x0, 0, -200, x1, Math.max(root.height + 1500, 4200), 0, 'wall', 'wall'),
    boxFromCorners('deck', x0, -30, 0, x1, 0, root.projection + 3500, 'deck', 'deck'),
  ];
  // A patio door under the awning (fixed window frame drawn on the façade).
  const w = buildWindow({ type: 'window/fixed', width: Math.min(root.width - 600, 2800), height: Math.min(2150, root.height - 250), leaves: [{ opening: 'fixed' }], material: 'alu' });
  Object.assign(mats.map, w.materials);
  children.push({ ...w.root, name: 'patio-door', position: [0, 0, 6] });
  children.push(decal('wall.contact', [x1 - x0, 500], [x1 - x0 - 500, 0.01], [(x0 + x1) / 2, 0.8, 0], 'contact', { axis: 'y' }));
  return { type: 'context', materials: mats.map, root: group('context', [0, 0, 0], children), meta: { family: 'awning' } };
}
