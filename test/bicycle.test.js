import test from 'node:test';
import assert from 'node:assert/strict';
import { buildScene, buildVisual, normalizeVisual } from '../src/builders/index.js';
import { findAll, boundsOf } from '../src/scene.js';
import { warnings } from '../src/colors.js';
import { frameGeometry } from '../src/builders/bicycle.js';

const bike = (extra = {}) => ({ type: 'bicycle/city', ...extra });
const parts = (d, p) => findAll(d, (n) => n.part === p);
function warned(fn) {
  const seen = [];
  const old = warnings.handler;
  warnings.handler = (m) => seen.push(m);
  try { fn(); } finally { warnings.handler = old; }
  return seen;
}

test('bicycle: a bare visual draws with defaults, with no size in the visual', () => {
  const d = buildVisual(bike());
  assert.equal(d.meta.wheelDiameter, 28);
  assert.equal(d.meta.mudguards, true);
  assert.equal(d.meta.handlebar, 'swept-back');
  assert.equal(parts(d, 'tyre').length, 2);
  assert.equal(parts(d, 'spoke').length, d.meta.spokeCount);
});

test('bicycle: the wheels touch the ground and the size follows the wheel diameter', () => {
  const b28 = boundsOf(buildVisual(bike({ wheelDiameter: 28 })));
  const b26 = boundsOf(buildVisual(bike({ wheelDiameter: 26 })));
  assert.ok(Math.abs(b28.min[1]) < 1e-6);
  assert.ok(b28.max[1] > b26.max[1]);
  assert.ok(b28.max[0] - b28.min[0] > b26.max[0] - b26.min[0]);
  const tyre = parts(buildVisual(bike({ wheelDiameter: 28 })), 'tyre')[0];
  assert.equal(tyre.radius + tyre.tube, 350); // 700 mm outer diameter
  assert.equal(parts(buildVisual(bike({ wheelDiameter: 26 })), 'tyre')[0].radius + 20, 330);
});

test('bicycle: the frame size changes the seat tube', () => {
  const s = frameGeometry(normalizeVisual(bike({ frameSize: 's' })));
  const l = frameGeometry(normalizeVisual(bike({ frameSize: 'l' })));
  assert.ok(l.S[1] > s.S[1] + 80);
});

test('bicycle: race has drop bars and never mudguards; panniers need a rack', () => {
  const r = buildVisual(bike({ usage: 'race', mudguards: true }));
  assert.equal(r.meta.handlebar, 'drop');
  assert.equal(r.meta.mudguards, false);
  assert.equal(parts(r, 'mudguard').length, 0);
  assert.ok(parts(buildVisual(bike()), 'mudguard').length > 20);
  assert.equal(buildVisual(bike({ mudguards: false })).meta.mudguards, false);
  assert.equal(buildVisual(bike()).meta.rack, false);
  const p1 = buildVisual(bike({ panniers: 1 }));
  assert.equal(p1.meta.rack, true);
  assert.equal(parts(p1, 'pannier').length, 3);
  assert.equal(parts(buildVisual(bike({ panniers: 2 })), 'pannier').length, 6);
});

test('bicycle: tyre section, rim and dynamo', () => {
  const road = parts(buildVisual(bike({ tyre: 'road' })), 'tyre')[0].tube;
  const touring = parts(buildVisual(bike({ tyre: 'touring' })), 'tyre')[0].tube;
  const studded = parts(buildVisual(bike({ tyre: 'studded' })), 'tyre')[0].tube;
  assert.ok(road < touring && touring < studded);
  const a = parts(buildVisual(bike({ rim: 'alu' })), 'rim')[0];
  const c = parts(buildVisual(bike({ rim: 'carbon' })), 'rim')[0];
  assert.ok(c.tube > a.tube);
  assert.equal(parts(buildVisual(bike()), 'headlight').length, 0);
  assert.equal(parts(buildVisual(bike({ dynamo: true })), 'headlight').length, 1);
});

test('bicycle: tolerant of invalid optional members, scene has a ground only', () => {
  const w = warned(() => {
    const n = normalizeVisual(bike({ frameSize: 'xxl', panniers: 7, rim: 'wood', color: { hex: 'zzz' } }));
    assert.equal(n.frameSize, 'm');
    assert.equal(n.panniers, 0);
    assert.equal(n.rim, 'alu');
  });
  assert.equal(w.length, 4);
  const s = buildScene(bike());
  const ctx = s.products.find((p) => p.key === 'context');
  assert.equal(findAll(ctx.description, (n) => n.part === 'wall').length, 0);
});

test('bicycle: the visual of the OQF example draws without a warning', () => {
  const v = { type: 'bicycle/city', frameSize: 'm', wheelDiameter: 28, color: { hex: '#1f2124' }, usage: 'city', mudguards: true, panniers: 0, rim: 'alu', dynamo: false, tyre: 'touring' };
  assert.deepEqual(warned(() => buildScene(v)), []);
});
