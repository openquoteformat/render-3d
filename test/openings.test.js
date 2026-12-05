import test from 'node:test';
import assert from 'node:assert/strict';
import { buildScene, buildVisual } from '../src/builders/index.js';
import { boundsOf, findAll } from '../src/scene.js';
import { readFileSync } from 'node:fs';

const parts = (d, p) => findAll(d, (n) => n.part === p);

test('garage door: panels, glazing, wicket and lift', () => {
  const d = buildVisual({ type: 'garage-door/sectional', width: 3000, height: 2200, windows: { count: 3, row: 1 }, wicket: true });
  assert.equal(d.meta.panelCount, 4);
  assert.equal(d.meta.windowCount, 3);
  assert.equal(d.meta.wicket, true);
  const noWicket = buildVisual({ type: 'garage-door/sectional', width: 1500, height: 2000, wicket: true });
  assert.equal(noWicket.meta.wicket, false, 'too narrow for a wicket');
  const open = buildVisual({ type: 'garage-door/sectional', width: 3000, height: 2200, open: 1 });
  assert.equal(open.meta.open, 1);
});

test('swing shutter: leaves, styles and opening', () => {
  const two = buildVisual({ type: 'swing-shutter/hinged', width: 1200, height: 1400, leaves: 2 });
  assert.equal(two.meta.leafCount, 2);
  assert.ok(two.meta.boardCount > 0);
  const one = buildVisual({ type: 'swing-shutter/hinged', width: 600, height: 1400, leaves: 1, panelStyle: 'louvred-fixed', topShape: 'arched' });
  assert.equal(one.meta.leafCount, 1);
  assert.ok(one.meta.louvreCount > 0);
  assert.ok(parts(one, 'cap').length > 0, 'arched top is drawn');
  assert.equal(parts(two, 'cap').length, 0);
});

test('venetian blind: slat count follows the height, tilt and headrail', () => {
  const a = buildVisual({ type: 'venetian-blind/external', width: 1500, height: 1800 });
  const b = buildVisual({ type: 'venetian-blind/external', width: 1500, height: 1800, open: 0.5 });
  assert.ok(a.meta.slatCount >= 20);
  assert.equal(b.meta.slatCount, a.meta.slatCount);
  assert.ok(b.meta.curtainLength < a.meta.curtainLength, 'a raised blind is shorter');
  const none = buildVisual({ type: 'venetian-blind/external', width: 1500, height: 1800, headrail: { cover: 'none' } });
  assert.ok(none.meta.headrailHeight < a.meta.headrailHeight);
});

test('awning: the front bar follows the opening', () => {
  const v = { type: 'awning/folding-arm', width: 4000, projection: 2500, height: 2500 };
  const closed = buildVisual({ ...v, open: 0 }), open = buildVisual({ ...v, open: 1 });
  assert.ok(open.meta.frontBarZ > closed.meta.frontBarZ);
  assert.equal(open.meta.frontBarZ, 2500);
  assert.equal(open.meta.armCount, 2);
  const cassette = buildVisual({ ...v, type: 'awning/cassette', housing: { kind: 'cassette' }, fabricPattern: 'striped', valance: { kind: 'fixed', shape: 'wavy' } });
  assert.equal(cassette.meta.housing, 'cassette');
  assert.equal(cassette.meta.pattern, 'striped');
  assert.equal(cassette.meta.valance, 'fixed');
  assert.equal(cassette.meta.valanceShape, 'wavy');
});

test('insect screen: fixed, pleated and mesh kinds', () => {
  for (const type of ['insect-screen/fixed', 'insect-screen/pleated']) {
    const d = buildVisual({ type, width: 1000, height: 1200, hinge: 'left', meshKind: 'pet' });
    assert.equal(d.meta.meshKind, 'pet');
    assert.ok(boundsOf(d).max[1] >= 1000);
  }
});

test('an invalid optional member is dropped, not thrown', () => {
  const d = buildVisual({ type: 'awning/folding-arm', width: 4000, projection: 2500, height: 2500, slope: 99 });
  assert.ok(d.meta.slope <= 45);
  assert.throws(() => buildVisual({ type: 'insect-screen/fixed', width: 'x', height: 1000 }));
});

// The ten product visuals of spec/examples/showcase/tariff.json, evaluated with their default answers.
test('every showcase product visual draws without error or warning', () => {
  const visuals = JSON.parse(readFileSync(new URL('./fixtures/showcase-visuals.json', import.meta.url), 'utf8'));
  assert.equal(Object.keys(visuals).length, 10);
  const warn = console.warn; const seen = []; console.warn = (m) => seen.push(m);
  try {
    for (const [name, visual] of Object.entries(visuals)) assert.ok(buildScene({ visual }).products.length > 0, name);
  } finally { console.warn = warn; }
  assert.deepEqual(seen, []);
});
