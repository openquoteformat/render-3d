import test from 'node:test';
import assert from 'node:assert/strict';
import { buildScene, buildVisual, normalizeVisual } from '../src/builders/index.js';
import { findAll, boundsOf } from '../src/scene.js';
import { VisualError, warnings } from '../src/colors.js';

function warned(fn) {
  const seen = [];
  const old = warnings.handler;
  warnings.handler = (m) => seen.push(m);
  try { fn(); } finally { warnings.handler = old; }
  return seen;
}
const parts = (d, p) => findAll(d, (n) => n.part === p);

const kitchen = (extra = {}) => ({ type: 'furniture/kitchen-base', width: 600, ...extra });
const vanity = (extra = {}) => ({ type: 'furniture/vanity', width: 1000, ...extra });
const bench = (extra = {}) => ({ type: 'furniture/desk-bench', ...extra });
const wardrobe = (extra = {}) => ({ type: 'furniture/wardrobe', width: 2000, ...extra });

test('furniture: an unknown sub-type is an error', () => {
  assert.throws(() => buildVisual({ type: 'furniture/sofa', width: 1000 }), VisualError);
});

// ---- kitchen base ------------------------------------------------------------

test('kitchen base: defaults give two-door-less single door, worktop and 620 mm depth', () => {
  const d = buildVisual(kitchen());
  assert.equal(d.meta.layout, 'doors');
  assert.equal(d.meta.doorCount, 1);
  assert.equal(d.meta.hasWorktop, true);
  const wt = parts(d, 'worktop');
  const b = boundsOf({ root: { kind: 'group', position: [0, 0, 0], children: wt } });
  assert.equal(b.max[2] - b.min[2], 620);
  assert.equal(b.max[1], 100 + 720 + 30); // plinth + carcass + worktop
});

test('kitchen base: door and drawer counts follow the layout', () => {
  assert.deepEqual([buildVisual(kitchen({ doors: 2 })).meta.doorCount, buildVisual(kitchen({ doors: 2 })).meta.drawerCount], [2, 0]);
  const d3 = buildVisual(kitchen({ layout: 'drawers3' }));
  assert.equal(d3.meta.drawerCount, 3);
  assert.equal(d3.meta.doorCount, 0);
  const dd = buildVisual(kitchen({ layout: 'drawer_door', doors: 2 }));
  assert.deepEqual([dd.meta.drawerCount, dd.meta.doorCount], [1, 2]);
  assert.equal(buildVisual(kitchen({ drawers: 3 })).meta.layout, 'drawers3'); // `drawers` alone picks the layout
});

test('kitchen base: the sink only appears with a worktop and enough width', () => {
  assert.equal(buildVisual(kitchen({ layout: 'sink', width: 800 })).meta.hasSink, true);
  assert.equal(buildVisual(kitchen({ width: 800, worktop: { sink: true } })).meta.hasSink, true);
  assert.equal(buildVisual(kitchen({ layout: 'sink', worktop: { present: false } })).meta.hasSink, false);
  assert.equal(buildVisual(kitchen({ layout: 'sink', width: 300 })).meta.hasSink, false);
  assert.equal(parts(buildVisual(kitchen({ width: 800, worktop: { sink: true } })), 'sink').length > 5, true);
});

test('kitchen base: gola draws no handle but a groove; bar and knob draw handles', () => {
  assert.equal(parts(buildVisual(kitchen({ handle: 'gola' })), 'handle').length, 0);
  assert.equal(parts(buildVisual(kitchen({ handle: 'gola' })), 'gola').length, 1);
  assert.ok(parts(buildVisual(kitchen({ handle: 'bar' })), 'handle').length >= 3);
  assert.ok(parts(buildVisual(kitchen({ handle: 'knob', layout: 'drawers3' })), 'handle').length >= 6);
});

test('kitchen base: no worktop, plinth height and tolerance', () => {
  const d = buildVisual(kitchen({ plinth: 150, worktop: { present: false } }));
  assert.equal(parts(d, 'worktop').length, 0);
  assert.equal(d.meta.totalHeight, 150 + 720);
  const w = warned(() => {
    const n = normalizeVisual(kitchen({ layout: 'spaceship', handle: 'bar', worktop: { thickness: 5000, color: { hex: 'nope' } } }));
    assert.equal(n.layout, 'doors');
    assert.equal(n.worktop.thickness, 30);
  });
  assert.ok(w.length >= 3);
  assert.throws(() => buildVisual({ type: 'furniture/kitchen-base' }), /furniture.width is required/);
});

