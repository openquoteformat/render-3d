// Pure parts of the simulator: the item model (core, tariff-free) and the demo producer (controls + session,
// which use the reader). The reader lives in the sibling `tools` repository; the producer tests skip without it.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { register } from 'node:module';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { visualProjection, itemPatch, rootTypeChanged, splitOps, tweenOps, ease, panelsModel, getAt } from '../simulator/item-model.js';

const here = (p) => fileURLToPath(new URL(p, import.meta.url));
const item = (name) => JSON.parse(readFileSync(here(`../simulator/items/${name}.json`), 'utf8'));
const readerBrowser = here('../../tools/reader/src/browser.js');
const haveReader = existsSync(readerBrowser);

test('visualProjection keeps only visuals, recursively', () => {
  const p = visualProjection(item('window-shutter'));
  assert.equal(p.visual.type, 'window/casement');
  assert.equal(p.components[0].id, 'shutter');
  assert.equal(p.components[0].instances[0].visual.mount, 'top');
  assert.equal(p.lines, undefined);
});

test('itemPatch is minimal and ignores prices', () => {
  const a = item('pergola-led');
  const b = structuredClone(a);
  b.visual.led = 'none';
  b.total = '1.00'; // not a visual change
  assert.deepEqual(itemPatch(a, b), [{ op: 'replace', path: '/visual/led', value: 'none' }]);
  assert.deepEqual(itemPatch(a, a), []);
});

test('itemPatch reaches component instances by index; rootTypeChanged detects a new product type', () => {
  const a = item('window-shutter');
  const b = structuredClone(a);
  b.components[0].instances[0].visual.open = 0.2;
  assert.deepEqual(itemPatch(a, b), [{ op: 'replace', path: '/components/0/instances/0/visual/open', value: 0.2 }]);
  assert.equal(rootTypeChanged(a, b), false);
  assert.equal(rootTypeChanged(a, item('entrance-door')), true);
});

test('splitOps tweens open states and applies the rest at once; tweenOps interpolates', () => {
  const shown = { visual: { open: 0, width: 1000, leaves: [{ open: 0.5 }] } };
  const ops = [
    { op: 'replace', path: '/visual/open', value: 1 },
    { op: 'replace', path: '/visual/width', value: 1200 },
    { op: 'replace', path: '/visual/leaves/0/open', value: 0 },
  ];
  const { now, tween } = splitOps(ops, shown);
  assert.deepEqual(now.map((o) => o.path), ['/visual/width']);
  assert.deepEqual(tween.map((t) => [t.path, t.from, t.to]), [['/visual/open', 0, 1], ['/visual/leaves/0/open', 0.5, 0]]);
  assert.deepEqual(tweenOps(tween, 0.5).map((o) => o.value), [0.5, 0.25]);
  assert.equal(ease(0), 0);
  assert.equal(ease(1), 1);
  assert.equal(getAt(shown, '/visual/leaves/0/open'), 0.5);
});

test('panelsModel: total excl. tax, eco kept apart, measures, component lines', () => {
  const m = panelsModel(item('window-shutter'));
  assert.equal(m.total, '1298.64');
  assert.deepEqual(m.eco.map((e) => [e.scheme, e.total]), [['FR-REP-PMCB', '1.59'], ['FR-DEEE', '0.35']]);
  assert.equal(m.measures[0].text, '88.26 kg');
  assert.deepEqual(m.groups.map((g) => g.title), ['Pvc 2', 'Shutter']);
  assert.ok(m.groups.every((g) => g.lines.every((l) => l.kind !== 'eco')));
  // a bare configured item (no prices at all) is fine
  const bare = panelsModel({ visual: { type: 'door' } });
  assert.equal(bare.total, null);
  assert.deepEqual(bare.groups, []);
});

test('every bundled item builds a 3D scene', async () => {
  const { buildScene } = await import('../src/index.js');
  for (const e of JSON.parse(readFileSync(here('../simulator/items/index.json'), 'utf8'))) {
    const scene = buildScene(item(e.id));
    assert.ok(scene.products.length >= 2, e.id);
  }
});

// --- demo producer ---------------------------------------------------------------------------------
// The producer imports '@openquoteformat/reader/browser'; in Node that name is mapped by a resolve hook.
async function producer() {
  const hooks = `export async function resolve(s, c, next) { return s === '@openquoteformat/reader/browser' ? { url: ${JSON.stringify(pathToFileURL(readerBrowser).href)}, shortCircuit: true } : next(s, c); }`;
  register(`data:text/javascript,${encodeURIComponent(hooks)}`);
  const [{ Session }, { controlsModel }, reader] = await Promise.all([import('../simulator/session.js'), import('../simulator/controls.js'), import(pathToFileURL(readerBrowser).href)]);
  const tariff = reader.loadTariff(JSON.parse(readFileSync(here('../../spec/examples/window/tariff.json'), 'utf8')));
  return { Session, controlsModel, tariff, reader };
}

