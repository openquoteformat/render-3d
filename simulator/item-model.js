// Pure helpers on an OQF configured item (the result object a configurator gets from a reader).
// No DOM, no three.js, no tariff: everything here works from the item JSON alone.

import { diffVisual, applyPatch } from '../src/patch.js';

/** The part of an item the 3D side draws: `visual` and, recursively, the visual of every component instance. */
export function visualProjection(item) {
  const out = {};
  if (item?.visual !== undefined) out.visual = item.visual;
  if (item?.media !== undefined) out.media = item.media; // the image that stands for an item this renderer cannot draw
  if (Array.isArray(item?.components)) {
    out.components = item.components.map((c) => ({ id: c.id, instances: (c.instances ?? []).map(visualProjection) }));
  }
  return out;
}

/** JSON Patch that turns the drawing of `prev` into the drawing of `next` (the minimal update for viewer.update()). */
export const itemPatch = (prev, next) => diffVisual(visualProjection(prev), visualProjection(next));

/** True when the root product changed family or type (a full show() is cleaner than a patch). */
export const rootTypeChanged = (prev, next) => prev?.visual?.type !== next?.visual?.type;

// --- animation of state changes ----------------------------------------------------------------

/** Paths whose numeric changes are tweened: `.../open`, `.../bladeAngle`, `.../leaves/<n>/open`. */
const ANIMATED = /\/(open|bladeAngle)$/;

/** Splits patch operations into those to apply at once and numeric changes to tween: `{ now, tween:[{path,from,to}] }`. */
export function splitOps(ops, shown) {
  const now = [];
  const tween = [];
  for (const op of ops) {
    const from = op.op === 'replace' && ANIMATED.test(op.path) ? getAt(shown, op.path) : undefined;
    if (typeof from === 'number' && typeof op.value === 'number' && from !== op.value) tween.push({ path: op.path, from, to: op.value });
    else now.push(op);
  }
  return { now, tween };
}

/** The `replace` operations for tweens at progress t (0..1, already eased). */
export const tweenOps = (tween, t) => tween.map(({ path, from, to }) => ({ op: 'replace', path, value: from + (to - from) * t }));

/** Ease in-out. */
export const ease = (t) => (t < 0.5 ? 2 * t * t : 1 - ((-2 * t + 2) ** 2) / 2);

/** Value at a JSON Pointer, or undefined. */
export function getAt(doc, pointer) {
  let cur = doc;
  for (const tok of pointer.split('/').slice(1)) {
    if (cur === null || typeof cur !== 'object') return undefined;
    cur = cur[tok.replaceAll('~1', '/').replaceAll('~0', '~')];
  }
  return cur;
}

export { applyPatch };

// --- what the optional panels show -------------------------------------------------------------

const UNITS = { KGM: 'kg', MTK: 'm²', MMT: 'mm', MTR: 'm', KWH: 'kWh' };

/** "88.256" -> "88.26"; numbers are rounded for display only. */
const shown = (n) => (typeof n === 'number' ? String(Math.round(n * 100) / 100) : String(n));

/** "left_screen" -> "Left screen". */
export const humanize = (id) => String(id).replace(/[_-]+/g, ' ').replace(/^./, (c) => c.toUpperCase());

/**
 * Everything the panels display, from the item alone.
 * Prices are those of the item, excluding tax; eco amounts are kept apart (never in the total).
 * @returns {{ status, total, unitTotal, groups:[{title, lines:[{label,amount,kind}]}], eco:[{scheme,total}], measures:[{id,text}], messages:[{severity,text}], orderCode }}
 */
export function panelsModel(item) {
  const groups = [];
  const walk = (it, title) => {
    const lines = (it.lines ?? []).filter((l) => l.kind !== 'eco').map((l) => ({ label: l.label ?? l.id, amount: l.amount, kind: l.kind ?? 'option' }));
    if (lines.length) groups.push({ title, lines });
    for (const c of it.components ?? []) {
      (c.instances ?? []).forEach((inst, i) => walk(inst, c.instances.length > 1 ? `${humanize(c.id)} ${i + 1}` : humanize(c.id)));
    }
  };
  walk(item, item.product ? humanize(item.product) : 'Product');
  return {
    status: item.status ?? null,
    total: item.total ?? item.unitTotal ?? null,
    unitTotal: item.unitTotal ?? null,
    groups,
    eco: (item.eco ?? []).map((e) => ({ scheme: e.scheme, total: e.total ?? e.unitAmount })),
    measures: (item.measures ?? []).map((m) => ({ id: m.id, text: `${shown(m.total ?? m.value)} ${UNITS[m.unit] ?? m.unit ?? ''}`.trim() })),
    messages: (item.messages ?? []).map((m) => ({ severity: m.severity ?? 'info', text: m.text ?? '' })),
    orderCode: item.orderCode ?? null,
  };
}
