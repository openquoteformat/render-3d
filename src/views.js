// PURE named camera poses for a product (no three.js, no DOM): the "views" buttons of a presentation.
//
//   viewPose(name, bounds, { fov, aspect })  -> { position:[x,y,z], target:[x,y,z] }  in mm
//
// Names: `front` (in front, slightly above), `side` (from the right, as seen from the exterior), `top` (seen from above),
// `eye` (a person standing in front of it: the camera is 1.65 m above the ground), `three-quarter` (the usual picture).
// The ground is y = 0 and the exterior side is +z (see VISUAL-FIELDS.md).

import { frameCamera } from './framing.js';

export const VIEW_NAMES = ['three-quarter', 'front', 'side', 'top', 'eye'];

/** Height of the eyes of a standing person, mm. */
export const EYE_HEIGHT = 1650;

/**
 * @param {string} name one of VIEW_NAMES
 * @param {{min:number[], max:number[]}} bounds bounds of the product in mm
 * @param {{fov?:number, aspect?:number}} [lens]
 */
export function viewPose(name, bounds, { fov = 35, aspect = 1.6 } = {}) {
  const fit = (azimuth, elevation, margin) => frameCamera(bounds, { fov, aspect, azimuth, elevation, margin });
  switch (name) {
    case 'front': { const f = fit(0, 0.08, 1.4); return { position: f.position, target: f.target }; }
    case 'side': { const f = fit(Math.PI / 2, 0.08, 1.4); return { position: f.position, target: f.target }; }
    case 'top': { const f = fit(0, 1.45, 1.3); return { position: f.position, target: f.target }; } // not exactly 90 degrees: keeps the camera "up" well defined
    case 'eye': {
      // Stand in front of the product, off axis, and look at its middle: the horizon is at eye level, like a visitor on the terrace.
      const f = fit(0.55, 0, 1.0);
      const c = f.target;
      const dist = Math.max(f.distance * 1.3, 3500); // far enough to see the whole product, like someone stepping back to look at it
      const az = 0.55;
      return { position: [c[0] + Math.sin(az) * dist, EYE_HEIGHT, c[2] + Math.cos(az) * dist], target: [c[0], Math.min(c[1], 1300), c[2]] };
    }
    case 'three-quarter': { const f = fit(0.6, 0.3, 1.35); return { position: f.position, target: f.target }; }
    default: throw new Error(`Unknown view "${name}" (${VIEW_NAMES.join(', ')})`);
  }
}
