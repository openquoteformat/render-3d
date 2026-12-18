import test from 'node:test';
import assert from 'node:assert/strict';
import { buildWindow, buildRollerShutter, buildPergola, buildDoor, buildScene, buildVisual } from '../src/builders/index.js';
import { findAll, findWithWorld, boundsOf } from '../src/scene.js';
import { VisualError } from '../src/colors.js';
import { BOX_SHAPES } from '../src/profiles.js';
import { signedArea } from '../src/extrude.js';

const win = (extra = {}) => ({
  type: 'window/casement',
  width: 1200,
  height: 1400,
  leaves: [{ opening: 'casement', hinge: 'left' }],
  ...extra,
});

// ---- window -------------------------------------------------------------

test('window: outer dimensions match width and height', () => {
  const d = buildWindow(win({ width: 1500, height: 1300 }));
  const frame = findAll(d, (n) => n.part === 'frame');
  const b = boundsOf({ root: { kind: 'group', position: [0, 0, 0], children: frame } });
  assert.equal(b.max[0] - b.min[0], 1500);
  assert.equal(b.max[1] - b.min[1], 1300);
  assert.equal(d.meta.width, 1500);
});

test('window: number of leaves, glass panes and mullions', () => {
  const d = buildWindow(win({ width: 1800, leaves: [{ opening: 'fixed' }, { opening: 'casement' }, { opening: 'fixed' }] }));
  assert.equal(d.meta.leafCount, 3);
  assert.equal(findAll(d, (n) => n.part === 'glass').length, 3);
  assert.equal(new Set(findAll(d, (n) => n.name.startsWith('mullion')).map((n) => n.name.split('.')[0])).size, 2);
});

test('window: handle only on operable leaves, at the requested height', () => {
  const d = buildWindow(win({ height: 1400, handle: { height: 800 }, leaves: [{ opening: 'fixed' }, { opening: 'tilt-turn', hinge: 'right' }] }));
  const plates = findWithWorld(d, (n) => n.name === 'handle.plate');
  assert.equal(plates.length, 1, 'fixed leaf has no handle');
  assert.equal(plates[0].world[1], 800);
  assert.equal(d.meta.leaves[1].handleY, 800);
  assert.equal(d.meta.leaves[0].handleY, null);
});

test('window: handle is on the side opposite to the hinge, on the interior face', () => {
  const left = findWithWorld(buildWindow(win({ leaves: [{ opening: 'casement', hinge: 'left' }] })), (n) => n.name === 'handle.plate')[0];
  const right = findWithWorld(buildWindow(win({ leaves: [{ opening: 'casement', hinge: 'right' }] })), (n) => n.name === 'handle.plate')[0];
  assert.ok(left.world[0] > 0, 'hinge left -> handle on the right');
  assert.ok(right.world[0] < 0, 'hinge right -> handle on the left');
  assert.ok(left.world[2] < -30, 'handle is behind the frame mid plane (interior side)');
});

test('window: hinge side gives the pivot position and swing direction', () => {
  const l = buildWindow(win({ leaves: [{ opening: 'casement', hinge: 'left', open: 1 }] }));
  const r = buildWindow(win({ leaves: [{ opening: 'casement', hinge: 'right', open: 1 }] }));
  assert.ok(l.meta.leaves[0].hingeX < 0);
  assert.ok(r.meta.leaves[0].hingeX > 0);
  // The free edge must move inwards (towards -z) for both: x' z-offset = -x sin(ry) for a point at +/-lw.
  for (const [d, side] of [[l, 1], [r, -1]]) {
    const g = findAll(d, (n) => n.name === 'leaf0')[0];
    const ry = g.rotation[1];
    const zShift = -side * Math.sin(ry); // free edge sits at +side * lw from the hinge axis
    assert.ok(zShift < 0, 'free edge swings inwards');
  }
});

