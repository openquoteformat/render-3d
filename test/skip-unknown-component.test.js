// A component whose family is not supported yet (here an awning) is skipped, not fatal.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { buildScene } from '../src/builders/index.js';

test('unsupported component type is skipped and reported', () => {
  const item = {
    visual: { type: 'pergola/bioclimatic', width: 4000, depth: 3000, height: 2500, posts: 4, structureColor: { ral: '7016' }, bladeColor: { ral: '7016' }, bladeAngle: 0, led: 'none' },
    components: [{ id: 'front_awning', instances: [{ visual: { type: 'awning/x', width: 4000, height: 2400 } }] }],
  };
  const warn = console.warn; console.warn = () => {};
  try {
    const scene = buildScene(item);
    assert.deepEqual(scene.skipped, [{ key: 'components/front_awning/0', type: 'awning/x' }]);
    assert.ok(scene.products.some((p) => p.key === 'root'));
  } finally { console.warn = warn; }
});
