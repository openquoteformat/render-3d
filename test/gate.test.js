import { test } from 'node:test';
import assert from 'node:assert/strict';
import { buildScene, buildVisual, VisualError, FAMILIES } from '../src/index.js';
import { normalizeGate } from '../src/families/gate.js';
import { findAll, boundsOf } from '../src/scene.js';
import { topY, archRise, leafWidths } from '../src/builders/gate.js';

const gate = (o = {}) => ({ type: 'gate/swing', width: 3500, height: 1600, ...o });
const rotOf = (d, name) => findAll(d.root, (n) => n.name === name)[0].rotation[1];

test('gate is a registered family', () => assert.ok(FAMILIES.includes('gate')));

test('two swing leaves cover the opening, minus clearances', () => {
  const d = buildVisual(gate({ leaves: 2 }));
  assert.equal(d.meta.leafCount, 2);
  const [a, b] = leafWidths(3500, 2, 'equal');
  assert.ok(Math.abs(a + b + 3 * 25 - 3500) < 1e-9);
  assert.ok(Math.abs(a - b) < 1e-9);
  const [c, e] = leafWidths(3500, 2, 'unequal');
  assert.ok(e > c * 1.4);
});

test('posts stand outside the clear width and can be left out', () => {
  const d = buildVisual(gate());
  const posts = findAll(d.root, (n) => n.part === 'post' && n.name.startsWith('post') && !n.name.endsWith('cap'));
  assert.equal(posts.length, 2);
  assert.deepEqual(posts.map((p) => p.position[0]).sort((x, y) => x - y), [-1850, 1850]);
  assert.equal(findAll(buildVisual(gate({ posts: false })).root, (n) => n.part === 'post').length, 0);
});

test('swing handedness: inward and outward leaves turn opposite ways, hinge sides mirror', () => {
  const inward = buildVisual(gate({ leaves: 2, open: 1, opening: 'inward' }));
  const outward = buildVisual(gate({ leaves: 2, open: 1, opening: 'outward' }));
  assert.ok(rotOf(inward, 'leaf0') > 0 && rotOf(inward, 'leaf1') < 0);
  assert.ok(rotOf(outward, 'leaf0') < 0 && rotOf(outward, 'leaf1') > 0);
  // One leaf hinged right turns the other way from one hinged left.
  const l = buildVisual(gate({ hinge: 'left', open: 1 })), r = buildVisual(gate({ hinge: 'right', open: 1 }));
  assert.equal(Math.sign(rotOf(l, 'leaf0')), -Math.sign(rotOf(r, 'leaf0')));
  assert.equal(rotOf(buildVisual(gate({ open: 0 })), 'leaf0'), 0);
});

test('arched top: higher in the middle by the rise, flat otherwise', () => {
  assert.equal(topY('straight', 3500, 1600, 0), 1600);
  assert.equal(topY('arched', 3500, 1600, 1750), 1600);
  assert.equal(topY('arched', 3500, 1600, 0), 1600 + archRise(3500));
  assert.ok(boundsOf(buildVisual(gate({ topShape: 'arched' }))).max[1] > 1600 + archRise(3500), 'posts rise above the arch');
  const noPosts = (t) => boundsOf(buildVisual(gate({ topShape: t, posts: false }))).max[1];
  assert.ok(noPosts('arched') > noPosts('straight') + 200);
});

test('infill styles produce the matching parts', () => {
  const parts = (infill, extra) => new Set(findAll(buildVisual(gate({ infill, ...extra })).root, (n) => n.part === 'bar' || n.part === 'slat' || n.part === 'panel').map((n) => n.part));
  assert.deepEqual([...parts('bars')], ['bar']);
  assert.deepEqual([...parts('solid')], ['panel']);
  assert.deepEqual([...parts('slats')], ['slat']);
  assert.deepEqual([...parts('slats', { slatDirection: 'vertical' })], ['slat']);
  assert.ok(parts('semi-open').has('panel') && parts('semi-open').has('bar'));
  assert.ok(parts('mesh').has('bar'));
});

test('aliases `style` and `top` are read', () => {
  const m = buildVisual(gate({ style: 'solid', top: 'arched' })).meta;
  assert.equal(m.infill, 'solid');
  assert.equal(m.topShape, 'arched');
});

test('sliding gate: one leaf, behind the posts, moves to the chosen side', () => {
  const x = (o) => findAll(buildVisual({ type: 'gate/sliding', width: 4000, height: 1500, ...o }).root, (n) => n.name === 'leaf0')[0].position;
  assert.equal(buildVisual({ type: 'gate/sliding', width: 4000, height: 1500, leaves: 2 }).meta.leafCount, 1);
  assert.ok(x({ open: 0 })[2] < -100, 'behind the posts');
  assert.ok(x({ open: 1, opening: 'left' })[0] < x({ open: 0 })[0]);
  assert.ok(x({ open: 1, opening: 'right' })[0] > x({ open: 0 })[0]);
});

test('motor adds a housing', () => {
  const n = (o) => findAll(buildVisual(gate({ leaves: 2, ...o })).root, (k) => k.part === 'motor').length;
  assert.equal(n({ motor: false }), 0);
  assert.ok(n({ motor: true }) >= 2);
});

test('invalid gate values name the field', () => {
  assert.throws(() => normalizeGate(gate({ infill: 'glass' })), /gate.infill/);
  assert.throws(() => normalizeGate(gate({ leaves: 3 })), /gate.leaves/);
  assert.throws(() => buildVisual(gate({ width: 10 })), VisualError); // a dimension is never dropped
  assert.throws(() => normalizeGate({ type: 'gate/sliding', width: 4000, height: 1500, opening: 'inward' }), /gate.opening/);
});

test('a pedestrian gate component sits next to the gate, spaced by the posts', () => {
  const s = buildScene({
    visual: gate({ leaves: 2 }),
    components: [{ id: 'side.pedestrian', instances: [{ visual: { type: 'gate/swing', mount: 'right', width: 1000, height: 1600 } }] }],
  }, { context: false });
  assert.equal(s.products.length, 2);
  assert.equal(s.products[1].offset[0], (3500 + 400) / 2 + (1000 + 400) / 2);
});

test('the scene has a context with ground', () => {
  const s = buildScene({ visual: gate() });
  assert.ok(s.products.some((p) => p.key === 'context'));
});
