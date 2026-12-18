// Fidelity and non-contractual notice (OQF 12.1: `visual.fidelity`). Pure module.
//
// A picture the format does not describe (the fallback image of a family this renderer does not know, an image given as a
// photograph) is shown with a non-contractual mention; so is a visual that declares itself an `example`.

import { pickMedia } from './common.js';

/** The wording of the mention, per language. The format does not specify it: a host passes its own text with `notice`. */
export const NOTICE_TEXTS = {
  en: 'Not contractual',
  fr: 'Image non contractuelle',
};

/** The mention to show: `text` (a string, or `{ en, fr, ... }`) in the language `locale` (default `en`). */
export function noticeText(text, locale = 'en') {
  if (typeof text === 'string' && text) return text;
  const table = text && typeof text === 'object' ? { ...NOTICE_TEXTS, ...text } : NOTICE_TEXTS;
  const lang = String(locale || 'en').toLowerCase().split(/[-_]/)[0];
  return table[lang] ?? table.en ?? NOTICE_TEXTS.en;
}

/**
 * The image to show instead of a 3D drawing: the `photo` of the item (`item.media`, else `item.visual.media`), else the
 * `fallback` of its model. Returns the path, or null.
 */
export function fallbackImageOf(item) {
  const lists = [item?.media, item?.visual?.media];
  for (const l of lists) {
    const m = pickMedia(l);
    if (m.photo) return m.photo;
    if (m.fallback) return m.fallback;
  }
  return null;
}

/**
 * What to say about a drawing: `{ fidelity, nonContractual, reason, text }`. `reason`: `fallback` (an image stands for the
 * drawing), `example` (the visual says it shows an example), or null. `fidelity` is the declared value or null (nothing declared).
 */
export function presentationOf(fidelity, { fallback = false, text, locale } = {}) {
  const reason = fallback ? 'fallback' : fidelity === 'example' ? 'example' : null;
  return { fidelity: fidelity ?? null, nonContractual: reason !== null, reason, text: reason ? noticeText(text, locale) : null };
}
