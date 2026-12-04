import test from 'node:test';
import assert from 'node:assert/strict';
import { applyPatch, diffVisual, PatchError } from '../src/patch.js';

const item = {
  visual: { type: 'window/casement', width: 1000, leaves: [{ opening: 'fixed' }, { opening: 'casement' }] },
  components: [{ id: 'shutter', instances: [{ visual: { type: 'roller-shutter', open: 0 } }] }],
};

test('applyPatch: replace, add, remove, does not mutate the input', () => {
  const before = structuredClone(item);
  const out = applyPatch(item, [
    { op: 'replace', path: '/visual/width', value: 1200 },
    { op: 'add', path: '/visual/handle', value: { height: 900 } },
    { op: 'remove', path: '/visual/leaves/0' },
  ]);
  assert.equal(out.visual.width, 1200);
  assert.deepEqual(out.visual.handle, { height: 900 });
  assert.equal(out.visual.leaves.length, 1);
  assert.deepEqual(item, before);
});

test('applyPatch: array append with "-", move, copy, test', () => {
  let out = applyPatch(item, [{ op: 'add', path: '/visual/leaves/-', value: { opening: 'tilt' } }]);
  assert.equal(out.visual.leaves[2].opening, 'tilt');
  out = applyPatch(out, [{ op: 'move', from: '/visual/leaves/2', path: '/visual/leaves/0' }]);
  assert.equal(out.visual.leaves[0].opening, 'tilt');
  out = applyPatch(out, [{ op: 'copy', from: '/visual/width', path: '/visual/height' }, { op: 'test', path: '/visual/height', value: 1000 }]);
  assert.equal(out.visual.height, 1000);
  assert.throws(() => applyPatch(out, [{ op: 'test', path: '/visual/height', value: 5 }]), PatchError);
});

test('applyPatch: component paths by id and by index', () => {
  const a = applyPatch(item, [{ op: 'replace', path: '/components/shutter/0/visual/open', value: 0.5 }]);
  assert.equal(a.components[0].instances[0].visual.open, 0.5);
  const b = applyPatch(item, [{ op: 'replace', path: '/components/0/instances/0/visual/open', value: 0.7 }]);
  assert.equal(b.components[0].instances[0].visual.open, 0.7);
});

test('applyPatch: errors are explicit and atomic', () => {
  assert.throws(() => applyPatch(item, [{ op: 'replace', path: '/visual/nope', value: 1 }]), /does not exist/);
  assert.throws(() => applyPatch(item, [{ op: 'frobnicate', path: '/x' }]), /Unknown operation/);
  assert.throws(() => applyPatch(item, [{ op: 'remove', path: 'visual' }]), /must start with/);
  assert.throws(() => applyPatch(item, 'nope'), PatchError);
});

test('JSON pointer escaping (~0 and ~1)', () => {
  const out = applyPatch({ 'a/b': { 'c~d': 1 } }, [{ op: 'replace', path: '/a~1b/c~0d', value: 2 }]);
  assert.equal(out['a/b']['c~d'], 2);
});

test('diffVisual produces a patch that applyPatch turns into the target', () => {
  const next = structuredClone(item);
  next.visual.width = 1400;
  next.visual.leaves[1].hinge = 'right';
  delete next.visual.type;
  next.visual.glazing = { gloss: 0.5 };
  next.components[0].instances[0].visual.open = 0.4;
  const patch = diffVisual(item, next);
  assert.deepEqual(applyPatch(item, patch), next);
  assert.ok(patch.length >= 4);
});

test('diffVisual is minimal: no-op for equal documents, scalar edit is a single replace', () => {
  assert.deepEqual(diffVisual(item, structuredClone(item)), []);
  const next = structuredClone(item);
  next.visual.width = 5;
  assert.deepEqual(diffVisual(item, next), [{ op: 'replace', path: '/visual/width', value: 5 }]);
});

test('diffVisual replaces arrays of different length', () => {
  const next = structuredClone(item);
  next.visual.leaves.push({ opening: 'tilt' });
  const patch = diffVisual(item, next);
  assert.equal(patch.length, 1);
  assert.equal(patch[0].path, '/visual/leaves');
  assert.deepEqual(applyPatch(item, patch), next);
});
