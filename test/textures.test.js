import test from 'node:test';
import assert from 'node:assert/strict';
import { TEXTURES, renderTexture } from '../src/textures.js';

test('every procedural texture renders deterministically, with contrast', () => {
  for (const name of Object.keys(TEXTURES)) {
    const a = renderTexture(name), b = renderTexture(name);
    assert.equal(a.data.length, a.size * a.size * 4, name);
    assert.deepEqual(a.data, b.data, `${name} is deterministic`);
    let min = 255, max = 0;
    for (let i = 0; i < a.data.length; i += 4) { min = Math.min(min, a.data[i]); max = Math.max(max, a.data[i]); }
    assert.ok(max - min >= 20, `${name} has contrast`);
  }
  assert.equal(renderTexture('nope'), null);
});

test('textures tile: the edges match their opposite edges', () => {
  for (const name of ['wood', 'concrete', 'quartz', 'tile']) {
    const { size, data } = renderTexture(name);
    const px = (x, y) => data[(y * size + x) * 4];
    let d = 0;
    for (let i = 0; i < size; i++) d += Math.abs(px(0, i) - px(size - 1, i)) + Math.abs(px(i, 0) - px(i, size - 1));
    assert.ok(d / (2 * size) < 30, `${name} seam ${d / (2 * size)}`);
  }
});
