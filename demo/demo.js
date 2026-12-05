// Demo: a form that edits an OQF-like item and sends the DIFF to viewer.update().
import { createViewer } from '../src/viewer.js';
import { diffVisual } from '../src/patch.js';
import { RAL } from '../src/colors.js';

const params = new URLSearchParams(location.search);
const viewer = createViewer(document.getElementById('view'), { preserveDrawingBuffer: true, shadows: !params.has('noshadow') });
window.viewer = viewer; // handy in the console

const PRESETS = {
  'window-two-leaf-tilt-turn': 'Window, 2 leaves tilt-turn',
  'window-pvc-two-sash': 'PVC window, 2 sashes',
  'window-alu-one-sash': 'Aluminium window, 1 sash',
  'window-with-roller-shutter': 'Window + roller shutter',
  'pergola-4-posts-led': 'Pergola, 4 posts',
  'pergola-2-posts': 'Pergola, wall-mounted',
  'entrance-door-left': 'Entrance door',
  'gate-swing-arched': 'Gate, double swing, arched',
  'gate-sliding-slats': 'Gate, sliding, slats',
};
const RAL_LIST = ['9016', '9010', '9003', '9002', '7035', '7040', '7039', '7016', '7022', '9005', '8019', '8014', '3004', '6005', '5003', '1015'];
for (const k of RAL_LIST) if (!RAL[k]) throw new Error('RAL ' + k);

let item = null;

// --- path helpers on the item (dotted paths like "visual.handle.height") ---
const get = (o, p) => p.split('.').reduce((a, k) => (a == null ? a : a[k]), o);
function set(o, p, v) {
  const ks = p.split('.');
  const last = ks.pop();
  const parent = ks.reduce((a, k) => (a[k] ??= {}), o);
  if (v === undefined) delete parent[last]; else parent[last] = v;
}
const family = () => item.visual.type.split('/')[0];

// Applies a new item: the diff goes to update().
function commit(next) {
  const patch = diffVisual(item, next);
  if (!patch.length) return;
  try {
    viewer.update(patch);
    item = next;
    document.getElementById('err').textContent = '';
    document.getElementById('patch').textContent = JSON.stringify(patch).slice(0, 600);
  } catch (e) {
    document.getElementById('err').textContent = e.message;
  }
}
const edit = (fn) => { const n = structuredClone(item); fn(n); commit(n); };

// --- control builders ---
function range(host, label, path, min, max, step, unit = '') {
  const l = document.createElement('label');
  const out = document.createElement('output');
  const inp = Object.assign(document.createElement('input'), { type: 'range', min, max, step, value: get(item, path) ?? min });
  out.textContent = inp.value + unit;
  inp.oninput = () => { out.textContent = inp.value + unit; edit((n) => set(n, path, Number(inp.value))); };
  l.append(Object.assign(document.createElement('span'), { textContent: label }), inp, out);
  host.append(l);
}
function select(host, label, value, options, onchange, swatch) {
  const l = document.createElement('label');
  l.className = 'sel';
  const s = document.createElement('select');
  for (const [v, t] of options) s.append(Object.assign(document.createElement('option'), { value: v, textContent: t, selected: String(v) === String(value) }));
  const chip = document.createElement('span');
  chip.className = 'chip';
  const paint = () => { chip.style.background = swatch ? swatch(s.value) : 'transparent'; chip.style.visibility = swatch ? 'visible' : 'hidden'; };
  paint();
  s.onchange = () => { paint(); onchange(s.value); };
  l.append(Object.assign(document.createElement('span'), { textContent: label }), s, chip);
  host.append(l);
}
function check(host, label, value, onchange) {
  const l = document.createElement('label');
  const c = Object.assign(document.createElement('input'), { type: 'checkbox', checked: !!value });
  c.onchange = () => onchange(c.checked);
  l.append(Object.assign(document.createElement('span'), { textContent: label }), c, document.createElement('span'));
  host.append(l);
}
const ralOptions = RAL_LIST.map((k) => [k, 'RAL ' + k]);
function colour(host, label, path) {
  const cur = get(item, path)?.ral ?? '9016';
  if (!RAL_LIST.includes(cur)) ralOptions.push([cur, 'RAL ' + cur]);
  select(host, label, cur, ralOptions, (v) => edit((n) => set(n, path, { ...(get(n, path) || {}), ral: v, hex: undefined })), (v) => RAL[v]);
}
const group = (title) => {
  const f = document.createElement('fieldset');
  f.append(Object.assign(document.createElement('legend'), { textContent: title }));
  document.getElementById('controls').append(f);
  return f;
};
const finishes = ['matt', 'satin', 'gloss', 'textured', 'wood'].map((f) => [f, f]);

