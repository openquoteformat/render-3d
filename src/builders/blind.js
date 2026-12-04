// Interior roller-blind builder: the shared rolling builder with a fabric curtain; no operation fittings drawn.

import { NORMALIZED } from '../normalize.js';
import { normalizeBlind } from '../families/blind.js';
import { buildRolling } from './rolling.js';

export function buildBlind(input) {
  return buildRolling(input[NORMALIZED] ? input : normalizeBlind(input));
}
