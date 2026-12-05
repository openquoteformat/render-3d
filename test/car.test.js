import test from 'node:test';
import assert from 'node:assert/strict';
import { buildScene, buildVisual, normalizeVisual } from '../src/builders/index.js';
import { findAll, boundsOf } from '../src/scene.js';
import { warnings, resolveColor, FINISHES } from '../src/colors.js';
import { TEXTURES } from '../src/textures.js';

const car = (extra = {}) => ({ type: 'car/sedan', ...extra });
const parts = (d, p) => findAll(d, (n) => n.part === p);
const names = (d, prefix) => findAll(d, (n) => n.name?.startsWith(prefix));
function warned(fn) {
  const seen = [];
  const old = warnings.handler;
  warnings.handler = (m) => seen.push(m);
  try { fn(); } finally { warnings.handler = old; }
  return seen;
}

test('car: a bare visual draws with defaults, with no size in the visual', () => {
  const d = buildVisual(car());
  assert.equal(d.meta.kind, 'car');
  assert.equal(d.meta.trim, 'medium');
  assert.equal(d.meta.roof, 'standard');
  assert.equal(d.meta.wheelDiameter, 17);
  assert.equal(d.meta.wheelStyle, 'alloy-5');
  assert.equal(d.meta.headlights, 'halogen');
  assert.equal(d.meta.towbar, false);
  assert.equal(parts(d, 'tyre').length > 0, true);
});

test('car: the tariff sends null members and { hex: null } colours: defaults, roof and mirrors follow the body', () => {
  const n = normalizeVisual(car({
    trim: null, bodyColor: { hex: '#1d2b4a', finish: 'metallic' }, roof: null, roofColor: { hex: null },
    wheels: { diameter: null, style: null, color: { hex: null } }, headlights: null, tintedWindows: null,
    roofBars: null, towbar: null, mirrorColor: { hex: null }, chromeTrim: null,
  }));
  assert.equal(n.trim, 'medium');
  assert.equal(n.roofColor, null);
  assert.equal(n.mirrorColor, null);
  assert.equal(n.wheels.diameter, 17);
  assert.equal(n.wheels.color.hex, '#c9ccd0');
  const d = buildVisual(n);
  assert.equal(d.materials.roofpaint.color, '#1d2b4a');
  assert.equal(d.materials.mirrorpaint.color, '#1d2b4a');
  assert.equal(d.meta.bicolour, false);
});

test('car: trim sets the defaults of wheels and headlights', () => {
  assert.deepEqual([normalizeVisual(car({ trim: 'essential' })).wheels.diameter, normalizeVisual(car({ trim: 'essential' })).wheels.style], [16, 'steel-cover']);
  assert.equal(normalizeVisual(car({ trim: 'premium' })).headlights, 'led');
});

test('car: invalid optional members are dropped with a warning, the rest is kept', () => {
  const seen = warned(() => {
    const n = normalizeVisual(car({ trim: 'sport', roof: 'glass', wheels: { diameter: 21, style: 'alloy-twin' }, bodyColor: { hex: '#b3202a', finish: 'satin' }, towbar: 'yes' }));
    assert.equal(n.trim, 'medium');
    assert.equal(n.roof, 'standard');
    assert.equal(n.wheels.diameter, 17);
    assert.equal(n.wheels.style, 'alloy-twin');
    assert.equal(n.bodyColor.hex, '#b3202a');
    assert.equal(n.bodyColor.finish, 'gloss');
    assert.equal(n.towbar, false);
  });
  assert.ok(seen.length >= 4);
});

test('car: the metallic finish exists, with a flake texture, and the others are untouched', () => {
  assert.ok(FINISHES.includes('metallic'));
  for (const f of ['matt', 'satin', 'gloss', 'textured', 'wood']) assert.ok(FINISHES.includes(f));
  assert.equal(resolveColor({ hex: '#123456', finish: 'metallic' }).finish, 'metallic');
  assert.ok(TEXTURES.flake && TEXTURES.asphalt);
  const d = buildVisual(car({ bodyColor: { hex: '#5b5f64', finish: 'metallic' } }));
  assert.equal(d.materials.paint.finish, 'metallic');
  assert.equal(buildVisual(car({ bodyColor: { hex: '#b3202a', finish: 'gloss' } })).materials.paint.clearcoat, 1);
  assert.equal(buildVisual(car({ bodyColor: { hex: '#b3202a', finish: 'matt' } })).materials.paint.clearcoat, undefined);
});

