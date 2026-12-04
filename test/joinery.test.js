import test from 'node:test';
import assert from 'node:assert/strict';
import { buildWindow, buildDoor, buildRollerShutter, buildScene } from '../src/builders/index.js';
import { findAll, findWithWorld, boundsOf } from '../src/scene.js';
import { extrude } from '../src/extrude.js';
import { WINDOW_JOINERY } from '../src/profiles.js';
import { VisualError } from '../src/colors.js';

const win = (extra = {}) => ({ type: 'window/casement', width: 1200, height: 1400, leaves: [{ opening: 'casement', hinge: 'left' }], ...extra });
const dr = (extra = {}) => ({ type: 'door/entrance', width: 1000, height: 2150, ...extra });
const rs = (extra = {}) => ({ type: 'roller-shutter/external', width: 1200, height: 1500, ...extra });
const ex = (d, pred) => findAll(d, (n) => n.kind === 'extrusion' && pred(n));

/** Triangles of a whole description, as drawn (extrusions built, boxes 12, cylinders and spheres by segments). */
function triangles(d) {
  let t = 0;
  findAll(d, () => true).forEach((n) => {
    if (n.kind === 'extrusion') t += extrude(n).indices.length / 3;
    else if (n.kind === 'box') t += n.faces ? 12 : 12;
    else if (n.kind === 'cylinder') t += (n.segments ?? 32) * 4;
    else if (n.kind === 'sphere') t += 20 * 14 * 2;
  });
  return t;
}

test('window frame: four mitred members, exact outer size, 45 degree cuts', () => {
  const d = buildWindow(win({ width: 1500, height: 1300 }));
  const frame = ex(d, (n) => n.part === 'frame' && n.name.startsWith('frame.'));
  assert.deepEqual(frame.map((n) => n.name), ['frame.bottom', 'frame.right', 'frame.top', 'frame.left']);
  assert.deepEqual(frame.map((n) => n.length), [1500, 1300, 1500, 1300]);
  assert.ok(frame.every((n) => n.mitre[0] === 45 && n.mitre[1] === 45));
  assert.ok(frame.every((n) => n.material === 'frame.ext' && n.material2 === 'frame.int'), 'bi-colour split');
});

test('window material families: pvc is deeper and wider than alu; alu has the slimmer sash; wood is the heaviest', () => {
  const m = (material) => buildWindow(win({ material })).meta;
  assert.equal(m('pvc').material, 'pvc');
  assert.equal(buildWindow(win()).meta.material, 'pvc', 'default for a window is pvc');
  assert.equal(m('pvc').frameWidth, 62);
  assert.equal(m('pvc').frameDepth, 70);
  assert.ok(m('alu').frameWidth < m('pvc').frameWidth && m('pvc').frameWidth < m('wood').frameWidth);
  assert.ok(m('alu').leaves[0].sashWidth < m('pvc').leaves[0].sashWidth);
  assert.ok(WINDOW_JOINERY.alu.frameD < WINDOW_JOINERY.pvc.frameD && WINDOW_JOINERY.pvc.frameD < WINDOW_JOINERY.wood.frameD);
  assert.throws(() => buildWindow(win({ material: 'glass' })), (e) => e instanceof VisualError && /window.material must be one of/.test(e.message));
});

test('window frame depth matches the material: the frame sticks 70 mm (pvc) behind the exterior face', () => {
  for (const material of ['pvc', 'alu', 'wood']) {
    const d = buildWindow(win({ material }));
    const b = boundsOf({ root: { kind: 'group', position: [0, 0, 0], children: ex(d, (n) => n.part === 'frame' && n.name.startsWith('frame.')) } });
    assert.equal(b.max[2], 25);
    assert.equal(b.max[2] - b.min[2], WINDOW_JOINERY[material].frameD);
  }
});

test('window: the sash is a mitred ring, with an interior bead, a drip and a double-glazing unit with a spacer', () => {
  const d = buildWindow(win());
  assert.equal(ex(d, (n) => n.part === 'sash').length, 4);
  assert.equal(ex(d, (n) => n.part === 'bead').length, 4);
  assert.equal(ex(d, (n) => n.part === 'drip').length, 1);
  assert.equal(findAll(d, (n) => n.part === 'glass').length, 1);
  assert.equal(findAll(d, (n) => n.part === 'glass-inner').length, 1);
  assert.ok(findAll(d, (n) => n.part === 'spacer').length >= 4);
  assert.ok(d.materials['glass.int'].inner && d.materials['glass.int'].gloss < d.materials.glass.gloss, 'inner pane reflects less');
  assert.equal(d.materials.spacer.color, '#2b2f33');
  // The drip sticks out of the sash exterior face but stays behind the frame exterior face.
  const drip = ex(d, (n) => n.part === 'drip')[0];
  assert.equal(drip.size[2], 8, '2 mm clipped on the sash, 6 mm proud');
  assert.ok(drip.position[2] + drip.size[2] / 2 <= 25);
});

