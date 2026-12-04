// Rolling products (roller shutter, zip screen, interior roller blind): the shared builder, mountings, roll direction,
// operation, box sizing, and their wall context.
import test from 'node:test';
import assert from 'node:assert/strict';
import { buildRollerShutter, buildScreen, buildBlind, buildScene } from '../src/builders/index.js';
import { findAll } from '../src/scene.js';
import { BOX_SHAPES, boxShapeSection } from '../src/profiles.js';
import { signedArea } from '../src/extrude.js';
import { rollDiameter, standardBoxSize, BASE } from '../src/builders/rolling.js';

const rs = (extra = {}) => ({ type: 'roller-shutter', width: 1200, height: 1500, ...extra });
const named = (d, name) => findAll(d, (n) => n.name === name)[0];
const maxOf = (s, i) => Math.max(...s.map((p) => p[i]));
const minOf = (s, i) => Math.min(...s.map((p) => p[i]));

test('mounting: default follows the box kind', () => {
  assert.equal(buildRollerShutter(rs({ box: { kind: 'renovation' } })).meta.mounting, 'reveal');
  assert.equal(buildRollerShutter({ type: 'roller-shutter/renovation', width: 900, height: 900 }).meta.mounting, 'reveal');
  assert.equal(buildRollerShutter(rs({ box: { kind: 'integrated' } })).meta.mounting, 'integrated');
  assert.equal(buildRollerShutter(rs({ box: { kind: 'external' } })).meta.mounting, 'facade');
  assert.equal(buildRollerShutter(rs({ box: { kind: 'plaster' } })).meta.mounting, 'facade');
  assert.equal(buildRollerShutter(rs({ box: { kind: 'renovation' }, mounting: 'facade' })).meta.mounting, 'facade');
  assert.throws(() => buildRollerShutter(rs({ mounting: 'ceiling' })), /roller-shutter.mounting must be one of facade, reveal, integrated, interior/);
});

test('mounting facade: box on the façade above the opening, guides beside it, slats in front of the opening', () => {
  const { meta: m } = buildRollerShutter(rs({ mounting: 'facade' }));
  assert.ok(m.boxFrame.z0 >= 0 && m.boxFrame.y0 >= 1500, 'box proud of the wall, above the opening');
  assert.equal(m.boxWidth, 1200 + 2 * m.guide.w, 'box = opening + 2 guides');
  assert.equal(m.guide.innerX, 600, 'guide open face on the edge of the opening');
  assert.ok(m.guide.x0 > 600 && m.guide.z0 >= 0, 'guides on the façade, outside the opening');
  assert.ok(m.curtain.z > 0, 'curtain in front of the wall plane');
  assert.ok(m.curtain.yTop > 1500 && m.guide.y1 === m.curtain.yTop, 'guides run from the box to the sill');
  assert.ok(m.curtain.width > 1200 && m.curtain.width < 2 * m.guide.x0, 'slats overlap the opening and stay between the guide backs');
});

test('mounting reveal: box under the lintel inside the opening, guides in the reveals', () => {
  const { meta: m } = buildRollerShutter(rs({ mounting: 'reveal' }));
  assert.ok(m.boxFrame.y1 <= 1500 && m.boxFrame.y0 > 1500 - m.boxHeight - 1, 'box under the lintel');
  assert.ok(m.boxFrame.x0 > -600 && m.boxFrame.x1 < 600, 'box between the reveals');
  assert.ok(m.boxFrame.z1 <= 0 && m.boxFrame.z0 < -100, 'box behind the façade plane, flush or slightly set back');
  assert.ok(m.guide.x0 < 600 && m.guide.x0 > 600 - 5 && m.guide.innerX < 600 - 20, 'guides fixed on the reveals');
  assert.ok(m.guide.z0 + m.guide.d <= 0, 'guides inside the opening');
  assert.equal(m.guide.y1, m.boxFrame.y0, 'guides run from the box bottom to the sill');
  assert.equal(m.guide.y0, BASE);
  assert.ok(m.curtain.width < 1200 && m.curtain.width > 2 * m.guide.innerX, 'slats fill the opening between the guides, engaged in them');
  assert.equal(m.fit.recess, m.boxDepth + 12, 'the window is set back behind the box');
});

