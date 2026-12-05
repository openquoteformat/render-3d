// Bathroom vanity unit: hung on the wall (bottom 350 mm above the floor) or standing on legs, drawers, a top with one or two
// basins, taps, and a mirror or mirror cabinet on the wall above (optionally with an LED light).
// Frame: wall at z = 0, front at z = depth, y = 0 on the floor.

import { MaterialSet, box, boxFromCorners, cylinder, group, light } from '../scene.js';
import { T, addBody, addHardware, addSurface, front, handleNodes, slabWithHoles, tapNodes } from './furniture-common.js';

const GAP = 3;
const WALL_BOTTOM = 350; // wall-hung: bottom of the carcass above the floor
const LEG = 300; // standing: height of the legs

export function buildVanity(v) {
  const { width: W, height: H, depth: D } = v;
  const mats = new MaterialSet();
  addBody(mats, 'carcass', v.carcass);
  addBody(mats, 'front', v.front);
  addSurface(mats, 'basin', v.basin.color);
  addHardware(mats);
  mats.add('tap', v.taps.color, { metal: true, rough: v.taps.color.finish === 'gloss' ? 0.14 : 0.45, envIntensity: 2 });
  mats.add('gola', { hex: '#101214', finish: 'matt' });
  mats.add('mirrorframe', { hex: '#d9dcde', finish: 'satin' }, { metal: true, rough: 0.4 });
  const c = [];
  const y0 = v.mount === 'wall' ? WALL_BOTTOM : LEG;
  const top = y0 + H;
  const zf = D;
  const zc = D - T;

  // Carcass.
  c.push(boxFromCorners('side.left', -W / 2, y0, 0, -W / 2 + T, top, zc, 'carcass', 'carcass'));
  c.push(boxFromCorners('side.right', W / 2 - T, y0, 0, W / 2, top, zc, 'carcass', 'carcass'));
  c.push(boxFromCorners('bottom', -W / 2 + T, y0, 0, W / 2 - T, y0 + T, zc, 'carcass', 'carcass'));
  c.push(boxFromCorners('back', -W / 2 + T, y0 + T, 0, W / 2 - T, top, 8, 'carcass', 'carcass'));
  c.push(boxFromCorners('rail', -W / 2 + T, top - 50, zc - 50, W / 2 - T, top, zc, 'carcass', 'carcass'));
  if (v.mount === 'floor') {
    // Four slim legs of dark metal, set in from the corners.
    for (const sx of [-1, 1]) for (const sz of [0, 1]) {
      c.push(cylinder(`leg${sx}${sz}`, { radius: 17, radiusEnd: 12, height: LEG, axis: 'y', segments: 16 }, [sx * (W / 2 - 60), LEG / 2, sz ? zc - 60 : 60], 'blackmetal', 'leg'));
    }
  }

  // Drawer fronts.
  const gola = v.handle === 'gola';
  const fy0 = y0 + GAP, fy1 = top - (gola ? 30 : GAP);
  const n = v.drawers;
  const h = (fy1 - fy0 - (n - 1) * GAP) / n;
  for (let i = 0; i < n; i++) {
    const yb = fy1 - (i + 1) * h - i * GAP, yt = yb + h;
    c.push(front(`drawer${i}`, -W / 2 + 1.5, yb, W / 2 - 1.5, yt, zf, 'front', 'drawer'));
    c.push(...handleNodes(v.handle, `handle.drawer${i}`, 0, v.handle === 'knob' ? (yb + yt) / 2 : yt - 36, zf, { L: Math.min(320, W * 0.45) }));
  }
  if (gola) c.push(boxFromCorners('gola', -W / 2 + T, top - 30, zc - 6, W / 2 - T, top - 4, zf - 8, 'gola', 'gola'));

  // Top with basin(s): a thick ceramic top, a thinner solid-surface one, or a plain slab.
  const pt = { ceramic: 70, solid: 40, none: 20 }[v.basin.kind];
  const topY = top; // the slab sits on the carcass
  const holes = [];
  const bw = Math.min(480, (W - 120) / v.basin.count - 60);
  const centres = v.basin.count === 1 ? [0] : [-W / 4, W / 4];
  if (v.basin.kind !== 'none' && bw >= 200) {
    for (const cx of centres) holes.push({ x0: cx - bw / 2, x1: cx + bw / 2, z0: 125, z1: D - 40 });
  }
  const over = 6; // the top overhangs the carcass a little all round
  c.push(...slabWithHoles('top', -W / 2 - over, W / 2 + over, 0, D + over, topY, pt, holes, 'basin', 'top'));
  for (const [i, h2] of holes.entries()) {
    // Bowl: floor and four walls under the opening, same material as the top, with a dark drain.
    const yb = topY + pt - Math.min(pt - 6, 62);
    const th = 4;
    c.push(boxFromCorners(`bowl${i}.floor`, h2.x0, yb, h2.z0, h2.x1, yb + th, h2.z1, 'basin', 'basin'));
    c.push(boxFromCorners(`bowl${i}.wallL`, h2.x0, yb, h2.z0, h2.x0 + th, topY + pt - 1, h2.z1, 'basin', 'basin'));
    c.push(boxFromCorners(`bowl${i}.wallR`, h2.x1 - th, yb, h2.z0, h2.x1, topY + pt - 1, h2.z1, 'basin', 'basin'));
    c.push(boxFromCorners(`bowl${i}.wallB`, h2.x0, yb, h2.z0, h2.x1, topY + pt - 1, h2.z0 + th, 'basin', 'basin'));
    c.push(boxFromCorners(`bowl${i}.wallF`, h2.x0, yb, h2.z1 - th, h2.x1, topY + pt - 1, h2.z1, 'basin', 'basin'));
    c.push(cylinder(`bowl${i}.drain`, { radius: 20, height: 2, axis: 'y', segments: 24 }, [(h2.x0 + h2.x1) / 2, yb + th + 1, (h2.z0 + h2.z1) / 2], 'chrome', 'basin'));
  }
  const planTop = topY + pt;

  // Taps: one per basin when the counts match, else spread over the width.
  const tapX = v.taps.count === 0 ? [] : v.taps.count === centres.length ? centres : v.taps.count === 1 ? [0] : [-W / 4, W / 4];
  tapX.forEach((x, i) => c.push(...tapNodes(`tap${i}`, x, planTop, 70, { tall: false, mat: 'tap' })));

  // Mirror or mirror cabinet on the wall.
  const m = v.mirror;
  let mirrorTop = null;
  if (m.kind !== 'none') {
    const my0 = planTop + 260;
    const mw = m.width, mh = m.height;
    if (m.kind === 'mirror') {
      if (m.led) c.push(boxFromCorners('mirror.glow', -mw / 2 - 14, my0 - 14, 1, mw / 2 + 14, my0 + mh + 14, 7, 'led', 'led'));
      c.push(boxFromCorners('mirror', -mw / 2, my0, 7, mw / 2, my0 + mh, 13, 'mirror', 'mirror'));
    } else {
      // Cabinet: a box with two mirror doors, hung on the wall.
      const cd = 140;
      c.push(boxFromCorners('cabinet.body', -mw / 2, my0, 0, mw / 2, my0 + mh, cd - 16, 'carcass', 'cabinet'));
      c.push(boxFromCorners('cabinet.door.left', -mw / 2, my0 + 1, cd - 16, -1.5, my0 + mh - 1, cd, 'mirror', 'mirror'));
      c.push(boxFromCorners('cabinet.door.right', 1.5, my0 + 1, cd - 16, mw / 2, my0 + mh - 1, cd, 'mirror', 'mirror'));
      c.push(boxFromCorners('cabinet.frame.top', -mw / 2 - 6, my0 + mh, 0, mw / 2 + 6, my0 + mh + 6, cd + 2, 'mirrorframe', 'cabinet'));
      c.push(boxFromCorners('cabinet.frame.bottom', -mw / 2 - 6, my0 - 6, 0, mw / 2 + 6, my0, cd + 2, 'mirrorframe', 'cabinet'));
      if (m.led) c.push(boxFromCorners('cabinet.led', -mw / 2 + 30, my0 - 12, cd - 40, mw / 2 - 30, my0 - 6, cd - 20, 'led', 'led'));
    }
    mirrorTop = my0 + mh;
    if (m.led) c.push(light('mirror.light', [0, my0 + mh / 2, 450], '#ffe2b0', 0.7, 2500));
  }

  return {
    materials: mats.map,
    root: group('vanity', [0, 0, 0], c),
    meta: {
      kind: 'vanity',
      width: W,
      height: H,
      depth: D,
      mount: v.mount,
      drawerCount: n,
      handle: v.handle,
      basinKind: v.basin.kind,
      basinCount: holes.length,
      tapCount: tapX.length,
      mirror: m.kind,
      mirrorLed: m.kind !== 'none' && m.led,
      bottomY: y0,
      topY: planTop,
      mirrorTopY: mirrorTop,
    },
  };
}
