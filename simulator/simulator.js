// Mini 3D simulator for OQF configured items.
//
//   input  = an OQF configured item (the result object of a reader: visual + components, optionally
//            lines / eco / measures / status). The simulator never needs the tariff.
//   output = a 3D view (render-3d) and optional price / eco / measures panels.
//
//   const sim = mountSimulator(element, { item });
//   sim.setItem(nextItem);   // diffs with the previous item and updates only what changed
//
// The host owns the state: it computes the item and calls setItem. Nothing here calls back.

import { createViewer } from '../src/index.js';
import { itemPatch, rootTypeChanged, splitOps, tweenOps, ease, visualProjection, applyPatch } from './item-model.js';
import { renderPanels } from './panels.js';

// Layout CSS needed to embed the simulator in any page (colours come from CSS variables with defaults).
const CSS = `
.oqf-sim{display:flex;flex-direction:column;gap:12px;font:14px/1.4 system-ui,sans-serif;color:var(--oqf-fg,#1d2328)}
.oqf-sim-view{position:relative;min-height:280px;height:var(--oqf-view-h,56vh);border-radius:10px;overflow:hidden;background:#e6e9ec}
.oqf-sim-bar{position:absolute;left:8px;top:8px;right:8px;display:flex;gap:6px;flex-wrap:wrap;align-items:center;z-index:2;pointer-events:none}
.oqf-sim-bar>*{pointer-events:auto}
.oqf-sim-bar button,.oqf-sim-bar select{font:inherit;font-size:13px;padding:5px 10px;border:1px solid #b9c0c6;border-radius:6px;background:rgba(255,255,255,.92);color:inherit;cursor:pointer}
.oqf-sim-bar button.on{background:#1f5f8b;color:#fff;border-color:#1f5f8b}
.oqf-sim-bar label{font-size:13px;background:rgba(255,255,255,.92);border:1px solid #b9c0c6;border-radius:6px;padding:4px 8px;display:inline-flex;gap:4px;align-items:center}
.oqf-sim-err{display:none;position:absolute;left:8px;right:8px;bottom:8px;padding:8px 10px;border-radius:6px;background:#fdeaea;color:#8a1c1c;font-size:13px;z-index:2}
.oqf-sim-err.on{display:block}
.oqf-sim-panels{display:flex;flex-direction:column;gap:6px}
.oqf-p-head{display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap}
.oqf-badge{padding:2px 10px;border-radius:99px;font-size:12px;background:#e2e6ea}
.oqf-badge.oqf-ok{background:#d9f0df;color:#17622b}.oqf-badge.oqf-blocked{background:#f9dcdc;color:#8a1c1c}.oqf-badge.oqf-on-request{background:#fbefcf;color:#6b5200}
.oqf-total-v{font-size:22px;font-weight:700}.oqf-total-l{color:#5d6770}
.oqf-code{font:12px ui-monospace,monospace;color:#5d6770}
.oqf-sec h4{margin:8px 0 2px;font-size:12px;text-transform:uppercase;letter-spacing:.04em;color:#5d6770}
.oqf-lines,.oqf-msgs{list-style:none;margin:0;padding:0}
.oqf-lines li{display:flex;justify-content:space-between;gap:12px;padding:2px 0;border-bottom:1px solid #eef0f2}
.oqf-msg{padding:6px 8px;border-radius:6px;margin-top:4px;background:#eef2f6}
.oqf-msg.oqf-error{background:#fdeaea}.oqf-msg.oqf-warning{background:#fbefcf}
`;
function injectCss() {
  if (document.getElementById('oqf-sim-css')) return;
  const s = document.createElement('style');
  s.id = 'oqf-sim-css';
  s.textContent = CSS;
  document.head.append(s);
}

const WALL_COLORS = { Plaster: '#d8d5ce', White: '#f1efe9', Brick: '#b5523b', Stone: '#a29a8c', Sand: '#d9c7a3' };