test('mounting integrated: box on the head of the window frame, guides on the frame', () => {
  const { meta: m } = buildRollerShutter(rs({ mounting: 'integrated' }));
  assert.ok(m.boxFrame.y0 >= 1500 && m.boxFrame.z1 < 0, 'box above the window, inside the wall opening');
  assert.equal(m.fit.topExtra, m.boxHeight + 1, 'the opening is taller by the box');
  assert.equal(m.guide.x0, 600, 'guides on the outer edge of the frame');
  assert.ok(m.guide.z0 < 0, 'guides on the window face, behind the façade plane');
});

test('mounting interior: no box outside, box in the room above the window', () => {
  const { meta: m } = buildRollerShutter(rs({ mounting: 'interior' }));
  assert.ok(m.boxFrame.z1 <= -m.fit.wall + 1e-6, 'box behind the interior face of the wall');
  assert.ok(m.boxFrame.y0 >= 1500);
  assert.ok(m.curtain.yTop === 1500 && m.curtain.z < 0, 'only slats and guides in the reveals');
});

test('curtain: open fraction lifts the bottom bar, nothing below it; final rail, seal and colours', () => {
  const at = (open) => buildRollerShutter(rs({ mounting: 'reveal', open }));
  const closed = at(0), half = at(0.5), up = at(1);
  assert.equal(closed.meta.curtain.yBottom, BASE);
  assert.ok(Math.abs(half.meta.curtain.yBottom - (BASE + half.meta.drop / 2)) < 1e-6);
  assert.equal(closed.meta.coveredHeight, closed.meta.drop);
  assert.equal(half.meta.coveredHeight, half.meta.drop / 2);
  assert.equal(up.meta.coveredHeight, 0);
  assert.ok(closed.meta.slatCount > half.meta.slatCount && half.meta.slatCount > up.meta.slatCount);
  assert.equal(up.meta.slatCount, 0);
  // Nothing under the bar: every curtain part is above the bottom of the seal.
  for (const d of [closed, half, up]) {
    const bottom = d.meta.curtain.yBottom;
    for (const n of findAll(d, (x) => ['slat', 'rail', 'seal', 'curtain-back'].includes(x.part))) assert.ok(n.position[1] - n.size[1] / 2 >= bottom - 1e-6, n.name);
  }
  const rail = named(half, 'rail');
  assert.ok(Math.abs(rail.size[1] - 45) < 1e-6, 'final rail 45 mm high');
  assert.ok(rail.size[2] >= 15 && rail.size[2] < 20);
  assert.equal(findAll(half, (n) => n.part === 'seal').length, 1, 'rubber seal under the bar');
  // Colours: the final rail follows the guides unless given.
  const col = (e) => buildRollerShutter(rs(e)).materials;
  assert.equal(col({ guideColor: { hex: '#123456' } }).finalrail.color, '#123456');
  assert.equal(col({ guideColor: { hex: '#123456' }, finalRailColor: { hex: '#654321' } }).finalrail.color, '#654321');
  assert.equal(col({ slatColor: { hex: '#abcdef' } }).slat.color, '#abcdef');
});

