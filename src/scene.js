// Scene-graph description: plain JS objects, independent from three.js.
//
// Units are millimetres. Axes: x to the right as seen from the EXTERIOR
// (facing the product), y up, z towards the exterior viewer.
//
// A description is:  { type, materials: {key: {...}}, root: Node, meta: {...} }
// A Node is either
//   { kind:'group', name, position:[x,y,z], rotation:[rx,ry,rz] (radians), children:[Node] }
//   { kind:'box',   name, size:[w,h,d], position:[x,y,z], material:key, part? }
//   { kind:'light', name, position, color:'#hex', intensity, distance, led?, cycle? }   `led`: a light of the product that is switched on
//                                    by the evening lighting (its intensity is `intensity` at dusk and 0 by day); `cycle`: its colour follows the colour cycle
//   { kind:'glow', name, position, size:[w,h], color:'#hex', opacity, facing:'down'|'up'|'camera', cycle? }   soft additive halo of a lit element (LED strip,
//                                    heater): a plane lying flat (`down` / `up`) or turned to the camera; it only shows in the evening lighting. Not part of the bounds
//   { kind:'extrusion', name, section:[[u,v]...], from, axis, inward, up?, length, mitre:[a0,a1], split?, material,
//     material2?, size, position }   a 2D section swept along a member with mitred ends (see extrude.js);
//                                    `size` / `position` are the bounds (centre) of the member, vertices are absolute in the parent frame
//   { kind:'cylinder', name, radius, radiusEnd?, height, axis:'x'|'y'|'z' | [dx,dy,dz] (unit vector, see tube()), segments?, position, material, part }
//   { kind:'torus', name, radius, tube, axis:'x'|'y'|'z', segments?, flat?, position, material, part }   ring (tyre, rim) lying
//                                    in the plane perpendicular to `axis`; `radius` = ring radius, `tube` = tube radius
//   { kind:'sphere', name, radii:[rx,ry,rz], position, material, part }
//   { kind:'slab', name, outer:[x0,y0,x1,y1], hole:[x0,y0,x1,y1], z0, z1, material, material2?, size, position }
//                                    a wall with its opening as one watertight mesh; `material2` is for the faces towards the hole
//   { kind:'decal', name, size:[w,h], rect:[w,h], hole?, axis:'z'|'y', position, material }  soft shadow sheet
// A box may carry `faces: { '+x': key, '-x': key, '+y': key, '-y': key, '+z': key, '-z': key }` to give single faces another material.
// `part` is a semantic tag ("frame", "glass", "handle", "led"...) used by tests and hosts.

import { extrusionBounds } from './extrude.js';

/** Builds a box node. `position` is the CENTRE of the box. */
export function box(name, size, position, material, part) {
  return { kind: 'box', name, size, position, material, ...(part ? { part } : {}) };
}

/** Builds a group node; `rotation` is applied around the group's own origin. */
export function group(name, position, children, rotation = [0, 0, 0]) {
  return { kind: 'group', name, position, rotation, children };
}

export function light(name, position, color, intensity = 1, distance = 3000, flags = {}) {
  return { kind: 'light', name, position, color, intensity, distance, part: 'light', ...(flags.led ? { led: true } : {}), ...(flags.cycle ? { cycle: true } : {}) };
}

/** Soft halo of a lit element (see the node kind `glow` above). `size` = [w, h] in the plane of the halo; its centre is `position`. */
export function glow(name, position, size, color, opacity = 0.5, { facing = 'down', cycle = false } = {}) {
  return { kind: 'glow', name, position, size, color, opacity, facing, ...(cycle ? { cycle: true } : {}), part: 'glow' };
}

/** Gives single faces of a box another material key: `faces` = { '+x': 'matKey', ... }. Returns the box. */
export function withFaces(node, faces) {
  node.faces = faces;
  return node;
}

/**
 * A 2D section swept along a straight member. `spec`: { section, from, axis, inward, up?, length, mitre?, split? }
 * (see extrude.js for the conventions). `split` (a v value) makes the part of the section below it use
 * `material2` (the bi-colour split between the exterior and the interior half of a profile).
 */
