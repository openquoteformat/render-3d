import test from 'node:test';
import assert from 'node:assert/strict';

// The public entry point must load in Node (three.js is only touched when createViewer is called).
test('public API exports', async () => {
  const api = await import('../src/index.js');
  for (const name of ['createViewer', 'buildScene', 'buildVisual', 'applyPatch', 'diffVisual', 'resolveColor', 'RAL', 'VisualError']) {
    assert.ok(name in api, name);
  }
  assert.equal(typeof api.createViewer, 'function');
});
