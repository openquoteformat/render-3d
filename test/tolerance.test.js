// The renderer is tolerant of real-world visuals: an invalid OPTIONAL member is dropped with a warning and the rest is drawn;
// only a missing or unknown type, or missing / invalid dimensions, prevent drawing.
import test from 'node:test';
import assert from 'node:assert/strict';
import { buildScene, buildVisual, normalizeVisual } from '../src/builders/index.js';
import { VisualError, warnings } from '../src/colors.js';
import { findAll } from '../src/scene.js';

const win = (extra = {}) => ({ type: 'window/casement', width: 1200, height: 1400, ...extra });

/** Runs `fn` and returns the warnings it produced. */
function warned(fn) {
  const seen = [];
  const old = warnings.handler;
  warnings.handler = (m) => seen.push(m);
  try { fn(); } finally { warnings.handler = old; }
  return seen;
}

test('muntins with 0 rows and 0 columns mean no muntins (and no warning)', () => {
  const w = warned(() => {
    const d = buildVisual(win({ muntins: { rows: 0, cols: 0 } }));
    assert.equal(findAll(d.root, (n) => /muntin/.test(n.name ?? '')).length, 0);
    assert.equal(d.meta.muntins, null);
  });
  assert.deepEqual(w, []);
});

test('muntins with 0 in one direction only draw the other direction', () => {
  const d = buildVisual(win({ muntins: { rows: 0, cols: 3 } }));
  const names = findAll(d.root, (n) => /muntin/.test(n.name ?? '')).map((n) => n.name);
  assert.ok(names.length > 0 && names.every((n) => /muntin\.v/.test(n)));
});

test('an invalid optional member is dropped with a warning and the rest still draws', () => {
  const w = warned(() => {
    const n = normalizeVisual(win({ muntins: { rows: 99, cols: 2 }, material: 'glass', leaves: [{ opening: 'portal', hinge: 'right' }] }));
    assert.deepEqual(n.muntins, { rows: 1, cols: 2 }); // muntins.rows alone is dropped
    assert.equal(n.material, 'pvc');
    assert.equal(n.leaves[0].opening, 'fixed'); // only the offending leaf of the nested member goes
    assert.equal(n.leaves[0].hinge, 'right');
  });
  assert.equal(w.length, 3);
  assert.ok(w.every((m) => /ignoring invalid optional member/.test(m)));
});

test('only the offending leaf of a nested member is dropped', () => {
  const rs = { type: 'roller-shutter/external', width: 1200, height: 1400, box: { kind: 'installation', color: { hex: '#123456' } } };
  warned(() => {
    const n = normalizeVisual(rs);
    assert.equal(n.box.color.hex, '#123456');
    assert.equal(n.box.kind, 'external');
  });
});

test('an invalid colour is ignored too', () => {
  warned(() => {
    const n = normalizeVisual(win({ exteriorColor: { hex: 'not-a-colour' }, interiorColor: 42 }));
    assert.ok(n.exterior.hex && n.interior.hex);
  });
});

test('unknown members are ignored', () => {
  const w = warned(() => assert.ok(buildVisual(win({ sparkle: true, nested: { a: 1 } })).root));
  assert.deepEqual(w, []);
});

test('a missing / unknown type or missing / invalid dimensions still throw', () => {
  assert.throws(() => buildVisual({ width: 1000, height: 1000 }), VisualError);
  assert.throws(() => buildVisual({ type: 'spaceship/x', width: 1000, height: 1000 }), VisualError);
  assert.throws(() => buildVisual({ type: 'window/casement', height: 1000 }), /window.width is required/);
  assert.throws(() => buildVisual({ type: 'window/casement', width: 'wide', height: 1000 }), /window.width/);
});

test('a scene with a tolerated component still draws the whole item', () => {
  const item = { visual: win(), components: [{ id: 'shutter', instances: [{ visual: { type: 'roller-shutter/external', mount: 'top', width: 1200, height: 1400, operation: 'pedal' } }] }] };
  warned(() => assert.ok(buildScene(item).products.some((p) => p.key === 'components/shutter/0')));
});
