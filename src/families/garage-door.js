// Family "garage-door": normalisation + registration (see registry.js and AGENTS.md, "Adding a product family").
// Every `garage-door/*` sub-type is drawn as a sectional door (the profile's visual members are the same).

import { VisualError, resolveColor } from '../colors.js';
import { NORMALIZED, num, oneOf } from '../normalize.js';
import { familyOf, registerFamily } from '../registry.js';
import { buildGarageDoor } from '../builders/garage-door.js';
const mark = (o) => Object.defineProperty(o, NORMALIZED, { value: true });

export const PANEL_DESIGNS = ['ribbed', 'cassette', 'smooth', 'micro-ribbed'];
export const PANEL_FINISHES = ['woodgrain', 'smooth', 'sandgrain'];
export const WINDOW_SHAPES = ['rectangular', 'round', 'arched'];

export function normalizeGarageDoor(v) {
  familyOf(v.type);
  const w = v.windows && typeof v.windows === 'object' && !Array.isArray(v.windows) ? v.windows : null;
  if (v.windows !== undefined && v.windows !== null && !w) throw new VisualError(`garage-door.windows must be an object, got ${JSON.stringify(v.windows)}`);
  const count = w ? num(w.count, 'garage-door.windows.count', { min: 0, max: 8, def: 0 }) : 0;
  if (!Number.isInteger(count)) throw new VisualError(`garage-door.windows.count must be a whole number, got ${count}`);
  if (v.wicket !== undefined && v.wicket !== null && typeof v.wicket !== 'boolean') throw new VisualError(`garage-door.wicket must be true or false, got ${JSON.stringify(v.wicket)}`);
  return mark({
    type: v.type,
    width: num(v.width, 'garage-door.width', { min: 1000, max: 7000 }),
    height: num(v.height, 'garage-door.height', { min: 1500, max: 4000 }),
    panelDesign: oneOf(v.panelDesign, 'garage-door.panelDesign', PANEL_DESIGNS, 'ribbed'),
    panelFinish: oneOf(v.panelFinish, 'garage-door.panelFinish', PANEL_FINISHES, 'smooth'),
    exterior: resolveColor(v.exteriorColor, { hex: '#e9e8e2', finish: 'satin' }),
    interior: resolveColor(v.interiorColor, { hex: '#f1f0ea', finish: 'satin' }),
    windows: count > 0 ? { count, row: num(w.row, 'garage-door.windows.row', { min: 1, max: 8, def: 1 }), shape: oneOf(w.shape, 'garage-door.windows.shape', WINDOW_SHAPES, 'rectangular') } : null,
    wicket: v.wicket === true,
    open: num(v.open, 'garage-door.open', { min: 0, max: 1, def: 0 }),
    sill: 0,
  });
}

registerFamily('garage-door', {
  normalize: normalizeGarageDoor,
  build: (n) => buildGarageDoor(n),
  frontZ: 20,
  camera: { walled: true },
  needsContext: true,
  context: 'wall-void', // a dark garage behind the opening
});