test('window: hinges are visible, 2 on a short sash and 3 on a tall one, on the hinge side; hinges:false hides them', () => {
  const short = buildWindow(win({ height: 1100 }));
  const tall = buildWindow(win({ height: 1700 }));
  assert.equal(short.meta.leaves[0].hingeCount, 2);
  assert.equal(tall.meta.leaves[0].hingeCount, 3);
  assert.equal(findAll(tall, (n) => /^hinge\d+\.\d+\.barrel$/.test(n.name)).length, 3);
  assert.equal(findAll(tall, (n) => /^hinge\d+\.\d+\.frame$/.test(n.name)).length, 3, 'one static frame plate per hinge');
  const left = findWithWorld(tall, (n) => n.name.endsWith('.barrel')).map((x) => x.world[0]);
  assert.ok(left.every((x) => x < 0), 'hinge left -> barrels on the left');
  const right = findWithWorld(buildWindow(win({ height: 1700, leaves: [{ opening: 'casement', hinge: 'right' }] })), (n) => n.name.endsWith('.barrel')).map((x) => x.world[0]);
  assert.ok(right.every((x) => x > 0));
  assert.equal(findAll(buildWindow(win({ hinges: false })), (n) => n.part === 'hinge').length, 0);
  // Fixed lights and sliding leaves have no hinges.
  assert.equal(findAll(buildWindow(win({ leaves: [{ opening: 'fixed' }] })), (n) => n.part === 'hinge').length, 0);
});

test('window handle: lever on a round rosette, white on pvc and silver on alu, colour from handle.color', () => {
  const pvc = buildWindow(win());
  const alu = buildWindow(win({ material: 'alu' }));
  assert.ok(findAll(pvc, (n) => n.name === 'handle.plate')[0].kind === 'cylinder');
  assert.ok(findAll(pvc, (n) => n.name === 'handle.grip')[0].kind === 'extrusion');
  assert.equal(pvc.materials.handle.color, '#ecebe6');
  assert.ok(!pvc.materials.handle.metal);
  assert.equal(alu.materials.handle.color, '#c4c8cc');
  assert.ok(alu.materials.handle.metal);
  const custom = buildWindow(win({ handle: { color: { ral: '9005' } } }));
  assert.equal(custom.materials.handle.color, '#0e0e10');
  assert.ok(custom.materials.handle.metal);
  assert.throws(() => buildWindow(win({ handle: { style: 'knob' } })), /window.handle.style must be one of/);
});

test('window: triangle budget stays below 50 000 even with six sashes and muntins', () => {
  const six = buildWindow(win({ width: 3600, height: 1800, muntins: { rows: 4, cols: 3 }, leaves: Array.from({ length: 6 }, () => ({ opening: 'tilt-turn', hinge: 'left' })) }));
  assert.ok(triangles(six) < 50000, `${triangles(six)} triangles`);
  assert.ok(triangles(buildWindow(win())) < 12000);
});

test('door: frame without a bottom bar, leaf ring with unequal widths (complementary mitres), per-material depth', () => {
  const d = buildDoor(dr());
  assert.deepEqual(ex(d, (n) => n.part === 'frame').map((n) => n.name), ['frame.right', 'frame.top', 'frame.left']);
  const leaf = ex(d, (n) => n.part === 'leaf' && n.name.startsWith('leaf.') && /\.(bottom|right|top|left)$/.test(n.name));
  assert.equal(leaf.length, 4);
  const bottom = leaf.find((n) => n.name === 'leaf.bottom'), right = leaf.find((n) => n.name === 'leaf.right');
  assert.ok(bottom.mitre[1] < 45 && Math.abs(bottom.mitre[1] + right.mitre[0] - 90) < 1e-9);
  assert.equal(buildDoor(dr()).meta.material, 'alu', 'default for a door is alu');
  assert.ok(buildDoor(dr({ material: 'wood' })).meta.frameDepth > buildDoor(dr({ material: 'alu' })).meta.frameDepth);
  assert.ok(ex(d, (n) => n.part === 'drip').length === 1);
});

