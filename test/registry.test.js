import { test } from 'node:test';
import assert from 'node:assert/strict';
import { registerFamily, FAMILIES, buildScene, familyOf, VisualError, num } from '../src/index.js';
import { box, group, MaterialSet } from '../src/scene.js';
import { NORMALIZED } from '../src/normalize.js';

test('the four built-in families are registered', () => {
  for (const f of ['window', 'roller-shutter', 'pergola', 'door']) assert.ok(FAMILIES.includes(f), f);
});

test('unknown family is refused by familyOf', () => {
  assert.throws(() => familyOf('gizmo/x'), VisualError);
});

test('a registered family is drawn by the core without touching it', () => {
  registerFamily('crate', {
    normalize: (v) => Object.defineProperty({ type: v.type, size: num(v.size, 'crate.size', { min: 100, max: 3000 }) }, NORMALIZED, { value: true }),
    build: (n) => {
      const mats = new MaterialSet();
      mats.add('wood', { hex: '#a67c52', finish: 'matt' });
      return { type: 'crate', materials: mats.map, root: group('crate', [0, 0, 0], [box('b', [n.size, n.size, n.size], [0, n.size / 2, 0], 'wood', 'body')]), meta: {} };
    },
    frontZ: 0,
    camera: { walled: false },
    context: 'terrace',
  });
  const scene = buildScene({ visual: { type: 'crate', size: 800 }, components: [] });
  assert.equal(scene.family, 'crate');
  assert.equal(scene.products[0].description.root.children[0].size[0], 800);
  assert.throws(() => buildScene({ visual: { type: 'crate', size: 5 } }), /crate.size/);
});

test('registerFamily validates its argument', () => {
  assert.throws(() => registerFamily('bad/name', {}), TypeError);
  assert.throws(() => registerFamily('x', { normalize() {} }), TypeError);
});

test('context options: pergola walls per side and wall colour', async () => {
  const { findAll } = await import('../src/scene.js');
  const item = { visual: { type: 'pergola/bioclimatic', width: 4000, depth: 3000, height: 2500, posts: 4 } };
  const names = (opts) => {
    const ctx = buildScene(item, { context: opts }).products.find((p) => p.key === 'context');
    return { walls: findAll(ctx.description, (n) => n.part === 'wall').map((n) => n.name), color: ctx.description.materials.wall.color };
  };
  assert.deepEqual(names(true).walls, []); // free standing: no wall by default
  assert.deepEqual(names({ walls: ['back', 'left'] }).walls, ['wall', 'wall.left']);
  assert.equal(names({ wallColor: '#b5523b' }).color, '#b5523b');
  assert.equal(names(true).color, '#d8d5ce');
});

test('window context has a roof edge', async () => {
  const { findAll } = await import('../src/scene.js');
  const ctx = buildScene({ visual: { type: 'window/casement', width: 1200, height: 1400 } }).products.find((p) => p.key === 'context');
  assert.ok(findAll(ctx.description, (n) => n.part === 'roof').length >= 2);
});
