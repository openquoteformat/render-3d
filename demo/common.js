// Demo of the common members of `visual`: environment, dimension layers (a line is shown while a field has the focus),
// placement of accessories (a model with its image fallback), fidelity and the non-contractual mention.
import { createViewer } from '../src/viewer.js';
import { diffVisual } from '../src/patch.js';

const EXAMPLES = {
  'window-in-house': 'Window set in a house wall (environment)',
  'roller-shutter-reveal': 'Roller shutter in a brick wall (reveal)',
  'pergola-terrace-accessories': 'Pergola on a terrace with accessories',
  'pergola-closed-two-sides': 'Pergola closed on two sides (zip screen left, sliding wall behind)',
  'road-gate-example': 'Gate by a road (fidelity: example)',
  'fallback/unknown-product-fallback': 'Unknown product: image and mention',
};
const params = new URLSearchParams(location.search);
const viewer = createViewer(document.getElementById('view'), { preserveDrawingBuffer: true, mediaBase: '../examples/', locale: params.get('locale') ?? 'en' });
window.viewer = viewer; // handy in the console

const $ = (id) => document.getElementById(id);
for (const [k, v] of Object.entries(EXAMPLES)) $('example').add(new Option(v, k));
$('example').value = EXAMPLES[params.get('example')] ? params.get('example') : 'window-in-house';
$('locale').value = params.get('locale') ?? 'en';

let item = null;
const LAYERS = ['opening', 'ordered', 'overall'];

/** Applies `next` as a patch (the viewer redraws what changed). */
function commit(next) {
  const ops = diffVisual(item, next);
  if (ops.length) viewer.update(ops);
  item = next;
  status();
}

function fields() {
  const box = $('fields');
  box.replaceChildren();
  for (const layer of LAYERS) for (const axis of ['width', 'height']) {
    const l = document.createElement('label');
    l.append(`${layer} ${axis}`);
    const i = document.createElement('input');
    i.type = 'number';
    i.value = item.visual[layer]?.[axis] ?? '';
    i.placeholder = '(not given)';
    const name = `${layer}.${axis}`;
    i.addEventListener('focus', () => viewer.showDimension(name)); // the cote appears while the field has the focus
    i.addEventListener('blur', () => viewer.hideDimension());
    i.addEventListener('change', () => {
      const next = structuredClone(item);
      next.visual[layer] ??= {};
      if (i.value === '') delete next.visual[layer][axis]; else next.visual[layer][axis] = Number(i.value);
      commit(next);
      viewer.showDimension(name);
    });
    l.append(i);
    box.append(l);
  }
}

function status() {
  const n = viewer.notice;
  $('status').textContent = `fidelity: ${viewer.fidelity ?? 'not declared'}\nnon-contractual: ${n.nonContractual}${n.reason ? ` (${n.reason}, "${n.text}")` : ''}\nimage instead of 3D: ${viewer.fallbackShown}\ndimensions: ${viewer.dimensionNames().join(', ') || '-'}`;
}

async function load(name) {
  item = await (await fetch(`../examples/${name}.json`)).json();
  viewer.show(item);
  fields();
  status();
}
$('example').addEventListener('change', () => load($('example').value));
$('locale').addEventListener('change', () => { location.search = `?example=${$('example').value}&locale=${$('locale').value}`; });
await load($('example').value);
if (params.get('dim')) viewer.showDimension(params.get('dim')); // ?dim=opening.width for a scripted screenshot
setTimeout(status, 600); // the images of the accessories arrive after the first drawing
