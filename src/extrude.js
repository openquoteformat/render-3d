// Pure geometry of an extrusion: a 2D cross-section swept along a straight member, with optional
// mitred (angled) ends. No three.js, no DOM: this file runs under node --test, and three-map.js
// only wraps its arrays in a BufferGeometry.
//
// Coordinates of a member (millimetres):
//   a vertex of the section is (u, v). Its 3D position at the START of the member is
//       from + inward*u + up*v + axis*(u * tan(mitre[0]))
//   and at the END
//       from + inward*u + up*v + axis*(length - u * tan(mitre[1]))
//   so `from` is the start of the OUTER edge (u = 0) and `length` the length measured along that
//   outer edge. A 45 degree mitre on both ends of the four members of a rectangular frame makes
//   them meet exactly along the diagonals; unequal widths use mitreAngle() (see profiles.js).
//   `up` is the direction of v (default +z, the exterior).
//
// Smooth shading: where two consecutive section edges make an angle below SMOOTH_DEG the vertex normal is
// shared (rounded edges look round), above it the edge stays sharp.

const SMOOTH_DEG = 35;
const rad = (d) => (d * Math.PI) / 180;

const sub = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
const add = (a, b) => [a[0] + b[0], a[1] + b[1], a[2] + b[2]];
const mul = (a, k) => [a[0] * k, a[1] * k, a[2] * k];
const dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
const norm = (a) => {
  const l = Math.hypot(a[0], a[1], a[2]) || 1;
  return [a[0] / l, a[1] / l, a[2] / l];
};

/** Signed area of a 2D polygon (positive when counter-clockwise). */
export function signedArea(p) {
  let s = 0;
  for (let i = 0; i < p.length; i++) {
    const a = p[i], b = p[(i + 1) % p.length];
    s += a[0] * b[1] - b[0] * a[1];
  }
  return s / 2;
}

/**
 * Rounds / chamfers corners of a closed polygon. Each point is [u, v] or [u, v, r, n]:
 * `r` is the radius (mm) and `n` the number of arc segments (n = 1 gives a chamfer, default 4).
 * Radii are clamped to half of the shorter neighbouring edge.
 */
export function roundedPolygon(pts) {
  const out = [];
  const N = pts.length;
  for (let i = 0; i < N; i++) {
    const [u, v, r = 0, n = 4] = pts[i];
    if (!r) {
      out.push([u, v]);
      continue;
    }
    const A = pts[(i + N - 1) % N], B = pts[(i + 1) % N];
    const la = Math.hypot(A[0] - u, A[1] - v), lb = Math.hypot(B[0] - u, B[1] - v);
    const da = [(A[0] - u) / la, (A[1] - v) / la], db = [(B[0] - u) / lb, (B[1] - v) / lb];
    const cos = Math.max(-1, Math.min(1, da[0] * db[0] + da[1] * db[1]));
    const theta = Math.acos(cos);
    if (theta < 1e-3 || Math.PI - theta < 1e-3) {
      out.push([u, v]);
      continue;
    }
    const half = Math.tan(theta / 2);
    const t = Math.min(r / half, la / 2, lb / 2); // tangent length
    const rr = t * half; // effective radius after clamping
    const T1 = [u + da[0] * t, v + da[1] * t], T2 = [u + db[0] * t, v + db[1] * t];
    const bis = [da[0] + db[0], da[1] + db[1]];
    const bl = Math.hypot(bis[0], bis[1]);
    const dist = rr / Math.sin(theta / 2);
    const C = [u + (bis[0] / bl) * dist, v + (bis[1] / bl) * dist];
    let a1 = Math.atan2(T1[1] - C[1], T1[0] - C[0]);
    const a2 = Math.atan2(T2[1] - C[1], T2[0] - C[0]);
    let d = a2 - a1;
    while (d > Math.PI) d -= 2 * Math.PI;
    while (d < -Math.PI) d += 2 * Math.PI;
    const segs = Math.max(1, n);
    for (let k = 0; k <= segs; k++) {
      const a = a1 + (d * k) / segs;
      out.push([C[0] + rr * Math.cos(a), C[1] + rr * Math.sin(a)]);
    }
  }
  return out;
}

/** Ear-clipping triangulation of a simple counter-clockwise polygon: returns triples of indices. */
export function triangulate(poly) {
  const cr = (a, b, c) => (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0]);
  const idx = poly.map((_, i) => i);
  const tris = [];
  let guard = 0;
  while (idx.length > 3 && guard++ < 5000) {
    let clipped = false;
    for (let i = 0; i < idx.length; i++) {
      const ia = idx[(i + idx.length - 1) % idx.length], ib = idx[i], ic = idx[(i + 1) % idx.length];
      const a = poly[ia], b = poly[ib], c = poly[ic];
      if (cr(a, b, c) <= 1e-9) continue; // reflex or flat vertex: not an ear
      let ok = true;
      for (const j of idx) {
        if (j === ia || j === ib || j === ic) continue;
        const p = poly[j];
        if (cr(a, b, p) >= -1e-9 && cr(b, c, p) >= -1e-9 && cr(c, a, p) >= -1e-9) { ok = false; break; }
      }
      if (!ok) continue;
      tris.push([ia, ib, ic]);
      idx.splice(i, 1);
      clipped = true;
      break;
    }
    if (!clipped) { // only flat vertices left: drop the flattest one
      let best = 0, bv = Infinity;
      for (let i = 0; i < idx.length; i++) {
        const v = Math.abs(cr(poly[idx[(i + idx.length - 1) % idx.length]], poly[idx[i]], poly[idx[(i + 1) % idx.length]]));
        if (v < bv) { bv = v; best = i; }
      }
      idx.splice(best, 1);
    }
  }
  if (idx.length === 3) tris.push([idx[0], idx[1], idx[2]]);
  return tris;
}

