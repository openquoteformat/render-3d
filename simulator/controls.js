// Demo producer, part 2: option controls generated from a reader result.
//
//   controlsModel(tariff, productId, result)  pure: what controls to show (testable in Node)
//   renderControls(host, model, on)           DOM: draws them and reports changes through `on`
//
// The model joins the result (visible, value, allowed) with the definition (label, type, min, max, unit).

import { effectiveDefinition, choiceValues, labelText } from '@openquoteformat/reader/browser';

/** Text of a label for a language: end-customer wording first. */
const text = (label, tariff, fallback = '') => {
  const lang = tariff.document.tariff?.defaultLanguage ?? 'en';
  return labelText(label, lang, lang, 'simple', tariff.document.tariff?.languages ?? []) || fallback;
};

/** A limit written as a number, a constant name, a property name, or "name +/- number"; otherwise null (no limit shown). */
function limit(expr, def, result) {
  if (typeof expr === 'number') return expr;
  if (typeof expr !== 'string') return null;
  const value = (name) => {
    if (def.constants.has(name)) return Number(def.constants.get(name));
    const p = result.properties.find((x) => x.id === name);
    return p && typeof p.value === 'number' ? p.value : NaN;
  };
  const m = /^\s*([A-Za-z_]\w*|\d+(?:\.\d+)?)\s*(?:([+-])\s*(\d+(?:\.\d+)?))?\s*$/.exec(expr);
  if (!m) return null;
  const base = /^\d/.test(m[1]) ? Number(m[1]) : value(m[1]);
  const n = m[2] ? (m[2] === '+' ? base + Number(m[3]) : base - Number(m[3])) : base;
  return Number.isFinite(n) ? n : null;
}

/**
 * @param {import('@openquoteformat/reader/browser').Tariff} tariff
 * @param {string} productId
 * @param {object} result the reader's result for that product (or for a component instance of it)
 */
export function controlsModel(tariff, productId, result) {
  const def = effectiveDefinition(tariff, productId);
  const groups = new Map((def.groups ?? []).map((g) => [g.id, text(g.label, tariff, g.id)]));
  const controls = [];
  for (const prop of def.properties) {
    const st = result.properties.find((p) => p.id === prop.id);
    if (!st || !st.visible) continue; // hidden by the tariff: no control
    const c = {
      id: prop.id,
      type: prop.type,
      label: text(prop.label, tariff, prop.id),
      group: prop.group ? groups.get(prop.group) ?? prop.group : null,
      value: st.value,
      origin: st.origin,
      stage: prop.stage ?? 'quote',
    };
    if (prop.type === 'choice') {
      const labels = new Map(choiceValues(tariff, prop).map((v) => [v.id, text(v.label, tariff, v.id)]));
      c.options = (st.allowed ?? []).map((id) => ({ id, label: labels.get(id) ?? id }));
    } else if (prop.type === 'number') {
      c.min = limit(prop.min, def, result);
      c.max = limit(prop.max, def, result);
      c.step = typeof prop.step === 'number' ? prop.step : prop.integer ? 1 : null;
      c.unit = prop.unit ?? null;
    }
    controls.push(c);
  }
  const components = def.components.map((comp) => {
    const entry = (result.components ?? []).find((x) => x.id === comp.id);
    return {
      id: comp.id,
      label: text(comp.label, tariff, comp.id),
      accepts: (comp.accepts ?? []).map((id) => ({ id, label: text(tariff.document.products[id]?.label, tariff, id) })),
      max: comp.max ?? 1,
      decidedByTariff: comp.presentWhen !== undefined, // the tariff adds it: the user cannot
      instances: (entry?.instances ?? []).map((inst, index) => ({ index, product: inst.product, model: controlsModel(tariff, inst.product, inst) })),
    };
  });
  return { productId, controls, components, rejected: result.rejected ?? [], messages: result.messages ?? [] };
}

// --- DOM -----------------------------------------------------------------------------------------

