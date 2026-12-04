// Family "door": normalisation + registration (see registry.js and AGENTS.md, "Adding a product family").

import { VisualError, resolveColor } from '../colors.js';
import { NORMALIZED, DEF_STRUCT, DEF_WHITE, num, oneOf, glazingOf, flip, materialOf, handleOf } from '../normalize.js';
import { familyOf, registerFamily } from '../registry.js';
import { buildDoor } from '../builders/door.js';
const mark = (o) => Object.defineProperty(o, NORMALIZED, { value: true });

export const PANELS = ['plain', 'grooves', 'glazed-strip', 'glazed-half'];

export function normalizeDoor(v) {
  familyOf(v.type);
  const width = num(v.width, 'door.width', { min: 600, max: 2500 });
  const height = num(v.height, 'door.height', { min: 1500, max: 3200 });
  const material = materialOf(v.material, 'door.material', 'alu');
  let hinge = oneOf(v.hinge, 'door.hinge', ['left', 'right'], 'left');
  if (v.handedness === 'interior') hinge = flip(hinge);
  // `panel` is free text (a model name): known style keywords are looked up, anything else is "plain".
  const panel = typeof v.panel === 'string' ? (PANELS.includes(v.panel) ? v.panel : 'plain') : 'plain';
  return mark({
    type: v.type,
    width,
    height,
    interior: resolveColor(v.interiorColor, DEF_WHITE),
    exterior: resolveColor(v.exteriorColor, DEF_STRUCT),
    hinge,
    opening: oneOf(v.opening, 'door.opening', ['inward', 'outward'], 'inward'),
    open: num(v.open, 'door.open', { min: 0, max: 1, def: 0 }),
    panel,
    panelRequested: v.panel ?? null,
    glazing: glazingOf(v.glazing),
    material,
    hinges: v.hinges !== false,
    handle: handleOf(v.handle, 'door.handle', { height, defHeight: 1050, style: 'bar', material }),
    sill: 0,
  });
}

registerFamily('door', {
  normalize: normalizeDoor,
  build: (n) => buildDoor(n),
  frontZ: 20,
  camera: { walled: true },
  context: 'wall',
});
