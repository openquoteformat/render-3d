import test from 'node:test';
import assert from 'node:assert/strict';
import { normalizeCommon, withCommonGeometry, anchorPoint, rotationFor, resolveFace, pickMedia, contextOptionsOf } from '../src/common.js';
import { normalizeVisual, buildScene } from '../src/builders/index.js';
import { warnings } from '../src/colors.js';
import { dimensionLine, dimensionLines, parseDimensionName, dimensionNames } from '../src/dimensions.js';
import { noticeText, fallbackImageOf, presentationOf } from '../src/notice.js';
import { boundsOf, findAll } from '../src/scene.js';

const quiet = (fn) => { const old = warnings.handler; const seen = []; warnings.handler = (m) => seen.push(m); try { return [fn(), seen]; } finally { warnings.handler = old; } };

test('fidelity: the three words, absent = null, another text is dropped with a warning', () => {
  for (const f of ['realistic', 'similar', 'example']) assert.equal(normalizeCommon({ fidelity: f }).fidelity, f);
  assert.equal(normalizeCommon({}).fidelity, null);
  assert.throws(() => normalizeCommon({ fidelity: 'photo' }), /visual\.fidelity must be one of/);
  const [n, seen] = quiet(() => normalizeVisual({ type: 'window/fixed', width: 1000, height: 1000, fidelity: 'nice' }));
  assert.equal(n.common.fidelity, null);
  assert.match(seen[0], /fidelity/);
});

test('common members validate and keep the profile fields working', () => {
  const c = normalizeCommon({
    environment: { support: 'house', reveals: { left: 200, right: 150 }, lintel: 300, depth: 250, mounting: 'reveal', wallFinish: { hex: '#cdbba0' } },
    opening: { width: 1200, height: 1400 }, ordered: { width: 1180, height: 1380, depth: 90 }, overall: { width: 1300, height: 1500 },
    placement: { anchor: 'top-right', side: 'W2' },
    sides: { L1: [{ type: 'accessory/light' }], W1: { face: 'left', items: [] } },
  });
  assert.equal(c.environment.support, 'house');
  assert.equal(c.environment.wallFinish.hex, '#cdbba0');
  assert.deepEqual(c.ordered, { width: 1180, height: 1380, depth: 90 });
  assert.equal(c.placement.anchor, 'top-right');
  assert.equal(c.sides.L1.items.length, 1);
  assert.equal(c.sides.W1.face, 'left');
  // a door's `opening` is a text (the swing): not a dimension layer
  assert.equal(normalizeCommon({ opening: 'inward' }).opening, null);
  assert.throws(() => normalizeCommon({ environment: { lintel: -3 } }), /visual\.environment\.lintel/);
  assert.throws(() => normalizeCommon({ placement: { anchor: 'middle' } }), /placement\.anchor/);
  assert.throws(() => normalizeCommon({ environment: { wallFinish: 'purple-ish' } }), /wallFinish/);
});

test('an invalid optional common member is dropped, the rest is drawn', () => {
  const [n, seen] = quiet(() => normalizeVisual({ type: 'window/fixed', width: 1000, height: 1000, environment: { support: 'house', lintel: 'high' } }));
  assert.equal(n.common.environment.support, 'house');
  assert.equal(n.common.environment.lintel, undefined);
  assert.ok(seen.some((m) => /environment\.lintel/.test(m)));
});

test('ordered feeds width / height / depth when the profile members are absent; the profile names prevail', () => {
  assert.equal(normalizeVisual({ type: 'window/fixed', ordered: { width: 900, height: 1100 } }).width, 900);
  assert.equal(normalizeVisual({ type: 'window/fixed', width: 1000, height: 1100, ordered: { width: 900, height: 1000 } }).width, 1000);
  assert.deepEqual(withCommonGeometry({ type: 'x', width: 5 }), { type: 'x', width: 5 });
  const p = normalizeVisual({ type: 'pergola/bioclimatic', ordered: { width: 4000, depth: 3000, height: 2600 } });
  assert.equal(p.depth, 3000);
});