const h = (tag, cls, txt) => {
  const e = document.createElement(tag);
  if (cls) e.className = cls;
  if (txt !== undefined) e.textContent = txt;
  return e;
};

/**
 * Draws the controls of a model.
 * @param {HTMLElement} host
 * @param {ReturnType<typeof controlsModel>} model
 * @param {{ value(path, id, value), addComponent(path, slot, product), removeComponent(path, slot, index)}} on
 *        `path` is the chain of [slot, index] pairs from the root to the instance ([] for the root product)
 * @param {Set<string>} [open] keys of components whose panel is expanded (kept by the caller between renders)
 */
export function renderControls(host, model, on, open = new Set(), path = []) {
  const frag = document.createDocumentFragment();
  let lastGroup = Symbol();
  for (const c of model.controls) {
    if (c.group !== lastGroup) { lastGroup = c.group; if (c.group) frag.append(h('h4', 'dc-group', c.group)); }
    frag.append(controlRow(c, (v) => on.value(path, c.id, v)));
  }
  for (const comp of model.components) {
    const box = h('div', 'dc-comp');
    box.append(h('h4', 'dc-group', comp.label));
    if (!comp.decidedByTariff && comp.instances.length < comp.max) {
      const row = h('div', 'dc-row');
      const sel = document.createElement('select');
      sel.add(new Option(comp.instances.length ? 'Add another...' : 'None. Add...', ''));
      for (const a of comp.accepts) sel.add(new Option(a.label, a.id));
      sel.addEventListener('change', () => sel.value && on.addComponent(path, comp.id, sel.value));
      row.append(sel);
      box.append(row);
    }
    for (const inst of comp.instances) {
      const key = [...path, [comp.id, inst.index]].map((p) => p.join(':')).join('/');
      const det = document.createElement('details');
      det.className = 'dc-inst';
      det.open = open.has(key);
      det.addEventListener('toggle', () => (det.open ? open.add(key) : open.delete(key)));
      const sum = document.createElement('summary');
      sum.append(h('span', '', comp.accepts.find((a) => a.id === inst.product)?.label ?? inst.product));
      if (!comp.decidedByTariff) {
        const rm = h('button', 'dc-rm', 'Remove');
        rm.type = 'button';
        rm.addEventListener('click', (e) => { e.preventDefault(); on.removeComponent(path, comp.id, inst.index); });
        sum.append(rm);
      }
      det.append(sum);
      const inner = h('div', 'dc-inner');
      renderControls(inner, inst.model, on, open, [...path, [comp.id, inst.index]]);
      det.append(inner);
      box.append(det);
    }
    frag.append(box);
  }
  host.replaceChildren(frag);
}

function controlRow(c, set) {
  const row = h('label', 'dc-row');
  row.append(h('span', 'dc-label', c.label));
  let input;
  if (c.type === 'choice') {
    input = document.createElement('select');
    if (c.value === null) input.add(new Option('Choose...', ''));
    for (const o of c.options) input.add(new Option(o.label, o.id));
    input.value = c.value ?? '';
    input.addEventListener('change', () => set(input.value));
  } else if (c.type === 'number') {
    input = document.createElement('input');
    input.type = 'number';
    if (c.min !== null) input.min = c.min;
    if (c.max !== null) input.max = c.max;
    if (c.step) input.step = c.step;
    input.value = c.value ?? '';
    input.addEventListener('change', () => set(input.value === '' ? null : Number(input.value)));
    if (c.unit === 'MMT') row.append(h('span', 'dc-unit', 'mm'));
  } else if (c.type === 'boolean') {
    input = document.createElement('input');
    input.type = 'checkbox';
    input.checked = !!c.value;
    input.addEventListener('change', () => set(input.checked));
  } else {
    input = document.createElement('input');
    input.value = c.value ?? '';
    input.addEventListener('change', () => set(input.value));
  }
  row.insertBefore(input, row.children[1] ?? null);
  if (c.stage === 'order') row.classList.add('dc-order');
  return row;
}
