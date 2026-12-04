// Regenerates simulator/items/*.json: configured items (reader results) of the example tariffs of the
// sibling `spec` and `tools` repositories. Development helper; the simulator itself needs none of this.
//   node scripts/make-sim-items.mjs
import { writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { loadTariff, evaluate } from '../../tools/reader/src/index.js';

const ex = (n) => fileURLToPath(new URL(`../../spec/examples/${n}/tariff.json`, import.meta.url));
const out = (n) => fileURLToPath(new URL(`../simulator/items/${n}.json`, import.meta.url));
const items = [
  ['window-shutter', 'Window, 2 sashes, with a roller shutter', 'window', { product: 'pvc_2', values: { width: 1800, height: 1400, exterior: 'anthracite', glass: 'frosted', handle_height: 900 }, components: { shutter: [{ product: 'rs_box', values: { slat_color: 'anthracite', motor: 'radio' } }] } }],
  ['window-single', 'Window, 1 sash', 'window', { product: 'pvc_1', values: { width: 900, height: 1300, hinge: 'right' } }],
  ['pergola-led', 'Pergola with LED lighting', 'pergola', { product: 'bioclim_px', values: { lighting: 'led', width: 4500 } }],
  ['entrance-door', 'Entrance door, half glazed, green', 'entrance-door', { product: 'door_alu', values: { model: 'glazed_half', exterior: 'green', hinge: 'right', direction: 'outward' } }],
  ['roller-shutter', 'Roller shutter alone', 'roller-shutter', { product: 'vr_alu37', values: { slat_color: 'grey', width: 1600 } }],
];
const index = [];
for (const [id, label, tariff, input] of items) {
  const item = evaluate(loadTariff(ex(tariff)), input);
  // The tariff draws a shutter closed; show this one raised to three quarters so the window is visible (an edit of the item, as a host may do).
  if (id === 'window-shutter') item.components[0].instances[0].visual.open = 0.75;
  writeFileSync(out(id), JSON.stringify(item, null, 2) + '\n');
  index.push({ id, label, url: `items/${id}.json` });
}
writeFileSync(out('index'), JSON.stringify(index, null, 2) + '\n');
console.log(`${items.length} items written`);
