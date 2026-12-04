// Entrance door builder: frame + one leaf with a generic panel style.
//
// Local frame: origin at the bottom centre of the door on the floor; the frame
// is flush with the wall plane (exterior face at z = 25).
// `hinge` and the swing are given as seen from the exterior (see VISUAL-FIELDS.md).
//
// The frame (three mitred members, no bottom bar) and the leaf ring (stiles + rails, unequal widths, so the
// mitres are not 45 degrees) are extrusions of profiles of the chosen material family (see profiles.js).
// The infill panel sits 5 mm below the exterior face of the ring; glazed styles get a double-glazing unit with a
// raised rib outside and a bead inside. Hardware: bar (default) or lever handle, lock rosette, 3-4 hinges, drip.

import { NORMALIZED } from '../normalize.js';
import { normalizeDoor } from '../families/door.js';
import { shade } from '../colors.js';
import { MaterialSet, box, bicolorBar, group, ring } from '../scene.js';
import { DOOR_JOINERY, doorBeadSection, frameRing, frameSection, leafSection, ribSection } from '../profiles.js';
import { bar, doorBar, doorLever, hinge, hingeHeights, weatherDrip } from '../hardware.js';
import { addGlass, glazingUnit } from './window.js';

const FZ1 = 25;
const LZ1 = 20; // leaf exterior face
const SILL_H = 22; // threshold height
const MAX_SWING = (85 * Math.PI) / 180;

