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
import { movables, frameAt } from './animation.js';
import { supportsQuickLook, usdzMimeType } from '../src/ar.js';
import { VIEW_NAMES } from '../src/views.js';

// Layout CSS needed to embed the simulator in any page (colours come from CSS variables with defaults).
const CSS = `
.oqf-sim{display:flex;flex-direction:column;gap:12px;font:14px/1.4 system-ui,sans-serif;color:var(--oqf-fg,#1d2328)}
.oqf-sim-view{position:relative;min-height:280px;height:var(--oqf-view-h,56vh);border-radius:10px;overflow:hidden;background:#e6e9ec}
.oqf-sim-bar{position:absolute;left:8px;top:8px;right:8px;display:flex;gap:6px;flex-wrap:wrap;align-items:center;z-index:2;pointer-events:none}
.oqf-sim-bar>*{pointer-events:auto}
.oqf-sim-bar button,.oqf-sim-bar select{font:inherit;font-size:13px;padding:5px 10px;border:1px solid #b9c0c6;border-radius:6px;background:rgba(255,255,255,.92);color:inherit;cursor:pointer}
.oqf-sim-bar button.on{background:#1f5f8b;color:#fff;border-color:#1f5f8b}
.oqf-sim-bar label{font-size:13px;background:rgba(255,255,255,.92);border:1px solid #b9c0c6;border-radius:6px;padding:4px 8px;display:inline-flex;gap:4px;align-items:center}
.oqf-sim-bar2{position:absolute;left:8px;bottom:8px;right:8px;display:flex;gap:6px;flex-wrap:wrap;align-items:center;justify-content:space-between;z-index:2;pointer-events:none}
.oqf-sim-bar2>*{pointer-events:auto}
.oqf-sim-bar2 .oqf-grp{display:flex;gap:6px;flex-wrap:wrap}
.oqf-sim-bar2 button,.oqf-sim-bar2 a.oqf-btn{font:inherit;font-size:13px;padding:5px 10px;border:1px solid #b9c0c6;border-radius:6px;background:rgba(255,255,255,.92);color:inherit;cursor:pointer;text-decoration:none;display:inline-flex;align-items:center;gap:6px}
.oqf-sim-bar2 button.on{background:#1f5f8b;color:#fff;border-color:#1f5f8b}
.oqf-sim-bar2 a.oqf-btn img{width:1px;height:1px;opacity:0}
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

/** English texts of the toolbar (override with `options.labels`). */
const LABELS = {
  'three-quarter': '3/4', front: 'Front', side: 'Side', top: 'Top', eye: 'At eye level',
  play: 'Play', stop: 'Stop', rotate: 'Turntable', dusk: 'Evening', day: 'Day',
  ar: 'View at home (AR)', usdz: 'USDZ (AR)', glb: 'GLB', nothingMoves: 'Nothing moves in this product',
};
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
 * @param {object}  [options.labels]              texts of the buttons by key (see LABELS), to translate the toolbar
 * @param {string}  [options.background]           sky tone of the 3D background (hex); `groundColor`: the ground disc; `deckColor`: the terrace slab of a pergola
 * @param {boolean} [options.topbar=true]         first toolbar row (Exterior / Interior / House / Dimensions / Save image / glTF); `toolbar:true, topbar:false` keeps only the showcase row
 * @param {boolean} [options.showcase=true]       second toolbar: named views, play, turntable, evening, AR / USDZ / glTF
 * @param {number}  [options.loopSeconds=12]      length of the play loop
 * @returns {{ setItem(item), getItem(), setView(v), setContext(c), setDimensions(b), snapshot(), exportGLTF(), exportUSDZ(), downloadUSDZ(),
 *   goToView(name), play(on), setAutoRotate(on), setLighting(name), viewer, dispose() }}
 */
export function mountSimulator(element, options = {}) {
  injectCss();
  const o = { view: 'exterior', context: true, dimensions: false, panels: true, toolbar: true, animate: true, topbar: true, showcase: true, loopSeconds: 12, ...options };
  const T = { ...LABELS, ...(options.labels ?? {}) };
  element.replaceChildren();
  element.classList.add('oqf-sim');
  const viewBox = div('oqf-sim-view');
  const errBox = div('oqf-sim-err');
  const panelsBox = o.panelsElement ?? div('oqf-sim-panels');
  element.append(viewBox);
  if (o.panels && !o.panelsElement) element.append(panelsBox);

  let ctx = { on: !!o.context, walls: null, wallColor: null, deckColor: o.deckColor ?? null };
  const contextArg = () => (!ctx.on ? false : ctx.walls || ctx.wallColor || ctx.deckColor ? { walls: ctx.walls ?? undefined, wallColor: ctx.wallColor ?? undefined, deckColor: ctx.deckColor ?? undefined } : true);
  const viewer = createViewer(viewBox, { context: contextArg(), view: o.view, dimensions: o.dimensions, ...(o.background ? { background: o.background } : {}), ...(o.groundColor ? { groundColor: o.groundColor } : {}), onInteraction: () => syncToolbar() });
  viewBox.append(errBox);

  // --- state ---------------------------------------------------------------------------------
  let item = null; // last item given by the host
  let shown = null; // what the viewer currently draws (visual projection); differs from `item` while tweening
  let anim = 0;
  let dims = !!o.dimensions;
  let view = o.view;
  // Play: the members that can move (louvres, screens, walls) go and come back; `playBase` is the configured state they return to.
  let playing = false, playRaf = 0, playT0 = 0, playList = [], playBase = null, playLast = 0;
  let arUrl = null, arTimer = 0; // blob of the .usdz behind the AR link (iPhone / iPad)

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
  if (o.toolbar && o.topbar) {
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

  // --- showcase toolbar (bottom): named views, play, turntable, evening light, AR / USDZ / glTF ----------------
  const sc = {}; // buttons by key
  if (o.toolbar && o.showcase) {
    const bar2 = div('oqf-sim-bar2');
    const mk = (key, onClick, text = T[key]) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.textContent = text;
      b.dataset.key = key;
      b.addEventListener('click', onClick);
      sc[key] = b;
      return b;
    };
    const views = div('oqf-grp');
    for (const v of VIEW_NAMES) views.append(mk(v, () => api.goToView(v)));
    const acts = div('oqf-grp');
    acts.append(mk('play', () => api.play(!playing)), mk('rotate', () => api.setAutoRotate(!viewer.autoRotate)), mk('dusk', () => api.setLighting(viewer.lighting === 'dusk' ? 'day' : 'dusk')));
    const out = div('oqf-grp');
    if (supportsQuickLook()) {
      // iPhone / iPad: a real link <a rel="ar"> (a tap on it opens AR Quick Look); its href is a blob kept up to date after each change.
      const a = document.createElement('a');
      a.rel = 'ar';
      a.className = 'oqf-btn';
      a.dataset.key = 'ar';
      a.append(document.createElement('img'), T.ar);
      a.hidden = true;
      sc.ar = a;
      out.append(a);
    } else {
      out.append(mk('usdz', () => api.downloadUSDZ()));
    }
    out.append(mk('glb', async () => download(URL.createObjectURL(new Blob([await api.exportGLTF()], { type: 'model/gltf-binary' })), 'oqf-3d.glb')));
    bar2.append(views, acts, out);
    viewBox.append(bar2);
  }
  function syncShowcase() {
    if (!sc.play) return;
    sc.play.textContent = playing ? T.stop : T.play;
    sc.play.classList.toggle('on', playing);
    sc.rotate.classList.toggle('on', viewer.autoRotate);
    sc.dusk.classList.toggle('on', viewer.lighting === 'dusk');
    sc.dusk.textContent = viewer.lighting === 'dusk' ? T.day : T.dusk;
  }
  function syncToolbar() {
    syncShowcase();
    if (!o.toolbar || !o.topbar) return;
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

  /** iPhone / iPad: rebuilds the .usdz behind the "AR" link a little after the last change. */
  function scheduleAR() {
    if (!sc.ar) return;
    clearTimeout(arTimer);
    arTimer = setTimeout(async () => {
      try {
        const url = URL.createObjectURL(new Blob([await viewer.exportUSDZ()], { type: usdzMimeType }));
        if (arUrl) URL.revokeObjectURL(arUrl);
        arUrl = url;
        sc.ar.href = url;
        sc.ar.hidden = false;
      } catch (e) { console.warn('AR export failed:', e.message); }
    }, 700);
  }

  // --- public API -----------------------------------------------------------------------------
  const api = {
    /**
     * Gives the simulator the next configured item. The first call (or a change of the root product type)
     * draws everything; later calls send only the difference to the viewer. Throws if the item cannot be drawn.
     */
    setItem(next) {
      if (!next || typeof next !== 'object') throw new TypeError('setItem expects an OQF configured item (an object)');
      let target = visualProjection(next);
      if (playing) { // keep playing on the new configuration: the animation restarts from the new base at the same instant
        playBase = target;
        playList = movables(playBase);
        target = frameAt(playBase, playList, (performance.now() - playT0) / 1000, o.loopSeconds);
      }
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
      scheduleAR();
    },
    getItem: () => (item ? structuredClone(item) : null),
    setView(v) { view = v; viewer.setView(v); syncToolbar(); },
    /** `true` / `false`, or an object: `{ on?, walls?: ['back','left','right'], wallColor?: '#hex' }`. */
    setContext(c) {
      if (typeof c === 'boolean') ctx.on = c;
      else Object.assign(ctx, c.on === undefined ? {} : { on: c.on }, c.walls ? { walls: c.walls } : {}, c.wallColor ? { wallColor: c.wallColor } : {}, c.deckColor ? { deckColor: c.deckColor } : {});
      viewer.setContext(contextArg());
      syncToolbar();
    },
    setDimensions(b) { dims = !!b; viewer.setDimensions(dims); syncToolbar(); },
    /** PNG data URL of the current frame. */
    snapshot: () => viewer.snapshot(),
    /** Binary glTF (.glb) of the products, as an ArrayBuffer. */
    exportGLTF: () => viewer.exportGLTF(),
    /** Flies to a named view: 'three-quarter', 'front', 'side', 'top', 'eye'. */
    goToView(name, ms) { viewer.goToView(name, ms); },
    /** Flies to an orbit position round the product: `{ azimuth, elevation (radians), margin }`, azimuth 0 = in front. */
    goToAngle(angle, ms) { viewer.goToAngle(angle, ms); },
    /** Plays (or stops) the movements: louvres tilt, screens go up and come down, a sliding wall opens and closes. Returns false when nothing can move. */
    play(on = true) {
      if (!!on === playing) return playing;
      cancelAnimationFrame(playRaf);
      if (!on) {
        playing = false;
        if (item) draw(visualProjection(item), item, false); // back to the configured state (tweened)
        syncShowcase();
        return false;
      }
      if (!item) return false;
      playBase = visualProjection(item);
      playList = movables(playBase);
      if (!playList.length) return false;
      cancelAnimationFrame(anim);
      playing = true;
      playT0 = performance.now();
      const step = (now) => {
        if (!playing) return;
        if (now - playLast > 33) { // about 30 images per second: every image rebuilds the moving products
          playLast = now;
          const frame = frameAt(playBase, playList, (now - playT0) / 1000, o.loopSeconds);
          const ops = itemPatch(shown, frame);
          if (ops.length) { viewer.update(ops); shown = frame; }
        }
        playRaf = requestAnimationFrame(step);
      };
      playRaf = requestAnimationFrame(step);
      syncShowcase();
      return true;
    },
    get playing() { return playing; },
    /** Slow turntable (the visitor stops it by touching the 3D view). */
    setAutoRotate(on) { viewer.setAutoRotate(on); syncShowcase(); },
    /** 'day' or 'dusk'. */
    setLighting(name) { viewer.setLighting(name); syncShowcase(); },
    /** .usdz of the current item (Uint8Array). */
    exportUSDZ: (opts) => viewer.exportUSDZ(opts),
    /** Downloads the .usdz (on a computer: a file to send to a phone; on iPhone / iPad it opens in AR Quick Look). */
    async downloadUSDZ() { download(URL.createObjectURL(new Blob([await viewer.exportUSDZ()], { type: usdzMimeType })), 'oqf-3d.usdz'); },
    /** The underlying viewer (camera, scene, snapshot...). */
    viewer,
    dispose() {
      cancelAnimationFrame(playRaf);
      clearTimeout(arTimer);
      if (arUrl) URL.revokeObjectURL(arUrl);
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
