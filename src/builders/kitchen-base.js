// Kitchen base unit against a wall: plinth, carcass, fronts (doors / drawers), handles, worktop, optional sink and tap.
// Frame: wall at z = 0, front at z = depth, y = 0 on the floor.

import { MaterialSet, box, boxFromCorners, group } from '../scene.js';
import { T, addBody, addHardware, addSurface, front, handleNodes, sinkBowl, slabWithHoles, tapNodes } from './furniture-common.js';

const GAP = 3; // joint between fronts
const WORKTOP_DEPTH = 620; // the worktop overhangs the fronts

export function buildKitchenBase(v) {
  const { width: W, height: H, depth: D, plinth: P } = v;
  const mats = new MaterialSet();
  addBody(mats, 'carcass', v.carcass);
  addBody(mats, 'front', v.front);
  mats.add('plinth', { hex: '#2a2c2f', finish: 'satin' });
  addSurface(mats, 'worktop', v.worktop.color);
  addHardware(mats);
  mats.add('gola', { hex: '#101214', finish: 'matt' });
  const c = [];
  const top = P + H;
  const zf = D; // outer face of the fronts
  const zc = D - T; // front of the carcass

  // Plinth, set back 60 mm.
  c.push(boxFromCorners('plinth', -W / 2 + T, 0, 40, W / 2 - T, P, zf - 60, 'plinth', 'plinth'));
  // Carcass: sides, bottom, back, two top rails.
  c.push(boxFromCorners('side.left', -W / 2, P, 0, -W / 2 + T, top, zc, 'carcass', 'carcass'));
  c.push(boxFromCorners('side.right', W / 2 - T, P, 0, W / 2, top, zc, 'carcass', 'carcass'));
  c.push(boxFromCorners('bottom', -W / 2 + T, P, 0, W / 2 - T, P + T, zc, 'carcass', 'carcass'));
  c.push(boxFromCorners('back', -W / 2 + T, P + T, 0, W / 2 - T, top, 8, 'carcass', 'carcass'));
  c.push(boxFromCorners('rail.front', -W / 2 + T, top - 60, zc - 60, W / 2 - T, top, zc, 'carcass', 'carcass'));
  c.push(boxFromCorners('rail.back', -W / 2 + T, top - 60, 8, W / 2 - T, top, 70, 'carcass', 'carcass'));

  // Fronts. With a gola (rail-less) handle, a 30 mm dark groove runs under the worktop: the fronts stop below it.
  const gola = v.handle === 'gola';
  const fy0 = P + GAP, fy1 = top - (gola ? 30 : GAP);
  const fx0 = -W / 2 + 1.5, fx1 = W / 2 - 1.5;
  const doors = [], drawers = [];
  let nDoors = 0, nDrawers = 0;
  if (v.layout === 'drawers3') {
    const h = fy1 - fy0 - 2 * GAP;
    let y = fy1;
    for (const hh of [h * 0.28, h * 0.36, h * 0.36]) { drawers.push([y - hh, y]); y -= hh + GAP; } // top drawer shallower
  } else if (v.layout === 'drawer_door') {
    const dh = Math.min(190, (fy1 - fy0) * 0.28);
    drawers.push([fy1 - dh, fy1]);
    doors.push([fy0, fy1 - dh - GAP]);
  } else {
    doors.push([fy0, fy1]);
  }
  // Door panels (1 or 2 side by side).
  doors.forEach(([y0, y1], di) => {
    const n = W < 520 ? 1 : v.doors;
    const w = (fx1 - fx0 - (n - 1) * GAP) / n;
    for (let i = 0; i < n; i++) {
      const x0 = fx0 + i * (w + GAP);
      c.push(front(`door${di}.${i}`, x0, y0, x0 + w, y1, zf, 'front', 'door'));
      nDoors++;
      // Handle at the free edge, near the top of the door (a base unit has it at the top).
      const hx = n === 1 ? x0 + w - 40 : (i === 0 ? x0 + w - 40 : x0 + 40);
      c.push(...handleNodes(v.handle, `handle.door${di}.${i}`, hx, y1 - 90, zf, { vertical: true, L: 160 }));
    }
  });
  drawers.forEach(([y0, y1], i) => {
    c.push(front(`drawer${i}`, fx0, y0, fx1, y1, zf, 'front', 'drawer'));
    nDrawers++;
    // Bar centred near the top edge of the drawer front; knob in the middle.
    const hy = v.handle === 'knob' ? (y0 + y1) / 2 : y1 - 36;
    c.push(...handleNodes(v.handle, `handle.drawer${i}`, 0, hy, zf, { vertical: false, L: Math.min(300, W * 0.5) }));
  });
  if (gola) {
    c.push(boxFromCorners('gola', -W / 2 + T, top - 30, zc - 6, W / 2 - T, top - 4, zf - 8, 'gola', 'gola'));
  }

  // Worktop (30 mm default), flush with the wall, overhanging 60 mm at the front.
  let sink = false;
  if (v.worktop.present) {
    const t = v.worktop.thickness;
    const holes = [];
    let hole = null;
    if (v.worktop.sink) {
      const bw = Math.min(W - 140, 780);
      if (bw >= 260) {
        hole = { x0: -bw / 2, x1: bw / 2, z0: 170, z1: 540 };
        holes.push(hole);
        sink = true;
      }
    }
    c.push(...slabWithHoles('worktop', -W / 2 - 2, W / 2 + 2, 0, WORKTOP_DEPTH, top, t, holes, 'worktop', 'worktop'));
    if (hole) {
      c.push(...sinkBowl('sink', hole, top + t, 180));
      c.push(...tapNodes('tap', 0, top + t, 105, { tall: true }));
    }
  }

  return {
    materials: mats.map,
    root: group('kitchen-base', [0, 0, 0], c),
    meta: {
      kind: 'kitchen-base',
      width: W,
      height: H,
      depth: D,
      plinth: P,
      layout: v.layout,
      doorCount: nDoors,
      drawerCount: nDrawers,
      handle: v.handle,
      hasWorktop: v.worktop.present,
      hasSink: sink,
      totalHeight: P + H + (v.worktop.present ? v.worktop.thickness : 0),
    },
  };
}
