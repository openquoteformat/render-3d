import { test } from 'node:test';
import assert from 'node:assert/strict';
import { frameCamera, viewOf, VIEWS } from '../src/framing.js';
import { canTween, lerpItem, easeInOut } from '../src/tween.js';

// Projects a point with the camera returned by frameCamera: returns normalised device coordinates.
function ndc(f, p, { fov = 35, aspect = 1 }) {
  const fw = f.target.map((t, i) => t - f.position[i]);
  const fl = Math.hypot(...fw);
  const fwd = fw.map((v) => v / fl);
  const right = (() => { const r = [-fwd[2], 0, fwd[0]]; const l = Math.hypot(...r); return r.map((v) => v / l); })(); // cross(fwd, up)
  const up = [right[1] * fwd[2] - right[2] * fwd[1], right[2] * fwd[0] - right[0] * fwd[2], right[0] * fwd[1] - right[1] * fwd[0]]; // cross(right, fwd)
  const q = p.map((v, i) => v - f.position[i]);
  const dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
  const depth = dot(q, fwd);
  const t = Math.tan((fov * Math.PI) / 360);
  return [dot(q, right) / (depth * t * aspect), dot(q, up) / (depth * t)];
}

const corners = (b) => [0, 1].flatMap((i) => [0, 1].flatMap((j) => [0, 1].map((k) => [i ? b.max[0] : b.min[0], j ? b.max[1] : b.min[1], k ? b.max[2] : b.min[2]])));

for (const [name, b, aspect] of [
  ['wide gate', { min: [-2000, 0, -150], max: [2000, 1900, 150] }, 4 / 3],
  ['tall door', { min: [-500, 0, -100], max: [500, 2200, 100] }, 4 / 3],
  ['pergola', { min: [-2500, 0, -2000], max: [2500, 2500, 2000] }, 1],
  ['portrait', { min: [-1000, 0, -100], max: [1000, 1400, 100] }, 0.6],
]) {
  test(`framing fits every corner (${name}) and touches the margin on one axis`, () => {
    for (const view of Object.keys(VIEWS)) {
      const v = viewOf(view);
      const f = frameCamera(b, { aspect, azimuth: v.azimuth, elevation: v.elevation, margin: 1.1 });
      const m = corners(b).map((c) => ndc(f, c, { aspect })).flat().map(Math.abs);
      const max = Math.max(...m);
      assert.ok(max <= 1 / 1.1 + 1e-6, `${view}: a corner is outside (${max})`);
      assert.ok(max >= 1 / 1.1 - 1e-6, `${view}: not tight (${max})`);
    }
  });
}

test('the camera looks at the centre of the bounds, from the requested side', () => {
  const b = { min: [0, 0, 0], max: [2000, 1000, 400] };
  const f = frameCamera(b, { azimuth: 0, elevation: 0 });
  assert.deepEqual(f.target, [1000, 500, 200]);
  assert.ok(Math.abs(f.position[0] - 1000) < 1e-6 && f.position[2] > 200, 'in front (+z)');
  const back = frameCamera(b, VIEWS.interior);
  assert.ok(back.position[2] < 200, 'interior view from -z');
});

test('unknown view names are refused', () => assert.throws(() => viewOf('top'), /Unknown thumbnail view/));

test('tween: only numeric differences interpolate', () => {
  const a = { visual: { type: 'gate/swing', width: 3000, color: { ral: '7016' }, leaves: [1, 2] } };
  const b = { visual: { type: 'gate/swing', width: 4000, color: { ral: '7016' }, leaves: [1, 4] } };
  assert.ok(canTween(a, b));
  assert.equal(lerpItem(a, b, 0.5).visual.width, 3500);
  assert.deepEqual(lerpItem(a, b, 0.5).visual.leaves, [1, 3]);
  assert.equal(lerpItem(a, b, 1).visual.color.ral, '7016');
  assert.ok(!canTween(a, { visual: { ...b.visual, color: { ral: '9016' } } }), 'a colour change is not tweened');
  assert.ok(!canTween(a, a), 'no difference');
  assert.ok(!canTween(a, { visual: { ...b.visual, leaves: [1] } }), 'different shape');
  assert.equal(easeInOut(0), 0);
  assert.equal(easeInOut(1), 1);
  assert.equal(easeInOut(0.5), 0.5);
});
