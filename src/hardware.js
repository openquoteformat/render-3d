// Joinery hardware drawn from primitives: handles (lever on a rosette, pull bar), hinges, the weather drip.
// Pure: every function returns scene-graph nodes (see scene.js). Coordinates are in the frame of the
// parent group; `zFace` is the z of the face the hardware is fixed on and `f` the facing (+1 exterior,
// -1 interior): parts stand proud of the face by growing in the direction of f.

import { cylinder, extrusion, sphere } from './scene.js';
import { dripSection, roundedRect } from './profiles.js';

/** A bar with a rounded-rectangle section, along y or x. Centre `c`, length L, width a (across), thickness b (z). */
export function bar(name, axis, c, L, a, b, r, material, part = 'handle') {
  const section = roundedRect(a, b, c[2] - b / 2, r);
  const spec =
    axis === 'y'
      ? { from: [c[0] - a / 2, c[1] + L / 2, 0], axis: [0, -1, 0], inward: [1, 0, 0] }
      : { from: [c[0] - L / 2, c[1] + a / 2, 0], axis: [1, 0, 0], inward: [0, -1, 0] };
  return extrusion(name, { ...spec, length: L, section }, material, part);
}

/**
 * Window handle on the interior face: round rosette, spindle, hub and a lever pointing down (closed position),
 * with a rounded tip. `y` is the height of the spindle. Names keep the `handle.*` prefix; `handle.plate` is the rosette.
 */
export function windowHandle(x, y, zFace, material = 'handle') {
  const zl = zFace - 24; // lever centre plane
  return [
    cylinder('handle.plate', { radius: 17, height: 6, axis: 'z', segments: 40 }, [x, y, zFace - 3], material, 'handle'),
    cylinder('handle.neck', { radius: 6.5, height: 14, axis: 'z', segments: 24 }, [x, y, zFace - 13], material, 'handle'),
    cylinder('handle.hub', { radius: 9.5, height: 12, axis: 'z', segments: 32 }, [x, y, zl], material, 'handle'),
    bar('handle.grip', 'y', [x, y - 47, zl], 108, 15, 12, 5, material),
    sphere('handle.tip', [7.5, 7.5, 6], [x, y - 101, zl], material, 'handle'),
  ];
}

/**
 * Door lever on a long back plate. `dirX` is the side the lever points to (towards the hinge when closed).
 * `prefix` is 'handle' (interior) or 'handle.lever' (exterior lever style).
 */
export function doorLever(x, y, zFace, f, dirX, material = 'handle', prefix = 'handle') {
  const th = 5;
  const zp = zFace + f * (th / 2);
  const zl = zFace + f * 30; // lever centre plane
  return [
    bar(`${prefix}.plate`, 'y', [x, y, zp], 170, 36, th, 2.5, material),
    cylinder(`${prefix}.neck`, { radius: 9, height: 26, axis: 'z', segments: 24 }, [x, y, zFace + f * 17], material, 'handle'),
    cylinder(`${prefix}.hub`, { radius: 12, height: 14, axis: 'z', segments: 32 }, [x, y, zl], material, 'handle'),
    bar(`${prefix}.grip`, 'x', [x + dirX * 62, y, zl], 125, 17, 14, 6, material),
    sphere(`${prefix}.tip`, [8, 8.5, 7], [x + dirX * 124, y, zl], material, 'handle'),
  ];
}

/** Exterior pull bar of a door: tube on two stand-offs with round bases, and a lock rosette below. `zFace` = exterior face. */
export function doorBar(x, y, zFace, material = 'handle') {
  const out = [
    cylinder('handle.pull', { radius: 12, height: 520, axis: 'y', segments: 28 }, [x, y, zFace + 50], material, 'handle'),
  ];
  [1, -1].forEach((s, i) => {
    out.push(
      cylinder(`handle.pull.s${i + 1}`, { radius: 6.5, height: 38, axis: 'z', segments: 20 }, [x, y + s * 200, zFace + 31], material, 'handle'),
      cylinder(`handle.pull.base${i + 1}`, { radius: 16, height: 6, axis: 'z', segments: 28 }, [x, y + s * 200, zFace + 3], material, 'handle'),
    );
  });
  out.push(
    cylinder('lock.escutcheon', { radius: 19, height: 5, axis: 'z', segments: 32 }, [x, y - 300, zFace + 2.5], material, 'handle'),
    cylinder('lock.cylinder', { radius: 9.5, height: 6, axis: 'z', segments: 24 }, [x, y - 300, zFace + 7], material, 'handle'),
  );
  return out;
}

/**
 * Hinge between a frame and a leaf, seen from the face `f` (-1 interior, +1 exterior). `x` is the hinge axis
 * (the leaf outer edge), `side` +1 when the leaf extends towards +x from it, `zFrame` / `zLeaf` the z of the frame
 * and leaf faces. Returns { frame, leaf }: the frame plate (static) and the barrel + leaf plate (turn with the leaf).
 * `size` = 'window' | 'door'.
 */
export function hinge(index, x, y, side, zFrame, zLeaf, f, size = 'window', material = 'hinge') {
  const d = size === 'door'
    ? { R: 9, len: 110, w: 38, t: 4.2 }
    : { R: 5.5, len: 62, w: 26, t: 3.4 };
  const zk = zLeaf + f * d.R;
  return {
    frame: [bar(`hinge${index}.frame`, 'y', [x - side * d.w / 2, y, zFrame + f * d.t / 2], d.len, d.w, d.t, 1.2, material, 'hinge')],
    leaf: [
      cylinder(`hinge${index}.barrel`, { radius: d.R, height: d.len, axis: 'y', segments: 20 }, [x, y, zk], material, 'hinge'),
      bar(`hinge${index}.leaf`, 'y', [x + side * d.w / 2, y, zLeaf + f * d.t / 2], d.len, d.w, d.t, 1.2, material, 'hinge'),
    ],
  };
}

/** y positions (relative to the leaf centre) of n hinges spread between two margins. */
export function hingeHeights(leafHeight, margin) {
  const n = leafHeight < 1250 ? 2 : leafHeight > 2250 ? 4 : 3;
  const top = leafHeight / 2 - margin;
  return Array.from({ length: n }, (_, i) => top - (2 * top * i) / (n - 1));
}

/** Weather drip along the bottom rail (x from x0 to x1, outer bottom edge at y, sash exterior face at zFace). */
export function weatherDrip(name, x0, x1, y, zFace, material = 'drip') {
  return extrusion(name, { from: [x0, y, 0], axis: [1, 0, 0], inward: [0, 1, 0], length: x1 - x0, section: dripSection(zFace) }, material, 'drip');
}
