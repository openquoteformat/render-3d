// Sectional garage door builder: horizontal panels in the opening, ribbed / cassette / smooth / micro-ribbed designs,
// finishes (woodgrain, sandgrain), glazed panels, a wicket door, and the lift (panels run up on the track and lie flat under the ceiling).
//
// Frame: opening [-W/2, W/2] x [0, H]; the wall front plane is z = 20 (see the family); the panels stand 15 mm behind it.

import { NORMALIZED } from '../normalize.js';
import { normalizeGarageDoor } from '../families/garage-door.js';
import { MaterialSet, box, boxFromCorners, cylinder, group, withFaces } from '../scene.js';
import { shade } from '../colors.js';

const PT = 40; // panel thickness
const ZF = 5; // front face of the panels

export function buildGarageDoor(input) {
  const v = input[NORMALIZED] ? input : normalizeGarageDoor(input);
  const { width: W, height: H } = v;
  const mats = new MaterialSet();
  const finish = { woodgrain: 'wood', sandgrain: 'textured', smooth: v.exterior.finish === 'wood' ? 'satin' : v.exterior.finish }[v.panelFinish];
  mats.add('ext', { hex: v.exterior.hex, finish }, finish === 'gloss' ? { clearcoat: 0.8 } : {});
  mats.add('int', v.interior);
  mats.add('rib', { hex: shade(v.exterior.hex, 0.84), finish: 'satin' });
  mats.add('joint', { hex: '#23262a', finish: 'matt' });
  mats.add('glass', { hex: '#8fa6b2', finish: 'gloss' }, { role: 'glass', gloss: 0.6 });
  mats.add('glassframe', { hex: shade(v.exterior.hex, 0.7), finish: 'satin' });
  mats.add('metal', { hex: '#b4b8bc', finish: 'satin' }, { metal: true, rough: 0.4 });
  const c = [];
  // The closed opening, invisible, so that the bounds (framing) do not depend on the lift.
  mats.add('none', { hex: '#000000', finish: 'matt' }, { invisible: true });
  c.push(box('bounds', [W, H, 2], [0, H / 2, ZF], 'none', 'bounds'));

  const n = Math.max(3, Math.round(H / 520)); // sections
  const h = H / n;
  const lift = v.open * H;
  const win = v.windows;
  let windowCount = 0;
  for (let i = 0; i < n; i++) {
    const s = (i + 0.5) * h + lift; // distance of the section centre along the track (vertical, then horizontal)
    const kids = [];
    // Section body: exterior face, interior face; the joint between sections is a dark seal at the bottom edge.
    kids.push(withFaces(box(`panel${i}.body`, [W - 4, h - 2, PT], [0, 0, -PT / 2 + ZF + 0], 'ext', 'panel'), { '-z': 'int' }));
    const zf = ZF + 0.8;
    if (v.panelDesign === 'ribbed' || v.panelDesign === 'micro-ribbed') {
      const m = v.panelDesign === 'ribbed' ? 5 : 16;
      const ph = v.panelDesign === 'ribbed' ? 6 : 2.5;
      for (let r = 0; r < m; r++) kids.push(box(`panel${i}.rib${r}`, [W - 10, ph, 2.2], [0, -h / 2 + ((r + 0.5) * h) / m, zf], 'rib', 'rib'));
    } else if (v.panelDesign === 'cassette') {
      const cells = Math.max(1, Math.round(W / 850)), cw = (W - 120) / cells;
      for (let k = 0; k < cells; k++) {
        const cx = -W / 2 + 60 + (k + 0.5) * cw;
        const fw = 34, ih = h - 110;
        kids.push(box(`panel${i}.cell${k}.t`, [cw - 50, fw / 2, 2.5], [cx, ih / 2, zf], 'rib', 'rib'));
        kids.push(box(`panel${i}.cell${k}.b`, [cw - 50, fw / 2, 2.5], [cx, -ih / 2, zf], 'rib', 'rib'));
        kids.push(box(`panel${i}.cell${k}.l`, [fw / 2, ih, 2.5], [cx - (cw - 50) / 2, 0, zf], 'rib', 'rib'));
        kids.push(box(`panel${i}.cell${k}.r`, [fw / 2, ih, 2.5], [cx + (cw - 50) / 2, 0, zf], 'rib', 'rib'));
      }
    }
    // Glazed section: `row` counts sections from the top.
    if (win && n - i === win.row) {
      const gw = Math.min(520, (W - 200) / win.count - 60), gh = Math.min(h * 0.5, 220);
      for (let k = 0; k < win.count; k++) {
        const gx = -W / 2 + ((k + 0.5) / win.count) * W;
        windowCount++;
        if (win.shape === 'round') {
          const r = Math.min(gw, gh * 1.3) / 2;
          kids.push(cylinder(`panel${i}.window${k}.frame`, { radius: r + 14, height: 6, axis: 'z', segments: 32 }, [gx, 0, zf + 1], 'glassframe', 'window'));
          kids.push(cylinder(`panel${i}.window${k}`, { radius: r, height: 8, axis: 'z', segments: 32 }, [gx, 0, zf + 2], 'glass', 'glass'));
        } else {
          kids.push(box(`panel${i}.window${k}.frame`, [gw + 28, gh + 28, 6], [gx, 0, zf + 1], 'glassframe', 'window'));
          kids.push(box(`panel${i}.window${k}`, [gw, gh, 8], [gx, 0, zf + 2], 'glass', 'glass'));
          if (win.shape === 'arched') kids.push(cylinder(`panel${i}.window${k}.arch`, { radius: gw / 2, height: 8, axis: 'z', segments: 32 }, [gx, gh / 2, zf + 2], 'glass', 'glass'));
        }
      }
    }
    // Position along the track: vertical in the opening, then horizontal under the lintel (the exterior face turns up).
    if (s <= H + h / 2) c.push(group(`panel${i}`, [0, s, 0], kids));
    else c.push(group(`panel${i}`, [0, H + 40, ZF - (s - H)], kids, [-Math.PI / 2, 0, 0]));
  }
  // Seals between sections (closed door only: a lifted door shows the stack instead).
  if (v.open === 0) for (let i = 1; i < n; i++) c.push(box(`seal${i}`, [W - 4, 3, 3], [0, i * h, ZF + 0.2], 'joint', 'joint'));
  // Bottom seal and top seal.
  c.push(box('seal.bottom', [W - 4, 14, 20], [0, 7 + lift, ZF - 10], 'joint', 'joint'));

  // Wicket: a framed door cut in the leaf, hinged on the right, with a lever and a low threshold; drawn while the door is closed.
  let wicket = false;
  if (v.wicket && v.open === 0 && W >= 1900) {
    wicket = true;
    const ww = Math.min(900, W * 0.4), wh = Math.min(2000, H - 150), x0 = -W / 2 + 90, x1 = x0 + ww, f = 5;
    const z = ZF + 1.5;
    c.push(boxFromCorners('wicket.left', x0, 0, z, x0 + f, wh, z + 3, 'joint', 'wicket'));
    c.push(boxFromCorners('wicket.right', x1 - f, 0, z, x1, wh, z + 3, 'joint', 'wicket'));
    c.push(boxFromCorners('wicket.top', x0, wh - f, z, x1, wh, z + 3, 'joint', 'wicket'));
    c.push(boxFromCorners('wicket.bottom', x0 - 4, 0, z - 4, x1 + 4, 24, z + 10, 'metal', 'wicket'));
    c.push(cylinder('wicket.handle.plate', { radius: 22, height: 5, axis: 'z', segments: 20 }, [x1 - 70, 1000, z + 4], 'metal', 'handle'));
    c.push(box('wicket.handle.lever', [120, 18, 14], [x1 - 70 - 45, 1000, z + 16], 'metal', 'handle'));
    for (const hy of [260, wh / 2, wh - 260]) c.push(cylinder(`wicket.hinge${Math.round(hy)}`, { radius: 9, height: 70, axis: 'y', segments: 12 }, [x0 + 2, hy, z + 4], 'metal', 'hinge'));
  }

  return {
    type: v.type,
    materials: mats.map,
    root: group('garage-door', [0, 0, 0], c),
    meta: {
      width: W,
      height: H,
      panelCount: n,
      panelDesign: v.panelDesign,
      panelFinish: v.panelFinish,
      windowCount,
      windowShape: win?.shape ?? null,
      wicket,
      open: v.open,
    },
  };
}
