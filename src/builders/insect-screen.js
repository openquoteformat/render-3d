// Insect screen builder: an aluminium frame with a fine, semi-transparent mesh in the reveal of a window.
//   fixed    a frame (hinged when `hinge` is given: `open` swings it outwards, up to 100 degrees)
//   pleated  mesh folded in a zigzag between a hinge profile and a handle profile; `open` gathers it towards the hinge side
//   roller   mesh hanging from a top cassette; `open` rolls it up
//
// Frame: the opening [-W/2, W/2] x [0, H]; the wall front plane is z = 0 and the screen stands 20 mm behind it, in the reveal.

import { NORMALIZED } from '../normalize.js';
import { normalizeInsectScreen } from '../families/insect-screen.js';
import { MaterialSet, box, cylinder, group } from '../scene.js';

const Z = -20; // centre plane of the frame
const FD = 24; // frame depth
const FW = 26; // frame width
const MESH = { standard: { opacity: 0.4, cell: 5 }, fine: { opacity: 0.5, cell: 3.5 }, pollen: { opacity: 0.62, cell: 3 }, pet: { opacity: 0.5, cell: 9 } };

export function buildInsectScreen(input) {
  const v = input[NORMALIZED] ? input : normalizeInsectScreen(input);
  const { width: W, height: H } = v;
  const mats = new MaterialSet();
  mats.add('frame', v.frame);
  const m = MESH[v.meshKind];
  mats.add('mesh', v.mesh, { opacity: m.opacity, weave: { cell: m.cell, w: W, h: H } });
  mats.add('hardware', { hex: '#9aa0a4', finish: 'satin' }, { metal: true, rough: 0.4 });
  mats.add('dark', { hex: '#222427', finish: 'matt' });
  mats.add('none', { hex: '#000000', finish: 'matt' }, { invisible: true });
  const c = [box('bounds', [W, H, 2], [0, H / 2, Z], 'none', 'bounds')];
  let swing = 0;

  const hingeSide = v.hinge ?? 'left';
  const hs = hingeSide === 'left' ? -1 : 1; // world side of the hinge
  if (v.kind === 'fixed') {
    // Frame: four members, mesh between them, a small turn latch on the free side; hinged when a hinge side is given.
    const kids = [];
    const px = v.hinge ? -hs * (W / 2) : 0; // local x origin: the hinge edge when hinged, else the centre (so the group stays put)
    const lx = (x) => x - (v.hinge ? hs * W / 2 : 0); // world x -> local x
    kids.push(box('frame.top', [W, FW, FD], [lx(0), H - FW / 2, 0], 'frame', 'frame'));
    kids.push(box('frame.bottom', [W, FW, FD], [lx(0), FW / 2, 0], 'frame', 'frame'));
    kids.push(box('frame.left', [FW, H - 2 * FW, FD], [lx(-W / 2 + FW / 2), H / 2, 0], 'frame', 'frame'));
    kids.push(box('frame.right', [FW, H - 2 * FW, FD], [lx(W / 2 - FW / 2), H / 2, 0], 'frame', 'frame'));
    kids.push(box('mesh', [W - 2 * FW + 4, H - 2 * FW + 4, 1.5], [lx(0), H / 2, -2], 'mesh', 'mesh'));
    if (v.meshKind === 'pet') {
      // Pet mesh: a stronger grille of thin bars, 110 mm pitch.
      const nx = Math.max(2, Math.round((W - 2 * FW) / 110)), ny = Math.max(2, Math.round((H - 2 * FW) / 110));
      for (let i = 1; i < nx; i++) kids.push(box(`grille.v${i}`, [2.5, H - 2 * FW, 2.5], [lx(-W / 2 + FW + (i * (W - 2 * FW)) / nx), H / 2, 0.5], 'hardware', 'grille'));
      for (let i = 1; i < ny; i++) kids.push(box(`grille.h${i}`, [W - 2 * FW, 2.5, 2.5], [lx(0), FW + (i * (H - 2 * FW)) / ny, 0.5], 'hardware', 'grille'));
    }
    const fx = v.hinge ? lx(hs * -1 * (W / 2 - FW / 2)) : lx(W / 2 - FW / 2); // the free side
    kids.push(box('latch', [14, 36, 8], [fx, H * 0.5, FD / 2 + 3], 'dark', 'latch'));
    if (v.hinge) {
      for (const y of [H * 0.15, H * 0.85]) kids.push(cylinder(`hinge${Math.round(y)}`, { radius: 6, height: 60, axis: 'y', segments: 10 }, [lx(hs * (W / 2 - 4)), y, FD / 2 + 3], 'hardware', 'hinge'));
      swing = v.open * ((100 * Math.PI) / 180);
    }
    // Hinge on the left: the frame extends +x from its pivot: rotate by -swing (outwards, +z); on the right: +swing.
    c.push(group('screen', [v.hinge ? hs * (W / 2) : 0, 0, Z], kids, [0, v.hinge ? (hs < 0 ? -swing : swing) : 0, 0]));
    void px;
  } else if (v.kind === 'pleated') {
    const span = W - 2 * 34, pw = 26;
    const np = Math.ceil(span / (pw * 0.97));
    const cur = span * (1 - 0.86 * v.open); // width taken by the gathered mesh
    const cosf = Math.min(1, cur / (np * pw));
    const phi = Math.acos(cosf);
    const x0 = hs * (W / 2 - 34); // inner edge of the hinge profile
    const dirx = -hs; // the mesh runs from the hinge side towards the free side
    const hh = H - 2 * 30;
    c.push(box('rail.top', [W, 30, 34], [0, H - 15, Z], 'frame', 'frame'));
    c.push(box('rail.bottom', [W, 30, 34], [0, 15, Z], 'frame', 'frame'));
    c.push(box('profile.hinge', [34, hh, 34], [hs * (W / 2 - 17), H / 2, Z], 'frame', 'frame'));
    // The handle profile moves with the gathered mesh.
    const xh = x0 + dirx * cur;
    c.push(box('profile.handle', [38, hh, 38], [xh + dirx * 19, H / 2, Z], 'frame', 'frame'));
    c.push(box('handle.grip', [10, 220, 14], [xh + dirx * 19, H / 2, Z + 26], 'hardware', 'handle'));
    for (let i = 0; i < np; i++) {
      const xc = x0 + dirx * ((i + 0.5) * (cur / np));
      c.push(group(`pleat${i}`, [xc, H / 2, Z], [box(`pleat${i}.sheet`, [pw, hh, 1.2], [0, 0, 0], 'mesh', 'mesh')], [0, i % 2 ? phi : -phi, 0]));
    }
    c.push(...[]);
  } else {
    // Roller: a top cassette, the mesh hangs down to a bottom bar; `open` rolls it up.
    const len = (H - 70) * (1 - 0.92 * v.open);
    c.push(box('cassette', [W, 70, 60], [0, H - 35, Z], 'frame', 'frame'));
    for (const s of [-1, 1]) c.push(box(`guide${s}`, [FW, H - 70, FD], [s * (W / 2 - FW / 2), (H - 70) / 2, Z], 'frame', 'frame'));
    c.push(box('mesh', [W - 2 * FW + 4, len, 1.5], [0, H - 70 - len / 2, Z - 2], 'mesh', 'mesh'));
    c.push(box('bottom.bar', [W - 2 * FW, 26, 30], [0, H - 70 - len - 13, Z], 'frame', 'frame'));
  }

  return {
    type: v.type,
    materials: mats.map,
    root: group('insect-screen', [0, 0, 0], c),
    meta: {
      width: W,
      height: H,
      kind: v.kind,
      meshKind: v.meshKind,
      hinge: v.kind === 'roller' ? null : v.hinge ?? (v.kind === 'pleated' ? 'left' : null),
      open: v.open,
    },
  };
}
