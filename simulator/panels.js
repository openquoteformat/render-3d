// Optional panels of the simulator: price (excl. tax), eco-contribution per scheme, measures, status and messages.
// They are drawn from the configured item alone (see item-model.js `panelsModel`); nothing is computed here.

import { panelsModel } from './item-model.js';

const el = (tag, cls, text) => {
  const e = document.createElement(tag);
  if (cls) e.className = cls;
  if (text !== undefined) e.textContent = text;
  return e;
};

/** Money text: "1298.64 EUR" (the currency is optional: an item does not carry it). */
const money = (v, currency) => (v === null || v === undefined ? '-' : `${v}${currency ? ` ${currency}` : ''}`);

/**
 * Fills `host` with the panels of `item`. Safe to call on every change (it replaces the content).
 * @param {HTMLElement} host
 * @param {object|null} item a configured item
 * @param {{ currency?: string }} [opts]
 */
export function renderPanels(host, item, opts = {}) {
  host.replaceChildren();
  if (!item) return;
  const m = panelsModel(item);
  const cur = opts.currency ?? '';

  // Status + total.
  const head = el('div', 'oqf-p-head');
  head.append(el('span', `oqf-badge oqf-${m.status ?? 'none'}`, m.status ?? 'no status'));
  if (m.total !== null) {
    const t = el('div', 'oqf-total');
    t.append(el('span', 'oqf-total-v', money(m.total, cur)), el('span', 'oqf-total-l', ' excl. tax'));
    head.append(t);
  }
  host.append(head);
  if (m.orderCode) host.append(el('div', 'oqf-code', `Order code ${m.orderCode}`));

  // Price lines by product.
  for (const g of m.groups) {
    const sec = el('div', 'oqf-sec');
    sec.append(el('h4', '', g.title));
    const ul = el('ul', 'oqf-lines');
    for (const l of g.lines) {
      const li = el('li');
      li.append(el('span', '', l.label), el('b', '', money(l.amount, cur)));
      ul.append(li);
    }
    sec.append(ul);
    host.append(sec);
  }

  // Eco-contribution: shown apart, never part of the total.
  if (m.eco.length) {
    const sec = el('div', 'oqf-sec');
    sec.append(el('h4', '', 'Eco-contribution (not in the total)'));
    const ul = el('ul', 'oqf-lines');
    for (const e of m.eco) {
      const li = el('li');
      li.append(el('span', '', e.scheme), el('b', '', money(e.total, cur)));
      ul.append(li);
    }
    sec.append(ul);
    host.append(sec);
  }

  // Measures (weight...).
  if (m.measures.length) {
    const sec = el('div', 'oqf-sec');
    sec.append(el('h4', '', 'Measures'));
    const ul = el('ul', 'oqf-lines');
    for (const x of m.measures) {
      const li = el('li');
      li.append(el('span', '', x.id === 'weight' ? 'Weight' : x.id), el('b', '', x.text));
      ul.append(li);
    }
    sec.append(ul);
    host.append(sec);
  }

  // Messages.
  if (m.messages.length) {
    const ul = el('ul', 'oqf-msgs');
    for (const x of m.messages) ul.append(el('li', `oqf-msg oqf-${x.severity}`, x.text));
    host.append(ul);
  }
}
