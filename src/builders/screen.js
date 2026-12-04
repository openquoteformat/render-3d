// Zip-screen builder: the shared rolling builder with a fabric curtain, zip channels and a weighted bottom bar.
// A stand-alone screen under a beam gets two posts and a beam as placeholder support.

import { NORMALIZED } from '../normalize.js';
import { normalizeScreen } from '../families/screen.js';
import { MaterialSet, boxFromCorners } from '../scene.js';
import { buildRolling } from './rolling.js';

export function buildScreen(input) {
  const n = input[NORMALIZED] ? input : normalizeScreen(input);
  const d = buildRolling(n);
  if (n.mounting === 'beam' && n.support) {
    const { post, beam } = n.support;
    const W = n.width, H = n.height;
    d.materials.support = { color: '#383e42', finish: 'satin' };
    const add = (c) => d.root.children.push(c);
    for (const s of [-1, 1]) add(boxFromCorners(`support.post${s}`, s * (W / 2 + post) - post / 2 + (s < 0 ? 0 : 0) , 0, -post / 2, s * (W / 2 + post) + post / 2, H, post / 2, 'support', 'support'));
    add(boxFromCorners('support.beam', -W / 2 - 2 * post, H, -beam[1] / 2, W / 2 + 2 * post, H + beam[0], beam[1] / 2, 'support', 'support'));
  }
  return d;
}
