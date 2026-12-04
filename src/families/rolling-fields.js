// Fields shared by the "rolling" products (roller shutter, zip screen, interior roller blind): a box that holds a rolled
// curtain, two side guides, a bottom bar. Each family adds its own curtain fields; this file validates the common part.

import { VisualError, resolveColor } from '../colors.js';
import { DEF_WHITE, num, oneOf } from '../normalize.js';
import { BOX_SHAPES } from '../profiles.js';

export const MOUNTINGS = ['facade', 'reveal', 'integrated', 'interior'];
export const ROLL_DIRECTIONS = ['exterior', 'interior'];
export const SIDES = ['left', 'right'];
export const DEF_RENDER = { hex: '#d8d5ce', finish: 'textured' }; // same as the default wall of the context

/**
 * Validates the members common to the rolling products.
 * @param v        the raw visual
 * @param field    prefix of the error messages ("roller-shutter")
 * @param o        { kinds, defKind, mountings, defMounting(kind), shapes?, plasterShapes?, dimLimits }
 */
export function commonRolling(v, field, o) {
  const box = v.box ?? {};
  const kind = oneOf(box.kind, `${field}.box.kind`, o.kinds, o.defKind);
  const plaster = kind === 'plaster';
  const shapes = o.shapes ?? BOX_SHAPES;
  const shape = plaster
    ? oneOf(box.shape, `${field}.box.shape`, ['square', 'chamfered'], 'square')
    : oneOf(box.shape, `${field}.box.shape`, shapes, o.defShape ?? 'round');
  const mounting = oneOf(v.mounting, `${field}.mounting`, o.mountings, o.defMounting(kind));
  const dim = (x, name) => num(x, `${field}.box.${name}`, { min: 20, max: 400, def: null });
  return {
    mounting,
    rollDirection: oneOf(v.rollDirection, `${field}.rollDirection`, ROLL_DIRECTIONS, 'exterior'),
    open: num(v.open, `${field}.open`, { min: 0, max: 1, def: 0 }),
    box: {
      kind,
      shape,
      size: num(box.size, `${field}.box.size`, { min: o.minBox ?? 80, max: 400, def: null }), // mm, height and depth together; null: derived from the roll
      height: dim(box.height, 'height'), // mm, overrides size and the derived value
      depth: dim(box.depth, 'depth'),
      radius: num(box.radius, `${field}.box.radius`, { min: 1, max: 400, def: null }), // mm, corner radius of `round` / `rounded`
      chamfer: num(box.chamfer, `${field}.box.chamfer`, { min: 1, max: 400, def: null }), // mm, legs of the `chamfered` cut
      color: resolveColor(box.color, plaster ? DEF_RENDER : DEF_WHITE), // a rendered box wears the colour of the wall render
    },
    guideColor: resolveColor(v.guideColor, DEF_WHITE),
  };
}

export { VisualError };