export function extrusion(name, spec, material, part, material2) {
  const b = extrusionBounds(spec);
  const node = {
    kind: 'extrusion',
    name,
    section: spec.section,
    from: spec.from,
    axis: spec.axis,
    inward: spec.inward,
    ...(spec.up ? { up: spec.up } : {}),
    length: spec.length,
    mitre: spec.mitre ?? [0, 0],
    ...(spec.split !== undefined && spec.split !== null ? { split: spec.split } : {}),
    material,
    ...(material2 ? { material2 } : {}),
    size: b.max.map((v, i) => v - b.min[i]),
    position: b.max.map((v, i) => (v + b.min[i]) / 2),
  };
  if (part) node.part = part;
  return node;
}

/** A rectangular slab with a rectangular hole (wall + opening). `material2` (default `material`) covers the reveal. */
export function slabNode(name, outer, hole, z0, z1, material, part, material2) {
  return {
    kind: 'slab', name, outer, hole, z0, z1, material, ...(material2 ? { material2 } : {}),
    size: [outer[2] - outer[0], outer[3] - outer[1], z1 - z0],
    position: [(outer[0] + outer[2]) / 2, (outer[1] + outer[3]) / 2, (z0 + z1) / 2],
    ...(part ? { part } : {}),
  };
}

/** Cylinder (or cone frustum when `radiusEnd` is given) along an axis; `position` is its centre. */
export function cylinder(name, { radius, radiusEnd, height, axis = 'y', segments = 32 }, position, material, part) {
  const r = Math.max(radius, radiusEnd ?? radius);
  const size = [2 * r, 2 * r, 2 * r];
  size[{ x: 0, y: 1, z: 2 }[axis]] = height;
  return { kind: 'cylinder', name, radius, ...(radiusEnd !== undefined ? { radiusEnd } : {}), height, axis, segments, size, position, material, ...(part ? { part } : {}) };
}

/** Torus (tyre, rim): ring of radius `radius` and tube radius `tube` around `axis`, centred on `position`. */
export function torus(name, { radius, tube, axis = 'z', segments = 48, flat = 1 }, position, material, part) {
  const o = radius + tube;
  const size = [2 * o, 2 * o, 2 * o];
  size[{ x: 0, y: 1, z: 2 }[axis]] = 2 * tube * flat; // `flat` squeezes the tube along the ring axis (a narrow rim)
  return { kind: 'torus', name, radius, tube, axis, segments, flat, size, position, material, ...(part ? { part } : {}) };
}

/** Round bar (frame tube, spoke, rail) from point `a` to point `b`: a cylinder whose `axis` is the direction vector. Bounds are those of the two end caps. */
export function tube(name, a, b, radius, material, part, segments = 12) {
  const d = [b[0] - a[0], b[1] - a[1], b[2] - a[2]];
  const len = Math.hypot(...d);
  const size = d.map((v) => Math.abs(v) + 2 * radius);
  return {
    kind: 'cylinder', name, radius, height: len, axis: d.map((v) => v / (len || 1)), segments, size,
    position: a.map((v, i) => (v + b[i]) / 2), material, ...(part ? { part } : {}),
  };
}

/** Ellipsoid with the given semi-axes, centred on `position`. */
export function sphere(name, radii, position, material, part) {
  return { kind: 'sphere', name, radii, size: radii.map((r) => 2 * r), position, material, ...(part ? { part } : {}) };
}

/**
 * Soft shadow sheet (ambient-occlusion feel): a plane of `size` whose alpha is 1 (or 0 when `hole`) inside the
 * centred rectangle `rect` and fades to 0 at the border of `size`. `axis` is the normal: 'z' (wall) or 'y' (ground).
 */
export function decal(name, size, rect, position, material, { axis = 'z', hole = false } = {}) {
  return { kind: 'decal', name, size, rect, hole, axis, position, material, part: 'shadow' };
}

