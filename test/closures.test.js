// Closures of a pergola (zip screens, sliding and fixed walls) on any of its four sides.
import test from 'node:test';
import assert from 'node:assert/strict';
import { buildScene, buildSlidingWall } from '../src/builders/index.js';
import { boundsOf, findAll, group, box } from '../src/scene.js';
import { planClosures, faceSpan } from '../src/closures.js';
import { normalizeVisual } from '../src/builders/index.js';
import { readFileSync } from 'node:fs';

const W = 4000, D = 3000, H = 2500;
const FACES = { L1: { face: 'left' }, L2: { face: 'right' }, W1: { face: 'front' }, W2: { face: 'back' } };
const pergola = (e = {}) => ({ type: 'pergola/bioclimatic', width: W, depth: D, height: H, posts: 4, sides: FACES, ...e });
const zip = (side, e = {}) => ({ type: 'screen/zip', mounting: 'beam', placement: { side, anchor: 'center' }, ...e });
const scene = (visual, ...insts) => buildScene({ visual, components: insts.map((v, i) => ({ id: `c${i}`, instances: [{ visual: v }] })) }, { context: false });
const placed = (s) => s.products.filter((p) => p.description.meta?.placed);
/** World bounds of a product of the scene. */
const world = (p) => {
  const b = boundsOf(p.description);
  return { min: b.min.map((v, i) => v + p.offset[i]), max: b.max.map((v, i) => v + p.offset[i]) };
};
const near = (a, b, tol = 1) => assert.ok(Math.abs(a - b) <= tol, `${a} is not within ${tol} of ${b}`);

test('a zip screen stands on the face named by its side, between the posts, turned to look outwards', () => {
  const expect = {
    L1: { face: 'left', x: [-W / 2, -W / 2 + 140], z: [-(D / 2 - 120), D / 2 - 120], width: D - 240 },
    L2: { face: 'right', x: [W / 2 - 140, W / 2], z: [-(D / 2 - 120), D / 2 - 120], width: D - 240 },
    W1: { face: 'front', x: [-(W / 2 - 120), W / 2 - 120], z: [D / 2 - 140, D / 2], width: W - 240 },
    W2: { face: 'back', x: [-(W / 2 - 120), W / 2 - 120], z: [-D / 2, -D / 2 + 140], width: W - 240 },
  };
  for (const [side, e] of Object.entries(expect)) {
    const [p] = placed(scene(pergola(), zip(side)));
    assert.equal(p.description.meta.placed.face, e.face, side);
    assert.equal(p.description.meta.placed.sideKnown, true);
    assert.equal(p.description.meta.width, e.width, `${side} width`);
    assert.equal(p.description.meta.height, H - 190, 'under the beam');
    const b = world(p);
    // The drawing lies inside the face: its extent along the face is the clear span, across it within the beam depth.
    near(b.min[0], e.x[0], 80); near(b.max[0], e.x[1], 80);
    near(b.min[2], e.z[0], 80); near(b.max[2], e.z[1], 80);
    assert.ok(b.min[1] >= -1 && b.max[1] <= H - 190 + 1, 'between the floor and the beam');
  }
});

test('each face turns the closure about y: front 0, back 180, right +90, left -90 degrees', () => {
  const turn = (side) => { const [p] = placed(scene(pergola(), zip(side))); return p.description.root.rotation?.[1] ?? 0; };
  assert.equal(turn('W1'), 0);
  assert.equal(turn('W2'), Math.PI);
  assert.equal(turn('L2'), Math.PI / 2);
  assert.equal(turn('L1'), -Math.PI / 2);
  const [l] = placed(scene(pergola(), zip('L1')));
  assert.equal(l.offset[0], -W / 2 + 70, 'at the middle of the left beam');
  assert.equal(l.offset[2], 0, 'centred along the face');
});

test('the size asked by the tariff is fitted: width to the clear span, height under the beam', () => {
  const [p] = placed(scene(pergola(), zip('L1', { width: D, height: H }))); // as converted: the whole side, the whole height
  assert.equal(p.description.meta.placed.requestedWidth, D);
  assert.equal(p.description.meta.placed.width, D - 240);
  assert.equal(p.description.meta.placed.requestedHeight, H);
  assert.equal(p.description.meta.placed.height, H - 190);
  // A narrower, shorter screen keeps its size: centred, hung from the beam.
  const [q] = placed(scene(pergola(), zip('W1', { width: 2000, height: 1800 })));
  assert.equal(q.description.meta.width, 2000);
  assert.equal(q.description.meta.height, 1800);
  assert.equal(q.offset[0], 0);
  assert.equal(q.offset[1], H - 190 - 1800, 'its top stays under the beam');
});