// ---- vanity ------------------------------------------------------------------

test('vanity: wall-hung bottom at 350 mm, floor-standing on legs', () => {
  const wall = buildVisual(vanity({ mount: 'wall' }));
  assert.equal(wall.meta.bottomY, 350);
  assert.equal(parts(wall, 'leg').length, 0);
  const floor = buildVisual(vanity({ mount: 'floor' }));
  assert.equal(parts(floor, 'leg').length, 4);
  assert.ok(floor.meta.bottomY > 0 && floor.meta.bottomY < 350);
});

test('vanity: basins, taps and drawers', () => {
  const d = buildVisual(vanity({ width: 1200, drawers: 2, basin: { kind: 'solid', count: 2 }, taps: { count: 2 } }));
  assert.equal(d.meta.drawerCount, 2);
  assert.equal(d.meta.basinCount, 2);
  assert.equal(d.meta.tapCount, 2);
  assert.equal(buildVisual(vanity({ basin: { kind: 'none' }, taps: { count: 0 } })).meta.basinCount, 0);
  assert.equal(buildVisual(vanity({ taps: { count: 0 } })).meta.tapCount, 0);
});

test('vanity: mirror kinds and LED, tolerant of a zero-size "none" mirror', () => {
  assert.equal(buildVisual(vanity()).meta.mirror, 'none');
  const cab = buildVisual(vanity({ mirror: { kind: 'cabinet', width: 900, height: 700, led: true } }));
  assert.equal(cab.meta.mirror, 'cabinet');
  assert.equal(cab.meta.mirrorLed, true);
  assert.ok(findAll(cab, (n) => n.material === 'led').length >= 1);
  assert.ok(cab.meta.mirrorTopY > cab.meta.topY);
  const m = buildVisual(vanity({ mirror: { kind: 'mirror', width: 800, height: 600 } }));
  assert.equal(findAll(m, (n) => n.part === 'mirror').length, 1);
  const w = warned(() => buildVisual(vanity({ mirror: { kind: 'none', width: 0, height: 0, led: false } })));
  assert.deepEqual(w, []);
});

// ---- bench desk ----------------------------------------------------------------

test('desk bench: size follows the seats, desks and their options', () => {
  const d = buildVisual(bench({ seats: 6, deskWidth: 1600, deskDepth: 800 }));
  assert.equal(d.meta.width, 4800);
  assert.equal(d.meta.depth, 1600);
  assert.equal(d.meta.deskCount, 6);
  assert.equal(parts(d, 'top').length, 6);
  const some = buildVisual(bench({ seats: 4, desks: [{ present: true, power: true }, { present: false }, { present: true }, { present: true, power: true }] }));
  assert.equal(some.meta.deskCount, 3);
  assert.equal(some.meta.powerCount, 2);
});

test('desk bench: screens and pedestals', () => {
  const d = buildVisual(bench({ seats: 6, screens: { count: 3, height: 500 }, pedestals: 4 }));
  assert.equal(d.meta.screenCount, 3);
  assert.equal(parts(d, 'screen').length, 3);
  assert.equal(d.meta.pedestalCount, 4);
  assert.equal(parts(d, 'pedestal').length, 4);
  assert.equal(buildVisual(bench({ pedestals: 6 })).meta.pedestalCount, 4); // never more than there are desks
  const b = boundsOf(buildVisual(bench({ screens: { count: 1, height: 400 } })));
  assert.equal(b.max[1], 740 + 400);
});

test('desk bench: tops keep the 740 mm height and the two rows face each other', () => {
  const d = buildVisual(bench());
  const tops = parts(d, 'top');
  assert.ok(tops.every((t) => t.position[1] + t.size[1] / 2 === 740));
  assert.equal(new Set(tops.map((t) => Math.sign(t.position[2]))).size, 2);
});

// ---- wardrobe --------------------------------------------------------------------

test('wardrobe: present bays share the width; "none" bays are absent', () => {
  const d = buildVisual(wardrobe({ bays: [{ kind: 'hanging' }, { kind: 'none' }, { kind: 'shelves' }, { kind: 'drawers' }] }));
  assert.equal(d.meta.bayCount, 3);
  assert.deepEqual(d.meta.bays, ['hanging', 'shelves', 'drawers']);
  assert.equal(d.meta.hangingRails, 1);
  assert.ok(d.meta.garmentCount > 3);
  assert.ok(d.meta.drawerCount >= 2);
  assert.equal(parts(d, 'carcass').filter((n) => n.name.startsWith('partition')).length, 2);
});