test('window: tilt rotates around the bottom edge, top moves inwards', () => {
  const d = buildWindow(win({ leaves: [{ opening: 'tilt-turn', hinge: 'left', open: 0.5 }] }));
  const g = findAll(d, (n) => n.name === 'leaf0')[0];
  assert.ok(g.rotation[0] < 0 && g.rotation[1] === 0);
  const closed = buildWindow(win({ leaves: [{ opening: 'tilt-turn', hinge: 'left' }] }));
  assert.deepEqual(findAll(closed, (n) => n.name === 'leaf0')[0].rotation, [0, 0, 0]);
});

test('window: muntins count and handedness mirror', () => {
  const d = buildWindow(win({ muntins: { rows: 3, cols: 2 } }));
  // (rows-1) + (cols-1) bars, each in two halves.
  assert.equal(findAll(d, (n) => n.part === 'muntin').length, (2 + 1) * 2);
  const interior = buildWindow(win({ handedness: 'interior', leaves: [{ opening: 'casement', hinge: 'left' }] }));
  assert.equal(interior.meta.leaves[0].hinge, 'right');
});

test('window: colours map to materials; interior and exterior differ', () => {
  const d = buildWindow(win({ interiorColor: { ral: '9016' }, exteriorColor: { ral: '7016', finish: 'wood' } }));
  assert.equal(d.materials['frame.ext'].color, '#383e42');
  assert.equal(d.materials['frame.ext'].finish, 'wood');
  assert.equal(d.materials['frame.int'].color, '#f1f0ea');
});

test('window: glazing options', () => {
  const d = buildWindow(win({ glazing: { gloss: 0.2, frosted: true } }));
  assert.equal(d.materials.glass.gloss, 0.2);
  assert.equal(d.materials.glass.frosted, true);
  assert.equal(d.materials.glass.role, 'glass');
});

// ---- roller shutter ---------------------------------------------------------

const rs = (extra = {}) => ({ type: 'roller-shutter/external', width: 1200, height: 1500, ...extra });

test('shutter: colours', () => {
  const d = buildRollerShutter(rs({ slatColor: { ral: '9016' }, guideColor: { ral: '7016' }, box: { kind: 'external', color: { hex: '#123456' } } }));
  assert.equal(d.materials.slat.color, '#f1f0ea');
  assert.equal(d.materials.guide.color, '#383e42');
  assert.equal(d.materials.box.color, '#123456');
});

// ---- pergola ---------------------------------------------------------------------

const pg = (extra = {}) => ({ type: 'pergola/bioclimatic', width: 4000, depth: 3500, height: 2500, posts: 4, ...extra });

test('pergola: post count 2 or 4, footprint and height', () => {
  assert.equal(buildPergola(pg({ posts: 4 })).meta.postCount, 4);
  const two = buildPergola(pg({ posts: 2 }));
  assert.equal(two.meta.postCount, 2);
  assert.equal(findAll(two, (n) => n.part === 'post').length, 2);
  assert.equal(two.meta.wallMounted, true);
  const b = boundsOf(two);
  assert.equal(b.max[1], 2500);
  assert.equal(b.max[0] - b.min[0], 4000);
  assert.equal(b.max[2] - b.min[2], 3500);
});

test('pergola: 2 posts stand at the front side only', () => {
  const posts = findWithWorld(buildPergola(pg({ posts: 2 })), (n) => n.part === 'post');
  assert.ok(posts.every((p) => p.world[2] > 0));
});

test('pergola: blade angle and count', () => {
  const d = buildPergola(pg({ bladeAngle: 45 }));
  const blades = findAll(d, (n) => /^blade\d+$/.test(n.name));
  assert.equal(blades.length, d.meta.bladeCount);
  assert.ok(blades.every((b) => Math.abs(b.rotation[0] - Math.PI / 4) < 1e-9));
  assert.ok(buildPergola(pg({ depth: 5000 })).meta.bladeCount > buildPergola(pg({ depth: 3000 })).meta.bladeCount);
  assert.ok(findAll(buildPergola(pg({ bladeAngle: 0 })), (n) => /^blade\d+$/.test(n.name)).every((b) => b.rotation[0] === 0));
});

