import test from 'node:test';
import assert from 'node:assert/strict';
import { extrude, meshVolume, roundedPolygon, signedArea, slab, triangulate } from '../src/extrude.js';
import { frameRing, mitreAngle } from '../src/profiles.js';
import { boundsOf, extrusion, findAll } from '../src/scene.js';

const RECT = [[0, 0], [0, 20], [10, 20], [10, 0]]; // 10 wide (u) x 20 deep (v)
const member = (mitre, extra = {}) => ({ section: RECT, from: [0, 0, 0], axis: [1, 0, 0], inward: [0, 1, 0], length: 100, mitre, ...extra });

test('extrusion: closed outward mesh, volume of a straight and of a mitred member', () => {
  assert.ok(Math.abs(meshVolume(extrude(member([0, 0]))) - 20000) < 1e-6);
  // 45 degree mitre at both ends removes two triangles of 10 x 10 over the 20 mm depth: 20 * 10 * (100 - 10)
  assert.ok(Math.abs(meshVolume(extrude(member([45, 45]))) - 18000) < 1e-6);
  assert.ok(Math.abs(meshVolume(extrude(member([45, 0]))) - 19000) < 1e-6);
});

test('extrusion: bounds are the outer rectangle whatever the mitre', () => {
  const b = extrude(member([45, 45])).bbox;
  assert.deepEqual(b.min, [0, 0, 0]);
  assert.deepEqual(b.max, [100, 10, 20]);
});

test('extrusion: winding does not depend on the handedness of the axes', () => {
  for (const [axis, inward] of [[[1, 0, 0], [0, 1, 0]], [[0, -1, 0], [1, 0, 0]], [[-1, 0, 0], [0, -1, 0]], [[1, 0, 0], [0, -1, 0]]]) {
    assert.ok(meshVolume(extrude({ ...member([0, 0]), axis, inward, from: [0, 0, 0] })) > 0);
  }
});

test('extrusion: split section gives two material groups, vertices at the split', () => {
  const m = extrude(member([0, 0], { split: 10 }));
  assert.deepEqual(m.groups.map((g) => g.material), [0, 1]);
  assert.equal(m.groups[0].count + m.groups[1].count, m.indices.length);
  assert.ok(m.section.some((p) => p[1] === 10), 'a vertex was inserted at v = split');
});

test('roundedPolygon: arcs replace corners, chamfer gives 2 points, area stays below the sharp one', () => {
  const sharp = signedArea(RECT);
  const chamfered = roundedPolygon([[0, 0, 3, 1], [0, 20], [10, 20], [10, 0]]);
  assert.equal(chamfered.length, 5);
  const rounded = roundedPolygon(RECT.map(([u, v]) => [u, v, 3, 4]));
  assert.equal(rounded.length, 4 * 5);
  assert.ok(Math.abs(signedArea(rounded)) < Math.abs(sharp));
  assert.ok(Math.abs(signedArea(rounded)) > Math.abs(sharp) * 0.95);
});

test('triangulate: concave U section is covered exactly', () => {
  const U = [[0, 0], [10, 0], [10, 3], [8, 3], [8, 2], [2, 2], [2, 8], [8, 8], [8, 7], [10, 7], [10, 10], [0, 10]];
  const tris = triangulate(U);
  const area = tris.reduce((s, [a, b, c]) => s + Math.abs(signedArea([U[a], U[b], U[c]])), 0);
  assert.ok(Math.abs(area - Math.abs(signedArea(U))) < 1e-9);
});

test('mitreAngle: 45 for equal widths, steeper for a narrower member', () => {
  assert.equal(mitreAngle(60, 60), 45);
  assert.ok(mitreAngle(100, 150) > 45 && mitreAngle(150, 100) < 45);
  assert.ok(Math.abs(mitreAngle(100, 150) + mitreAngle(150, 100) - 90) < 1e-9, 'the two cuts of a corner are complementary');
});

test('frameRing: four members with 45 degree mitres, lengths of the outer edges, exact outer bounds', () => {
  const nodes = frameRing('r', { x0: -500, y0: 0, x1: 500, y1: 800 }, { bottom: 60, right: 60, top: 60, left: 60 }, () => RECT, { ext: 'a', part: 'frame' });
  assert.equal(nodes.length, 4);
  assert.deepEqual(nodes.map((n) => n.length), [1000, 800, 1000, 800]);
  assert.ok(nodes.every((n) => n.mitre[0] === 45 && n.mitre[1] === 45));
  const b = boundsOf({ root: { kind: 'group', position: [0, 0, 0], children: nodes } });
  assert.deepEqual([b.min[0], b.max[0], b.min[1], b.max[1]], [-500, 500, 0, 800]);
});

test('frameRing: omitted member makes its neighbours end square; unequal widths give complementary cuts', () => {
  const rect = { x0: 0, y0: 0, x1: 900, y1: 2000 };
  const nodes = frameRing('d', rect, { bottom: 120, right: 90, top: 90, left: 90 }, () => RECT, { ext: 'a', omit: ['bottom'] });
  assert.deepEqual(nodes.map((n) => n.name), ['d.right', 'd.top', 'd.left']);
  assert.equal(nodes[0].mitre[0], 0, 'right member starts square at the floor');
  assert.equal(nodes[2].mitre[1], 0, 'left member ends square at the floor');
  const leaf = frameRing('l', rect, { bottom: 150, right: 100, top: 100, left: 100 }, () => RECT, { ext: 'a' });
  const bottom = leaf.find((n) => n.name === 'l.bottom'), right = leaf.find((n) => n.name === 'l.right');
  assert.ok(Math.abs(bottom.mitre[1] + right.mitre[0] - 90) < 1e-9);
  assert.ok(Math.abs(bottom.mitre[1] - 33.69) < 0.01, 'atan(100 / 150)');
});

test('scene: extrusion nodes carry bounds as size and position (centre)', () => {
  const n = extrusion('x', { section: RECT, from: [10, 20, 30], axis: [1, 0, 0], inward: [0, 1, 0], length: 100 }, 'm', 'p');
  assert.deepEqual(n.size, [100, 10, 20]);
  assert.deepEqual(n.position, [60, 25, 40]);
  assert.equal(findAll({ root: n }, (x) => x.part === 'p').length, 1);
});

test('slab: one closed mesh, volume of the wall minus the opening, reveal faces in their own group', () => {
  const m = slab({ outer: [0, 0, 100, 60], hole: [20, 10, 50, 40], z0: 0, z1: 10 });
  assert.ok(Math.abs(meshVolume(m) - (100 * 60 - 30 * 30) * 10) < 1e-6);
  assert.deepEqual(m.groups.map((g) => g.material), [0, 1]);
  assert.equal(m.groups[1].count, 4 * 6, 'four reveal quads');
});