test('car: the size is that of a saloon (4.6 m long, 1.82 m wide body, 1.45 m high), standing on the ground', () => {
  const b = boundsOf(buildVisual(car()));
  const L = b.max[0] - b.min[0], H = b.max[1] - b.min[1];
  assert.ok(Math.abs(b.min[1]) < 1e-6, 'tyres touch the ground');
  assert.ok(L > 4550 && L < 4800, `length ${L}`);
  assert.ok(H > 1420 && H < 1500, `height ${H}`);
  assert.ok(b.max[2] - b.min[2] < 1980 && b.max[2] - b.min[2] > 1800);
  const d = buildVisual(car());
  assert.equal(d.meta.wheelbase, 2750);
});

test('car: four wheels of 650 mm outer diameter, the rim grows with the diameter', () => {
  const rimOf = (D) => {
    const d = buildVisual(car({ wheels: { diameter: D, style: 'alloy-5' } }));
    assert.equal(findAll(d, (n) => n.kind === 'group' && /^wheel\.[fr][rl]$/.test(n.name)).length, 4);
    const wheelB = (() => { // radius of the tyre ring = the biggest section point
      const t = names(d, 'wheel.fr.tyre.tread')[0];
      return Math.max(...t.section.map((p) => Math.hypot(p[0], p[1])));
    })();
    assert.ok(Math.abs(wheelB - 325) < 0.5, `outer radius ${wheelB}`);
    const inner = Math.min(...names(d, 'wheel.fr.tyre.tread')[0].section.map((p) => Math.hypot(p[0], p[1])));
    return inner;
  };
  const r = [16, 17, 18, 19].map(rimOf);
  for (let i = 1; i < r.length; i++) assert.ok(r[i] > r[i - 1] + 10);
  assert.ok(Math.abs(r[0] - (16 * 12.7 + 2)) < 0.5);
});

test('car: the wheel styles differ', () => {
  const sig = (style) => {
    const d = buildVisual(car({ wheels: { diameter: 17, style } }));
    return { spokes: findAll(d, (n) => n.part === 'spoke' && n.name.startsWith('wheel.fr.')).length, nodes: findAll(d, () => true).length };
  };
  const all = ['steel-cover', 'alloy-5', 'alloy-twin', 'alloy-sport'].map(sig);
  assert.equal(new Set(all.map((s) => `${s.spokes}/${s.nodes}`)).size, 4);
  assert.equal(all[1].spokes, 5);
  assert.equal(all[2].spokes, 10);
  assert.equal(all[3].spokes, 14);
  const cover = buildVisual(car({ wheels: { style: 'steel-cover' } }));
  assert.ok(names(cover, 'wheel.fr.cover').length > 0);
  assert.equal(buildVisual(car({ wheels: { style: 'alloy-sport', color: { hex: '#222326' } } })).materials.wheel.color, '#222326');
});

test('car: roof variants: opening, glass panel, bi-tone roof', () => {
  const std = buildVisual(car());
  assert.equal(parts(std, 'roofglass').length, 0);
  const sun = buildVisual(car({ roof: 'sunroof' }));
  const pano = buildVisual(car({ roof: 'panoramic' }));
  assert.ok(parts(sun, 'roofglass').length > 0);
  assert.ok(parts(pano, 'roofglass').length > parts(sun, 'roofglass').length);
  const wide = (d) => Math.max(...parts(d, 'roofglass').map((n) => n.position[2] + n.size[2] / 2)) - Math.min(...parts(d, 'roofglass').map((n) => n.position[2] - n.size[2] / 2));
  assert.ok(wide(pano) > wide(sun) + 400, 'the panoramic panel is wider');
  assert.ok(parts(pano, 'roof').length > parts(std, 'roof').length, 'the frame around the opening is in several pieces');
  const bi = buildVisual(car({ bodyColor: { hex: '#f1f1ee', finish: 'gloss' }, roofColor: { hex: '#141414' } }));
  assert.equal(bi.materials.roofpaint.color, '#141414');
  assert.equal(bi.materials.paint.color, '#f1f1ee');
  assert.equal(bi.meta.bicolour, true);
  assert.ok(parts(bi, 'roof').every((n) => n.material === 'roofpaint'));
});

