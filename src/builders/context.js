// Context geometry around a product: a wall with an opening for windows, doors and
// shutters, a wall plus terrace for pergolas. It is optional (viewer option `context`)
// and lives in its own product so it never forces a rebuild of the product itself.

import { MaterialSet, box, boxFromCorners, decal, group, slabNode, withFaces } from '../scene.js';
import { shade } from '../colors.js';
import { buildWindow } from './window.js';

const WALL_T = 200;

/**
 * @param kind     'wall' (wall with an opening) | 'wall-void' (same, dark backing) | 'terrace' (deck, optional back wall)
 * @param family   family name, kept in `meta`
 * @param root     normalised root visual
 * @param bounds   {min:[x,y,z], max:[x,y,z]} union of all products, in scene coordinates
 * @param frontZ   z of the wall front plane
 * @param options  `wallColor` (hex, e.g. plaster or brick tone) and, for 'terrace', `walls`: any of 'back' | 'left' | 'right'
 *                 (default: the back wall for a wall-mounted pergola, none otherwise). For a wall: `wallThickness` (default 200),
 *                 `topExtra` (mm added to the height of the opening, e.g. for a box inside it), `appui` (a stone sill slab
 *                 under the opening) and `wallMargin` (mm of wall beyond the product, default 1400), `roof: false` (no roof edge) and `window` ({ z, w, h }: a placeholder fixed window of
 *                 w x h, its group at z, set back in the opening)
 */