test('slats: alu double wall about 40 high, 8.5 thick, PVC taller and thicker; one shared section', () => {
  const alu = buildRollerShutter(rs({ mounting: 'reveal' }));
  const pvc = buildRollerShutter(rs({ mounting: 'reveal', slat: { material: 'pvc' } }));
  const slats = (d) => findAll(d, (n) => n.part === 'slat');
  const depth = (n) => maxOf(n.section, 1) - minOf(n.section, 1);
  assert.ok(depth(slats(alu)[0]) > 9 && depth(slats(alu)[0]) < 13, 'about 8.5 thick plus the curve');
  assert.ok(depth(slats(pvc)[0]) > depth(slats(alu)[0]));
  assert.ok(slats(pvc).length < slats(alu).length, 'pvc slats are higher: fewer of them');
  assert.ok(slats(alu).every((s) => s.section === slats(alu)[0].section));
  assert.ok(slats(alu).length > 5 && slats(alu)[0].section.length >= 14, 'curved lamella');
  assert.ok(buildRollerShutter(rs({ mounting: 'reveal', slat: { height: 45 } })).meta.slatCount < alu.meta.slatCount, 'slat.height sets the pitch');
});

test('roll direction: the curtain leaves the box at the front (exterior) or the back (interior)', () => {
  for (const mounting of ['reveal', 'facade', 'integrated', 'interior']) {
    const e = buildRollerShutter(rs({ mounting, rollDirection: 'exterior' })).meta;
    const i = buildRollerShutter(rs({ mounting, rollDirection: 'interior' })).meta;
    assert.ok(e.curtain.z > i.curtain.z, `${mounting}: exterior roll in front of interior roll`);
    assert.equal(e.rollDirection, 'exterior');
  }
  assert.equal(buildRollerShutter(rs()).meta.rollDirection, 'exterior');
  assert.throws(() => buildRollerShutter(rs({ rollDirection: 'up' })), /rollDirection must be one of exterior, interior/);
  // The slot of the guide section follows: the lips differ.
  const g = (rollDirection) => named(buildRollerShutter(rs({ mounting: 'reveal', rollDirection })), 'guideL').section;
  assert.notDeepEqual(g('exterior'), g('interior'));
  assert.equal(g('exterior').length, 12, 'U channel with return lips');
});

test('guides: U channels, 24 x 50 in a reveal, 45 wide on a façade', () => {
  const sec = (mounting) => named(buildRollerShutter(rs({ mounting })), 'guideL').section;
  assert.equal(maxOf(sec('reveal'), 0), 24);
  assert.equal(maxOf(sec('reveal'), 1), 50);
  assert.equal(maxOf(sec('facade'), 0), 45);
});

test('operation: strap / crank on the interior wall at the chosen side, solar panel on the box, motor nothing', () => {
  const op = (operation, operationSide) => buildRollerShutter(rs({ mounting: 'reveal', operation, operationSide }));
  const wall = op('strap').meta.fit.wall;
  const plate = named(op('strap', 'right'), 'strap.plate');
  assert.ok(plate.position[0] > 600 && plate.position[2] < -wall, 'right of the opening, on the interior face');
  assert.ok(named(op('strap', 'left'), 'strap.plate').position[0] < -600);
  assert.ok(named(op('strap'), 'strap.belt'));
  const crank = op('crank', 'left');
  assert.deepEqual(crank.meta.operationParts, ['crank.rosette', 'crank.joint', 'crank.rod', 'crank.arm', 'crank.grip']);
  assert.ok(named(crank, 'crank.rosette').position[0] < -600 && named(crank, 'crank.rod').size[1] === 900);
  assert.deepEqual(op('motor').meta.operationParts, []);
  assert.equal(findAll(op('motor'), (n) => n.part === 'operation').length, 0);
  const solar = op('solar', 'left');
  const g = named(solar, 'solar');
  assert.ok(g && g.position[2] > solar.meta.boxFrame.z0 && g.position[0] < 0, 'on the box front, at the chosen side');
  assert.equal(findAll(buildRollerShutter(rs({ mounting: 'interior', operation: 'solar' })), (n) => n.name === 'solar').length, 0, 'no panel on a box in the room');
  assert.equal(buildRollerShutter(rs()).meta.operation, 'motor');
  assert.throws(() => buildRollerShutter(rs({ operation: 'pedal' })), /operation must be one of strap, crank, motor, solar/);
  assert.throws(() => buildRollerShutter(rs({ operationSide: 'up' })), /operationSide must be one of left, right/);
});

