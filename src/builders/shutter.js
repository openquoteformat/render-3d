// Roller-shutter builder: the shared rolling builder (rolling.js) with a slatted curtain, guides in U channels and a
// final rail (« lame finale ») with a rubber seal. Mountings, roll direction, operation: see rolling.js and VISUAL-FIELDS.md.

import { NORMALIZED } from '../normalize.js';
import { normalizeShutter } from '../families/roller-shutter.js';
import { buildRolling } from './rolling.js';

export function buildRollerShutter(input) {
  return buildRolling(input[NORMALIZED] ? input : normalizeShutter(input));
}