test('environment.mounting feeds a rolling product, its own mounting prevails', () => {
  const a = normalizeVisual({ type: 'roller-shutter/standard', width: 1200, height: 1400, environment: { mounting: 'reveal' } });
  assert.equal(a.mounting, 'reveal');
  const b = normalizeVisual({ type: 'roller-shutter/standard', width: 1200, height: 1400, mounting: 'facade', environment: { mounting: 'reveal' } });
  assert.equal(b.mounting, 'facade');
});

test('environment draws the wall: opening, reveals, lintel, depth, finish', () => {
  const plain = buildScene({ visual: { type: 'window/fixed', width: 1000, height: 1200 } });
  const env = buildScene({ visual: { type: 'window/fixed', width: 1000, height: 1200, environment: { support: 'wall', reveals: { left: 300, right: 500 }, lintel: 600, depth: 300, wallFinish: { hex: '#b5523b' } }, opening: { width: 1100, height: 1300 } } });
  const ctx = (s) => s.products.find((p) => p.key === 'context').description;
  const wall = (s) => findAll(ctx(s).root, (n) => n.kind === 'slab')[0];
  assert.deepEqual(ctx(env).meta.opening, { x0: -550, x1: 550, y0: 900, y1: 2200 });
  const w = wall(env);
  assert.equal(w.outer[0], -550 - 300);
  assert.equal(w.outer[2], 550 + 500);
  assert.equal(w.outer[3], 2200 + 600);
  assert.equal(w.z1 - w.z0, 300);
  assert.equal(ctx(env).materials.wall.color, '#b5523b');
  assert.equal(ctx(plain).materials.wall.color, '#d8d5ce');
  // the viewer option prevails over the environment
  const user = buildScene({ visual: { type: 'window/fixed', width: 1000, height: 1200, environment: { wallFinish: { hex: '#b5523b' } } } }, { context: { wallColor: '#112233' } });
  assert.equal(user.products.find((p) => p.key === 'context').description.materials.wall.color, '#112233');
  // 'wall' and 'window-opening' have no roof edge, 'house' has one
  const house = buildScene({ visual: { type: 'window/fixed', width: 1000, height: 1200, environment: { support: 'house' } } });
  assert.ok(findAll(ctx(house).root, (n) => n.name === 'roof.fascia').length === 1);
  assert.ok(findAll(ctx(env).root, (n) => n.name === 'roof.fascia').length === 0);
});

test('environment.support: terrace for a pergola, house = back wall, ground / road / roof = a slab', () => {
  const ctxOf = (support, type = 'pergola/bioclimatic') => buildScene({ visual: { type, width: 4000, depth: 3000, height: 2600, posts: 4, environment: { support } } }).products.find((p) => p.key === 'context').description;
  assert.equal(ctxOf('terrace').meta.walls.length, 0);
  assert.deepEqual(ctxOf('house').meta.walls, ['back']);
  assert.equal(ctxOf('road').meta.support, 'road');
  assert.equal(ctxOf('ground').meta.support, 'ground');
  assert.equal(ctxOf('roof').meta.support, 'roof');
  assert.equal(ctxOf('moon-base').meta.walls.length, 0); // an unknown word is ignored
  const w = buildScene({ visual: { type: 'window/fixed', width: 1000, height: 1000, environment: { support: 'terrace' } } }).products.find((p) => p.key === 'context').description;
  assert.equal(w.meta.support, 'deck');
});

test('anchor grid: nine places on the front, other faces, rotation', () => {
  const b = { min: [-1000, 0, -500], max: [1000, 2000, 500] };
  assert.deepEqual(anchorPoint('front', 'top-left', b).position, [-1000, 2000, 500]);
  assert.deepEqual(anchorPoint('front', 'bottom-right', b).position, [1000, 0, 500]);
  assert.deepEqual(anchorPoint('front', 'center', b).position, [0, 1000, 500]);
  assert.deepEqual(anchorPoint('front', 'top', b).position, [0, 2000, 500]);
  assert.deepEqual(anchorPoint('right', 'left', b).position, [1000, 1000, 500]); // seen from the right, left = the front
  assert.deepEqual(anchorPoint('left', 'left', b).position, [-1000, 1000, -500]);
  assert.deepEqual(anchorPoint('top', 'top', b).position, [0, 2000, -500]); // seen from above, top = the back
  assert.deepEqual(anchorPoint('back', 'top-left', b).position, [1000, 2000, -500]);
  assert.deepEqual(anchorPoint('right', 'center', b).normal, [1, 0, 0]);
  assert.deepEqual(rotationFor([0, 0, 1]), [0, 0, 0]);
  assert.deepEqual(rotationFor([1, 0, 0]), [0, Math.PI / 2, 0]);
  assert.equal(resolveFace('left'), 'left');
  assert.equal(resolveFace('W2'), null);
  assert.equal(resolveFace('W2', { sides: { W2: { face: 'right' } } }), 'right');
  assert.equal(resolveFace(undefined), 'front');
});