/** Box spanning [x0,x1] x [y0,y1] x [z0,z1] (corner coordinates, not centre). */
export function boxFromCorners(name, x0, y0, z0, x1, y1, z1, material, part) {
  return box(name, [x1 - x0, y1 - y0, z1 - z0], [(x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2], material, part);
}

/**
 * A bar split in depth: the outer half (z>zMid) uses the exterior material,
 * the inner half the interior material. This is how bi-colour joinery is drawn.
 */
export function bicolorBar(name, x0, y0, x1, y1, z0, z1, extMat, intMat, part) {
  const zm = (z0 + z1) / 2;
  return [
    boxFromCorners(`${name}.ext`, x0, y0, zm, x1, y1, z1, extMat, part),
    boxFromCorners(`${name}.int`, x0, y0, z0, x1, y1, zm, intMat, part),
  ];
}

/**
 * Rectangular ring of bicolour bars: outer rect `o` minus hole `h`
 * (both {x0,y0,x1,y1}). Returns the bar nodes (top, bottom, left, right).
 */
export function ring(name, o, h, z0, z1, extMat, intMat, part) {
  return [
    ...bicolorBar(`${name}.bottom`, o.x0, o.y0, o.x1, h.y0, z0, z1, extMat, intMat, part),
    ...bicolorBar(`${name}.top`, o.x0, h.y1, o.x1, o.y1, z0, z1, extMat, intMat, part),
    ...bicolorBar(`${name}.left`, o.x0, h.y0, h.x0, h.y1, z0, z1, extMat, intMat, part),
    ...bicolorBar(`${name}.right`, h.x1, h.y0, o.x1, h.y1, z0, z1, extMat, intMat, part),
  ];
}

/** Collects the materials used by a description and registers them by key. */
export class MaterialSet {
  constructor() {
    this.map = {};
  }
  /** `colour` is a resolved colour {hex, finish}; `extra` may add {role, opacity, emissive...}. */
  add(key, colour, extra = {}) {
    this.map[key] = { color: colour.hex, finish: colour.finish, ...extra };
    return key;
  }
}

/** Depth-first walk over all nodes of a description (or a node). */
export function walk(node, fn) {
  const root = node.root ?? node;
  fn(root);
  for (const c of root.children ?? []) walk(c, fn);
}

/** All nodes matching a predicate. */
export function findAll(desc, pred) {
  const out = [];
  walk(desc, (n) => pred(n) && out.push(n));
  return out;
}

/**
 * Axis-aligned bounds of the boxes of a description in its own frame, taking
 * group positions into account (group rotations are ignored: bounds describe the
 * closed state). Returns { min:[x,y,z], max:[x,y,z] }.
 */
export function boundsOf(desc) {
  const min = [Infinity, Infinity, Infinity];
  const max = [-Infinity, -Infinity, -Infinity];
  // `f` maps a point of the frame of a node to the frame of the description (group translations AND rotations).
  const rec = (n, f) => {
    if (n.size && n.position && n.kind !== 'group' && n.kind !== 'decal' && n.kind !== 'glow') {
      for (const sx of [-1, 1]) for (const sy of [-1, 1]) for (const sz of [-1, 1]) {
        const q = f([n.position[0] + sx * n.size[0] / 2, n.position[1] + sy * n.size[1] / 2, n.position[2] + sz * n.size[2] / 2]);
        for (let i = 0; i < 3; i++) {
          min[i] = Math.min(min[i], q[i]);
          max[i] = Math.max(max[i], q[i]);
        }
      }
    } else if (n.kind === 'group') {
      const g = (p) => {
        const r = rotateEuler(p, n.rotation);
        return f([r[0] + n.position[0], r[1] + n.position[1], r[2] + n.position[2]]);
      };
      n.children.forEach((c) => rec(c, g));
    }
  };
  rec(desc.root, (p) => p);
  return { min, max };
}

/** Rotates a point by Euler angles [rx, ry, rz] (three.js order XYZ: z first, then y, then x). A zero rotation returns the point itself. */
function rotateEuler(p, rot) {
  if (!rot || (!rot[0] && !rot[1] && !rot[2])) return p;
  let [x, y, z] = p;
  const [rx, ry, rz] = rot;
  let c = Math.cos(rz), s = Math.sin(rz);
  [x, y] = [x * c - y * s, x * s + y * c];
  c = Math.cos(ry); s = Math.sin(ry);
  [x, z] = [x * c + z * s, -x * s + z * c];
  c = Math.cos(rx); s = Math.sin(rx);
  [y, z] = [y * c - z * s, y * s + z * c];
  return [x, y, z].map((v) => Math.round(v * 1e9) / 1e9); // quarter turns leave 1e-16 noise
}

/**
 * Like findAll but also returns the accumulated translation of each match
 * (group rotations ignored), i.e. the node's position in the description frame.
 */
export function findWithWorld(desc, pred) {
  const out = [];
  const rec = (n, off) => {
    const world = n.position ? n.position.map((v, i) => v + off[i]) : off;
    if (pred(n)) out.push({ node: n, world });
    if (n.kind === 'group') n.children.forEach((c) => rec(c, world));
  };
  rec(desc.root, [0, 0, 0]);
  return out;
}
