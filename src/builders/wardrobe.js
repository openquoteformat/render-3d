// Fitted wardrobe against a wall: carcass, bays (shelves / hanging rail with garments / drawers), optional sliding or hinged
// doors (plain or mirrored) and an LED strip. Frame: wall at z = 0, front at z = depth, y = 0 on the floor.

import { MaterialSet, box, boxFromCorners, cylinder, group, light, withFaces } from '../scene.js';
import { T, addBody, addHardware, handleNodes } from './furniture-common.js';

const PLINTH = 70;
const GAP = 3;
const GARMENTS = ['#3c4a5c', '#8a6f5a', '#c9c3b5', '#5b6b57', '#7a3f45', '#2b2d31'];
const DROP = [820, 760, 1180, 900, 700]; // hanging length of the garments, in turn

export function buildWardrobe(v) {
  const { width: W, height: H, depth: D } = v;
  const mats = new MaterialSet();
  addBody(mats, 'carcass', v.carcass);
  addBody(mats, 'door', v.door);
  mats.add('plinth', { hex: '#2a2c2f', finish: 'satin' });
  mats.add('aluminium', { hex: '#bfc3c6', finish: 'satin' }, { metal: true, rough: 0.4 });
  mats.add('backpanel', { hex: v.carcass.hex, finish: 'matt' });
  mats.add('rail', { hex: '#c9ccd0', finish: 'satin' }, { metal: true, tex: 'brushed', rough: 0.35 });
  GARMENTS.forEach((h, i) => mats.add(`garment${i}`, { hex: h, finish: 'matt' }, { tex: 'fabric' }));
  addHardware(mats);
  const c = [];
  const hinged = v.doors === 'hinged';
  const Dc = hinged ? D - T : D; // carcass depth: hinged doors add their own thickness in front
  const Wi = W - 2 * T;

  // Shell.
  c.push(boxFromCorners('plinth', -W / 2 + T, 0, 30, W / 2 - T, PLINTH, Dc - 30, 'plinth', 'plinth'));
  c.push(boxFromCorners('side.left', -W / 2, PLINTH, 0, -W / 2 + T, H, Dc, 'carcass', 'carcass'));
  c.push(boxFromCorners('side.right', W / 2 - T, PLINTH, 0, W / 2, H, Dc, 'carcass', 'carcass'));
  c.push(boxFromCorners('top', -W / 2 + T, H - T, 0, W / 2 - T, H, Dc, 'carcass', 'carcass'));
  c.push(boxFromCorners('bottom', -W / 2 + T, PLINTH, 0, W / 2 - T, PLINTH + T, Dc, 'carcass', 'carcass'));
  c.push(boxFromCorners('back', -W / 2 + T, PLINTH + T, 0, W / 2 - T, H - T, 8, 'backpanel', 'carcass'));

  // Bays: the present ones share the width, separated by partitions.
  const kinds = v.bays.map((b) => b.kind).filter((k) => k !== 'none');
  if (!kinds.length) kinds.push('shelves');
  const n = kinds.length;
  const bw = (Wi - (n - 1) * T) / n;
  const yb = PLINTH + T, yt = H - T;
  const zFree = hinged ? Dc : v.doors === 'sliding' ? D - 90 : Dc; // usable depth: sliding tracks and leaves take the front 90 mm
  const stats = { shelves: 0, hanging: 0, drawers: 0, garments: 0 };
  kinds.forEach((kind, i) => {
    const x0 = -W / 2 + T + i * (bw + T), x1 = x0 + bw, xc = (x0 + x1) / 2;
    if (i < n - 1) c.push(boxFromCorners(`partition${i}`, x1, yb, 0, x1 + T, yt, zFree, 'carcass', 'carcass'));
    const shelf = (name, y) => { stats.shelves++; c.push(boxFromCorners(name, x0, y, 8, x1, y + 16, zFree - 6, 'carcass', 'shelf')); };
    if (kind === 'shelves') {
      const cnt = Math.max(2, Math.round((yt - yb) / 340) - 1);
      for (let k = 1; k <= cnt; k++) shelf(`bay${i}.shelf${k}`, yb + (k * (yt - yb)) / (cnt + 1));
    } else if (kind === 'hanging') {
      stats.hanging++;
      const sy = yt - 268; // shelf above the rail
      shelf(`bay${i}.shelf.top`, sy);
      const ry = sy - 70; // rail axis
      c.push(cylinder(`bay${i}.rail`, { radius: 12, height: bw - 4, axis: 'x', segments: 20 }, [xc, ry, zFree / 2], 'rail', 'rail'));
      const gz = Math.min(420, zFree - 80), count = Math.min(14, Math.floor((bw - 90) / 52));
      for (let g = 0; g < count; g++) {
        const gx = x0 + 45 + ((bw - 90) * (g + 0.5)) / count;
        const k = (g * 3 + i) % GARMENTS.length;
        const gh = Math.min(DROP[(g * 2 + i) % DROP.length], ry - 45 - (yb + 25));
        c.push(cylinder(`bay${i}.hook${g}`, { radius: 2.5, height: 40, axis: 'y', segments: 8 }, [gx, ry - 10, zFree / 2], 'rail', 'hanger'));
        c.push(box(`bay${i}.hanger${g}`, [3, 5, gz - 20], [gx, ry - 44, zFree / 2], 'rail', 'hanger'));
        c.push(box(`bay${i}.garment${g}`, [22 + (g % 3) * 6, gh, gz - 20], [gx, ry - 48 - gh / 2, zFree / 2], `garment${k}`, 'garment'));
        stats.garments++;
      }
    } else {
      // Drawers from the floor of the bay, then two shelves above.
      const dh = 200, cnt = Math.max(2, Math.min(5, Math.floor(((yt - yb) * 0.5) / (dh + GAP))));
      for (let k = 0; k < cnt; k++) {
        const y0 = yb + 2 + k * (dh + GAP);
        c.push(boxFromCorners(`bay${i}.drawer${k}`, x0 + 2, y0, zFree - T, x1 - 2, y0 + dh, zFree, 'carcass', 'drawer'));
        c.push(...handleNodes('bar', `bay${i}.handle${k}`, xc, y0 + dh - 34, zFree, { L: Math.min(220, bw * 0.45) }));
        stats.drawers++;
      }
      const top = yb + cnt * (dh + GAP) + 6;
      for (let k = 1; k <= 2; k++) shelf(`bay${i}.shelf${k}`, top + (k * (yt - top)) / 3);
    }
    if (v.led) {
      c.push(boxFromCorners(`bay${i}.led`, x0 + 10, yt - 6, Math.max(20, zFree - 90), x1 - 10, yt, Math.max(40, zFree - 70), 'led', 'led'));
      c.push(light(`bay${i}.light`, [xc, yt - 120, zFree - 160], '#ffe2b0', 0.45, 2200));
    }
  });

  // Doors.
  let leaves = 0;
  if (hinged) {
    const total = n * 2;
    const dw = (Wi + 2 * T - 3 - (total - 1) * GAP) / total;
    for (let j = 0; j < total; j++) {
      const x0 = -W / 2 + 1.5 + j * (dw + GAP);
      const node = boxFromCorners(`door${j}`, x0, PLINTH + 2, Dc, x0 + dw, H - 2, D, 'door', 'door');
      c.push(v.mirrorDoors ? withFaces(node, { '+z': 'mirror' }) : node);
      c.push(...handleNodes('bar', `handle.door${j}`, j % 2 === 0 ? x0 + dw - 36 : x0 + 36, 1050, D, { vertical: true, L: 280 }));
      leaves++;
    }
  } else if (v.doors === 'sliding') {
    leaves = Wi < 2300 ? 2 : 3;
    const ov = 40, lw = (Wi + (leaves - 1) * ov) / leaves;
    c.push(boxFromCorners('track.top', -Wi / 2, H - T - 30, D - 58, Wi / 2, H - T, D - 2, 'aluminium', 'track'));
    c.push(boxFromCorners('track.bottom', -Wi / 2, yb, D - 58, Wi / 2, yb + 14, D - 2, 'aluminium', 'track'));
    const ly0 = yb + 10, ly1 = H - T - 22;
    for (let k = 0; k < leaves; k++) {
      const x0 = -Wi / 2 + k * (lw - ov), x1 = x0 + lw;
      const z1 = k % 2 === 0 ? D - 4 : D - 30, z0 = z1 - 20;
      const f = 24; // frame width of a leaf
      c.push(boxFromCorners(`leaf${k}.stile.left`, x0, ly0, z0, x0 + f, ly1, z1, 'aluminium', 'leaf'));
      c.push(boxFromCorners(`leaf${k}.stile.right`, x1 - f, ly0, z0, x1, ly1, z1, 'aluminium', 'leaf'));
      c.push(boxFromCorners(`leaf${k}.rail.top`, x0 + f, ly1 - f, z0, x1 - f, ly1, z1, 'aluminium', 'leaf'));
      c.push(boxFromCorners(`leaf${k}.rail.bottom`, x0 + f, ly0, z0, x1 - f, ly0 + f, z1, 'aluminium', 'leaf'));
      const panel = boxFromCorners(`leaf${k}.panel`, x0 + f, ly0 + f, z0 + 3, x1 - f, ly1 - f, z1 - 3, 'door', 'door');
      c.push(v.mirrorDoors ? withFaces(panel, { '+z': 'mirror' }) : panel);
    }
  }

  return {
    materials: mats.map,
    root: group('wardrobe', [0, 0, 0], c),
    meta: {
      kind: 'wardrobe',
      width: W,
      height: H,
      depth: D,
      bayCount: n,
      bays: kinds,
      doors: v.doors,
      doorLeaves: leaves,
      shelfCount: stats.shelves,
      hangingRails: stats.hanging,
      drawerCount: stats.drawers,
      garmentCount: stats.garments,
      mirrorDoors: v.mirrorDoors && v.doors !== 'none',
      led: v.led,
    },
  };
}
