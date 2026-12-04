import { test } from 'node:test';
import assert from 'node:assert/strict';
import { create3DPlugin, supports } from '../src/plugin.js';
import { readFileSync } from 'node:fs';

const ex = (n) => JSON.parse(readFileSync(new URL(`../examples/${n}.json`, import.meta.url)));

test('plugin contract: supports, mount, thumbnail', () => {
  const p = create3DPlugin();
  for (const k of ['supports', 'mount', 'thumbnail']) assert.equal(typeof p[k], 'function', k);
});

test('supports() is true for the five families, false for the rest, and never throws', () => {
  const p = create3DPlugin();
  for (const n of ['window-two-leaf-tilt-turn', 'pergola-2-posts', 'entrance-door-left', 'gate-swing-arched', 'gate-sliding-slats']) assert.ok(p.supports(ex(n)), n);
  assert.ok(p.supports({ visual: { type: 'roller-shutter/external', width: 1000, height: 1000 } }));
  assert.ok(p.supports({ type: 'gate/sliding' }), 'a bare visual is accepted');
  assert.equal(p.supports({ visual: { type: 'awning/x' } }), false);
  for (const bad of [null, undefined, 42, {}, { visual: {} }, { visual: { type: 7 } }]) assert.equal(supports(bad), false);
});

test('a family registered by the host is supported', () => {
  const p = create3DPlugin();
  assert.equal(p.supports({ visual: { type: 'plugin-test-crate' } }), false);
  p.registerFamily('plugin-test-crate', { normalize: (v) => v, build: () => ({ materials: {}, root: { kind: 'group', name: 'x', position: [0, 0, 0], rotation: [0, 0, 0], children: [] } }) });
  assert.equal(p.supports({ visual: { type: 'plugin-test-crate' } }), true);
});