function buildControls() {
  document.getElementById('controls').replaceChildren();
  const fam = family();
  const v = item.visual;
  let g = group('Size');
  if (fam === 'window') {
    range(g, 'Width', 'visual.width', 500, 3000, 10, ' mm');
    range(g, 'Height', 'visual.height', 500, 2400, 10, ' mm');
    select(g, 'Material', v.material ?? 'pvc', ['pvc', 'alu', 'wood'].map((m) => [m, m]), (m) => edit((n) => { n.visual.material = m; }));
    g = group('Leaves');
    select(g, 'Count', v.leaves.length, [1, 2, 3, 4].map((n) => [n, n]), (c) => edit((n) => {
      const kind = n.visual.leaves[0].opening;
      n.visual.leaves = Array.from({ length: Number(c) }, (_, i) => ({ opening: kind, hinge: i < c / 2 ? 'left' : 'right' }));
    }));
    select(g, 'Opening', v.leaves[0].opening, ['fixed', 'casement', 'tilt-turn', 'tilt', 'sliding'].map((o) => [o, o]), (o) => edit((n) => n.visual.leaves.forEach((l) => { l.opening = o; })));
    range(g, 'Opened', 'visual.leaves.0.open', 0, 1, 0.05);
    g.querySelector('input').oninput = (e) => edit((n) => n.visual.leaves.forEach((l) => { l.open = Number(e.target.value); }));
    range(g, 'Handle height', 'visual.handle.height', 200, Math.max(300, v.height - 100), 10, ' mm');
    g = group('Colours');
    colour(g, 'Exterior', 'visual.exteriorColor');
    select(g, 'Ext. finish', v.exteriorColor?.finish ?? 'satin', finishes, (f) => edit((n) => set(n, 'visual.exteriorColor.finish', f)));
    colour(g, 'Interior', 'visual.interiorColor');
    g = group('Glazing');
    range(g, 'Gloss', 'visual.glazing.gloss', 0, 1, 0.05);
    check(g, 'Frosted', v.glazing?.frosted, (c) => edit((n) => set(n, 'visual.glazing.frosted', c)));
    check(g, 'Muntins 2x2', v.muntins, (c) => edit((n) => set(n, 'visual.muntins', c ? { rows: 2, cols: 2 } : undefined)));
    shutterControls();
  } else if (fam === 'pergola') {
    range(g, 'Width', 'visual.width', 2000, 8000, 50, ' mm');
    range(g, 'Depth', 'visual.depth', 2000, 6000, 50, ' mm');
    range(g, 'Height', 'visual.height', 2200, 3500, 50, ' mm');
    select(g, 'Posts', v.posts, [[2, '2 (wall-mounted)'], [4, '4 (free-standing)']], (p) => edit((n) => { n.visual.posts = Number(p); }));
    g = group('Roof');
    range(g, 'Blade angle', 'visual.bladeAngle', 0, 90, 1, '°');
    select(g, 'LED', v.led ?? 'none', [['none', 'none'], ['perimeter', 'perimeter'], ['blades', 'blades']], (m) => edit((n) => { n.visual.led = m; }));
    g = group('Colours');
    colour(g, 'Structure', 'visual.structureColor');
    colour(g, 'Blades', 'visual.bladeColor');
  } else if (fam === 'door') {
    range(g, 'Width', 'visual.width', 800, 1400, 10, ' mm');
    range(g, 'Height', 'visual.height', 1900, 2600, 10, ' mm');
    g = group('Door');
    select(g, 'Hinge', v.hinge, [['left', 'left'], ['right', 'right']], (h) => edit((n) => { n.visual.hinge = h; }));
    select(g, 'Opening', v.opening, [['inward', 'inward'], ['outward', 'outward']], (o) => edit((n) => { n.visual.opening = o; }));
    range(g, 'Opened', 'visual.open', 0, 1, 0.05);
    select(g, 'Panel', v.panel, ['plain', 'grooves', 'glazed-strip', 'glazed-half'].map((p) => [p, p]), (p) => edit((n) => { n.visual.panel = p; }));
    range(g, 'Handle height', 'visual.handle.height', 800, 1300, 10, ' mm');
    select(g, 'Material', v.material ?? 'alu', ['pvc', 'alu', 'wood'].map((m) => [m, m]), (m) => edit((n) => { n.visual.material = m; }));
    select(g, 'Handle', v.handle?.style ?? 'bar', [['bar', 'bar'], ['lever', 'lever']], (st) => edit((n) => set(n, 'visual.handle.style', st)));
    g = group('Colours');
    colour(g, 'Exterior', 'visual.exteriorColor');
    colour(g, 'Interior', 'visual.interiorColor');
    range(g, 'Glazing gloss', 'visual.glazing.gloss', 0, 1, 0.05);
  } else if (fam === 'gate') {
    const sliding = v.type.startsWith('gate/sliding');
    range(g, 'Width', 'visual.width', 1000, 6000, 50, ' mm');
    range(g, 'Height', 'visual.height', 900, 2400, 50, ' mm');
    g = group('Gate');
    if (!sliding) {
      select(g, 'Leaves', v.leaves ?? 1, [1, 2].map((n) => [n, n]), (c) => edit((n) => { n.visual.leaves = Number(c); }));
      select(g, 'Opening', v.opening ?? 'inward', [['inward', 'inward'], ['outward', 'outward']], (o) => edit((n) => { n.visual.opening = o; }));
    } else select(g, 'Slides to', v.opening ?? 'left', [['left', 'left'], ['right', 'right']], (o) => edit((n) => { n.visual.opening = o; }));
    range(g, 'Opened', 'visual.open', 0, 1, 0.05);
    select(g, 'Infill', v.infill ?? 'bars', ['bars', 'slats', 'solid', 'mesh', 'semi-open'].map((x) => [x, x]), (x) => edit((n) => { n.visual.infill = x; }));
    select(g, 'Top', v.topShape ?? 'straight', [['straight', 'straight'], ['arched', 'arched']], (x) => edit((n) => { n.visual.topShape = x; }));
    check(g, 'Posts', v.posts !== false, (c) => edit((n) => { n.visual.posts = c; }));
    check(g, 'Motor', v.motor, (c) => edit((n) => { n.visual.motor = c; }));
    g = group('Colour');
    colour(g, 'Gate', 'visual.color');
  }
}