/**
 * Mounts a simulator in `element`.
 * @param {HTMLElement} element container (its content is replaced)
 * @param {object} [options]
 * @param {object} [options.item]        first configured item
 * @param {'exterior'|'interior'} [options.view='exterior']
 * @param {boolean} [options.context=true]       draw the house context
 * @param {boolean} [options.dimensions=false]   draw dimension lines
 * @param {boolean} [options.panels=true]        price / eco / measures panels under the view
 * @param {boolean} [options.toolbar=true]       view buttons inside the 3D view
 * @param {boolean} [options.animate=true]       tween changes of `open` and `bladeAngle` (about 400 ms)
 * @param {string}  [options.currency]           shown after amounts (an item does not carry it)
 * @param {HTMLElement} [options.panelsElement]  put the panels there instead of under the view
 * @returns {{ setItem(item), getItem(), setView(v), setContext(c), setDimensions(b), snapshot(), exportGLTF(), dispose() }}
 */
export function mountSimulator(element, options = {}) {
  injectCss();
  const o = { view: 'exterior', context: true, dimensions: false, panels: true, toolbar: true, animate: true, ...options };
  element.replaceChildren();
  element.classList.add('oqf-sim');
  const viewBox = div('oqf-sim-view');
  const errBox = div('oqf-sim-err');
  const panelsBox = o.panelsElement ?? div('oqf-sim-panels');
  element.append(viewBox);
  if (o.panels && !o.panelsElement) element.append(panelsBox);

  let ctx = { on: !!o.context, walls: null, wallColor: null };
  const contextArg = () => (!ctx.on ? false : ctx.walls || ctx.wallColor ? { walls: ctx.walls ?? undefined, wallColor: ctx.wallColor ?? undefined } : true);
  const viewer = createViewer(viewBox, { context: contextArg(), view: o.view, dimensions: o.dimensions });
  viewBox.append(errBox);

  // --- state ---------------------------------------------------------------------------------
  let item = null; // last item given by the host
  let shown = null; // what the viewer currently draws (visual projection); differs from `item` while tweening
  let anim = 0;
  let dims = !!o.dimensions;
  let view = o.view;

  function showError(e) {
    errBox.textContent = e ? String(e.message ?? e) : '';
    errBox.classList.toggle('on', !!e);
  }

  // --- toolbar -------------------------------------------------------------------------------
  const bar = div('oqf-sim-bar');
  const btns = {};
  function button(label, onClick, key) {
    const b = document.createElement('button');
    b.type = 'button';
    b.textContent = label;
    b.addEventListener('click', onClick);
    bar.append(b);
    btns[key] = b;
    return b;
  }
  if (o.toolbar) {
    button('Exterior', () => api.setView('exterior'), 'ext');
    button('Interior', () => api.setView('interior'), 'int');
    button('House', () => api.setContext({ on: !ctx.on }), 'house');
    button('Dimensions', () => api.setDimensions(!dims), 'dims');
    button('Save image', () => download(api.snapshot(), 'oqf-3d.png'), 'png');
    button('glTF', async () => download(URL.createObjectURL(new Blob([await api.exportGLTF()], { type: 'model/gltf-binary' })), 'oqf-3d.glb'), 'glb');
    // Wall options for free-standing products: which sides have a wall, and its colour.
    const walls = document.createElement('span');
    walls.className = 'oqf-walls';
    walls.hidden = true;
    for (const side of ['back', 'left', 'right']) {
      const l = document.createElement('label');
      const c = document.createElement('input');
      c.type = 'checkbox';
      c.dataset.side = side;
      c.addEventListener('change', () => {
        const sides = [...walls.querySelectorAll('input:checked')].map((x) => x.dataset.side);
        api.setContext({ walls: sides });
      });
      l.append(c, ` ${side} wall`);
      walls.append(l);
    }
    const sel = document.createElement('select');
    sel.title = 'Wall colour';
    for (const [name, hex] of Object.entries(WALL_COLORS)) sel.add(new Option(name, hex));
    sel.addEventListener('change', () => api.setContext({ wallColor: sel.value }));
    bar.append(walls, sel);
    btns.walls = walls;
    btns.sel = sel;
    viewBox.append(bar);
  }
  function syncToolbar() {
    if (!o.toolbar) return;
    btns.ext.classList.toggle('on', view === 'exterior');
    btns.int.classList.toggle('on', view === 'interior');
    btns.house.classList.toggle('on', ctx.on);
    btns.dims.classList.toggle('on', dims);
    const free = item?.visual?.type?.startsWith('pergola');
    btns.walls.hidden = !(free && ctx.on);
    btns.sel.hidden = !ctx.on;
    // Reflect the effective choice in the boxes (the default is the back wall of a wall-mounted, 2-post pergola).
    const sides = ctx.walls ?? (item?.visual?.posts === 2 ? ['back'] : []);
    btns.walls.querySelectorAll('input').forEach((c) => { c.checked = sides.includes(c.dataset.side); });
    btns.sel.value = ctx.wallColor ?? WALL_COLORS.Plaster;
  }

  // --- drawing -------------------------------------------------------------------------------
  /** Brings the viewer to `target` (a visual projection), tweening open states when `animate`. */
  function draw(target, previous, fullShow) {
    cancelAnimationFrame(anim);
    if (fullShow || !shown) {
      viewer.show(target);
      shown = structuredClone(target);
      return;
    }
    const ops = itemPatch(shown, target);
    if (!ops.length) return;
    const reduced = typeof matchMedia === 'function' && matchMedia('(prefers-reduced-motion: reduce)').matches;
    const { now, tween } = o.animate && !reduced ? splitOps(ops, shown) : { now: ops, tween: [] };
    if (now.length) { viewer.update(now); shown = applyPatch(shown, now); }
    if (!tween.length) return;
    const t0 = performance.now();
    const step = (t) => {
      const k = Math.min(1, (t - t0) / 400);
      const frame = tweenOps(tween, ease(k));
      viewer.update(frame);
      shown = applyPatch(shown, frame);
      if (k < 1) anim = requestAnimationFrame(step);
    };
    anim = requestAnimationFrame(step);
  }

  function refreshPanels() {
    if (o.panels) renderPanels(panelsBox, item, { currency: o.currency });
  }

  // --- public API -----------------------------------------------------------------------------
  const api = {
    /**
     * Gives the simulator the next configured item. The first call (or a change of the root product type)
     * draws everything; later calls send only the difference to the viewer. Throws if the item cannot be drawn.
     */
    setItem(next) {
      if (!next || typeof next !== 'object') throw new TypeError('setItem expects an OQF configured item (an object)');
      const target = visualProjection(next);
      try {
        const full = !item || rootTypeChanged(item, next);
        draw(target, item, full);
        showError(null);
      } catch (e) {
        showError(e);
        throw e;
      }
      item = structuredClone(next);
      refreshPanels();
      syncToolbar();
    },
    getItem: () => (item ? structuredClone(item) : null),
    setView(v) { view = v; viewer.setView(v); syncToolbar(); },
    /** `true` / `false`, or an object: `{ on?, walls?: ['back','left','right'], wallColor?: '#hex' }`. */
    setContext(c) {
      if (typeof c === 'boolean') ctx.on = c;
      else Object.assign(ctx, c.on === undefined ? {} : { on: c.on }, c.walls ? { walls: c.walls } : {}, c.wallColor ? { wallColor: c.wallColor } : {});
      viewer.setContext(contextArg());
      syncToolbar();
    },
    setDimensions(b) { dims = !!b; viewer.setDimensions(dims); syncToolbar(); },
    /** PNG data URL of the current frame. */
    snapshot: () => viewer.snapshot(),
    /** Binary glTF (.glb) of the products, as an ArrayBuffer. */
    exportGLTF: () => viewer.exportGLTF(),
    dispose() {
      cancelAnimationFrame(anim);
      viewer.dispose();
      element.replaceChildren();
      element.classList.remove('oqf-sim');
    },
  };

  syncToolbar();
  if (o.item) api.setItem(o.item);
  return api;
}

function div(cls) {
  const d = document.createElement('div');
  d.className = cls;
  return d;
}

function download(url, name) {
  const a = document.createElement('a');
  a.href = url;
  a.download = name;
  a.click();
}