test('placement: an accessory sits at the requested anchor on the requested side', () => {
  const item = {
    visual: { type: 'pergola/bioclimatic', width: 4000, depth: 3000, height: 2600, posts: 4, sides: { W2: { face: 'right', items: [] } } },
    components: [
      { id: 'motor', instances: [{ visual: { type: 'accessory/motor', placement: { anchor: 'top-right', side: 'W2' } } }] },
      { id: 'light', instances: [{ visual: { type: 'accessory/light', placement: { anchor: 'bottom-left' } } }] },
    ],
  };
  const s = buildScene(item, { context: false });
  const root = s.products[0];
  const rb = boundsOf(root.description);
  const motor = s.products.find((p) => p.key === 'components/motor/0');
  assert.deepEqual(motor.offset, [rb.max[0], rb.max[1], rb.min[2]]); // right face, top, the grid read from the right: right = the back
  assert.equal(motor.description.meta.face, 'right');
  assert.deepEqual(motor.description.root.rotation, [0, Math.PI / 2, 0]);
  const light = s.products.find((p) => p.key === 'components/light/0');
  assert.deepEqual(light.offset, [rb.min[0], rb.min[1], rb.max[2]]);
  // an offset still applies on top
  const moved = buildScene({ ...item, components: [{ id: 'm', instances: [{ visual: { type: 'accessory/motor', offset: [0, 10, 0], placement: { anchor: 'center' } } }] }] }, { context: false });
  assert.equal(moved.products[1].offset[1], (rb.min[1] + rb.max[1]) / 2 + 10);
});

test('an unknown side name is drawn on the front and said so', () => {
  const s = buildScene({ visual: { type: 'pergola/bioclimatic', width: 4000, depth: 3000, height: 2600 }, components: [{ id: 'a', instances: [{ visual: { type: 'accessory/sensor', placement: { side: 'L7' } } }] }] }, { context: false });
  assert.equal(s.products[1].description.meta.face, 'front');
  assert.equal(s.products[1].description.meta.sideKnown, false);
});

test('items of `sides` become accessories on that side', () => {
  const s = buildScene({ visual: { type: 'pergola/bioclimatic', width: 4000, depth: 3000, height: 2600, sides: { L1: { face: 'back', items: [{ type: 'accessory/light', placement: { anchor: 'top' } }] }, L2: [{ type: 'accessory/sensor' }] } } }, { context: false });
  assert.equal(s.products.length, 3);
  assert.equal(s.products[1].description.meta.face, 'back');
  assert.equal(s.products[1].description.meta.anchor, 'top');
  assert.equal(s.products[2].description.meta.face, 'front'); // L2 is not mapped to a face
});

test('media: a model with its fallback image', () => {
  assert.deepEqual(pickMedia([{ path: 'm/lock.glb', role: 'model', fallback: 'm/lock.png' }]), { model: 'm/lock.glb', fallback: 'm/lock.png', photo: null });
  assert.equal(pickMedia([{ path: 'a.jpg', role: 'photo' }]).photo, 'a.jpg');
  assert.deepEqual(pickMedia(undefined), { model: null, fallback: null, photo: null });
  const s = buildScene({ visual: { type: 'pergola/bioclimatic', width: 4000, depth: 3000, height: 2600 }, components: [{ id: 'a', instances: [{ visual: { type: 'accessory/motor', media: [{ path: 'm/motor.glb', role: 'model', fallback: 'm/motor.png' }, { path: '../x.png', role: 'photo' }] } }] }] }, { context: false });
  assert.deepEqual(s.products[1].description.meta.media, { model: 'm/motor.glb', fallback: 'm/motor.png', photo: null });
  assert.equal(normalizeCommon({ media: [{ path: '/abs.png' }, { path: 'a/../b.png' }, { path: 'ok.png' }] }).media.length, 1); // unsafe paths are left out
});