test('wardrobe: doors none / sliding / hinged', () => {
  assert.equal(buildVisual(wardrobe()).meta.doorLeaves, 0);
  const sl = buildVisual(wardrobe({ doors: 'sliding' }));
  assert.equal(sl.meta.doorLeaves, 2);
  assert.equal(parts(sl, 'track').length, 2);
  assert.equal(buildVisual(wardrobe({ width: 3200, doors: 'sliding' })).meta.doorLeaves, 3);
  const h = buildVisual(wardrobe({ doors: 'hinged', bays: [{ kind: 'hanging' }, { kind: 'shelves' }, { kind: 'none' }, { kind: 'none' }] }));
  assert.equal(h.meta.doorLeaves, 4); // one door per half bay
  assert.equal(parts(h, 'door').length, 4);
});

test('wardrobe: mirrored doors and LED', () => {
  const d = buildVisual(wardrobe({ doors: 'sliding', mirrorDoors: true, led: true }));
  assert.equal(d.meta.mirrorDoors, true);
  assert.ok(findAll(d, (n) => n.faces && n.faces['+z'] === 'mirror').length >= 2);
  assert.ok(parts(d, 'led').length >= 1);
  assert.equal(buildVisual(wardrobe({ mirrorDoors: true })).meta.mirrorDoors, false); // no doors: nothing to mirror
});

// ---- scene -------------------------------------------------------------------------

test('furniture scenes: an interior context with a floor, and a wall except for the bench', () => {
  for (const [v, wall] of [[kitchen(), true], [vanity(), true], [wardrobe(), true], [bench(), false]]) {
    const s = buildScene(v);
    const ctx = s.products.find((p) => p.key === 'context');
    assert.ok(ctx, v.type);
    assert.ok(findAll(ctx.description, (n) => n.part === 'floor').length === 1);
    assert.equal(findAll(ctx.description, (n) => n.part === 'wall').length > 0, wall, v.type);
  }
});

test('furniture visuals from the OQF examples draw without a warning', () => {
  const visuals = [
    { type: 'furniture/kitchen-base', width: 600, height: 720, depth: 560, plinth: 100, layout: 'doors', doors: 2, drawers: 0, carcassColor: { hex: '#eeede8' }, frontColor: { hex: '#f2f1ec', finish: 'matt' }, handle: 'bar', worktop: { present: true, thickness: 38, color: { hex: '#a7a49d', finish: 'matt' }, sink: false } },
    { type: 'furniture/vanity', width: 1200, height: 500, depth: 460, mount: 'floor', drawers: 2, carcassColor: { hex: '#3e5345', finish: 'matt' }, frontColor: { hex: '#3e5345', finish: 'matt' }, handle: 'gola', basin: { kind: 'solid', count: 2, color: { hex: '#9d9a93', finish: 'matt' } }, mirror: { kind: 'cabinet', width: 1200, height: 900, led: true }, taps: { count: 2, color: { hex: '#b8975a', finish: 'satin' } } },
    { type: 'furniture/vanity', width: 800, mirror: { kind: 'none', width: 0, height: 0, led: false }, taps: { count: 0, color: { hex: '#d9dcdf', finish: 'gloss' } } },
    { type: 'furniture/desk-bench', seats: 6, deskWidth: 1600, deskDepth: 800, height: 740, topColor: { hex: '#6b4a35', finish: 'wood' }, frameColor: { hex: '#b8bbbe' }, electric: true, desks: Array.from({ length: 6 }, (_, i) => ({ present: true, power: i % 3 === 0 })), screens: { count: 3, height: 600, color: { hex: '#2f5566' } }, pedestals: 3, pedestalColor: { hex: '#b8bbbe' } },
    { type: 'furniture/wardrobe', width: 3200, height: 2500, depth: 600, bays: [{ kind: 'hanging' }, { kind: 'drawers' }, { kind: 'hanging' }, { kind: 'shelves' }], doors: 'sliding', carcassColor: { hex: '#c8a477', finish: 'wood' }, doorColor: { hex: '#cfd6da', finish: 'gloss' }, mirrorDoors: true, led: true },
  ];
  const w = warned(() => visuals.forEach((v) => assert.ok(buildScene(v).products.length === 2)));
  assert.deepEqual(w, []);
});