export function buildContext(kind, family, root, bounds, frontZ, options = {}) {
  const mats = new MaterialSet();
  mats.add('wall', { hex: options.wallColor ?? '#d8d5ce', finish: 'textured' });
  mats.add('deck', { hex: '#acb0b2', finish: 'textured' });
  mats.add('void', { hex: '#2d3238', finish: 'matt' });
  mats.add('reveal', { hex: shade(options.wallColor ?? '#d8d5ce', 0.78), finish: 'textured' }); // reveal faces: darker, like occluded plaster
  mats.add('ao', { hex: '#000000', finish: 'matt' }, { role: 'shadow', opacity: 0.34 });
  mats.add('contact', { hex: '#000000', finish: 'matt' }, { role: 'shadow', opacity: 0.3 });
  const children = [];
  const meta = { family };

  if (kind === 'terrace') {
    const W = root.width, D = root.depth, H = root.height;
    // Terrace slab under the pergola (and a little beyond it).
    children.push(box('deck', [W + 500, 30, D + 500], [0, -15, 0], 'deck', 'deck'));
    // Soft contact shadows at the foot of each post (ambient-occlusion feel): a 120 mm patch fading over 220 mm.
    const px = W / 2 - 60, pz = D / 2 - 60;
    const feet = root.posts === 2 ? [[-px, pz], [px, pz]] : [[-px, pz], [px, pz], [-px, -pz], [px, -pz]];
    feet.forEach(([x, z], i) => children.push(decal(`contact.post${i}`, [560, 560], [120, 120], [x, 0.6, z], 'contact', { axis: 'y' })));
    // Walls around the terrace: a wall-mounted pergola (2 posts) sits against the back wall by default.
    const walls = options.walls ?? (root.posts === 2 ? ['back'] : []);
    const top = H + 700;
    if (walls.includes('back')) children.push(boxFromCorners('wall', -W / 2 - 900, 0, -D / 2 - WALL_T, W / 2 + 900, top, -D / 2, 'wall', 'wall'));
    if (walls.includes('left')) children.push(boxFromCorners('wall.left', -W / 2 - WALL_T, 0, -D / 2 - (walls.includes('back') ? WALL_T : 0), -W / 2, top, D / 2 + 900, 'wall', 'wall'));
    if (walls.includes('right')) children.push(boxFromCorners('wall.right', W / 2, 0, -D / 2 - (walls.includes('back') ? WALL_T : 0), W / 2 + WALL_T, top, D / 2 + 900, 'wall', 'wall'));
    meta.walls = walls;
    return { type: 'context', materials: mats.map, root: group('context', [0, 0, 0], children), meta };
  }

  // Opening rectangle in scene coordinates.
  const ox0 = -root.width / 2;
  const ox1 = root.width / 2;
  const oy0 = root.sill ?? 0;
  const oy1 = oy0 + root.height + (options.topExtra ?? 0);
  const margin = options.wallMargin ?? 1400;
  const wx0 = Math.min(bounds.min[0], ox0) - margin;
  const wx1 = Math.max(bounds.max[0], ox1) + margin;
  const wy1 = Math.max(bounds.max[1], oy1) + 450;
  const wallT = options.wallThickness ?? WALL_T;
  const z0 = frontZ - wallT;
  // The wall is one slab with a hole (no seams); its reveal faces use the darker 'reveal' material.
  children.push(slabNode('wall', [wx0, 0, wx1, wy1], [ox0, oy0, ox1, oy1], z0, frontZ, 'wall', 'wall', 'reveal'));
  // Ambient-occlusion feel: a soft dark halo on the wall face around the opening (clear inside it), and a soft
  // contact shadow on the ground along the foot of the wall.
  const halo = 140;
  children.push(decal('wall.halo', [ox1 - ox0 + 2 * halo, oy1 - oy0 + 2 * halo], [ox1 - ox0, oy1 - oy0], [(ox0 + ox1) / 2, (oy0 + oy1) / 2, frontZ + 0.5], 'ao', { axis: 'z', hole: true }));
  children.push(decal('wall.contact', [wx1 - wx0, 700], [wx1 - wx0 - 700, 0.01], [(wx0 + wx1) / 2, 0.8, frontZ], 'contact', { axis: 'y' }));
  if (kind === 'wall') {
    // A pale room behind the opening, so that the glass of a window reads as glass and not as a hole.
    mats.add('room', { hex: '#6d767c', finish: 'matt' }, { flat: true, gradient: ['#98a1a7', '#454c52'] }); // flat: not lit (no sun patch), lighter at the top like a daylit wall
    mats.add('none', { hex: '#000000', finish: 'matt' }, { invisible: true });
    children.push(withFaces(boxFromCorners('room', ox0, oy0, z0, ox1, oy1, z0 + 20, 'none', 'room'), { '+z': 'room' })); // only its front face is drawn: from the inside the opening shows the outdoors
  }
  if (options.appui) {
    // Stone sill slab (appui) under the opening, projecting 40 mm in front of the wall. The wall above the opening is the lintel.
    mats.add('appui', { hex: '#b9b6ae', finish: 'textured' });
    children.push(boxFromCorners('appui', ox0 - 60, oy0 - 40, z0 + 40, ox1 + 60, oy0 + 1.5, frontZ + 40, 'appui', 'appui'));
  }
  if (options.window) {
    // Placeholder window (frame + glass), set back in the opening so that a shutter alone reads correctly.
    const w = buildWindow({ type: 'window/fixed', width: options.window.w, height: options.window.h, leaves: [{ opening: 'fixed' }], material: 'pvc' });
    Object.assign(mats.map, w.materials);
    children.push({ ...w.root, name: 'placeholder-window', position: [0, oy0, options.window.z] });
  }
  if (kind === 'wall-void') {
    // Nothing behind a stand-alone shutter: show a dark backing so it reads as a covered opening.
    children.push(boxFromCorners('void', ox0, oy0, z0, ox1, oy1, z0 + 20, 'void', 'void'));
  }
  if (options.roof === false) { // no roof edge (thumbnails)
    meta.opening = { x0: ox0, x1: ox1, y0: oy0, y1: oy1 };
    return { type: 'context', materials: mats.map, root: group('context', [0, 0, 0], children), meta };
  }
  // Roof edge: a fascia board and a thin eave overhanging the wall, so the facade reads as a house.
  mats.add('roof', { hex: '#7b6a60', finish: 'matt' });
  children.push(boxFromCorners('roof.fascia', wx0 - 300, wy1, z0, wx1 + 300, wy1 + 160, frontZ + 450, 'roof', 'roof'));
  children.push(boxFromCorners('roof.eave', wx0 - 300, wy1 + 160, z0, wx1 + 300, wy1 + 230, frontZ + 350, 'roof', 'roof'));
  meta.opening = { x0: ox0, x1: ox1, y0: oy0, y1: oy1 };
  return { type: 'context', materials: mats.map, root: group('context', [0, 0, 0], children), meta };
}