test('pergola: LED presence per mode, with colour', () => {
  assert.equal(buildPergola(pg()).meta.hasLed, false);
  assert.equal(findAll(buildPergola(pg({ led: 'none' })), (n) => n.part === 'led').length, 0);
  const per = buildPergola(pg({ led: 'perimeter', ledColor: '#ff0000' }));
  assert.equal(findAll(per, (n) => n.part === 'led').length, 4);
  assert.equal(per.materials.led.color, '#ff0000');
  assert.equal(per.materials.led.emissive, true);
  const bl = buildPergola(pg({ led: 'blades' }));
  assert.equal(findAll(bl, (n) => n.part === 'led').length, bl.meta.bladeCount);
});

test('pergola: LEDs on blades and perimeter at once, with halos and a colour cycle flag', () => {
  const d = buildPergola(pg({ led: 'all', ledCycle: true, ledColor: '#00ff88' }));
  assert.equal(findAll(d, (n) => n.part === 'led').length, d.meta.bladeCount + 4);
  assert.equal(d.materials.led.led, true);
  assert.equal(d.materials.led.cycle, true);
  assert.equal(d.meta.ledCycle, true);
  // halos: one per blade, four under the beams, one pool on the ground; none counted in the bounds
  assert.equal(findAll(d, (n) => n.kind === 'glow').length, d.meta.bladeCount + 4 + 1);
  assert.ok(findAll(d, (n) => n.kind === 'light').every((l) => l.led === true && l.cycle === true));
  const dim = buildPergola(pg());
  assert.equal(findAll(dim, (n) => n.kind === 'glow').length, 0);
  assert.equal(dim.materials.led.cycle, undefined);
});

test('pergola: spots under the front beam and intermediate posts', () => {
  const d = buildPergola(pg({ spots: 5, midPosts: 2 }));
  assert.equal(d.meta.spotCount, 5);
  assert.equal(d.meta.hasLed, true); // spots light the terrace
  assert.equal(findAll(d, (n) => /^spot\d+$/.test(n.name)).length, 5);
  assert.equal(findAll(buildPergola(pg({ spots: 40 })), (n) => /^spot\d+$/.test(n.name)).length, 12); // drawn up to 12
  const mid = findAll(d, (n) => /^post\.mid/.test(n.name));
  assert.equal(mid.length, 2);
  assert.ok(mid.every((m) => m.position[2] > 0)); // on the front face
  assert.equal(buildPergola(pg()).meta.midPostCount, 0);
  assert.throws(() => buildPergola(pg({ midPosts: 9 })), /midPosts must be between/);
});

test('pergola: a fabric or panel roof takes roofColor', () => {
  const d = buildPergola(pg({ type: 'pergola/retractable', roofColor: '#336699' }));
  assert.equal(d.materials.roof.color, '#336699');
});

test('pergola: validation', () => {
  assert.throws(() => buildPergola(pg({ posts: 3 })), /posts must be 2 or 4/);
  assert.throws(() => buildPergola(pg({ led: 'disco' })), /pergola.led must be one of/);
  assert.throws(() => buildPergola(pg({ bladeAngle: 120 })), /bladeAngle must be between/);
  assert.throws(() => buildPergola(pg({ width: undefined })), /pergola.width is required/);
});

// ---- door ----------------------------------------------------------------------------

const dr = (extra = {}) => ({ type: 'door/entrance', width: 1000, height: 2150, ...extra });

test('door: hinge side sets pivot, handle on the opposite side', () => {
  const l = buildDoor(dr({ hinge: 'left' }));
  const r = buildDoor(dr({ hinge: 'right' }));
  assert.ok(l.meta.hingeX < 0 && r.meta.hingeX > 0);
  const hx = (d) => findWithWorld(d, (n) => n.name === 'handle.pull')[0].world[0];
  assert.ok(hx(l) > 0 && hx(r) < 0);
});

test('door: opening direction and swing sign', () => {
  const inl = buildDoor(dr({ hinge: 'left', opening: 'inward', open: 1 }));
  const outl = buildDoor(dr({ hinge: 'left', opening: 'outward', open: 1 }));
  const inr = buildDoor(dr({ hinge: 'right', opening: 'inward', open: 1 }));
  assert.equal(Math.sign(inl.meta.swing), -Math.sign(outl.meta.swing));
  assert.equal(Math.sign(inl.meta.swing), -Math.sign(inr.meta.swing));
  assert.equal(buildDoor(dr()).meta.swing, 0);
});

