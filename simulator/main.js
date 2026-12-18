// The simulator page: a JSON box for a configured item (typed, pasted, dropped, or one of the bundled items),
// the 3D simulator on the other side, and an optional tariff-driven demo configurator that produces items.

import { mountSimulator } from './simulator.js';
import { mountDemoConfigurator } from './demo-configurator.js';

const $ = (id) => document.getElementById(id);
const params = new URLSearchParams(location.search);

const sim = mountSimulator($('sim'), {
  view: params.get('view') ?? 'exterior',
  context: params.get('house') !== '0',
  dimensions: params.get('dims') === '1',
  currency: 'EUR',
});
if (params.get('walls') || params.get('wall')) sim.setContext({ walls: params.get('walls')?.split(',') ?? undefined, wallColor: params.get('wall') ?? undefined }); // ?walls=back,left&wall=%23b5523b
window.sim = sim; // handy in the console and for scripted screenshots

// --- configured-item JSON box ---------------------------------------------------------------------
const box = $('json');
const status = $('json-status');
let timer = 0;

/** Parses the box and gives the item to the simulator. */
function apply() {
  try {
    sim.setItem(JSON.parse(box.value));
    status.textContent = 'Drawn.';
    status.className = 'ok';
  } catch (e) {
    status.textContent = e.message;
    status.className = 'bad';
  }
}
box.addEventListener('input', () => { clearTimeout(timer); timer = setTimeout(apply, 250); }); // live re-render while editing

/** Puts an item into the box (and draws it). */
function setBox(item) {
  box.value = JSON.stringify(item, null, 2);
  apply();
}

const items = await (await fetch('items/index.json')).json();
const itemSel = $('items');
for (const it of items) itemSel.add(new Option(it.label, it.url));
itemSel.addEventListener('change', async () => setBox(await (await fetch(itemSel.value)).json()));

$('file').addEventListener('change', async (e) => { if (e.target.files[0]) setBox(JSON.parse(await e.target.files[0].text())); });
for (const t of [document.body]) {
  t.addEventListener('dragover', (e) => e.preventDefault());
  t.addEventListener('drop', async (e) => {
    if (e.target.closest('#demo')) return; // the demo configurator takes tariffs
    e.preventDefault();
    const f = e.dataTransfer.files[0];
    if (f) setBox(JSON.parse(await f.text()));
  });
}

// --- tabs: item JSON  |  tariff demo ----------------------------------------------------------------
let demo = null;
function tab(name) {
  $('tab-json').classList.toggle('on', name === 'json');
  $('tab-demo').classList.toggle('on', name === 'demo');
  $('pane-json').hidden = name !== 'json';
  $('pane-demo').hidden = name !== 'demo';
  if (name === 'demo' && !demo) {
    // ?tariff=<url of a tariff.json>&product=<id> opens that tariff (and product) at once, without dropping a folder.
    demo = mountDemoConfigurator($('demo'), { sim, tariffUrl: params.get('tariff') ?? undefined, productId: params.get('product') ?? undefined, onItem: (item) => { box.value = JSON.stringify(item, null, 2); status.textContent = 'From the demo configurator.'; status.className = 'ok'; } });
  }
}
$('tab-json').addEventListener('click', () => tab('json'));
$('tab-demo').addEventListener('click', () => tab('demo'));

setBox(await (await fetch(items[params.get('item') ? items.findIndex((i) => i.id === params.get('item')) : 0]?.url ?? items[0].url)).json());
itemSel.selectedIndex = Math.max(0, items.findIndex((i) => i.id === params.get('item')));
if (params.get('tab') === 'demo' || params.get('tariff')) tab('demo'); // a tariff in the URL opens the demo configurator