function shutterControls() {
  const idx = (item.components || []).findIndex((c) => c.id === 'shutter');
  const g = group('Roller shutter');
  check(g, 'Add shutter', idx >= 0, (on) => {
    edit((n) => {
      n.components = on
        ? [{ id: 'shutter', instances: [{ visual: { type: 'roller-shutter/external', mount: 'top', box: { kind: 'external', color: { ral: '7035' } }, slatColor: { ral: '9002' }, guideColor: { ral: '7035' }, open: 0.5 } }] }]
        : [];
    });
    buildControls();
  });
  if (idx < 0) return;
  const base = 'components.' + idx + '.instances.0.visual';
  range(g, 'Open fraction', base + '.open', 0, 1, 0.05);
  colour(g, 'Slats', base + '.slatColor');
  colour(g, 'Box', base + '.box.color');
  select(g, 'Box kind', get(item, base + '.box.kind'), ['external', 'renovation', 'integrated', 'plaster'].map((k) => [k, k]), (k) => edit((n) => set(n, base + '.box.kind', k)));
  select(g, 'Box shape', get(item, base + '.box.shape') ?? 'round', ['round', 'half-round', 'chamfered', 'square', 'rounded'].map((k) => [k, k]), (k) => edit((n) => set(n, base + '.box.shape', k)));
  select(g, 'Box size (mm)', get(item, base + '.box.size') ?? '', [['', 'default'], ...[137, 150, 165, 180, 205, 250].map((k) => [k, k])], (k) => edit((n) => set(n, base + '.box.size', k === '' ? undefined : Number(k))));
}

async function load(name) {
  const res = await fetch(`../examples/${name}.json`);
  item = await res.json();
  if (params.has('open')) { // handy for screenshots: ?open=0.5 opens leaves / door
    const o = Number(params.get('open'));
    if (item.visual.leaves) item.visual.leaves.forEach((l) => { l.open = o; });
    else item.visual.open = o;
  }
  viewer.show(item);
  buildControls();
  document.getElementById('product').value = name;
}
for (const [k, t] of Object.entries(PRESETS)) document.getElementById('product').append(Object.assign(document.createElement('option'), { value: k, textContent: t }));
document.getElementById('product').onchange = (e) => load(e.target.value);
const setView = (v) => {
  viewer.setView(v);
  document.getElementById('v-ext').classList.toggle('on', v === 'exterior');
  document.getElementById('v-int').classList.toggle('on', v === 'interior');
};
document.getElementById('v-ext').onclick = () => setView('exterior');
document.getElementById('v-int').onclick = () => setView('interior');

await load(params.get('example') || 'window-two-leaf-tilt-turn');
if (params.has('item')) { // ?item={...json...}: shows this configured item (or bare visual) instead, for screenshots; controls are left as they were
  viewer.show(JSON.parse(params.get('item')));
  item = viewer.getItem();
}
if (params.has('nocontext')) viewer.setContext(false); // ?nocontext=1: the product alone, without the wall (screenshots of a section)
if (params.get('view')) setView(params.get('view'));
if (params.has('az') || params.has('el')) viewer.setCamera({ azimuth: Number(params.get('az') || 0), elevation: Number(params.get('el') || 0.15), zoom: Number(params.get('zoom') || 1), offset: (params.get('off') || '0,0,0').split(',').map(Number) });
if (params.has('patch')) { // ?patch=[...] applies a JSON Patch through update() (used for screenshots and checks)
  const ops = JSON.parse(params.get('patch'));
  viewer.update(ops);
  item = viewer.getItem();
  buildControls();
}
if (params.has('bare')) { // ?bare=1: only the 3D view (screenshots)
  document.querySelector('aside').style.display = 'none';
  document.querySelector('main').style.gridTemplateColumns = '1fr';
  document.getElementById('toolbar').style.display = 'none';
}
if (params.has('hide')) { // ?hide=a,b hides meshes whose name starts with one of the prefixes (debugging)
  const pre = params.get('hide').split(',');
  viewer.scene.traverse((o) => { if (o.isMesh && pre.some((p) => o.name.startsWith(p))) o.visible = false; });
}
if (params.has('bare')) viewer.fit(); // the canvas has just been resized: frame the product again
viewer.renderNow();
document.title = 'render-3d demo (ready)';