test('box sizing: from the roll diameter, standard sizes, explicit overrides', () => {
  assert.ok(Math.abs(rollDiameter(1500, 9, 60) - 144) < 1, 'roll of 1.5 m of 9 mm slats');
  assert.equal(standardBoxSize([137, 150, 165, 180, 205, 250], 144, 12), 165);
  const size = (h, e = {}) => buildRollerShutter(rs({ height: h, ...e })).meta;
  assert.equal(size(1000).boxHeight, 137);
  assert.equal(size(1800).boxHeight, 180);
  assert.equal(size(1500).boxHeight, 165);
  assert.equal(size(2500).boxHeight, 205);
  assert.ok(size(1500, { slat: { material: 'pvc' } }).boxHeight >= size(1500).boxHeight);
  assert.equal(size(1500).boxDepth, size(1500).boxHeight, 'depth follows the height');
  assert.deepEqual([size(1500, { box: { size: 250 } }).boxHeight, size(1500, { box: { size: 250 } }).boxDepth], [250, 250]);
  const both = size(1500, { box: { size: 250, height: 180, depth: 200 } });
  assert.deepEqual([both.boxHeight, both.boxDepth], [180, 200], 'height and depth win over size');
  assert.equal(size(1500, { box: { height: 137 } }).boxDepth, 137, 'depth defaults to a given height');
  assert.throws(() => buildRollerShutter(rs({ box: { size: 20 } })), /box.size must be between 80 and 400/);
  assert.throws(() => buildRollerShutter(rs({ box: { height: 5 } })), /box.height must be between 20 and 400/);
});

test('box shapes: round, chamfered, square, rounded (quarter-round), radius and chamfer parameters', () => {
  const sec = (shape, o) => boxShapeSection(shape, 165, 165, o);
  assert.deepEqual(sec('square'), [[0, 0], [0, 165], [165, 165], [165, 0]]);
  assert.deepEqual(boxShapeSection('chamfered', 150, 150), [[0, 0], [0, 100], [50, 150], [150, 150], [150, 0]]);
  assert.deepEqual(boxShapeSection('chamfered', 150, 150, { chamfer: 30 }), [[0, 0], [0, 120], [30, 150], [150, 150], [150, 0]]);
  for (const shape of BOX_SHAPES) {
    const s = sec(shape);
    assert.ok(Math.abs(maxOf(s, 0) - 165) < 1e-6 && Math.abs(minOf(s, 0)) < 1e-6 && Math.abs(maxOf(s, 1) - 165) < 1e-6, shape);
  }
  const area = (s) => Math.abs(signedArea(s));
  assert.ok(area(sec('square')) > area(sec('rounded')) && area(sec('rounded')) > area(sec('round')), 'the quarter-round has a smaller radius than the round');
  assert.ok(area(sec('round', { radius: 60 })) > area(sec('round')), 'radius parameter');
  assert.ok(area(sec('rounded', { radius: 20 })) > area(sec('rounded')));
  assert.ok(sec('rounded').some((p) => Math.abs(p[0] - 165 / 2) < 1e-6 && Math.abs(p[1] - 165) < 1e-6), 'quarter-round starts at half the height');
  const via = (box) => named(buildRollerShutter(rs({ mounting: 'reveal', box })), 'box').section;
  assert.deepEqual(via({ shape: 'chamfered', chamfer: 30 }), boxShapeSection('chamfered', 165, 165, { chamfer: 30 }));
  assert.deepEqual(via({ shape: 'round', radius: 60 }), boxShapeSection('round', 165, 165, { radius: 60 }));
  const cap = findAll(buildRollerShutter(rs({ box: { shape: 'chamfered' } })), (n) => n.name === 'box.cap-1')[0];
  assert.deepEqual(cap.section, named(buildRollerShutter(rs({ box: { shape: 'chamfered' } })), 'box').section, 'end caps follow the section');
  assert.equal(buildRollerShutter(rs({ box: { kind: 'plaster' } })).meta.boxShape, 'square');
  assert.throws(() => buildRollerShutter(rs({ box: { shape: 'pyramid' } })), /box.shape must be one of round, half-round, chamfered, square, rounded/);
});

