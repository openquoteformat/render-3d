// Demo producer: a small tariff-driven configurator. It loads a tariff, shows the range tree, generates the
// option controls from the reader's result, and hands each new configured item to the simulator with setItem().
//
// OPTIONAL: neither the 3D core (../src) nor mountSimulator (simulator.js) imports this file. A real host
// computes its configured item its own way and calls setItem itself.

import { describe } from '@openquoteformat/reader/browser';
import { controlsModel, renderControls } from './controls.js';
import { Session } from './session.js';
import { BUNDLED, tariffFromFiles, tariffFromUrl, filesFromDrop } from './tariff-source.js';

const h = (tag, cls, txt) => {
  const e = document.createElement(tag);
  if (cls) e.className = cls;
  if (txt !== undefined) e.textContent = txt;
  return e;
};

/**
 * @param {HTMLElement} host
 * @param {{ sim: {setItem(item)}, onItem?: (item) => void, tariffUrl?: string, productId?: string }} deps  the simulator to feed (and an optional spy);
 *        `tariffUrl` (and `productId`) open that tariff directly instead of the first bundled one
 */
export function mountDemoConfigurator(host, { sim, onItem, tariffUrl, productId }) {
  let tariff = null;
  let session = null;
  const open = new Set(); // expanded component panels, kept across renders
  let variant = 'default';

  host.replaceChildren();
  const picker = h('div', 'dc-picker');
  const sel = document.createElement('select');
  for (const b of BUNDLED) sel.add(new Option(b.label, b.url));
  const file = Object.assign(document.createElement('input'), { type: 'file', accept: '.json', multiple: true, hidden: true });
  const openBtn = h('button', '', 'Open a tariff...');
  openBtn.type = 'button';
  openBtn.addEventListener('click', () => file.click());
  picker.append(sel, openBtn, file);
  const note = h('p', 'dc-note', 'Drop a tariff.json (or a package folder) here.');
  const err = h('div', 'dc-err');
  const tree = h('div', 'dc-tree');
  const info = h('div', 'dc-info');
  const controls = h('div', 'dc-controls');
  const patchBox = h('pre', 'dc-patch');
  host.append(picker, note, err, tree, info, controls, patchBox);

  const fail = (e) => { err.textContent = e ? String(e.message ?? e) : ''; };

  async function load(promise, wanted) {
    try {
      tariff = await promise;
      session = null;
      fail(null);
      renderTree();
      const first = wanted && tariff.document.products[wanted] ? wanted : firstProduct(tariff.document.ranges ?? [], tariff.document.products);
      if (first) pick(first);
    } catch (e) { fail(e); }
  }

  /** Every product of a range tree, depth first. */
  function firstProduct(ranges, products) {
    for (const r of ranges) {
      if (r.products?.length) return r.products[0];
      const sub = firstProduct(r.ranges ?? [], products);
      if (sub) return sub;
    }
    return Object.keys(products)[0];
  }

  const label = (x, fb) => {
    if (typeof x === 'string') return x;
    const lang = tariff.document.tariff?.defaultLanguage ?? 'en';
    const e = x?.[lang] ?? Object.values(x ?? {})[0];
    return typeof e === 'string' ? e : (e?.simple ?? e?.technical ?? fb);
  };

  function renderTree() {
    tree.replaceChildren();
    const walk = (ranges, parent) => {
      const ul = h('ul', 'dc-ranges');
      for (const r of ranges) {
        const li = h('li');
        li.append(h('div', 'dc-range', label(r.label, r.id)));
        const inner = h('ul', 'dc-products');
        for (const pid of r.products ?? []) {
          const b = h('button', 'dc-prod', label(tariff.document.products[pid]?.label, pid));
          b.type = 'button';
          b.dataset.product = pid;
          b.addEventListener('click', () => pick(pid));
          const pl = h('li');
          pl.append(b);
          inner.append(pl);
        }
        li.append(inner);
        if (r.ranges?.length) walk(r.ranges, li);
        ul.append(li);
      }
      parent.append(ul);
    };
    walk(tariff.document.ranges ?? [], tree);
  }

  function pick(productId) {
    session = new Session(tariff, productId);
    tree.querySelectorAll('.dc-prod').forEach((b) => b.classList.toggle('on', b.dataset.product === productId));
    refresh(session.evaluate());
  }

  /** Redraws the controls, the description and the 3D view from the latest result. */
  function refresh({ result, patch }) {
    try {
      const model = controlsModel(tariff, session.productId, result);
      renderControls(controls, model, {
        value: (path, id, v) => change(() => session.setValue(path, id, v)),
        addComponent: (path, slot, p) => { open.add([...path, [slot, 0]].map((x) => x.join(':')).join('/')); change(() => session.addComponent(path, slot, p)); },
        removeComponent: (path, slot, i) => change(() => session.removeComponent(path, slot, i)),
      }, open);
      renderInfo();
      patchBox.textContent = patch.length ? `Reader diffVisual:\n${JSON.stringify(patch)}` : '';
      sim.setItem(result);
      onItem?.(result);
      fail(null);
    } catch (e) { fail(e); }
  }
  const change = (fn) => { try { refresh(fn()); } catch (e) { fail(e); } };

  /** Product name and its description, with the variant selector. */
  function renderInfo() {
    const product = tariff.document.products[session.productId];
    info.replaceChildren();
    const row = h('div', 'dc-row');
    row.append(h('span', 'dc-label', 'Description'));
    const v = document.createElement('select');
    for (const name of ['default', 'simple', 'detailed', 'factory', 'supplier']) v.add(new Option(name, name));
    v.value = variant;
    v.addEventListener('change', () => { variant = v.value; renderInfo(); });
    row.append(v);
    const text = describe(product, variant, undefined, tariff);
    info.append(row, h('p', 'dc-desc', text ?? `(no "${variant}" description for this product)`));
  }

  // --- tariff sources ---
  sel.addEventListener('change', () => load(tariffFromUrl(sel.value)));
  file.addEventListener('change', () => load(tariffFromFiles(file.files)));
  host.addEventListener('dragover', (e) => e.preventDefault());
  host.addEventListener('drop', (e) => { e.preventDefault(); load(filesFromDrop(e.dataTransfer).then(tariffFromFiles)); });

  if (tariffUrl) {
    // A tariff given by URL (?tariff=...): it becomes the selected entry of the list.
    sel.add(new Option(tariffUrl.split('/').slice(-2).join('/'), tariffUrl), 0);
    sel.selectedIndex = 0;
  }
  load(tariffFromUrl(sel.value), productId);
  return { reload: () => load(tariffFromUrl(sel.value)) };
}