test('several screens on one side stand side by side, left to right as seen from outside', () => {
  const s = buildScene({ visual: pergola(), components: [{ id: 'store_w1', instances: [{ visual: zip('W1', { width: W }) }, { visual: zip('W1', { width: W }) }] }] }, { context: false });
  const [a, b] = placed(s);
  assert.equal(a.description.meta.width, (W - 240) / 2);
  assert.equal(b.description.meta.width, (W - 240) / 2);
  assert.equal(a.offset[0], -(W - 240) / 4);
  assert.equal(b.offset[0], (W - 240) / 4);
  assert.equal(a.description.meta.placed.count, 2);
  assert.deepEqual([a.description.meta.placed.index, b.description.meta.placed.index], [0, 1]);
  // Seen from the back, the first one is on the +x side.
  const t = buildScene({ visual: pergola(), components: [{ id: 'x', instances: [{ visual: zip('W2', { width: 1000 }) }, { visual: zip('W2', { width: 1000 }) }] }] }, { context: false });
  const [c, d] = placed(t);
  assert.ok(c.offset[0] > d.offset[0], 'on the back face the first screen is at the +x end');
  // The anchor of the first screen puts the group at the left or the right end.
  const u = scene(pergola(), zip('W1', { width: 1000, placement: { side: 'W1', anchor: 'left' } }));
  assert.equal(placed(u)[0].offset[0], -(W - 240) / 2 + 500);
});

test('open is the height of the unrolled fabric; openness is the fabric', () => {
  const [p] = placed(scene(pergola(), zip('L2', { open: 0.5, openness: 10 })));
  assert.equal(p.description.meta.openFraction, 0.5);
  assert.equal(p.description.meta.coveredHeight, p.description.meta.drop / 2);
});

test('a side without a face is drawn on the front and says so; items of `sides` work like components', () => {
  const unknown = { ...pergola(), sides: { X9: {} } };
  const [p] = placed(scene(unknown, zip('X9')));
  assert.equal(p.description.meta.placed.face, 'front');
  assert.equal(p.description.meta.placed.sideKnown, false);
  assert.equal(p.offset[2], D / 2 - 70);
  // A face word needs no declaration.
  assert.equal(placed(scene({ ...pergola(), sides: undefined }, zip('right')))[0].description.meta.placed.face, 'right');
  // Items listed in `sides`.
  const s = buildScene({ visual: pergola({ sides: { L1: { face: 'left', items: [{ type: 'screen/zip' }] }, W2: { face: 'back', items: [{ type: 'sliding-wall', panels: 3 }] } } }) }, { context: false });
  assert.deepEqual(placed(s).map((x) => x.description.meta.placed.face).sort(), ['back', 'left']);
  assert.equal(placed(s).find((x) => x.family === 'sliding-wall').description.meta.panels, 3);
});

test('without a side the legacy `mount` still decides: front by default, back or the lateral faces', () => {
  const only = (mount) => placed(scene(pergola({ sides: undefined }), { type: 'screen/zip', ...(mount ? { mount } : {}) }))[0];
  assert.equal(only().offset[2], D / 2 - 70);
  assert.equal(only('back').offset[2], -D / 2 + 70);
  assert.equal(only('left').description.meta.placed.face, 'left');
  assert.equal(only('right').description.meta.placed.face, 'right');
});

test('a wall-mounted pergola (2 posts): a lateral side runs from the front post to the wall', () => {
  const p2 = normalizeVisual(pergola({ posts: 2 }));
  assert.deepEqual(faceSpan(p2, 'left'), [-D / 2, D / 2 - 120]);
  assert.deepEqual(faceSpan(p2, 'right'), [-(D / 2 - 120), D / 2]);
  assert.deepEqual(faceSpan(p2, 'front'), [-(W / 2 - 120), W / 2 - 120]);
  const [p] = placed(scene(pergola({ posts: 2 }), zip('L1')));
  assert.equal(p.description.meta.width, D - 120);
  near(world(p).min[2], -D / 2, 1);
});