test('scene: a shutter alone stands in a wall opening with reveals, appui and a placeholder window', () => {
  for (const mounting of ['facade', 'reveal', 'integrated', 'interior']) {
    const s = buildScene({ visual: rs({ mounting, sill: 900 }) });
    const ctx = s.products.at(-1).description;
    const wall = findAll(ctx, (n) => n.kind === 'slab')[0];
    const fit = s.products[0].description.meta.fit;
    assert.equal(wall.z1 - wall.z0, Math.max(fit.wall, 200), `${mounting}: wall as thick as the mounting needs`);
    assert.deepEqual(wall.hole.slice(0, 2), [-600, 900]);
    assert.equal(wall.hole[3], 900 + 1500 + fit.topExtra);
    assert.ok(findAll(ctx, (n) => n.name === 'appui').length === 1, 'sill slab');
    const win = findAll(ctx, (n) => n.name === 'placeholder-window')[0];
    assert.ok(win, 'placeholder window');
    assert.ok(win.position[2] + 25 <= -fit.recess + 1e-6 + wall.z1, 'window set back in the opening');
    assert.equal(findAll(ctx, (n) => n.part === 'glass').length, 1);
  }
});

test('scene: a shutter component reuses the window opening, which is set back behind the box', () => {
  const item = (mounting) => ({
    visual: { type: 'window/casement', width: 1200, height: 1400, sill: 900, leaves: [{ opening: 'fixed' }] },
    components: [{ id: 'shutter', instances: [{ visual: { type: 'roller-shutter', mount: 'top', mounting, open: 0.5 } }] }],
  });
  const reveal = buildScene(item('reveal'));
  const shutter = reveal.products[1];
  assert.equal(shutter.description.meta.width, 1200);
  assert.equal(shutter.description.meta.height, 1400, 'the shutter covers the window opening');
  assert.equal(shutter.offset[1], 900);
  const recess = shutter.description.meta.fit.recess;
  assert.equal(shutter.offset[2], 25 + recess, 'façade plane = window face + recess');
  const wall = findAll(reveal.products.at(-1).description, (n) => n.kind === 'slab')[0];
  assert.equal(wall.z1, 25 + recess, 'the wall front moves with it');
  assert.equal(reveal.products[0].offset[2], 0, 'the window itself does not move');
  // Integrated: the opening is taller than the window by the box.
  const integ = buildScene(item('integrated'));
  const w2 = findAll(integ.products.at(-1).description, (n) => n.kind === 'slab')[0];
  assert.equal(w2.hole[3], 900 + 1400 + integ.products[1].description.meta.fit.topExtra);
  // Without a rolling component the window keeps its old context.
  const plain = buildScene({ visual: item('reveal').visual });
  assert.equal(findAll(plain.products.at(-1).description, (n) => n.name === 'appui').length, 0);
});

