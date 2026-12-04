// RFC 6902 JSON Patch (add, remove, replace, move, copy, test) and a structural diff.
// Pure and dependency-free. Documents are never mutated: applyPatch returns a new one.
//
// Item paths: on a configured item, `components` is an array of { id, instances }.
// For convenience a path may address it by id:
//     /components/<id>/<index>/visual/...   ==   /components/<n>/instances/<index>/visual/...
// Plain numeric indexes keep working.

export class PatchError extends Error {
  constructor(message) {
    super(message);
    this.name = 'PatchError';
  }
}

const unescapeToken = (t) => t.replace(/~1/g, '/').replace(/~0/g, '~');
const escapeToken = (t) => String(t).replace(/~/g, '~0').replace(/\//g, '~1');

/** Splits a JSON Pointer into tokens. "" is the whole document. */
export function parsePointer(p) {
  if (typeof p !== 'string') throw new PatchError(`Path must be a string, got ${JSON.stringify(p)}`);
  if (p === '') return [];
  if (!p.startsWith('/')) throw new PatchError(`Invalid JSON Pointer "${p}" (must start with "/")`);
  return p.slice(1).split('/').map(unescapeToken);
}

export const buildPointer = (tokens) => tokens.map((t) => '/' + escapeToken(t)).join('');

/** Rewrites /components/<id>/<i>/... into /components/<n>/instances/<i>/... when `doc` has such a component. */
function resolveAliases(doc, tokens) {
  if (tokens[0] !== 'components' || !Array.isArray(doc?.components) || tokens.length < 2) return tokens;
  const idx = doc.components.findIndex((c) => c && c.id === tokens[1]);
  if (idx < 0) return tokens;
  const out = ['components', String(idx)];
  const rest = tokens.slice(2);
  // The next token is an instance index (or "-") when it is numeric.
  if (rest.length && (/^\d+$/.test(rest[0]) || rest[0] === '-')) out.push('instances');
  return out.concat(rest);
}

const clone = (v) => (v === undefined ? undefined : structuredClone(v));

function getAt(doc, tokens, path) {
  let cur = doc;
  for (const t of tokens) {
    if (cur === null || typeof cur !== 'object') throw new PatchError(`Path "${path}" does not exist`);
    if (Array.isArray(cur)) {
      if (!/^\d+$/.test(t) || Number(t) >= cur.length) throw new PatchError(`Path "${path}" does not exist (bad array index "${t}")`);
      cur = cur[Number(t)];
    } else {
      if (!Object.hasOwn(cur, t)) throw new PatchError(`Path "${path}" does not exist`);
      cur = cur[t];
    }
  }
  return cur;
}

/** Returns the parent container and final key for tokens (tokens must be non-empty). */
function parentOf(doc, tokens, path) {
  return { parent: getAt(doc, tokens.slice(0, -1), path), key: tokens[tokens.length - 1] };
}

function addAt(doc, tokens, value, path) {
  if (tokens.length === 0) return value;
  const { parent, key } = parentOf(doc, tokens, path);
  if (Array.isArray(parent)) {
    if (key === '-') parent.push(value);
    else {
      if (!/^\d+$/.test(key) || Number(key) > parent.length) throw new PatchError(`Bad array index "${key}" in "${path}"`);
      parent.splice(Number(key), 0, value);
    }
  } else if (parent && typeof parent === 'object') {
    parent[key] = value;
  } else throw new PatchError(`Cannot add at "${path}"`);
  return doc;
}

function removeAt(doc, tokens, path) {
  if (tokens.length === 0) throw new PatchError('Cannot remove the whole document');
  const { parent, key } = parentOf(doc, tokens, path);
  getAt(doc, tokens, path); // existence check
  if (Array.isArray(parent)) parent.splice(Number(key), 1);
  else delete parent[key];
}

function replaceAt(doc, tokens, value, path) {
  if (tokens.length === 0) return value;
  getAt(doc, tokens, path); // must exist
  const { parent, key } = parentOf(doc, tokens, path);
  parent[Array.isArray(parent) ? Number(key) : key] = value;
  return doc;
}

export function deepEqual(a, b) {
  if (a === b) return true;
  if (typeof a !== 'object' || typeof b !== 'object' || a === null || b === null) return false;
  if (Array.isArray(a) !== Array.isArray(b)) return false;
  const ka = Object.keys(a), kb = Object.keys(b);
  if (ka.length !== kb.length) return false;
  return ka.every((k) => Object.hasOwn(b, k) && deepEqual(a[k], b[k]));
}

/**
 * Applies a JSON Patch (array of operations) to `doc` and returns the new document.
 * Throws PatchError (and leaves `doc` untouched) on any failing operation.
 */
export function applyPatch(doc, ops) {
  if (!Array.isArray(ops)) throw new PatchError('A patch must be an array of operations');
  let out = clone(doc);
  ops.forEach((op, i) => {
    if (!op || typeof op !== 'object') throw new PatchError(`Operation ${i} is not an object`);
    const tokens = resolveAliases(out, parsePointer(op.path));
    const path = op.path;
    switch (op.op) {
      case 'add': out = addAt(out, tokens, clone(op.value), path); break;
      case 'remove': removeAt(out, tokens, path); break;
      case 'replace': out = replaceAt(out, tokens, clone(op.value), path); break;
      case 'test':
        if (!deepEqual(getAt(out, tokens, path), op.value)) throw new PatchError(`Test failed at "${path}"`);
        break;
      case 'copy': {
        const from = resolveAliases(out, parsePointer(op.from));
        out = addAt(out, tokens, clone(getAt(out, from, op.from)), path);
        break;
      }
      case 'move': {
        const from = resolveAliases(out, parsePointer(op.from));
        const v = clone(getAt(out, from, op.from));
        removeAt(out, from, op.from);
        out = addAt(out, resolveAliases(out, parsePointer(op.path)), v, path);
        break;
      }
      default: throw new PatchError(`Unknown operation "${op.op}" at index ${i}`);
    }
  });
  return out;
}

/**
 * Structural diff: returns JSON Patch operations turning `a` into `b`.
 * Objects are compared key by key; arrays of equal length element by element,
 * otherwise the whole array is replaced. `base` is a pointer prefix.
 */
export function diffVisual(a, b, base = '') {
  const ops = [];
  const rec = (x, y, ptr) => {
    if (deepEqual(x, y)) return;
    const bothObj = x && y && typeof x === 'object' && typeof y === 'object';
    if (bothObj && Array.isArray(x) === Array.isArray(y)) {
      if (Array.isArray(x)) {
        if (x.length !== y.length) return ops.push({ op: 'replace', path: ptr, value: clone(y) });
        x.forEach((_, i) => rec(x[i], y[i], `${ptr}/${i}`));
        return;
      }
      for (const k of Object.keys(x)) if (!Object.hasOwn(y, k)) ops.push({ op: 'remove', path: `${ptr}/${escapeToken(k)}` });
      for (const k of Object.keys(y)) {
        if (!Object.hasOwn(x, k)) ops.push({ op: 'add', path: `${ptr}/${escapeToken(k)}`, value: clone(y[k]) });
        else rec(x[k], y[k], `${ptr}/${escapeToken(k)}`);
      }
      return;
    }
    ops.push({ op: 'replace', path: ptr, value: clone(y) });
  };
  rec(a, b, base);
  return ops;
}