test('controls model from a reader result: choices, numbers, hidden controls, components', { skip: !haveReader }, async () => {
  const { Session, controlsModel, tariff } = await producer();
  const s = new Session(tariff, 'pvc_1');
  const { result } = s.evaluate();
  const m = controlsModel(tariff, 'pvc_1', result);
  const byId = Object.fromEntries(m.controls.map((c) => [c.id, c]));
  assert.equal(byId.width.type, 'number');
  assert.equal(byId.width.min, 500);
  assert.equal(byId.width.max, 2400);
  assert.equal(byId.handle_height.max, 1200); // "height - 200" with height 1400
  assert.deepEqual(byId.opening.options.map((o) => o.id), ['tilt_turn', 'casement', 'fixed']);
  assert.equal(byId.opening.options[0].label, 'Tilt and turn');
  assert.equal(byId.glass.group, 'Glazing and handle');
  assert.equal(m.components[0].id, 'shutter');
  assert.deepEqual(m.components[0].accepts.map((a) => a.id), ['rs_box']);
  // a fixed light hides the handle height; two sashes hide the hinge side
  s.setValue([], 'opening', 'fixed');
  const fixed = controlsModel(tariff, 'pvc_1', s.result);
  assert.equal(fixed.controls.some((c) => c.id === 'handle_height'), false);
  const two = new Session(tariff, 'pvc_2');
  two.evaluate();
  assert.equal(controlsModel(tariff, 'pvc_2', two.result).controls.some((c) => c.id === 'hinge'), false);
});

test('session: change -> evaluate -> reader diffVisual; components get their own controls', { skip: !haveReader }, async () => {
  const { Session, controlsModel, tariff } = await producer();
  const s = new Session(tariff, 'pvc_2');
  s.evaluate();
  const r = s.setValue([], 'glass', 'frosted');
  assert.deepEqual(r.patch, [{ op: 'replace', path: '/visual/glazing/frosted', value: true }]);
  const r2 = s.addComponent([], 'shutter', 'rs_box');
  assert.ok(r2.patch.some((o) => o.path === '/components/shutter/0' && o.op === 'add'));
  const m = controlsModel(tariff, 'pvc_2', s.result);
  const inst = m.components[0].instances[0];
  assert.equal(inst.product, 'rs_box');
  assert.ok(inst.model.controls.some((c) => c.id === 'slat_color'));
  s.setValue([['shutter', 0]], 'slat_color', 'oak');
  assert.equal(s.result.components[0].instances[0].visual.slatColor.finish, 'wood');
  s.removeComponent([], 'shutter', 0);
  assert.equal(s.result.components[0].instances.length, 0);
});

test('session: the options are passed to the reader (restrictions of the dealer conditions, Part 1 section 13.3)', { skip: !haveReader }, async () => {
  const { Session, tariff } = await producer();
  const supplier = tariff.document.supplier.id;
  const conditions = { oqf: '0.1', supplier, codes: {}, restrictions: [{ id: 'no-frosted', target: { property: 'glass', value: 'frosted' }, mode: 'block', message: 'Not offered.' }] };
  const s = new Session(tariff, 'pvc_2', { conditions });
  s.evaluate();
  const glass = s.result.properties.find((p) => p.id === 'glass');
  assert.equal(glass.allowed.includes('frosted'), false);
  assert.equal(glass.restrictions[0].text, 'Not offered.');
  s.setValue([], 'glass', 'frosted'); // forcing it: refused with the message `restricted`
  assert.equal(s.result.status, 'blocked');
  assert.ok(s.result.messages.some((m) => m.code === 'restricted' && m.on === 'glass'));
});

test('a configured item given by the simulator core drives the viewer patch: item diff == reader diff for the window example', { skip: !haveReader }, async () => {
  const { Session, tariff } = await producer();
  const s = new Session(tariff, 'pvc_2');
  const a = s.evaluate().result;
  const { result: b, patch } = s.setValue([], 'handle_height', 900);
  const mine = itemPatch(a, b);
  assert.equal(mine.length, patch.length);
  assert.equal(mine[0].value, patch[0].value);
});
