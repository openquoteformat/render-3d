// Named dimension lines ("cotes"): the pure part. A host shows the line of one dimension (e.g. when a field takes the focus)
// and hides it again; the viewer draws what `dimensionLine` describes (a line with ticks and a label).
//
// A dimension is named `<layer>.<axis>`: layer = `opening` | `ordered` | `overall` (OQF 12.1.1), axis = `width` | `height` | `depth`.
// `<axis>` alone is the ordered dimension; a layer alone gives its width and height (`dimensionLines`).
// Coordinates are scene millimetres (x right, y up, z towards the exterior).

import { LAYERS } from './common.js';

export const AXES = ['width', 'height', 'depth'];

/** Splits "ordered.width" -> { layer: 'ordered', axis: 'width' }; "width" -> { layer: 'ordered', axis: 'width' }; "opening" -> { layer: 'opening', axis: null }. */
export function parseDimensionName(name) {
  if (typeof name !== 'string') return null;
  const [a, b] = name.split('.');
  if (LAYERS.includes(a) && (b === undefined || AXES.includes(b))) return { layer: a, axis: b ?? null };
  if (AXES.includes(a) && b === undefined) return { layer: 'ordered', axis: a };
  return null;
}

/** Every name a scene can show: the layers the visual gives, with their axes; plus the width / height / depth of the product itself. */
export function dimensionNames(common, productSize) {
  const names = [];
  for (const layer of LAYERS) {
    const dims = common?.[layer];
    if (dims) for (const ax of AXES) if (dims[ax] !== undefined) names.push(`${layer}.${ax}`);
  }
  for (const ax of AXES) if (productSize?.[ax] && !names.includes(`ordered.${ax}`)) names.push(`ordered.${ax}`);
  return names;
}

/**
 * The line of one dimension: { name, layer, axis, mm, from:[x,y,z], to:[x,y,z], tick:[x,y,z], label }.
 * Null when the value is unknown (the visual gives no such dimension, and the product's own size has no such axis).
 *
 * @param name         "opening.width", "ordered.height", "overall.depth", "width"...
 * @param common       the normalised common members of the root (`normalized.common`)
 * @param productBox   { min, max } of the root product in scene millimetres (its own size is the ordered one when `ordered` is absent)
 * @param sceneBox     { min, max } of all the products (the `overall` layer)
 * @param opening      { x0, x1, y0, y1 } of the hole in the wall (context `meta.opening`), when there is a wall
 */
export function dimensionLine(name, common, productBox, sceneBox, opening) {
  const p = parseDimensionName(name);
  if (!p || !p.axis) return null;
  const { layer, axis } = p;
  const box = layer === 'overall' ? sceneBox : productBox;
  const size = { width: box.max[0] - box.min[0], height: box.max[1] - box.min[1], depth: box.max[2] - box.min[2] };
  // The value of the layer when the visual gives it; for `ordered` and `overall` the drawn size is the fallback (never a guess from another layer).
  const given = common?.[layer]?.[axis];
  const mm = given ?? (layer === 'ordered' || layer === 'overall' ? size[axis] : null);
  if (!mm) return null;
  const cx = (box.min[0] + box.max[0]) / 2, cz = (box.min[2] + box.max[2]) / 2;
  const y0 = layer === 'opening' && opening ? opening.y0 : box.min[1];
  const zf = box.max[2]; // front plane
  // Layers do not overlap: the lines of `opening` are the nearest to the product, `overall` the farthest.
  const gap = 150 + LAYERS.indexOf(layer) * 200;
  let from, to, tick;
  if (axis === 'width') { from = [cx - mm / 2, y0, zf + gap]; to = [cx + mm / 2, y0, zf + gap]; tick = [0, 60, 0]; }
  else if (axis === 'height') { const x = cx + (layer === 'opening' && opening ? (opening.x1 - opening.x0) / 2 : size.width / 2) + gap; from = [x, y0, zf + gap]; to = [x, y0 + mm, zf + gap]; tick = [60, 0, 0]; }
  else { const x = box.max[0] + gap; from = [x, box.min[1], cz - mm / 2]; to = [x, box.min[1], cz + mm / 2]; tick = [60, 0, 0]; }
  return { name: `${layer}.${axis}`, layer, axis, mm, from, to, tick, label: `${Math.round(mm)} mm`, given: given !== undefined };
}

/** The lines of a name: one for `layer.axis`, width + height (+ depth when given) for a bare layer. */
export function dimensionLines(name, common, productBox, sceneBox, opening) {
  const p = parseDimensionName(name);
  if (!p) return [];
  const axes = p.axis ? [p.axis] : AXES.filter((ax) => ax !== 'depth' || common?.[p.layer]?.depth);
  return axes.map((ax) => dimensionLine(`${p.layer}.${ax}`, common, productBox, sceneBox, opening)).filter(Boolean);
}
