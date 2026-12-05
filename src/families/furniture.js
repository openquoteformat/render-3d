// Family "furniture": normalisation + registration (see registry.js and AGENTS.md, "Adding a product family").
// Sub-types: `furniture/kitchen-base`, `furniture/vanity`, `furniture/desk-bench`, `furniture/wardrobe`. Fields: VISUAL-FIELDS.md.

import { VisualError, resolveColor } from '../colors.js';
import { NORMALIZED, num, oneOf } from '../normalize.js';
import { familyOf, registerFamily } from '../registry.js';
import { buildFurniture } from '../builders/furniture.js';
import { buildInteriorContext } from '../builders/furniture-common.js';
const mark = (o) => Object.defineProperty(o, NORMALIZED, { value: true });

export const FURNITURE_TYPES = ['kitchen-base', 'vanity', 'desk-bench', 'wardrobe'];
const HANDLES = ['bar', 'knob', 'gola'];

const WHITE = { hex: '#f1f0ea', finish: 'matt' };
const OAK = { hex: '#c9a26b', finish: 'wood' };
const GREY = { hex: '#8d9094', finish: 'textured' };

/** Optional boolean: absent gives `def`; anything but a boolean is an error that names the field. */
function bool(v, field, def) {
  if (v === undefined || v === null) return def;
  if (typeof v !== 'boolean') throw new VisualError(`${field} must be true or false, got ${JSON.stringify(v)}`);
  return v;
}
/** Optional member that must be an object (absent gives {}). */
function obj(v, field) {
  if (v === undefined || v === null) return {};
  if (typeof v !== 'object' || Array.isArray(v)) throw new VisualError(`${field} must be an object, got ${JSON.stringify(v)}`);
  return v;
}
const int = (v, field, o) => {
  const n = num(v, field, o);
  if (!Number.isInteger(n)) throw new VisualError(`${field} must be a whole number, got ${n}`);
  return n;
};

function kitchen(v) {
  const wt = obj(v.worktop, 'furniture.worktop');
  const drawers = oneOf(v.drawers, 'furniture.drawers', [0, 1, 3], 0);
  const layout = oneOf(v.layout, 'furniture.layout', ['doors', 'drawers3', 'drawer_door', 'sink'], drawers === 3 ? 'drawers3' : drawers === 1 ? 'drawer_door' : 'doors');
  const worktopPresent = bool(wt.present, 'furniture.worktop.present', true);
  return {
    width: num(v.width, 'furniture.width', { min: 300, max: 1200 }),
    height: num(v.height, 'furniture.height', { min: 500, max: 1000, def: 720 }),
    depth: num(v.depth, 'furniture.depth', { min: 300, max: 800, def: 560 }),
    plinth: num(v.plinth, 'furniture.plinth', { min: 50, max: 250, def: 100 }),
    layout,
    doors: oneOf(v.doors, 'furniture.doors', [1, 2], 1),
    carcass: resolveColor(v.carcassColor, WHITE),
    front: resolveColor(v.frontColor, { hex: '#e8e6df', finish: 'matt' }),
    handle: oneOf(v.handle, 'furniture.handle', HANDLES, 'bar'),
    worktop: {
      present: worktopPresent,
      thickness: num(wt.thickness, 'furniture.worktop.thickness', { min: 10, max: 80, def: 30 }),
      color: resolveColor(wt.color, GREY),
      sink: bool(wt.sink, 'furniture.worktop.sink', layout === 'sink'),
    },
  };
}

function vanity(v) {
  const basin = obj(v.basin, 'furniture.basin');
  const mirror = obj(v.mirror, 'furniture.mirror');
  const taps = obj(v.taps, 'furniture.taps');
  const kind = oneOf(basin.kind, 'furniture.basin.kind', ['ceramic', 'solid', 'none'], 'ceramic');
  const width = num(v.width, 'furniture.width', { min: 400, max: 2000 });
  const mkind = oneOf(mirror.kind, 'furniture.mirror.kind', ['none', 'mirror', 'cabinet'], 'none');
  return {
    width,
    height: num(v.height, 'furniture.height', { min: 200, max: 900, def: 500 }),
    depth: num(v.depth, 'furniture.depth', { min: 300, max: 700, def: 460 }),
    mount: oneOf(v.mount, 'furniture.mount', ['wall', 'floor'], 'wall'),
    drawers: oneOf(v.drawers, 'furniture.drawers', [1, 2], 1),
    carcass: resolveColor(v.carcassColor, WHITE),
    front: resolveColor(v.frontColor, OAK),
    handle: oneOf(v.handle, 'furniture.handle', HANDLES, 'bar'),
    basin: {
      kind,
      count: oneOf(basin.count, 'furniture.basin.count', [1, 2], 1),
      color: resolveColor(basin.color, { hex: '#f6f6f4', finish: 'gloss' }),
    },
    mirror: {
      kind: mkind,
      // A mirror of kind `none` may carry 0 x 0: only a drawn mirror needs a real size.
      width: mkind === 'none' ? 0 : mirror.width === 0 ? Math.min(width, 1400) : num(mirror.width, 'furniture.mirror.width', { min: 200, max: 2400, def: Math.min(width, 1400) }),
      height: mkind === 'none' ? 0 : mirror.height === 0 ? 700 : num(mirror.height, 'furniture.mirror.height', { min: 200, max: 1400, def: 700 }),
      led: bool(mirror.led, 'furniture.mirror.led', false),
    },
    taps: { count: oneOf(taps.count, 'furniture.taps.count', [0, 1, 2], 1), color: resolveColor(taps.color, { hex: '#c9ccd0', finish: 'gloss' }) },
  };
}