test('dimension lines: named, layered, with the drawn size as the ordered / overall fallback', () => {
  assert.deepEqual(parseDimensionName('ordered.width'), { layer: 'ordered', axis: 'width' });
  assert.deepEqual(parseDimensionName('height'), { layer: 'ordered', axis: 'height' });
  assert.deepEqual(parseDimensionName('opening'), { layer: 'opening', axis: null });
  assert.equal(parseDimensionName('nope.width'), null);
  const common = normalizeCommon({ opening: { width: 1200, height: 1400 }, ordered: { width: 1180 } });
  const box = { min: [-590, 900, 0], max: [590, 2300, 80] };
  const l = dimensionLine('opening.width', common, box, box, { x0: -600, x1: 600, y0: 900, y1: 2300 });
  assert.equal(l.mm, 1200);
  assert.equal(l.label, '1200 mm');
  assert.equal(l.to[0] - l.from[0], 1200);
  assert.equal(dimensionLine('ordered.height', common, box, box).mm, 1400); // not given: the drawn height of the product
  assert.equal(dimensionLine('opening.depth', common, box, box), null); // not given, and never guessed
  assert.equal(dimensionLines('ordered', common, box, box).length, 2);
  assert.deepEqual(dimensionNames(common, { width: 1180, height: 1400, depth: 80 }), ['opening.width', 'opening.height', 'ordered.width', 'ordered.height', 'ordered.depth']);
  // lines of two layers are at different distances
  assert.notEqual(dimensionLine('opening.width', common, box, box).from[2], dimensionLine('overall.width', common, box, box).from[2]);
});

test('fidelity and the non-contractual mention', () => {
  assert.equal(noticeText(), 'Not contractual');
  assert.equal(noticeText(undefined, 'fr'), 'Image non contractuelle');
  assert.equal(noticeText(undefined, 'fr-FR'), 'Image non contractuelle');
  assert.equal(noticeText('Illustration only', 'fr'), 'Illustration only');
  assert.equal(noticeText({ de: 'Unverbindlich' }, 'de'), 'Unverbindlich');
  assert.equal(noticeText({ de: 'Unverbindlich' }, 'es'), 'Not contractual');
  assert.equal(presentationOf('realistic').nonContractual, false);
  assert.equal(presentationOf(null).nonContractual, false);
  assert.equal(presentationOf('similar').nonContractual, false);
  assert.equal(presentationOf('example').nonContractual, true);
  assert.equal(presentationOf('example').reason, 'example');
  assert.equal(presentationOf('realistic', { fallback: true }).reason, 'fallback');
  assert.equal(presentationOf('example', { locale: 'fr' }).text, 'Image non contractuelle');
  assert.equal(fallbackImageOf({ visual: { type: 'x', media: [{ path: 'a.jpg', role: 'photo' }] } }), 'a.jpg');
  assert.equal(fallbackImageOf({ media: [{ path: 'm.glb', role: 'model', fallback: 'm.png' }], visual: {} }), 'm.png');
  assert.equal(fallbackImageOf({ visual: { type: 'x' } }), null);
  assert.equal(buildScene({ visual: { type: 'window/fixed', width: 1000, height: 1000, fidelity: 'example' } }).common.fidelity, 'example');
});

test('contextOptionsOf maps the environment to context options', () => {
  const c = normalizeCommon({ environment: { support: 'house', depth: 250, wallFinish: { ral: '9010' } }, opening: { width: 1, height: 2 } });
  const o = contextOptionsOf(c);
  assert.equal(o.support, 'house');
  assert.equal(o.wallThickness, 250);
  assert.ok(o.wallColor.startsWith('#'));
  assert.deepEqual(o.opening, { width: 1, height: 2 });
});

test('accessory: a heater is a long bar with a glowing element and a halo', async () => {
  const { buildAccessory } = await import('../src/builders/accessory.js');
  const d = buildAccessory(normalizeVisual({ type: 'accessory/heater' }));
  assert.equal(d.meta.kind, 'heater');
  assert.equal(d.meta.size[0], 900);
  assert.equal(d.materials.element.led, true);
  assert.equal(d.root.children.filter((n) => n.kind === 'glow').length, 1);
});
