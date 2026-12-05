// Bench workstation: pairs of desks face to face along x (p1/p2, p3/p4, p5/p6: p1 on the +z side, p2 on the -z side), steel
// legs, a spine rail, optional power boxes, acoustic screens standing between the rows and mobile pedestals.
// Frame: centred on the origin, y = 0 on the floor, x along the bench, z across it (the two rows meet at z = 0).

import { MaterialSet, box, boxFromCorners, cylinder, group } from '../scene.js';
import { addBody, addHardware, handleNodes } from './furniture-common.js';

const TOP_T = 25;
const LEG = 50;

export function buildDeskBench(v) {
  const { deskWidth: DW, deskDepth: DD, height: H } = v;
  const pairs = v.seats / 2;
  const L = DW * pairs;
  const mats = new MaterialSet();
  addBody(mats, 'top', v.top);
  mats.add('frame', v.frame, { metal: true, rough: 0.5 });
  addBody(mats, 'pedestal', v.pedestal);
  mats.add('screen', v.screens.color, { tex: 'fabric' });
  mats.add('socket', { hex: '#eceae4', finish: 'satin' });
  addHardware(mats);
  mats.add('rubber', { hex: '#17191b', finish: 'matt' });
  const c = [];
  let present = 0, power = 0, pedestals = 0;
  const ped = v.pedestals;

  for (let i = 0; i < v.seats; i++) {
    const d = v.desks[i];
    if (!d.present) continue;
    present++;
    const pair = Math.floor(i / 2), side = i % 2 === 0 ? 1 : -1; // +z for the first desk of a pair
    const x0 = -L / 2 + pair * DW, x1 = x0 + DW, xc = (x0 + x1) / 2;
    // 2 mm joint between the facing tops.
    const za = side > 0 ? 2 : -DD, zb = side > 0 ? DD : -2;
    c.push(boxFromCorners(`desk${i}.top`, x0 + 1, H - TOP_T, za, x1 - 1, H, zb, 'top', 'top'));
    // Two slim steel legs (50 x 50) at the outer corners, a stretcher under the top.
    for (const sx of [-1, 1]) {
      const lx = sx < 0 ? x0 + 60 : x1 - 60;
      c.push(box(`desk${i}.leg${sx}`, [v.electric ? 70 : LEG, H - TOP_T, v.electric ? 70 : LEG], [lx, (H - TOP_T) / 2, side * (DD - 70)], 'frame', 'leg'));
      c.push(box(`desk${i}.foot${sx}`, [LEG + 20, 8, 420], [lx, 4, side * (DD - 70 - 150)], 'frame', 'leg'));
    }
    if (v.electric) c.push(box(`desk${i}.keypad`, [90, 8, 40], [xc + DW * 0.3, H - TOP_T - 4, side * (DD - 40)], 'dark', 'keypad')); // sit-stand controller under the front edge
    c.push(box(`desk${i}.beam`, [DW - 120, 40, 20], [xc, H - TOP_T - 20, side * (DD - 70)], 'frame', 'beam'));
    if (d.power) {
      // Flush power box on the top near the spine: two sockets and a USB pair.
      power++;
      c.push(box(`desk${i}.power`, [150, 18, 70], [xc + DW * 0.22, H + 9, side * 160], 'socket', 'power'));
      for (const k of [-1, 1]) c.push(box(`desk${i}.socket${k}`, [34, 2, 34], [xc + DW * 0.22 + k * 40, H + 18.5, side * 160], 'dark', 'power'));
    }
    if (pedestals < ped) {
      // Mobile pedestal (3 drawers) under the right end of the top, fronts towards the seated person.
      pedestals++;
      const pw = 400, pd = 500, ph = H - TOP_T - 60 - 12;
      const px = x1 - 140 - pw / 2, pz = side * (DD * 0.5 + 30);
      c.push(box(`ped${i}.body`, [pw, ph, pd], [px, 60 + ph / 2, pz], 'pedestal', 'pedestal'));
      const zf = pz + side * (pd / 2);
      for (let k = 0; k < 3; k++) {
        const fh = (ph - 4 * 3) / 3;
        const fy = 60 + 3 + k * (fh + 3) + fh / 2;
        c.push(box(`ped${i}.drawer${k}`, [pw - 6, fh, 18], [px, fy, zf + side * 9], 'pedestal', 'drawer'));
        // Handle: a horizontal bar mirrored for the -z side.
        c.push(...handleNodes('bar', `ped${i}.handle${k}`, px, fy + fh / 2 - 22, 0, { L: 150 }).map((n) => mirrorTo(n, zf + side * 18, side)));
      }
      for (const sx of [-1, 1]) for (const sz of [-1, 1]) c.push(cylinder(`ped${i}.castor${sx}${sz}`, { radius: 22, height: 14, axis: 'x', segments: 16 }, [px + sx * (pw / 2 - 40), 28, pz + sz * (pd / 2 - 50)], 'rubber', 'castor'));
    }
  }

  // Spine rail along the middle, between the two rows, under the tops (cable tray).
  if (present) c.push(box('spine', [L - 4, 60, 70], [0, H - TOP_T - 40, 0], 'frame', 'beam'));

  // Acoustic screens: `count` vertical panels standing on the middle line, evenly spread, held by two small clamps.
  const sc = v.screens;
  for (let k = 0; k < sc.count; k++) {
    const xs = -L / 2 + ((k + 0.5) / sc.count) * L;
    const sw = Math.min(DW - 100, L / sc.count - 140);
    c.push(box(`screen${k}`, [sw, sc.height, 40], [xs, H + sc.height / 2, 0], 'screen', 'screen'));
    for (const sx of [-1, 1]) c.push(box(`screen${k}.clamp${sx}`, [60, 90, 60], [xs + sx * (sw / 2 - 90), H + 30, 0], 'frame', 'clamp'));
  }

  return {
    materials: mats.map,
    root: group('desk-bench', [0, 0, 0], c),
    meta: {
      kind: 'desk-bench',
      seats: v.seats,
      width: L,
      depth: 2 * DD,
      height: H,
      deskCount: present,
      powerCount: power,
      screenCount: sc.count,
      pedestalCount: pedestals,
      electric: v.electric,
    },
  };
}

/** Moves a handle node built for a +z front at z = 0 onto the front of a pedestal at z0 (mirrored for the -z side). */
function mirrorTo(n, z0, side) {
  const p = [...n.position];
  p[2] = z0 + side * p[2];
  return { ...n, position: p };
}