test('door handle styles: bar (default) with stand-offs and lock, or lever; interior lever always', () => {
  const bar = buildDoor(dr());
  assert.equal(bar.meta.handleStyle, 'bar');
  assert.ok(findAll(bar, (n) => n.name === 'handle.pull')[0].kind === 'cylinder');
  assert.equal(findAll(bar, (n) => /^handle\.pull\.s\d$/.test(n.name)).length, 2);
  assert.ok(findAll(bar, (n) => n.name === 'lock.escutcheon').length === 1);
  const lever = buildDoor(dr({ handle: { style: 'lever' } }));
  assert.equal(lever.meta.handleStyle, 'lever');
  assert.equal(findAll(lever, (n) => n.name === 'handle.pull').length, 0);
  assert.ok(findAll(lever, (n) => n.name.startsWith('handle.lever.')).length >= 4);
  assert.ok(findAll(lever, (n) => n.name === 'handle.grip').length === 1, 'interior lever');
  // The lever points towards the hinge: hinge left -> grip centre left of the rosette.
  const g = findWithWorld(lever, (n) => n.name === 'handle.lever.grip')[0].world[0];
  const p = findWithWorld(lever, (n) => n.name === 'handle.lever.plate')[0].world[0];
  assert.ok(g < p);
});

test('door hinges: 3 on a normal door, 4 on a tall one, on the swing side, hinges:false hides them', () => {
  assert.equal(buildDoor(dr()).meta.hingeCount, 3);
  assert.equal(buildDoor(dr({ height: 2400 })).meta.hingeCount, 4);
  assert.equal(buildDoor(dr({ hinges: false })).meta.hingeCount, 0);
  const inward = findWithWorld(buildDoor(dr({ opening: 'inward' })), (n) => n.name === 'hinge0.barrel')[0].world[2];
  const outward = findWithWorld(buildDoor(dr({ opening: 'outward' })), (n) => n.name === 'hinge0.barrel')[0].world[2];
  assert.ok(inward < 0 && outward > 0, 'interior side for an inward door, exterior side for an outward one');
});

test('door glazed styles: double-glazing unit with a spacer, rib outside and bead inside', () => {
  const d = buildDoor(dr({ panel: 'glazed-strip' }));
  assert.equal(findAll(d, (n) => n.part === 'glass').length, 1);
  assert.equal(findAll(d, (n) => n.part === 'glass-inner').length, 1);
  assert.equal(ex(d, (n) => n.part === 'bead').length, 8);
  assert.equal(ex(buildDoor(dr({ panel: 'plain' })), (n) => n.part === 'bead').length, 0);
  assert.ok(triangles(d) < 20000);
});

test('shutter slats are identical sections: the description shares one array', () => {
  const slats = ex(buildRollerShutter(rs()), (n) => n.part === 'slat');
  assert.ok(slats.every((s) => s.section === slats[0].section));
});

test('context: reveal faces use a darker material, halo and contact decals exist', () => {
  const ctx = buildScene({ visual: win({ width: 1000, height: 1200, sill: 800 }) }).products.at(-1).description;
  const wall = findAll(ctx, (n) => n.kind === 'slab')[0];
  assert.equal(wall.material2, 'reveal');
  assert.deepEqual(wall.hole, [-500, 800, 500, 2000], 'the hole is the opening');
  assert.equal(findAll(ctx, (n) => n.name.startsWith('wall.') && n.kind === 'box').length, 0, 'no seamed pieces any more');
  assert.notEqual(ctx.materials.reveal.color, ctx.materials.wall.color);
  const decals = findAll(ctx, (n) => n.kind === 'decal');
  assert.ok(decals.some((n) => n.name === 'wall.halo' && n.hole));
  assert.ok(decals.some((n) => n.name === 'wall.contact' && n.axis === 'y'));
  assert.ok(ctx.materials.ao.opacity > 0);
  // Decals do not enter the bounds.
  const b = boundsOf(ctx);
  assert.ok(b.max[2] < 600);
  // The pergola terrace has contact shadows at the feet of the posts.
  const terrace = buildScene({ visual: { type: 'pergola/x', width: 3000, depth: 3000, height: 2400, posts: 4 } }).products.at(-1).description;
  assert.equal(findAll(terrace, (n) => n.kind === 'decal').length, 4);
});
