// Window builder: visual -> scene-graph description (no three.js involved).
//
// Layout (mm, exterior frame, x right / y up / z outwards):
//   frame   : four mitred extrusions of the frame profile (material family: pvc | alu | wood, see profiles.js),
//             outer rect [-W/2, W/2] x [0, H], depth z in [FZ0, FZ1] (FZ1 = 25, the exterior face)
//   leaves  : side by side in the frame opening, separated by a 40 mm mullion
//             (sliding leaves overlap on two tracks instead); each is a mitred sash ring + interior glazing bead
//   glazing : double-glazing look: two thin panes with a dark spacer bar visible at the edge
//   gasket  : dark band in the joint between frame and sash
//   hardware: lever handle on the interior face opposite to the hinge, visible hinges (2 or 3) on the hinge
//             side, weather drip on the bottom rail, sill (bavette) under the frame

import { NORMALIZED } from '../normalize.js';
import { normalizeWindow } from '../families/window.js';
import { MaterialSet, box, bicolorBar, extrusion, group, ring } from '../scene.js';
import { WINDOW_JOINERY, beadSection, frameRing, frameSection, mullionSection, sashSection, sillSection } from '../profiles.js';
import { hinge, hingeHeights, weatherDrip, windowHandle } from '../hardware.js';

const FZ1 = 25; // exterior face of the frame
const MULLION = 40;
const SLIDE_OVERLAP = 70;
const GAP = 1.5; // joint between sash and frame (a dark gasket fills it)
const MAX_TURN = (75 * Math.PI) / 180;
const MAX_TILT = (15 * Math.PI) / 180;

/** Glass materials shared by windows and doors: outer pane, inner pane (a little less reflective), spacer and gasket. */
export function addGlass(mats, glazing) {
  const tint = glazing.tint ?? { hex: glazing.frosted ? '#f2f6f8' : '#b9d3e0', finish: 'gloss' };
  mats.add('glass', tint, { role: 'glass', gloss: glazing.gloss, frosted: glazing.frosted });
  mats.add('glass.int', tint, { role: 'glass', inner: true, gloss: glazing.gloss * 0.6, frosted: glazing.frosted });
  mats.add('spacer', { hex: '#2b2f33', finish: 'satin' }, { metal: true });
  mats.add('gasket', { hex: '#1c1f22', finish: 'matt' });
}

/**
 * Double-glazing unit: two 4 mm panes `t` apart centred on plane `gz`, and the dark spacer frame, visible only
 * where the unit shows through the opening `open` ({x0,y0,x1,y1}); the panes extend 12 mm behind the sash.
 */
export function glazingUnit(name, open, gz, t) {
  const o = { x0: open.x0 - 12, y0: open.y0 - 12, x1: open.x1 + 12, y1: open.y1 + 12 };
  const w = o.x1 - o.x0, h = o.y1 - o.y0;
  const cx = (o.x0 + o.x1) / 2, cy = (o.y0 + o.y1) / 2;
  const hole = { x0: open.x0 + 9, y0: open.y0 + 9, x1: open.x1 - 9, y1: open.y1 - 9 };
  return [
    box(`${name}.glass`, [w, h, 4], [cx, cy, gz + t / 2 - 2], 'glass', 'glass'),
    box(`${name}.glass2`, [w, h, 4], [cx, cy, gz - t / 2 + 2], 'glass.int', 'glass-inner'),
    ...ring(`${name}.spacer`, o, hole, gz - t / 2 + 4.4, gz + t / 2 - 4.4, 'spacer', 'spacer', 'spacer'),
  ];
}