test('door: panel styles', () => {
  assert.equal(buildDoor(dr({ panel: 'plain' })).meta.glazed, false);
  assert.ok(findAll(buildDoor(dr({ panel: 'grooves' })), (n) => n.part === 'groove').length >= 3);
  const strip = buildDoor(dr({ panel: 'glazed-strip' }));
  const half = buildDoor(dr({ panel: 'glazed-half' }));
  assert.equal(strip.meta.glazed, true);
  assert.equal(half.meta.glazed, true);
  const gw = (d) => findAll(d, (n) => n.part === 'glass')[0].size[0];
  assert.ok(gw(half) > gw(strip));
  // Free text model names fall back to "plain" but remember the request.
  const m = buildDoor(dr({ panel: 'Model X12' }));
  assert.equal(m.meta.panel, 'plain');
  assert.equal(m.meta.panelRequested, 'Model X12');
});

test('door: handle height', () => {
  const d = buildDoor(dr({ handle: { height: 1100 } }));
  assert.equal(findWithWorld(d, (n) => n.name === 'handle.pull')[0].world[1], 1100);
});

// ---- scenes, components, validation -----------------------------------------------------

test('scene: window with roller-shutter component draws both, shutter inherits size and sits in front', () => {
  const item = {
    visual: win({ sill: 900 }),
    components: [{ id: 'shutter', instances: [{ visual: { type: 'roller-shutter/external', mount: 'top', open: 0.25 } }] }],
  };
  const s = buildScene(item);
  assert.deepEqual(s.products.map((p) => p.key), ['root', 'components/shutter/0', 'context']);
  const shutter = s.products[1];
  assert.equal(shutter.description.meta.width, 1200);
  assert.equal(shutter.description.meta.height, 1400);
  assert.equal(shutter.offset[1], 900);
  assert.ok(shutter.offset[2] >= 20, 'in front of the wall plane');
  assert.ok(s.bounds.max[1] > 900 + 1400, 'box above the window');
});

test('scene: mounts left/right place a component beside its parent', () => {
  const mk = (mount) => buildScene({ visual: win(), components: [{ id: 'c', instances: [{ visual: { type: 'roller-shutter', mount, width: 600 } }] }] }, { context: false }).products[1].offset[0];
  assert.ok(mk('left') < 0 && mk('right') > 0);
  assert.equal(mk('top'), 0);
});

test('scene: bare visual accepted; context can be disabled; pergola with 2 posts gets a wall', () => {
  assert.equal(buildScene(win(), { context: false }).products.length, 1);
  const ctx = buildScene({ visual: { type: 'pergola/x', width: 3000, depth: 3000, height: 2400, posts: 2 } }).products.at(-1);
  assert.ok(findAll(ctx.description, (n) => n.name === 'wall').length === 1);
  const ctx4 = buildScene({ visual: { type: 'pergola/x', width: 3000, depth: 3000, height: 2400, posts: 4 } }).products.at(-1);
  assert.equal(findAll(ctx4.description, (n) => n.name === 'wall').length, 0);
});

test('scene: wall has a hole exactly the size of the opening', () => {
  const ctx = buildScene({ visual: win({ width: 1000, height: 1200, sill: 800 }) }).products.at(-1);
  assert.deepEqual(ctx.description.meta.opening, { x0: -500, x1: 500, y0: 800, y1: 2000 });
});