function bench(v) {
  const seats = oneOf(v.seats, 'furniture.seats', [2, 4, 6], 4);
  const screens = obj(v.screens, 'furniture.screens');
  const deskWidth = num(v.deskWidth, 'furniture.deskWidth', { min: 800, max: 2400, def: 1400 });
  const deskDepth = num(v.deskDepth, 'furniture.deskDepth', { min: 400, max: 1000, def: 700 });
  const desks = [];
  for (let i = 0; i < 6; i++) {
    const d = Array.isArray(v.desks) ? v.desks[i] : undefined;
    const o = obj(d, `furniture.desks[${i}]`);
    desks.push({ present: i < seats && bool(o.present, `furniture.desks[${i}].present`, true), power: bool(o.power, `furniture.desks[${i}].power`, false) });
  }
  return {
    seats,
    deskWidth,
    deskDepth,
    width: deskWidth * (seats / 2),
    depth: 2 * deskDepth,
    height: num(v.height, 'furniture.height', { min: 600, max: 900, def: 740 }),
    top: resolveColor(v.topColor, OAK),
    frame: resolveColor(v.frameColor, { hex: '#2b2e31', finish: 'satin' }),
    desks,
    screens: {
      count: int(screens.count, 'furniture.screens.count', { min: 0, max: 3, def: 0 }),
      height: num(screens.height, 'furniture.screens.height', { min: 200, max: 800, def: 400 }),
      color: resolveColor(screens.color, { hex: '#5b7a8c', finish: 'textured' }),
    },
    electric: bool(v.electric, 'furniture.electric', false), // sit-stand: telescopic columns
    pedestals: int(v.pedestals, 'furniture.pedestals', { min: 0, max: 6, def: 0 }),
    pedestal: resolveColor(v.pedestalColor, { hex: '#e9e7e1', finish: 'matt' }),
  };
}

const BAY_KINDS = ['none', 'shelves', 'hanging', 'drawers'];
function wardrobe(v) {
  const given = Array.isArray(v.bays) ? v.bays.slice(0, 8) : null;
  const bays = (given ?? [{ kind: 'hanging' }, { kind: 'shelves' }, { kind: 'drawers' }, { kind: 'hanging' }]).map((b, i) => ({ kind: oneOf(obj(b, `furniture.bays[${i}]`).kind, `furniture.bays[${i}].kind`, BAY_KINDS, 'shelves') }));
  return {
    width: num(v.width, 'furniture.width', { min: 600, max: 6000 }),
    height: num(v.height, 'furniture.height', { min: 1500, max: 3000, def: 2400 }),
    depth: num(v.depth, 'furniture.depth', { min: 300, max: 800, def: 600 }),
    bays,
    doors: oneOf(v.doors, 'furniture.doors', ['none', 'sliding', 'hinged'], 'none'),
    carcass: resolveColor(v.carcassColor, { hex: '#e6e3da', finish: 'matt' }),
    door: resolveColor(v.doorColor, { hex: '#d9d6cd', finish: 'satin' }),
    mirrorDoors: bool(v.mirrorDoors, 'furniture.mirrorDoors', false),
    led: bool(v.led, 'furniture.led', false),
  };
}

export function normalizeFurniture(v) {
  const { subtype } = familyOf(v.type);
  if (!FURNITURE_TYPES.includes(subtype)) throw new VisualError(`furniture.type must be furniture/<${FURNITURE_TYPES.join(' | ')}>, got ${JSON.stringify(v.type)}`);
  const body = { 'kitchen-base': kitchen, vanity, 'desk-bench': bench, wardrobe }[subtype](v);
  return mark({ type: v.type, kind: subtype, ...body });
}

registerFamily('furniture', {
  normalize: normalizeFurniture,
  build: (n) => buildFurniture(n),
  frontZ: 0, // the wall plane: the back of wall furniture sits on it
  camera: { walled: false, interiorFront: true },
  context: (root, bounds, frontZ, opts) => buildInteriorContext(root, bounds, opts),
});
