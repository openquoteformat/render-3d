// Swing shutter builder: leaves hinged at the outer edges of a window opening, in front of the wall.
// Each leaf is boarded (vertical boards), louvred (frame and slats, optionally with an adjusting rod), solid or mixed
// (louvred above, boarded below), with Z or straight bars on the room side, and a straight, arched or sloping top.
//
// Frame: opening [-W/2, W/2] x [0, H]; the wall front plane is z = 0; a closed leaf lies 6 mm in front of it.
// `open` swings the leaves outwards, up to 170 degrees (flat against the façade beside the opening).

import { NORMALIZED } from '../normalize.js';
import { normalizeSwingShutter } from '../families/swing-shutter.js';
import { MaterialSet, box, boxFromCorners, cylinder, group } from '../scene.js';
import { shade } from '../colors.js';

const T = 28; // leaf thickness
const Z0 = 6 + T / 2; // closed leaf centre plane
const MAX_SWING = (170 * Math.PI) / 180;

export function buildSwingShutter(input) {
  const v = input[NORMALIZED] ? input : normalizeSwingShutter(input);
  const { width: W, height: H, leaves: L } = v;
  const mats = new MaterialSet();
  mats.add('leaf', v.color);
  mats.add('bar', { hex: shade(v.color.hex, 0.94), finish: v.color.finish });
  mats.add('gap', { hex: shade(v.color.hex, 0.55), finish: 'matt' });
  mats.add('hardware', { hex: '#2d3033', finish: 'satin' }, { metal: true, rough: 0.5 });
  mats.add('none', { hex: '#000000', finish: 'matt' }, { invisible: true });
  const c = [box('bounds', [W, H, 2], [0, H / 2, Z0], 'none', 'bounds')];

  // Height of the top edge at world x: straight, arched (elliptical crown) or sloping (one pitch down to the right).
  const rise = Math.min(W * 0.22, H * 0.2);
  const yTop = (x) => (v.topShape === 'arched' ? H - rise + rise * Math.sqrt(Math.max(0, 1 - (x / (W / 2)) ** 2)) : v.topShape === 'sloping' ? H - (rise * (x + W / 2)) / W : H);

  const gap = 3;
  const lw = (W - (L - 1) * gap) / L; // leaf width
  const swing = v.open * MAX_SWING;
  let boardCount = 0, louvreCount = 0;
  for (let k = 0; k < L; k++) {
    // Leaves are paired from the outside in: the left half hinges on the left edge, the right half on the right edge.
    const left = L === 1 || k < L / 2;
    const x0 = -W / 2 + k * (lw + gap); // world x of the leaf's left edge
    const hingeX = L === 1 ? -W / 2 : left ? -W / 2 : W / 2;
    // Inner leaves of a 4-leaf shutter hinge on their outer neighbour: they are drawn closed (not swung) beyond the first pair.
    const outer = L <= 2 || k === 0 || k === L - 1;
    const kids = [];
    const placeX = (a, b) => { // world x range -> local box centre and width
      const wa = Math.min(a, b), wb = Math.max(a, b);
      return [(wa + wb) / 2 - hingeX, wb - wa]; // local x is the world x relative to the hinge (the leaf group is not mirrored)
    };
    const col = (name, a, b, y0, y1, mat, part) => { // a world-aligned column [a, b] x [y0, y1]
      const [cx, w] = placeX(a, b);
      kids.push(box(name, [Math.max(w, 0.5), y1 - y0, T], [cx, (y0 + y1) / 2, 0], mat, part));
    };
    const xa = x0, xb = x0 + lw;
    const yMin = Math.min(yTop(xa), yTop(xb), yTop((xa + xb) / 2));
    const style = v.panelStyle;
    const fr = 70; // stile / rail width of a louvred frame
    const louvredTop = style === 'mixed' ? Math.round(yMin * 0.42) : 0; // boarded below, louvred above
    if (style === 'solid') {
      col(`leaf${k}.panel`, xa, xb, 0, yMin, 'leaf', 'panel');
    } else if (style === 'boarded' || style === 'mixed') {
      const bw = v.topShape === 'straight' ? 105 : 52;
      const nb = Math.max(2, Math.round(lw / bw));
      const w = lw / nb;
      const yb1 = style === 'mixed' ? louvredTop : yMin;
      for (let b = 0; b < nb; b++) {
        col(`leaf${k}.board${b}`, xa + b * w + 0.8, xa + (b + 1) * w - 0.8, 0, yb1, 'leaf', 'board');
        boardCount++;
      }
    }
    if (style.startsWith('louvred') || style === 'mixed') {
      const y0 = style === 'mixed' ? louvredTop : 0, y1 = yMin;
      const rail = 70;
      col(`leaf${k}.stile.a`, xa, xa + fr, y0, y1, 'leaf', 'frame');
      col(`leaf${k}.stile.b`, xb - fr, xb, y0, y1, 'leaf', 'frame');
      col(`leaf${k}.rail.top`, xa + fr, xb - fr, y1 - rail, y1, 'leaf', 'frame');
      col(`leaf${k}.rail.bottom`, xa + fr, xb - fr, y0, y0 + rail, 'leaf', 'frame');
      // Louvre slats: 45 mm pitch, tilted 35 degrees, wide as the opening between the stiles.
      const iy0 = y0 + rail, iy1 = y1 - rail, pitch = 46;
      const n = Math.max(1, Math.floor((iy1 - iy0) / pitch));
      const [cx, w] = placeX(xa + fr, xb - fr);
      for (let s = 0; s < n; s++) {
        const y = iy0 + (s + 0.5) * ((iy1 - iy0) / n);
        kids.push(group(`leaf${k}.louvre${s}`, [cx, y, 0], [box(`leaf${k}.louvre${s}.blade`, [w, 3, 56], [0, 0, 0], 'leaf', 'louvre')], [(-35 * Math.PI) / 180, 0, 0]));
        louvreCount++;
      }
      if (style === 'louvred-adjustable') kids.push(cylinder(`leaf${k}.rod`, { radius: 4, height: iy1 - iy0, axis: 'y', segments: 10 }, [cx, (iy0 + iy1) / 2, T / 2 + 4], 'hardware', 'rod'));
    }
    // Cap above the straight part: columns following the arched / sloping top.
    if (v.topShape !== 'straight') {
      const cw = 9, m = Math.ceil(lw / cw);
      for (let q = 0; q < m; q++) {
        const a = xa + q * (lw / m), b = xa + (q + 1) * (lw / m);
        const yt = yTop((a + b) / 2);
        if (yt > yMin + 0.5) col(`leaf${k}.cap${q}`, a + 0.3, b - 0.3, yMin, yt, 'leaf', 'cap');
      }
    }
    // Bars on the room side (-z): two rails and, for a Z, the diagonal brace from the hinge-side bottom to the free-side top.
    if (v.bar !== 'none') {
      const bz = -T / 2 - 5;
      const by0 = Math.max(120, yMin * 0.1), by1 = yMin - Math.max(120, yMin * 0.1);
      const [bcx, bw] = placeX(xa + 20, xb - 20);
      kids.push(box(`leaf${k}.bar.low`, [bw, 90, 10], [bcx, by0, bz], 'bar', 'bar'));
      kids.push(box(`leaf${k}.bar.high`, [bw, 90, 10], [bcx, by1, bz], 'bar', 'bar'));
      if (v.bar === 'z') {
        const dx = lw - 40, dy = by1 - by0;
        const len = Math.hypot(dx, dy);
        // Brace from the hinge-side bottom (local x near 0 when the hinge is at the leaf edge) up to the free edge.
        const lxm = (xa + xb) / 2 - hingeX;
        const ang = Math.atan2(dy, dx);
        kids.push(group(`leaf${k}.bar.brace`, [lxm, (by0 + by1) / 2, bz], [box(`leaf${k}.bar.brace.b`, [len, 90, 10], [0, 0, 0], 'bar', 'bar')], [0, 0, left ? ang : -ang]));
      }
    }
    // Hinge straps on the outside of the outer leaves: a pintle on the hinge edge and a strap along the leaf.
    if (outer) {
      const sd = left ? 1 : -1;
      for (const hy of [yMin * 0.12, yMin * 0.5, yMin * 0.88]) {
        kids.push(cylinder(`leaf${k}.pintle${Math.round(hy)}`, { radius: 8, height: 80, axis: 'y', segments: 12 }, [0, hy, T / 2 + 3], 'hardware', 'hinge'));
        kids.push(box(`leaf${k}.strap${Math.round(hy)}`, [Math.min(260, lw * 0.5), 38, 4], [sd * Math.min(130, lw * 0.25), hy, T / 2 + 2], 'hardware', 'hinge'));
      }
    }
    // Positive y rotation moves the +x edge inwards: the left leaf (extending +x from its hinge) rotates by -swing, the right one by +swing.
    const sw = outer ? swing : 0;
    c.push(group(`leaf${k}`, [hingeX, 0, Z0], kids, [0, left ? -sw : sw, 0]));
  }

  return {
    type: v.type,
    materials: mats.map,
    root: group('swing-shutter', [0, 0, 0], c),
    meta: {
      width: W,
      height: H,
      leafCount: L,
      panelStyle: v.panelStyle,
      bar: v.bar,
      topShape: v.topShape,
      open: v.open,
      boardCount,
      louvreCount,
    },
  };
}
