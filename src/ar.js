// Augmented reality and model export helpers (PURE parts: no three.js, no DOM, tested under node).
//
//   arAnchorOf(familyName)   'floor' | 'wall': how Quick Look should anchor the model (a pergola stands on the floor,
//                            a zip screen, a window or a shutter hangs on a wall)
//   listZip(bytes)           the entries of an UNCOMPRESSED zip (name, size, offset of the data), enough to check a .usdz
//   usdzMimeType, supportsQuickLook(doc)  the iOS "rel=ar" convention
//
// The exporters themselves (three.js USDZExporter / GLTFExporter) are called by the viewer (`exportUSDZ`, `exportGLTF`).

/** Families that hang on a wall (vertical plane in AR); every other family stands on the floor. */
const WALL_FAMILIES = new Set(['window', 'roller-shutter', 'screen', 'blind', 'door', 'swing-shutter', 'venetian-blind', 'awning', 'insect-screen', 'garage-door', 'accessory']);

/** `'wall'` for products fixed on a facade or in a bay, `'floor'` otherwise (pergola, gate, furniture, bicycle, car, sliding wall...). */
export function arAnchorOf(family) {
  return WALL_FAMILIES.has(String(family ?? '').split('/')[0]) ? 'wall' : 'floor';
}

/** The MIME type iOS expects for a .usdz blob. */
export const usdzMimeType = 'model/vnd.usdz+zip';

/**
 * True when the browser opens AR Quick Look from `<a rel="ar">` (iPhone, iPad). `doc` is the document (a parameter so the
 * function is testable): `document.createElement('a').relList.supports('ar')` is the documented probe.
 */
export function supportsQuickLook(doc = typeof document !== 'undefined' ? document : null) {
  try { return !!doc?.createElement('a').relList?.supports?.('ar'); } catch { return false; }
}

/**
 * Entries of a zip archive whose members are STORED (not compressed), as a .usdz is.
 * Reads the local file headers one after the other. Returns `[{ name, size, dataOffset }]`.
 * A .usdz must have every `dataOffset` a multiple of 64 (AR Quick Look and usdchecker reject it otherwise).
 */
export function listZip(bytes) {
  const dv = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength);
  const out = [];
  let pos = 0;
  while (pos + 30 <= bytes.length && dv.getUint32(pos, true) === 0x04034b50) {
    const method = dv.getUint16(pos + 8, true);
    const size = dv.getUint32(pos + 18, true);
    const nameLen = dv.getUint16(pos + 26, true);
    const extraLen = dv.getUint16(pos + 28, true);
    if (method !== 0) throw new Error('listZip: only stored (uncompressed) entries are supported');
    const name = new TextDecoder().decode(bytes.subarray(pos + 30, pos + 30 + nameLen));
    const dataOffset = pos + 30 + nameLen + extraLen;
    out.push({ name, size, dataOffset });
    pos = dataOffset + size;
  }
  return out;
}

/** Checks a .usdz: the first entry is `model.usda`/`.usdc`, nothing is empty, data are aligned on 64 bytes. Returns the list of problems (empty = fine). */
export function checkUSDZ(bytes) {
  const problems = [];
  let entries;
  try { entries = listZip(bytes); } catch (e) { return [e.message]; }
  if (!entries.length) return ['no entry'];
  if (!/^model\.usd[ac]?$/.test(entries[0].name)) problems.push(`first entry is "${entries[0].name}", not model.usda`);
  for (const e of entries) {
    if (e.size === 0) problems.push(`${e.name} is empty`);
    if (e.dataOffset % 64 !== 0) problems.push(`${e.name} is not aligned on 64 bytes (offset ${e.dataOffset})`);
  }
  return problems;
}