test('car: roof bars, towbar, chrome trim, tinted windows, headlights change the scene', () => {
  const base = buildVisual(car());
  assert.equal(parts(base, 'roofbar').length, 0);
  assert.equal(parts(base, 'towbar').length, 0);
  const bars = buildVisual(car({ roofBars: true }));
  assert.ok(parts(bars, 'roofbar').length >= 8);
  assert.ok(boundsOf(bars).max[1] > boundsOf(base).max[1] + 20, 'the bars stand above the roof');
  const tow = buildVisual(car({ towbar: true }));
  assert.ok(parts(tow, 'towbar').length >= 4);
  assert.ok(boundsOf(tow).min[0] < boundsOf(base).min[0] - 50, 'the ball sticks out behind the bumper');
  const trimmed = buildVisual(car({ chromeTrim: true }));
  assert.ok(names(trimmed, 'trim.belt').length === 2);
  assert.equal(names(base, 'trim.belt').length, 0);
  const tint = buildVisual(car({ tintedWindows: true })), clear = buildVisual(car({ tintedWindows: false }));
  assert.notEqual(tint.materials.glass.color, clear.materials.glass.color);
  const led = buildVisual(car({ headlights: 'led' })), hal = buildVisual(car({ headlights: 'halogen' }));
  assert.ok(parts(led, 'led').length > 0 && names(led, 'headlight.drl').length > 0);
  assert.equal(names(hal, 'headlight.drl').length, 0);
  assert.ok(names(hal, 'headlight.ring').length === 2 && names(led, 'headlight.ring').length === 0);
});

test('car: mirror colour and trim', () => {
  const m = buildVisual(car({ bodyColor: { hex: '#f1f1ee', finish: 'gloss' }, mirrorColor: { hex: '#141414' } }));
  assert.equal(m.materials.mirrorpaint.color, '#141414');
  assert.equal(m.materials.paint.color, '#f1f1ee');
  const ess = buildVisual(car({ trim: 'essential' })), pre = buildVisual(car({ trim: 'premium' }));
  assert.ok(names(ess, 'sill').length > 0 && names(pre, 'fog').length === 2 && names(ess, 'fog').length === 0);
});

test('car: every important combination builds and keeps its shape', () => {
  for (const trim of ['essential', 'medium', 'premium'])
    for (const roof of ['standard', 'sunroof', 'panoramic'])
      for (const style of ['steel-cover', 'alloy-5', 'alloy-twin', 'alloy-sport'])
        for (const finish of ['gloss', 'metallic', 'matt']) {
          const d = buildVisual(car({ trim, roof, bodyColor: { hex: '#5b5f64', finish }, wheels: { diameter: 18, style }, roofColor: { hex: '#141414' }, roofBars: roof === 'standard', towbar: trim === 'premium', chromeTrim: roof !== 'sunroof' }));
          const b = boundsOf(d);
          assert.ok(Number.isFinite(b.max[0]) && b.max[1] < 1560 && Math.abs(b.min[1]) < 1e-6, `${trim}/${roof}/${style}/${finish}`);
        }
});

test('car: a whole item builds with its context (asphalt), no wall, and the product stands on the ground', () => {
  const s = buildScene({ visual: car() });
  assert.equal(s.family, 'car');
  const ctx = s.products.find((p) => p.key === 'context');
  assert.ok(ctx);
  assert.equal(ctx.description.materials.road.tex, 'asphalt');
  assert.equal(findAll(ctx.description, (n) => n.name?.startsWith('wall')).length, 0);
  assert.ok(Math.abs(s.bounds.min[1]) < 1e-6);
});