export function buildWindow(input) {
  const v = input[NORMALIZED] ? input : normalizeWindow(input); // accept pre-normalised
  const { width: W, height: H } = v;
  const J = WINDOW_JOINERY[v.material];
  const FW = J.frameW;
  const FZ0 = FZ1 - J.frameD; // interior face of the frame
  const ZC = (FZ0 + FZ1) / 2; // mid plane (the bi-colour split)
  const mats = new MaterialSet();
  mats.add('frame.ext', v.exterior);
  mats.add('frame.int', v.interior);
  mats.add('handle', v.handle.color, v.handle.metal ? { metal: true } : {});
  mats.add('hinge', v.handle.color, v.handle.metal ? { metal: true } : {});
  mats.add('sill', { hex: '#a8acaf', finish: 'satin' }, { metal: true });
  mats.add('drip', { hex: '#b4b8bc', finish: 'satin' }, { metal: true });
  addGlass(mats, v.glazing);

  const children = [];
  const iw = W - 2 * FW; // opening width
  const ih = H - 2 * FW; // opening height

  // Outer frame: four mitred members.
  const frameRect = { x0: -W / 2, y0: 0, x1: W / 2, y1: H };
  children.push(
    ...frameRing('frame', frameRect, { bottom: FW, right: FW, top: FW, left: FW }, (w) => frameSection(J, w, FZ0, FZ1), { ext: 'frame.ext', int: 'frame.int', zSplit: ZC, part: 'frame' }),
  );
  // Exterior sill (bavette) under the window: sloped top with a drip nose, 50 mm wider than the frame on each side.
  const sillW = W + 100;
  children.push(extrusion('sill', { from: [-sillW / 2, -31, 0], axis: [1, 0, 0], inward: [0, 1, 0], length: sillW, section: sillSection(FZ0, FZ1 + 30) }, 'sill', 'sill'));

  // Leaf layout.
  const n = v.leaves.length;
  const sliding = v.leaves.some((l) => l.opening === 'sliding');
  const lw = sliding ? (iw + (n - 1) * SLIDE_OVERLAP) / n : (iw - (n - 1) * MULLION) / n;
  const meta = [];
  const D = J.frameD;
  v.leaves.forEach((leaf, i) => {
    const x0 = -iw / 2 + i * (sliding ? lw - SLIDE_OVERLAP : lw + MULLION); // left edge of the leaf cell
    const cx = x0 + lw / 2;
    const cy = H / 2;
    const operable = leaf.opening !== 'fixed';
    const sw = Math.min(operable ? J.sashW : J.fixedW, lw * 0.3); // sash profile width
    const gap = sliding ? 0 : GAP;
    const lwEff = lw - 2 * gap;
    const lhEff = ih - 2 * gap;
    // Sash depth: sliding leaves sit on alternating tracks; a fixed light is shallower (glazing bead only).
    let sz0 = FZ0 + J.recess, sz1 = FZ1 - J.recess;
    if (sliding) {
      const track = i % 2 === 0 ? 8 : -26;
      sz0 = track - 17 + ZC;
      sz1 = track + 17 + ZC;
    } else if (!operable) {
      sz0 = FZ0 + 0.18 * D;
      sz1 = FZ1 - 0.27 * D;
    }
    const gz = (sz0 + sz1) / 2;
    const gt = Math.min(J.glassT, sz1 - sz0 - 14); // glass unit thickness

    // Leaf body in local coordinates centred on the leaf (z stays absolute).
    const body = [];
    const sashRect = { x0: -lwEff / 2, y0: -lhEff / 2, x1: lwEff / 2, y1: lhEff / 2 };
    const open = { x0: sashRect.x0 + sw, y0: sashRect.y0 + sw, x1: sashRect.x1 - sw, y1: sashRect.y1 - sw };
    const widths = { bottom: sw, right: sw, top: sw, left: sw };
    body.push(...frameRing(`leaf${i}.sash`, sashRect, widths, (w) => sashSection(J, w, sz0, sz1, gz, gt), { ext: 'frame.ext', int: 'frame.int', zSplit: gz, part: 'sash' }));
    body.push(...frameRing(`leaf${i}.bead`, sashRect, widths, (w) => beadSection(J, w, sz0, gz, gt), { ext: 'frame.int', part: 'bead' }));
    body.push(...glazingUnit(`leaf${i}`, open, gz, gt));
    if (!sliding) body.push(weatherDrip(`leaf${i}.drip`, sashRect.x0 + 4, sashRect.x1 - 4, sashRect.y0, sz1));

    if (v.muntins) {
      const { rows, cols } = v.muntins;
      const hw = lwEff - 2 * sw;
      const hh = lhEff - 2 * sw;
      for (let r = 1; r < rows; r++) {
        const y = -hh / 2 + (hh * r) / rows;
        body.push(...bicolorBar(`leaf${i}.muntin.h${r}`, -hw / 2, y - 11, hw / 2, y + 11, gz - 8, gz + 8, 'frame.ext', 'frame.int', 'muntin'));
      }
      for (let c = 1; c < cols; c++) {
        const x = -hw / 2 + (hw * c) / cols;
        body.push(...bicolorBar(`leaf${i}.muntin.v${c}`, x - 11, -hh / 2, x + 11, hh / 2, gz - 8, gz + 8, 'frame.ext', 'frame.int', 'muntin'));
      }
    }

    // Handle on the stile opposite to the hinge (sliding: on the leaf's meeting side).
    let handleY = null;
    if (operable) {
      const freeSign = leaf.hinge === 'left' ? 1 : -1; // free edge is on the opposite side of the hinge
      const hx = freeSign * (lwEff / 2 - sw / 2);
      const ly = Math.max(-lhEff / 2 + 130, Math.min(lhEff / 2 - sw, v.handle.height - cy)); // local y of the spindle, kept on the sash
      handleY = ly + cy;
      body.push(...windowHandle(hx, ly, sz0, 'handle'));
    }

    // Pivot and rotation for the open state.
    let pivot = [cx, cy, ZC];
    let rotation = [0, 0, 0];
    let slide = 0;
    const hingeX = leaf.hinge === 'left' ? cx - lwEff / 2 : cx + lwEff / 2;
    const side = leaf.hinge === 'left' ? 1 : -1; // the leaf extends towards +x from a left hinge
    if (leaf.opening === 'sliding') {
      slide = (leaf.hinge === 'left' ? -1 : 1) * leaf.open * (lw - SLIDE_OVERLAP);
    } else if (operable && leaf.open > 0) {
      const tiltOnly = leaf.opening === 'tilt' || (leaf.opening === 'tilt-turn' && leaf.mode === 'tilt');
      if (tiltOnly) {
        // Rotate around the bottom edge: top moves inwards (-z).
        pivot = [cx, cy - lhEff / 2, ZC];
        rotation = [-leaf.open * MAX_TILT, 0, 0];
      } else {
        // Rotate around the hinge edge, swinging inwards (-z).
        pivot = [hingeX, cy, ZC];
        const s = Math.sign(cx - hingeX); // +1 if the leaf extends to +x from its hinge
        rotation = [0, s * leaf.open * MAX_TURN, 0];
      }
    }

    // Visible hinges (interior side) on turning leaves: plate on the frame (static), barrel + plate on the sash.
    let hingeCount = 0;
    if (v.hinges && operable && leaf.opening !== 'sliding' && leaf.opening !== 'tilt') {
      const ys = hingeHeights(lhEff, 150);
      hingeCount = ys.length;
      ys.forEach((ly, k) => {
        body.push(...hinge(`${i}.${k}`, -side * lwEff / 2, ly, side, FZ0, sz0, -1, 'window').leaf);
        children.push(...hinge(`${i}.${k}`, hingeX, cy + ly, side, FZ0, sz0, -1, 'window').frame);
      });
    }
    // Gasket: dark band in the joint between the frame and the sash (static, stays when the sash opens).
    if (!sliding) {
      const cell = { x0, y0: FW, x1: x0 + lw, y1: H - FW };
      const outer = { x0: cell.x0 - 1, y0: cell.y0 - 1, x1: cell.x1 + 1, y1: cell.y1 + 1 };
      const hole = { x0: cell.x0 + GAP + 0.5, y0: cell.y0 + GAP + 0.5, x1: cell.x1 - GAP - 0.5, y1: cell.y1 - GAP - 0.5 };
      children.push(...ring(`leaf${i}.gasket`, outer, hole, sz0 + 8, sz1 - 10, 'gasket', 'gasket', 'gasket'));
    }

    const bodyOffset = [cx - pivot[0] + slide, cy - pivot[1], -pivot[2]]; // body z coordinates are absolute
    children.push(group(`leaf${i}`, [pivot[0], pivot[1], pivot[2]], [group(`leaf${i}.body`, bodyOffset, body)], rotation));
    meta.push({ index: i, opening: leaf.opening, hinge: operable && leaf.opening !== 'sliding' ? leaf.hinge : leaf.opening === 'sliding' ? leaf.hinge : null, hingeX: operable && leaf.opening !== 'sliding' ? hingeX : null, open: leaf.open, width: lw, handleY, mode: leaf.mode, hingeCount, sashWidth: sw });
  });

  // Mullion posts between leaves (not for sliding): vertical members between the frame bars.
  if (!sliding) {
    for (let i = 1; i < n; i++) {
      const x = -iw / 2 + i * lw + (i - 0.5) * MULLION;
      const z0 = FZ0 + J.recess, z1 = FZ1 - J.recess;
      children.push(extrusion(`mullion${i}`, { from: [x - MULLION / 2, FW, 0], axis: [0, 1, 0], inward: [1, 0, 0], length: ih, section: mullionSection(J, MULLION, z0, z1), split: (z0 + z1) / 2 }, 'frame.ext', 'frame', 'frame.int'));
    }
  }

  return {
    type: v.type,
    materials: mats.map,
    root: group('window', [0, 0, 0], children),
    meta: { width: W, height: H, leafCount: n, leaves: meta, frameWidth: FW, frameDepth: J.frameD, material: v.material, handleHeight: v.handle.height, handleStyle: v.handle.style, hinges: v.hinges, muntins: v.muntins },
  };
}