/** Removes repeated points; inserts a vertex where an edge crosses v = splitV (so every edge is on one side). */
function prepare(section, splitV) {
  let pts = [];
  for (const p of section) {
    const last = pts[pts.length - 1];
    if (!last || Math.hypot(p[0] - last[0], p[1] - last[1]) > 1e-6) pts.push([p[0], p[1]]);
  }
  while (pts.length > 1 && Math.hypot(pts[0][0] - pts.at(-1)[0], pts[0][1] - pts.at(-1)[1]) <= 1e-6) pts.pop();
  if (splitV !== null && splitV !== undefined) {
    const out = [];
    for (let i = 0; i < pts.length; i++) {
      const a = pts[i], b = pts[(i + 1) % pts.length];
      out.push(a);
      if ((a[1] - splitV) * (b[1] - splitV) < -1e-9) {
        const t = (splitV - a[1]) / (b[1] - a[1]);
        out.push([a[0] + (b[0] - a[0]) * t, splitV]);
      }
    }
    pts = out;
  }
  if (signedArea(pts) < 0) pts.reverse();
  return pts;
}

/**
 * Builds the mesh arrays of a member.
 * @param spec { section:[[u,v]...], from:[x,y,z], axis:[..], inward:[..], up?:[..], length, mitre?:[a0,a1] degrees, split?: v }
 * @returns { positions:number[], normals:number[], indices:number[], groups:[{start,count,material}], bbox:{min,max}, section }
 *   `material` of a group is 0 (the node's `material`) or 1 (its `material2`): section edges below `split` use 1.
 */
export function extrude(spec) {
  const axis = norm(spec.axis), inward = norm(spec.inward), up = norm(spec.up ?? [0, 0, 1]);
  const [a0, a1] = spec.mitre ?? [0, 0];
  const t0 = Math.tan(rad(a0)), t1 = Math.tan(rad(a1));
  const L = spec.length;
  const split = spec.split ?? null;
  const pts = prepare(spec.section, split);
  const n = pts.length;
  const P = (i, end) => {
    const [u, v] = pts[i];
    const s = end ? L - u * t1 : u * t0;
    return add(add(spec.from, mul(axis, s)), add(mul(inward, u), mul(up, v)));
  };
  // Outward edge normals (section is counter-clockwise: outside is to the right of the edge direction).
  const en = [];
  for (let i = 0; i < n; i++) {
    const a = pts[i], b = pts[(i + 1) % n];
    const du = b[0] - a[0], dv = b[1] - a[1];
    const l = Math.hypot(du, dv) || 1;
    en.push(norm(add(mul(inward, dv / l), mul(up, -du / l))));
  }
  const cosSmooth = Math.cos(rad(SMOOTH_DEG));
  const vn = (i, edge) => { // normal at vertex i for the face of `edge`
    const prev = en[(i + n - 1) % n], next = en[i % n];
    const other = edge === i % n ? prev : next;
    return dot(en[edge], other) > cosSmooth ? norm(add(en[edge], other)) : en[edge];
  };

  const positions = [], normals = [];
  const buckets = [[], []];
  const bbox = { min: [Infinity, Infinity, Infinity], max: [-Infinity, -Infinity, -Infinity] };
  const pushV = (p, nrm) => {
    for (let k = 0; k < 3; k++) {
      bbox.min[k] = Math.min(bbox.min[k], p[k]);
      bbox.max[k] = Math.max(bbox.max[k], p[k]);
    }
    positions.push(p[0], p[1], p[2]);
    normals.push(nrm[0], nrm[1], nrm[2]);
    return positions.length / 3 - 1;
  };
  const tri = (bucket, ia, ib, ic, want) => { // orient the triangle so that its normal agrees with `want`
    const pa = positions.slice(ia * 3, ia * 3 + 3), pb = positions.slice(ib * 3, ib * 3 + 3), pc = positions.slice(ic * 3, ic * 3 + 3);
    const c = cross(sub(pb, pa), sub(pc, pa));
    if (Math.hypot(...c) < 1e-9) return; // degenerate
    if (dot(c, want) < 0) bucket.push(ia, ic, ib); else bucket.push(ia, ib, ic);
  };

  // Side faces.
  for (let i = 0; i < n; i++) {
    const j = (i + 1) % n;
    const mid = (pts[i][1] + pts[j][1]) / 2;
    const bucket = split !== null && mid < split - 1e-9 ? buckets[1] : buckets[0];
    const na = vn(i, i), nb = vn(j, i);
    const ia = pushV(P(i, 0), na), ib = pushV(P(j, 0), nb), ic = pushV(P(j, 1), nb), id = pushV(P(i, 1), na);
    tri(bucket, ia, ib, ic, en[i]);
    tri(bucket, ia, ic, id, en[i]);
  }
  // Caps (flat; the plane of a mitred end is spanned by the section's u direction tilted by the mitre, and `up`).
  const tris = triangulate(pts);
  const capN = (end) => {
    const e1 = end ? add(inward, mul(axis, -t1)) : add(inward, mul(axis, t0));
    const nrm = norm(cross(e1, up));
    return dot(nrm, axis) * (end ? 1 : -1) >= 0 ? nrm : mul(nrm, -1);
  };
  for (const end of [0, 1]) {
    const nrm = capN(end);
    const base = pts.map((_, i) => pushV(P(i, end), nrm));
    for (const [a, b, c] of tris) tri(buckets[0], base[a], base[b], base[c], nrm);
  }

  const indices = [...buckets[0], ...buckets[1]];
  const groups = [];
  if (buckets[0].length) groups.push({ start: 0, count: buckets[0].length, material: 0 });
  if (buckets[1].length) groups.push({ start: buckets[0].length, count: buckets[1].length, material: 1 });
  return { positions, normals, indices, groups, bbox, section: pts };
}