test('screen zip: small box 85 to 150, zip channels, fabric with openness, weighted bar', () => {
  const sc = (e = {}) => buildScreen({ type: 'screen/zip', width: 3000, height: 2400, mounting: 'facade', ...e });
  const d = sc();
  assert.ok(d.meta.boxHeight >= 85 && d.meta.boxHeight <= 150, `box ${d.meta.boxHeight}`);
  assert.equal(d.meta.boxHeight, 115);
  assert.ok(d.meta.guide.w >= 35 && d.meta.guide.w <= 45);
  const slot = (x) => maxOf(named(x, 'guideL').section, 1);
  assert.ok(named(d, 'fabric') && named(d, 'rail'));
  assert.equal(findAll(d, (n) => n.part === 'slat').length, 0);
  assert.equal(d.materials.fabric.opacity > 0.4 && d.materials.fabric.opacity < 1, true, 'openness 5 % by default gives a slight see-through');
  assert.equal(sc({ openness: 0 }).materials.fabric.opacity, undefined);
  assert.ok(sc({ openness: 30 }).materials.fabric.opacity < d.materials.fabric.opacity);
  assert.equal(sc({ fabricColor: { hex: '#102030' } }).materials.fabric.color, '#102030');
  assert.ok(slot(d) > 0);
  assert.equal(sc({ box: { height: 100, depth: 90 } }).meta.boxDepth, 90);
  assert.equal(sc({ mounting: 'reveal' }).meta.mounting, 'reveal');
  assert.equal(sc({ open: 0.5 }).meta.coveredHeight, sc().meta.drop / 2);
  assert.throws(() => sc({ openness: 120 }), /openness must be between 0 and 100/);
  assert.throws(() => sc({ mounting: 'interior' }), /screen.mounting must be one of facade, reveal, beam/);
});

test('screen zip: stand-alone under a beam gets posts and a beam; component of a pergola hangs under the front beam', () => {
  const alone = buildScreen({ type: 'screen/zip', width: 3000, height: 2400, mounting: 'beam' });
  assert.equal(findAll(alone, (n) => n.part === 'support').length, 3);
  assert.equal(alone.meta.curtain.yTop, 2400 - alone.meta.boxHeight);
  const pergola = { type: 'pergola/bioclimatic', width: 4000, depth: 3000, height: 2500, posts: 4 };
  const s = buildScene({ visual: pergola, components: [{ id: 'screen', instances: [{ visual: { type: 'screen/zip', mount: 'front' } }] }] });
  const sc = s.products[1];
  assert.equal(sc.description.meta.mounting, 'beam');
  assert.equal(sc.description.meta.width, 4000 - 240, 'between the posts');
  assert.equal(sc.description.meta.height, 2500 - 190, 'under the beam');
  assert.equal(sc.offset[2], 3000 / 2 - 70, 'at the middle of the front beam');
  assert.equal(findAll(sc.description, (n) => n.part === 'support').length, 0, 'the pergola is the support');
  assert.ok(s.products.at(-1).description.meta.walls !== undefined, 'terrace context');
});

test('interior roller blind: tiny cassette or bare roll, fabric, optional guides, hangs inside a window', () => {
  const bl = (e = {}) => buildBlind({ type: 'blind/roller', width: 1000, height: 1300, ...e });
  const d = bl();
  assert.ok(d.meta.boxHeight >= 40 && d.meta.boxHeight <= 70);
  assert.ok(named(d, 'box') && named(d, 'fabric') && named(d, 'rail'));
  assert.equal(findAll(d, (n) => n.part === 'guide').length, 0, 'no guides by default');
  assert.equal(findAll(bl({ guides: true }), (n) => n.part === 'guide').length, 2);
  const bare = bl({ box: { kind: 'none' } });
  assert.ok(named(bare, 'roll') && !named(bare, 'box'));
  assert.equal(bl({ mounting: 'sash' }).meta.mounting, 'sash');
  assert.ok(bl({ mounting: 'sash' }).meta.boxWidth < d.meta.boxWidth);
  const s = buildScene({
    visual: { type: 'window/casement', width: 1200, height: 1400, sill: 900, leaves: [{ opening: 'fixed' }] },
    components: [{ id: 'blind', instances: [{ visual: { type: 'blind/roller', mount: 'top', open: 0.3 } }] }],
  });
  const b = s.products[1];
  assert.equal(b.description.meta.width, 1200);
  assert.equal(b.offset[2], 25 - 70, 'z 0 of a blind is the interior face of the window frame');
  assert.equal(b.offset[1], 900);
  // Alone: wall with a placeholder window.
  const alone = buildScene({ visual: { type: 'blind/roller', width: 1000, height: 1300, sill: 900 } });
  assert.ok(findAll(alone.products.at(-1).description, (n) => n.name === 'placeholder-window').length === 1);
});
