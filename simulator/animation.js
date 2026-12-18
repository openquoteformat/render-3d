// PURE: what moves in a configured item, and where it is at time t (no DOM, no three.js).
//
// The simulator "plays" an item: louvres tilt, zip screens go up and come down, a sliding wall opens and closes. This file
// finds the members that can move in the drawing projection of an item and gives their value at each instant; the simulator
// sends the difference to the viewer on every frame.
//
// A member is { kind:'blades'|'open', at:[componentIndex, instanceIndex, ...] (path in the projection), from, to }:
// it goes from its configured value `from` to `to` and back, each kind with its own delay so that things move one after the other.

/** Families whose visual has an `open` fraction (0..1) we can drive. `sliding-wall/fixed` and fixed gates never move. */
const OPENING = new Set(['screen', 'roller-shutter', 'blind', 'sliding-wall', 'awning', 'garage-door', 'swing-shutter', 'insect-screen']);

/** Delay (fraction of the loop) before each kind of member starts moving. */
const DELAY = { blades: 0, screen: 0.18, wall: 0.3, other: 0.12 };

/** Visits the visual of the root and of every component instance (depth first): fn(visual, at, family). */
export function eachVisual(projection, fn, at = []) {
  if (projection?.visual) fn(projection.visual, at, String(projection.visual.type ?? '').split('/')[0]);
  (projection?.components ?? []).forEach((c, ci) => (c.instances ?? []).forEach((inst, ii) => eachVisual(inst, fn, [...at, ci, ii])));
}

/** The members that can move in `projection` (see above). Empty when nothing can move. */
export function movables(projection) {
  const out = [];
  eachVisual(projection, (v, at, family) => {
    if (family === 'pergola') {
      // Louvres: 0 = closed, 90 = vertical. A pergola with a fixed roof or a fabric roof has no louvre to tilt.
      if (!/fixed|retractable|folding/.test(v.type ?? '') && v.bladeAngle !== undefined) {
        const from = Number(v.bladeAngle) || 0;
        out.push({ kind: 'blades', at, field: 'bladeAngle', from, to: from < 45 ? 80 : 0 });
      }
    } else if (OPENING.has(family) && !/fixed/.test(v.type ?? '')) {
      const from = Number(v.open) || 0;
      out.push({ kind: family === 'sliding-wall' ? 'wall' : family === 'screen' ? 'screen' : 'other', at, field: 'open', from, to: from < 0.5 ? 1 : 0 });
    }
  });
  return out;
}

/** 0 -> 1 -> hold -> 0 over one loop (u in 0..1): rises for 25 %, holds for 25 %, falls for 25 %, rests the last 25 %. */
export function bump(u) {
  const s = (x) => x * x * (3 - 2 * x);
  const k = ((u % 1) + 1) % 1;
  if (k < 0.25) return s(k / 0.25);
  if (k < 0.5) return 1;
  if (k < 0.75) return 1 - s((k - 0.5) / 0.25);
  return 0;
}

/** Value of a member at `t` seconds, for a loop of `duration` seconds. */
export function valueAt(m, t, duration = 12) {
  const u = t / duration - (DELAY[m.kind] ?? 0);
  return m.from + (m.to - m.from) * bump(u < 0 ? u + 1 : u);
}

/** Sets `value` of the member in a projection (a clone: it is modified in place). */
export function applyMember(projection, m, value) {
  let node = projection;
  for (let i = 0; i < m.at.length; i += 2) node = node.components[m.at[i]].instances[m.at[i + 1]];
  node.visual[m.field] = value;
}

/** A copy of `projection` with every member at its position at time t. */
export function frameAt(projection, list, t, duration = 12) {
  const copy = structuredClone(projection);
  for (const m of list) applyMember(copy, m, valueAt(m, t, duration));
  return copy;
}
