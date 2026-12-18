// Pure parts of the presentation features: AR anchor and .usdz checks, named views, what moves and when.
import test from 'node:test';
import assert from 'node:assert/strict';
import { zipSync, strToU8 } from 'three/addons/libs/fflate.module.js';
import { arAnchorOf, listZip, checkUSDZ, supportsQuickLook } from '../src/ar.js';
import { viewPose, VIEW_NAMES, EYE_HEIGHT } from '../src/views.js';
import { movables, valueAt, bump, frameAt, applyMember } from '../simulator/animation.js';

test('ar: a pergola stands on the floor, screens and shutters hang on a wall', () => {
  assert.equal(arAnchorOf('pergola/bioclimatic'), 'floor');
  assert.equal(arAnchorOf('screen/zip'), 'wall');
  assert.equal(arAnchorOf('roller-shutter'), 'wall');
  assert.equal(arAnchorOf('window/casement'), 'wall');
  assert.equal(arAnchorOf('furniture/kitchen-base'), 'floor');
  assert.equal(arAnchorOf(undefined), 'floor');
});

test('ar: quick look probe tolerates a missing document', () => {
  assert.equal(supportsQuickLook(null), false);
  assert.equal(supportsQuickLook({ createElement: () => ({ relList: { supports: (t) => t === 'ar' } }) }), true);
});

test('ar: checkUSDZ accepts an aligned stored zip and rejects the rest', () => {
  // the same packing as three.js USDZExporter: stored entries, data aligned on 64 bytes through the `extra` field
  const files = { 'model.usda': strToU8('#usda 1.0\n'), 'tex/a.png': new Uint8Array(100).fill(7) };
  let pos = 0;
  const entries = {};
  for (const [name, data] of Object.entries(files)) {
    const head = 30 + strToU8(name).length + 4;
    const pad = (64 - ((pos + head) % 64)) % 64;
    entries[name] = [data, { level: 0, extra: { 12345: new Uint8Array(pad) } }];
    pos += head + pad + data.length;
  }
  const good = zipSync(entries, { level: 0 });
  assert.deepEqual(listZip(good).map((e) => e.name), ['model.usda', 'tex/a.png']);
  assert.deepEqual(checkUSDZ(good), []);
  const bad = zipSync({ 'model.usda': [strToU8('#usda 1.0\n'), { level: 0 }], 'b.png': [new Uint8Array(10), { level: 0 }] }, { level: 0 });
  assert.ok(checkUSDZ(bad).some((p) => /aligned/.test(p)));
  assert.ok(checkUSDZ(zipSync({ 'x.txt': [strToU8('a'), { level: 0 }] }, { level: 0 })).some((p) => /first entry/.test(p)));
});

test('views: every named view looks at the product from a sensible place', () => {
  const b = { min: [-2000, 0, -1500], max: [2000, 2500, 1500] };
  for (const name of VIEW_NAMES) {
    const p = viewPose(name, b);
    assert.equal(p.position.length, 3);
    assert.ok(p.position.every(Number.isFinite), name);
    assert.ok(p.position[1] > 0, `${name}: above the ground`);
  }
  const front = viewPose('front', b);
  assert.ok(Math.abs(front.position[0]) < 1 && front.position[2] > 1500, 'front: on the exterior side, centred');
  const side = viewPose('side', b);
  assert.ok(side.position[0] > 3000 && Math.abs(side.position[2]) < 600, 'side: from the right');
  assert.ok(viewPose('top', b).position[1] > 6000, 'top: well above');
  assert.equal(viewPose('eye', b).position[1], EYE_HEIGHT);
  assert.throws(() => viewPose('upside-down', b), /Unknown view/);
});

const item = {
  visual: { type: 'pergola/bioclimatic', width: 4000, depth: 3500, height: 2500, bladeAngle: 0 },
  components: [
    { id: 'store_l1', instances: [{ visual: { type: 'screen/zip', width: 3500, height: 2300 } }] },
    { id: 'wall_w2', instances: [{ visual: { type: 'sliding-wall', width: 4000, height: 2300, panels: 2 } }, { visual: { type: 'sliding-wall/fixed', width: 1000, height: 2300 } }] },
    { id: 'empty', instances: [] },
  ],
};

test('animation: louvres, screens and sliding walls move; fixed walls and fabric roofs do not', () => {
  const m = movables(item);
  assert.deepEqual(m.map((x) => [x.kind, x.field, x.at.join('.')]), [['blades', 'bladeAngle', ''], ['screen', 'open', '0.0'], ['wall', 'open', '1.0']]);
  assert.deepEqual(movables({ visual: { type: 'pergola/retractable', bladeAngle: 0 } }), []);
  assert.deepEqual(movables({ visual: { type: 'door/entrance' } }), []);
});

test('animation: a member leaves its configured value, comes back, and the loop is periodic', () => {
  const [blades, screen] = movables(item);
  assert.equal(valueAt(blades, 0), 0);
  assert.equal(valueAt(blades, 12 * 0.3), 80); // plateau
  assert.ok(Math.abs(valueAt(blades, 12) - 0) < 1e-9);
  assert.equal(valueAt(screen, 0), 0); // the screens start later than the louvres
  assert.ok(valueAt(screen, 12 * 0.5) > 0.99);
  assert.ok(valueAt(screen, 5) === valueAt(screen, 5 + 12) || Math.abs(valueAt(screen, 5) - valueAt(screen, 17)) < 1e-9);
  assert.equal(bump(0), 0); assert.equal(bump(0.3), 1); assert.equal(bump(1), 0);
});

test('animation: frameAt copies, applyMember sets the field at its path', () => {
  const list = movables(item);
  const f = frameAt(item, list, 12 * 0.4);
  assert.equal(item.visual.bladeAngle, 0, 'the source is untouched');
  assert.equal(f.visual.bladeAngle, 80);
  assert.ok(f.components[0].instances[0].visual.open > 0.9);
  const c = structuredClone(item);
  applyMember(c, list[2], 0.5);
  assert.equal(c.components[1].instances[0].visual.open, 0.5);
});

test('animation: an item already open goes to closed', () => {
  const m = movables({ visual: { type: 'screen/zip', open: 0.9 } });
  assert.equal(m[0].to, 0);
});