/** Bounding box of a member without building the arrays twice (used by scene.js to fill `size` and `position`). */
export function extrusionBounds(spec) {
  return extrude(spec).bbox;
}

/** Signed volume of a mesh (positive for a closed, outward-facing mesh): used by tests. */
export function meshVolume(m) {
  let v = 0;
  const p = m.positions;
  for (let i = 0; i < m.indices.length; i += 3) {
    const a = [p[m.indices[i] * 3], p[m.indices[i] * 3 + 1], p[m.indices[i] * 3 + 2]];
    const b = [p[m.indices[i + 1] * 3], p[m.indices[i + 1] * 3 + 1], p[m.indices[i + 1] * 3 + 2]];
    const c = [p[m.indices[i + 2] * 3], p[m.indices[i + 2] * 3 + 1], p[m.indices[i + 2] * 3 + 2]];
    v += dot(a, cross(b, c)) / 6;
  }
  return v;
}

/**
 * A rectangular slab with a rectangular hole (a wall with its opening) as ONE watertight mesh: the front and
 * back faces are rings of four trapezoids that share the diagonals, so there is no seam to flicker or to light up
 * with shadow acne. Faces towards the hole (the reveal) form group 1, all other faces group 0.
 * @param spec { outer:[x0,y0,x1,y1], hole:[x0,y0,x1,y1], z0, z1 }
 */
export function slab(spec) {
  const [ox0, oy0, ox1, oy1] = spec.outer, [hx0, hy0, hx1, hy1] = spec.hole;
  const { z0, z1 } = spec;
  const positions = [], normals = [];
  const bbox = { min: [ox0, oy0, z0], max: [ox1, oy1, z1] };
  const buckets = [[], []];
  const quad = (bucket, a, b, c, d, n) => { // four corners counter-clockwise seen from the side the normal points to
    const base = positions.length / 3;
    for (const p of [a, b, c, d]) { positions.push(...p); normals.push(...n); }
    bucket.push(base, base + 1, base + 2, base, base + 2, base + 3);
  };
  const O = (z) => [[ox0, oy0, z], [ox1, oy0, z], [ox1, oy1, z], [ox0, oy1, z]];
  const I = (z) => [[hx0, hy0, z], [hx1, hy0, z], [hx1, hy1, z], [hx0, hy1, z]];
  const of = O(z1), inf = I(z1), ob = O(z0), inb = I(z0);
  for (let i = 0; i < 4; i++) {
    const j = (i + 1) % 4;
    quad(buckets[0], of[i], of[j], inf[j], inf[i], [0, 0, 1]); // front ring, counter-clockwise seen from +z
    quad(buckets[0], ob[j], ob[i], inb[i], inb[j], [0, 0, -1]); // back ring (reversed)
    // outer side: edge i of the outer rectangle, normal outwards
    const dx = of[j][0] - of[i][0], dy = of[j][1] - of[i][1];
    const l = Math.hypot(dx, dy);
    quad(buckets[0], ob[i], ob[j], of[j], of[i], [dy / l, -dx / l, 0]);
    // reveal: edge i of the hole, normal pointing into the hole (towards its centre)
    const ex = inf[j][0] - inf[i][0], ey = inf[j][1] - inf[i][1];
    const el = Math.hypot(ex, ey);
    quad(buckets[1], inb[j], inb[i], inf[i], inf[j], [-ey / el, ex / el, 0]);
  }
  const indices = [...buckets[0], ...buckets[1]];
  return {
    positions, normals, indices,
    groups: [{ start: 0, count: buckets[0].length, material: 0 }, { start: buckets[0].length, count: buckets[1].length, material: 1 }],
    bbox,
  };
}
