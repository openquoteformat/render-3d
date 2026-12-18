// Sliding / fixed glass wall builder: a top rail, a bottom rail and `panels` simple glazed panels (aluminium frame + one pane).
//
// Frame (mm): x right as seen from the exterior, centred; y up from the floor (0 .. height); z outwards, z = 0 on the middle
// of the rails. Sliding panels hang in two lanes (even ones outside, odd ones inside) and overlap by OVERLAP; `open`
// pushes them towards the stacking side (staggered by STACK_STEP). Fixed panels stand edge to edge in one lane.
// Pure: no three.js.

import { NORMALIZED } from '../normalize.js';
import { normalizeSlidingWall } from '../families/sliding-wall.js';
import { MaterialSet, box, group } from '../scene.js';
import { addGlass } from './window.js';

const TOP_RAIL = 60; // height of the top rail
const BOTTOM_RAIL = 40; // height of the floor rail
const RAIL_D = 90; // depth of both rails
const GAP = 3; // air between a panel and a rail
const STILE = 36; // width and depth of the frame of a panel
const LANE = 24; // distance of a lane from the middle of the rails
const OVERLAP = 60; // overlap of two neighbouring sliding panels
const STACK_STEP = 45; // offset between panels piled up on the stacking side
const PANE = 6; // thickness of the pane

export function buildSlidingWall(input) {
  const v = input[NORMALIZED] ? input : normalizeSlidingWall(input);
  const { width: W, height: H, panels: n } = v;
  const mats = new MaterialSet();
  mats.add('frame', v.frameColor);
  addGlass(mats, v.glazing);
  const children = [];

  // Rails.
  children.push(box('rail.top', [W, TOP_RAIL, RAIL_D], [0, H - TOP_RAIL / 2, 0], 'frame', 'rail'));
  children.push(box('rail.bottom', [W, BOTTOM_RAIL, RAIL_D], [0, BOTTOM_RAIL / 2, 0], 'frame', 'rail'));

  // Panels: their widths add up to the wall, less the overlaps.
  const overlap = v.fixed ? 0 : OVERLAP;
  const pw = (W + (n - 1) * overlap) / n;
  const y0 = BOTTOM_RAIL + GAP, y1 = H - TOP_RAIL - GAP;
  const ph = y1 - y0;
  const closedX = (i) => -W / 2 + pw / 2 + i * (pw - overlap);
  const stackedX = (i) => (v.stack === 'right' ? W / 2 - pw / 2 - (n - 1 - i) * STACK_STEP : -W / 2 + pw / 2 + i * STACK_STEP);
  const positions = [];
  for (let i = 0; i < n; i++) {
    const x = v.fixed ? closedX(i) : closedX(i) + (stackedX(i) - closedX(i)) * v.open;
    const z = v.fixed ? 0 : (i % 2 === 0 ? LANE : -LANE);
    positions.push(Math.round(x * 10) / 10);
    const name = `panel${i}`;
    const parts = [
      box(`${name}.stile-l`, [STILE, ph, STILE], [-pw / 2 + STILE / 2, 0, 0], 'frame', 'panel-frame'),
      box(`${name}.stile-r`, [STILE, ph, STILE], [pw / 2 - STILE / 2, 0, 0], 'frame', 'panel-frame'),
      box(`${name}.rail-t`, [pw - 2 * STILE, STILE, STILE], [0, ph / 2 - STILE / 2, 0], 'frame', 'panel-frame'),
      box(`${name}.rail-b`, [pw - 2 * STILE, STILE, STILE], [0, -ph / 2 + STILE / 2, 0], 'frame', 'panel-frame'),
      box(`${name}.glass`, [pw - 2 * STILE + 4, ph - 2 * STILE + 4, PANE], [0, 0, 0], 'glass', 'glass'),
    ];
    children.push(group(name, [x, (y0 + y1) / 2, z], parts));
  }

  return {
    type: v.type,
    materials: mats.map,
    root: group('sliding-wall', [0, 0, 0], children),
    meta: {
      width: W,
      height: H,
      panels: n,
      panelWidth: pw,
      panelHeight: ph,
      fixed: v.fixed,
      open: v.open,
      stack: v.stack,
      positions, // x of the centre of each panel, left to right of the closed wall
    },
  };
}
