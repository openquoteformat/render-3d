// Family "screen": vertical zip screen (fabric held in side channels). Shared rolling builder, fabric curtain.

import { resolveColor } from '../colors.js';
import { NORMALIZED, DEF_STRUCT, num, oneOf } from '../normalize.js';
import { familyOf, registerFamily } from '../registry.js';
import { buildScreen } from '../builders/screen.js';
import { layoutOf } from '../builders/rolling.js';
import { buildContext } from '../builders/context.js';
import { commonRolling, SIDES } from './rolling-fields.js';
const mark = (o) => Object.defineProperty(o, NORMALIZED, { value: true });

const BOX_KINDS = ['external', 'renovation', 'integrated'];
const MOUNTINGS = ['facade', 'reveal', 'beam'];
const OPERATIONS = ['crank', 'motor', 'solar'];
const DEF_FABRIC = { hex: '#7e858a', finish: 'textured' };
const POST = 120, BEAM_H = 190, BEAM_W = 140; // the pergola builder's post and beam sizes

const isPergola = (p) => !!p && p.posts !== undefined && p.depth !== undefined;

export function normalizeScreen(v, parent) {
  familyOf(v.type);
  const pergola = isPergola(parent);
  const common = commonRolling(v, 'screen', {
    kinds: BOX_KINDS, defKind: 'external', mountings: MOUNTINGS, minBox: 60, defShape: 'square',
    defMounting: (k) => (pergola ? 'beam' : k === 'renovation' ? 'reveal' : 'facade'),
  });
  return mark({
    type: v.type,
    product: 'screen',
    standalone: !parent,
    width: num(v.width ?? (pergola ? parent.width - 2 * POST : parent?.width), 'screen.width', { min: 300, max: 6000 }),
    height: num(v.height ?? (pergola ? parent.height - BEAM_H : parent?.height), 'screen.height', { min: 300, max: 4000 }),
    ...common,
    fabricColor: resolveColor(v.fabricColor, DEF_FABRIC),
    openness: num(v.openness, 'screen.openness', { min: 0, max: 100, def: 5 }), // % of openness of the fabric
    finalRailColor: resolveColor(v.finalRailColor ?? v.guideColor, DEF_STRUCT),
    operation: oneOf(v.operation, 'screen.operation', OPERATIONS, 'motor'),
    operationSide: oneOf(v.operationSide, 'screen.operationSide', SIDES, 'right'),
    guideColor: resolveColor(v.guideColor, DEF_STRUCT),
    sill: num(parent?.sill ?? v.sill, 'screen.sill', { min: 0, max: 3000, def: 0 }),
    support: pergola ? null : { post: POST, beam: [BEAM_H, BEAM_W] },
  });
}

registerFamily('screen', {
  normalize: normalizeScreen,
  build: (n) => buildScreen(n),
  frontZ: 0,
  camera: { walled: true },
  needsContext: true, // meaningless without a wall opening: thumbnails keep a small wall
  fit: (n) => layoutOf(n).fit,
  // Under a pergola beam, the screen hangs at the middle of the front beam.
  anchor: (child, parent, parentFamily, mount) => (parentFamily === 'pergola' && child.mounting === 'beam'
    ? [0, 0, mount === 'back' ? -parent.depth / 2 + BEAM_W / 2 : parent.depth / 2 - BEAM_W / 2]
    : null),
  context: (root, bounds, frontZ, opts = {}) => {
    if (root.mounting === 'beam') { // a stand-alone beam placeholder stands on a deck
      return buildContext('terrace', 'screen', { width: root.width + 2 * POST, depth: POST, height: root.height + BEAM_H, posts: 2 }, bounds, frontZ, { ...opts, walls: [] });
    }
    return buildContext('wall', 'screen', root, bounds, frontZ, { ...opts, ...layoutOf(root).fit.context(frontZ, false) }); // no placeholder window: behind a fabric it would read as a glass pane
  },
});