test('a sliding wall: panels in two lanes, overlapping, glass panes; open slides them to the stacking side', () => {
  const closed = buildSlidingWall({ type: 'sliding-wall', width: 3000, height: 2300, panels: 4 });
  assert.equal(closed.meta.panels, 4);
  assert.equal(findAll(closed, (n) => n.part === 'glass').length, 4, 'one pane per panel');
  assert.equal(closed.meta.panelWidth, (3000 + 3 * 60) / 4);
  const x = closed.meta.positions;
  near(x[0] - closed.meta.panelWidth / 2, -1500, 0.1);
  near(x[3] + closed.meta.panelWidth / 2, 1500, 0.1);
  assert.ok(x.every((v, i) => i === 0 || v > x[i - 1]), 'left to right');
  const opened = buildSlidingWall({ type: 'sliding-wall', width: 3000, height: 2300, panels: 4, open: 1, stack: 'right' });
  assert.ok(opened.meta.positions[0] > x[0], 'pushed to the right');
  near(opened.meta.positions[3] + opened.meta.panelWidth / 2, 1500, 0.1);
  const left = buildSlidingWall({ type: 'sliding-wall', width: 3000, height: 2300, panels: 4, open: 1, stack: 'left' });
  assert.ok(left.meta.positions[3] < x[3], 'pushed to the left');
  const b = boundsOf(closed);
  near(b.max[0] - b.min[0], 3000, 0.1);
  near(b.max[1], 2300, 0.1);
});

test('a fixed wall: panels edge to edge in one lane, no sliding', () => {
  const f = buildSlidingWall({ type: 'sliding-wall/fixed', width: 3000, height: 2300, panels: 3, open: 1 });
  assert.equal(f.meta.fixed, true);
  assert.equal(f.meta.open, 0);
  assert.equal(f.meta.panelWidth, 1000);
  assert.deepEqual(f.meta.positions, [-1000, 0, 1000]);
});

test('a sliding wall on a side of a pergola takes the clear span and the room under the beam', () => {
  const [w] = placed(scene(pergola(), { type: 'sliding-wall', panels: 2, placement: { side: 'W2' } }));
  assert.equal(w.description.meta.width, W - 240);
  assert.equal(w.description.meta.height, H - 190);
  assert.equal(w.offset[1], 0, 'it stands on the floor');
  assert.equal(w.description.meta.placed.face, 'back');
  const b = world(w);
  near(b.min[2], -D / 2, 80);
  assert.throws(() => buildSlidingWall({ type: 'sliding-wall', width: 3000, height: 2300, panels: 9 }), /panels/);
});

test('screens and walls can share a face; a zip screen of the real shape (component + placement.side) draws on a lateral face', () => {
  const s = scene(pergola(), zip('L1', { width: 1500 }), { type: 'sliding-wall', width: 1200, placement: { side: 'L1', anchor: 'right' } });
  const [a, b] = placed(s);
  assert.equal(a.description.meta.placed.count, 2);
  assert.equal(a.description.meta.width, 1500);
  assert.equal(b.description.meta.width, 1200);
  // Left face: local x runs towards the front (+z); the screen comes first, so it is the one nearer the back.
  assert.ok(a.offset[2] < b.offset[2]);
});

test('planClosures leaves other components and other families alone', () => {
  const n = normalizeVisual(pergola());
  const acc = { type: 'accessory/motor', placement: { side: 'L1' } };
  const win = { type: 'window/casement', width: 800, height: 800 };
  assert.equal(planClosures(n, [acc, win, null, { type: 'nonsense' }]).size, 0);
  assert.equal(planClosures(normalizeVisual({ type: 'window/casement', width: 900, height: 900 }), [zip('L1')]).size, 0, 'only a pergola has closures');
});

test('boundsOf follows group rotations', () => {
  const d = { root: group('r', [0, 0, 0], [group('g', [100, 0, 0], [box('b', [10, 10, 1000], [0, 0, 0], 'm')], [0, Math.PI / 2, 0])]) };
  const b = boundsOf(d);
  near(b.min[0], 100 - 500); near(b.max[0], 100 + 500);
  near(b.min[2], -5); near(b.max[2], 5);
});

test('the example pergola closed on two sides draws a zip screen on the left and a sliding wall behind', () => {
  const item = JSON.parse(readFileSync(new URL('../examples/pergola-closed-two-sides.json', import.meta.url)));
  const s = buildScene(item);
  const faces = Object.fromEntries(placed(s).map((p) => [p.family, p.description.meta.placed.face]));
  assert.deepEqual(faces, { screen: 'left', 'sliding-wall': 'back' });
  assert.equal(placed(s).find((p) => p.family === 'sliding-wall').description.meta.panels, 4);
  assert.deepEqual(s.skipped, []);
});
