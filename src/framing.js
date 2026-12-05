// PURE camera framing for thumbnails and previews: no three.js, no DOM.
//
// Given the bounds of a product (mm), a view direction and a lens, `frameCamera` returns the closest camera
// distance at which all eight corners of the bounding box fit with a margin. Every family gets the same
// three-quarter direction, so a grid of thumbnails looks consistent.

/** Named views: azimuth 0 = in front on the exterior side, positive = towards the viewer's right; elevation above the horizon. */
export const VIEWS = {
  'three-quarter': { azimuth: 0.6, elevation: 0.3 },
  front: { azimuth: 0, elevation: 0.05 },
  interior: { azimuth: Math.PI - 0.6, elevation: 0.3 },
  'rear-three-quarter': { azimuth: -0.6, elevation: 0.3 }, // from behind, on the same side as the three-quarter view (a vehicle heading +x)
};
VIEWS['3/4'] = VIEWS['three-quarter'];

/** View preset by name (default three-quarter). Throws on an unknown name. */
export function viewOf(name = 'three-quarter') {
  const v = VIEWS[name];
  if (!v) throw new Error(`Unknown thumbnail view "${name}" (${Object.keys(VIEWS).join(', ')})`);
  return v;
}

/**
 * @param bounds  { min:[x,y,z], max:[x,y,z] } in mm
 * @param o       { fov (vertical, degrees, 35), aspect (w/h, 1), azimuth, elevation, margin (1.12: 12 % of air) }
 * @returns       { target:[x,y,z], position:[x,y,z], distance }  in mm
 */
export function frameCamera(bounds, { fov = 35, aspect = 1, azimuth = 0.6, elevation = 0.3, margin = 1.12 } = {}) {
  const c = bounds.min.map((v, i) => (v + bounds.max[i]) / 2);
  // d: unit vector from the target to the camera; r: camera right; u: camera up.
  const d = [Math.sin(azimuth) * Math.cos(elevation), Math.sin(elevation), Math.cos(azimuth) * Math.cos(elevation)];
  const r = norm([d[2], 0, -d[0]]); // cross(up, d)
  const u = [d[1] * r[2] - d[2] * r[1], d[2] * r[0] - d[0] * r[2], d[0] * r[1] - d[1] * r[0]]; // cross(d, r)
  const tanV = Math.tan((fov * Math.PI) / 360);
  const tanH = tanV * aspect;
  let dist = 0;
  for (const x of [bounds.min[0], bounds.max[0]]) for (const y of [bounds.min[1], bounds.max[1]]) for (const z of [bounds.min[2], bounds.max[2]]) {
    const p = [x - c[0], y - c[1], z - c[2]];
    // The corner sits at depth (dist - p.d) in front of the camera and must satisfy |p.r| * margin <= tanH * depth (same for u).
    const depth = dot(p, d);
    dist = Math.max(dist, depth + (margin * Math.abs(dot(p, r))) / tanH, depth + (margin * Math.abs(dot(p, u))) / tanV);
  }
  dist = Math.max(dist, 1);
  return { target: c, position: c.map((v, i) => v + d[i] * dist), distance: dist };
}

/** Elevation of the three-quarter view for a family: walled joinery is seen nearly level, free-standing products from higher up. */
export const elevationFor = (walled) => (walled ? 0.18 : 0.32);

const dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
const norm = (a) => { const l = Math.hypot(...a); return a.map((v) => v / l); };