export function buildDoor(input) {
  const v = input[NORMALIZED] ? input : normalizeDoor(input);
  const { width: W, height: H } = v;
  const J = DOOR_JOINERY[v.material];
  const FW = J.frameW;
  const FZ0 = FZ1 - J.frameD;
  const LZ0 = LZ1 - J.leafD; // leaf interior face
  const LZC = (LZ0 + LZ1) / 2;
  const mats = new MaterialSet();
  mats.add('frame.ext', v.exterior);
  mats.add('frame.int', v.interior);
  mats.add('groove', { hex: shade(v.exterior.hex, 0.55), finish: 'matt' });
  mats.add('handle', v.handle.color, v.handle.metal ? { metal: true } : {});
  mats.add('hinge', v.handle.color, v.handle.metal ? { metal: true } : {});
  mats.add('drip', { hex: '#b4b8bc', finish: 'satin' }, { metal: true });
  mats.add('threshold', { hex: '#9fa4a8', finish: 'satin' }, { metal: true });
  addGlass(mats, v.glazing);
  const children = [];

  // Frame: left, right and top members (mitred at the top corners, square at the floor) + threshold.
  const iw = W - 2 * FW;
  const ih = H - FW - SILL_H;
  children.push(
    ...frameRing('frame', { x0: -W / 2, y0: 0, x1: W / 2, y1: H }, { bottom: FW, right: FW, top: FW, left: FW }, (w) => frameSection(J, w, FZ0, FZ1), { ext: 'frame.ext', int: 'frame.int', zSplit: (FZ0 + FZ1) / 2, part: 'frame', omit: ['bottom'] }),
    bar('threshold', 'x', [0, SILL_H / 2, FZ1 - 35], iw, SILL_H, 100, 3, 'threshold', 'threshold'),
  );

  // Leaf (local coordinates centred on the leaf).
  const gap = 3;
  const lw = iw - 2 * gap;
  const lh = ih - 2 * gap;
  const cy = SILL_H + gap + lh / 2;
  const body = [];
  const outer = { x0: -lw / 2, y0: -lh / 2, x1: lw / 2, y1: lh / 2 };
  const widths = { bottom: J.bottom, right: J.stile, top: J.top, left: J.stile };
  body.push(...frameRing('leaf', outer, widths, (w) => leafSection(J, w, LZ0, LZ1), { ext: 'frame.ext', int: 'frame.int', zSplit: LZC, part: 'leaf' }));
  // Infill panel inside the ring (3 mm under the ring so no gap shows), 5 mm below its exterior face.
  const inner = { x0: outer.x0 + J.stile - 3, y0: outer.y0 + J.bottom - 3, x1: outer.x1 - J.stile + 3, y1: outer.y1 - J.top + 3 };
  const zi1 = LZ1 - 5;
  let hole = null; // glazed opening, local coordinates
  const clampHole = (h) => ({ x0: Math.max(h.x0, inner.x0 + 20), x1: Math.min(h.x1, inner.x1 - 20), y0: Math.max(h.y0, inner.y0 + 20), y1: Math.min(h.y1, inner.y1 - 20) });
  if (v.panel === 'glazed-strip') hole = clampHole({ x0: -75, x1: 75, y0: -lh / 2 + lh * 0.3, y1: lh / 2 - 130 });
  if (v.panel === 'glazed-half') hole = clampHole({ x0: -lw / 2 + 140, x1: lw / 2 - 140, y0: lh * 0.04, y1: lh / 2 - 140 });
  if (hole) {
    body.push(...ring('leaf.infill', inner, hole, LZ0, zi1, 'frame.ext', 'frame.int', 'leaf'));
    // Double-glazing unit in the opening, recessed 6 mm behind the infill face.
    const gt = Math.min(J.glassT, 28);
    const gz = zi1 - 6 - gt / 2;
    body.push(...glazingUnit('leaf', hole, gz, gt));
    const ringRect = (m) => ({ x0: hole.x0 - m, y0: hole.y0 - m, x1: hole.x1 + m, y1: hole.y1 + m });
    // Rib outside the opening (exterior), chunky bead inside (between the leaf face and the glass).
    body.push(...frameRing('leaf.rib', ringRect(22), { bottom: 22, right: 22, top: 22, left: 22 }, () => ribSection(zi1 - 0.5, 4.5), { ext: 'frame.ext', part: 'bead' }));
    body.push(...frameRing('leaf.bead', ringRect(14), { bottom: 14, right: 14, top: 14, left: 14 }, (w) => doorBeadSection(w, LZ0 + 2.5, gz - gt / 2 - 0.4), { ext: 'frame.int', part: 'bead' }));
  } else {
    body.push(...bicolorBar('leaf.infill', inner.x0, inner.y0, inner.x1, inner.y1, LZ0, zi1, 'frame.ext', 'frame.int', 'leaf'));
  }
  if (v.panel === 'grooves') {
    // Vertical grooves on the exterior face of the infill.
    const n = Math.max(2, Math.round(lw / 170)) - 1;
    for (let i = 1; i <= n; i++) {
      const x = -lw / 2 + (lw * i) / (n + 1);
      body.push(box(`groove${i}`, [7, lh - 360, 3], [x, 0, zi1 + 0.4], 'groove', 'groove'));
    }
  }
  body.push(weatherDrip('leaf.drip', outer.x0 + 4, outer.x1 - 4, outer.y0, LZ1));

  // Handles on the free side (opposite to the hinge).
  const freeSign = v.hinge === 'left' ? 1 : -1;
  const hx = freeSign * (lw / 2 - J.stile / 2);
  const ly = Math.max(-lh / 2 + 300, Math.min(lh / 2 - 200, v.handle.height - cy));
  if (v.handle.style === 'bar') body.push(...doorBar(hx, ly, LZ1, 'handle'));
  else body.push(...doorLever(hx, ly, LZ1, 1, -freeSign, 'handle', 'handle.lever'));
  body.push(...doorLever(hx, ly, LZ0, -1, -freeSign, 'handle', 'handle')); // interior lever, pointing towards the hinge

  // Pivot at the hinge edge. Inward swings towards -z, outward towards +z.
  // Hinge left => the leaf extends towards +x from its axis => rotation about y is positive for inward.
  const hingeX = v.hinge === 'left' ? -lw / 2 : lw / 2;
  const side = v.hinge === 'left' ? 1 : -1;
  const dir = v.opening === 'inward' ? 1 : -1;
  const rotY = dir * freeSign * v.open * MAX_SWING;

  // Visible hinges on the swing side: interior for an inward door, exterior for an outward one.
  const hys = v.hinges ? hingeHeights(lh, 260) : [];
  const f = v.opening === 'inward' ? -1 : 1;
  hys.forEach((hy, k) => {
    const h = hinge(k, hingeX, hy, side, f < 0 ? FZ0 : FZ1 - J.lip, f < 0 ? LZ0 : LZ1, f, 'door');
    body.push(...h.leaf);
    children.push(...hinge(k, hingeX, cy + hy, side, f < 0 ? FZ0 : FZ1 - J.lip, f < 0 ? LZ0 : LZ1, f, 'door').frame);
  });
  children.push(group('leaf', [hingeX, cy, LZC], [group('leaf.body', [-hingeX, 0, -LZC], body)], [0, rotY, 0]));

  return {
    type: v.type,
    materials: mats.map,
    root: group('door', [0, 0, 0], children),
    meta: {
      width: W,
      height: H,
      hinge: v.hinge,
      hingeX,
      opening: v.opening,
      open: v.open,
      swing: rotY,
      panel: v.panel,
      panelRequested: v.panelRequested,
      glazed: !!hole,
      handleHeight: v.handle.height,
      handleStyle: v.handle.style,
      material: v.material,
      hingeCount: hys.length,
      frameWidth: FW,
      frameDepth: J.frameD,
    },
  };
}
