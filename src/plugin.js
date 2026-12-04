// Viewer plugin entry: the contract a host (the OQF viewer) uses to put the 3D preview next to a configurator.
//
//   const p = create3DPlugin();
//   p.supports(item)                      -> boolean   (is the item's family registered?)
//   const h = p.mount(element, item, opts) -> handle    (3D panel; opts: { view, background, context, shadows, tween, onError })
//   h.update(nextItem)                    internal diff; numeric changes (size, opening) are animated, others applied at once
//   h.setView('exterior' | 'interior'), h.dispose()
//   await p.thumbnail(item, { width, height, background, view }) -> PNG data URL (shared offscreen renderer)

import { createViewer } from './viewer.js';
import { renderThumbnail, disposeThumbnails } from './thumbnail.js';
import { toItem } from './builders/index.js';
import { diffVisual } from './patch.js';
import { isKnownType, registerFamily, FAMILIES } from './registry.js';
import { canTween, easeInOut, lerpItem } from './tween.js';

/** The item's root type is drawn by a registered family. Never throws. */
export function supports(x) {
  try {
    const type = toItem(x).visual.type;
    return isKnownType(type);
  } catch {
    return false;
  }
}

export function create3DPlugin() {
  return {
    supports,
    /** Families this build can draw (live list). */
    get families() { return FAMILIES; },
    /** Lets a host add a family at run time (same as registerFamily). */
    registerFamily,
    mount(element, item, opts = {}) {
      const { tween = 250, onError, ...viewerOpts } = opts;
      const viewer = createViewer(element, viewerOpts);
      let shown = structuredClone(toItem(item)); // what the viewer currently displays
      viewer.show(shown);
      let raf = 0;
      const stop = () => { if (raf) { cancelAnimationFrame(raf); raf = 0; } };
      // Applies `next` to the viewer as a patch (rebuilds only the products that changed); falls back to show() if a patch cannot express it.
      const apply = (next) => {
        const ops = diffVisual(shown, next);
        if (!ops.length) return;
        try { viewer.update(ops); } catch (e) { if (e?.name !== 'PatchError') throw e; viewer.show(next); }
        shown = next;
      };
      const handle = {
        /** Shows `nextItem`. Throws a VisualError (and keeps the previous picture) when the item cannot be drawn. */
        update(nextItem) {
          stop();
          const next = structuredClone(toItem(nextItem));
          if (!tween || typeof requestAnimationFrame === 'undefined' || !canTween(shown, next)) { apply(next); return; }
          const from = shown, t0 = performance.now();
          const step = (now) => {
            const t = Math.max(0, Math.min(1, (now - t0) / tween)); // the first frame timestamp can precede t0
            try { apply(t >= 1 ? next : lerpItem(from, next, easeInOut(t))); } catch (e) { raf = 0; onError ? onError(e) : console.error(e); return; }
            raf = t < 1 ? requestAnimationFrame(step) : 0;
          };
          raf = requestAnimationFrame(step);
        },
        setView: (v) => viewer.setView(v),
        getItem: () => structuredClone(shown),
        snapshot: () => viewer.snapshot(),
        /** The underlying viewer (fit, setCamera, setDimensions, exportGLTF...). */
        viewer,
        dispose() { stop(); viewer.dispose(); },
      };
      return handle;
    },
    thumbnail: (item, opts) => renderThumbnail(item, opts),
    disposeThumbnails,
  };
}

export default create3DPlugin;