test('validation: unknown and missing types give clear errors', () => {
  assert.throws(() => buildVisual({ type: 'spaceship/x', width: 1 }), (e) => e instanceof VisualError && /Unknown visual type "spaceship\/x".*window/.test(e.message));
  assert.throws(() => buildVisual({ width: 1 }), /visual.type is required/);
  assert.throws(() => buildVisual({ type: 'window/casement', width: 'wide', height: 1000 }), /window.width must be a finite number/);
  assert.throws(() => buildVisual({ type: 'window/casement', width: 10, height: 1000 }), /window.width must be between/);
  // the family builders stay strict (buildVisual / buildScene tolerate invalid optional members: see tolerance.test.js)
  assert.throws(() => buildWindow({ type: 'window/casement', width: 1000, height: 1000, leaves: [{ opening: 'portal' }] }), /leaves\[0\].opening must be one of/);
  assert.throws(() => buildDoor({ type: 'door/entrance', width: 1000, height: 2100, hinge: 'middle' }), /door.hinge must be one of/);
  assert.throws(() => buildScene({ nothing: true }), /neither "visual" nor "type"/);
});

test('validation: window defaults the leaf from the subtype', () => {
  const d = buildVisual({ type: 'window/tilt-turn', width: 800, height: 1000 });
  assert.equal(d.meta.leaves[0].opening, 'tilt-turn');
});

test('every example file builds', async () => {
  const { readdirSync, readFileSync } = await import('node:fs');
  const dir = new URL('../examples/', import.meta.url);
  const files = readdirSync(dir).filter((f) => f.endsWith('.json'));
  assert.ok(files.length >= 5);
  for (const f of files) {
    const s = buildScene(JSON.parse(readFileSync(new URL(f, dir), 'utf8')));
    assert.ok(s.products.length >= 2, f);
  }
});

// ---- roller shutter: box shapes ----------------------------------------------

const boxNode = (d) => findAll(d, (n) => n.name === 'box')[0];

test('shutter box: plaster kind (to be rendered over)', () => {
  const sq = buildRollerShutter(rs({ box: { kind: 'plaster' } }));
  assert.equal(sq.meta.boxKind, 'plaster');
  assert.equal(sq.meta.boxShape, 'square');
  assert.ok(sq.meta.boxDepth < 40); // flush with the render
  assert.equal(boxNode(sq).section.length, 4);
  assert.equal(buildRollerShutter(rs({ box: { kind: 'plaster', shape: 'chamfered' } })).meta.boxShape, 'chamfered');
  assert.equal(boxNode(buildRollerShutter(rs({ box: { kind: 'plaster', shape: 'chamfered' } }))).section.length, 5);
  assert.equal(findAll(sq, (n) => n.name === 'box.slot').length, 1); // the slat outlet
  assert.equal(findAll(sq, (n) => n.name.startsWith('box.cap')).length, 0);
  assert.equal(sq.materials.box.color, '#d8d5ce'); // wall render colour by default
  assert.throws(() => buildRollerShutter(rs({ box: { kind: 'plaster', shape: 'round' } })), /box.shape must be one of square, chamfered/);
});


test('pergola: roof follows the subtype (louvres, fabric, panel) and can be set outright', () => {
  assert.equal(buildPergola(pg()).meta.roof, 'louvres');
  const fabric = buildPergola(pg({ type: 'pergola/retractable' }));
  assert.equal(fabric.meta.roof, 'fabric');
  assert.equal(fabric.meta.bladeCount, 0); // no louvre to tilt
  assert.ok(findAll(fabric, (n) => n.part === 'roof').length === 1);
  assert.equal(buildPergola(pg({ type: 'pergola/fixed-roof' })).meta.roof, 'panel');
  assert.equal(buildPergola(pg({ type: 'pergola/fixed-roof', roof: 'louvres' })).meta.roof, 'louvres');
  assert.throws(() => buildPergola(pg({ roof: 'glass' })), /pergola.roof must be one of/);
});

test('context: the terrace slab takes the colour given by `deckColor`', () => {
  const ctx = buildScene({ visual: { type: 'pergola/x', width: 3000, depth: 3000, height: 2400, posts: 4 } }, { context: { deckColor: '#bfae94' } }).products.at(-1).description;
  assert.equal(ctx.materials.deck.color, '#bfae94');
  const plain = buildScene({ visual: { type: 'pergola/x', width: 3000, depth: 3000, height: 2400, posts: 4 } }).products.at(-1).description;
  assert.equal(plain.materials.deck.color, '#acb0b2');
});
