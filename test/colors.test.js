import test from 'node:test';
import assert from 'node:assert/strict';
import { RAL, resolveColor, normalizeHex, shade, warnings, VisualError } from '../src/colors.js';

test('RAL table contains the common colours with valid hex values', () => {
  for (const k of ['9016', '9010', '7016', '7035', '7039', '7022', '8019', '9005', '3004', '6005', '5003', '1015', '8014', '7012']) {
    assert.match(RAL[k], /^#[0-9a-f]{6}$/, `RAL ${k}`);
  }
  assert.ok(Object.keys(RAL).length >= 40);
  assert.equal(RAL[7016], '#383e42');
});

test('resolveColor handles ral, hex, shorthand strings and finishes', () => {
  assert.deepEqual(resolveColor({ ral: '7016' }), { hex: '#383e42', finish: 'satin', ral: '7016' });
  assert.equal(resolveColor({ hex: '#ABC', finish: 'gloss' }).hex, '#aabbcc');
  assert.equal(resolveColor('ral:9016').hex, RAL[9016]);
  assert.equal(resolveColor('#383e42').hex, '#383e42');
  assert.equal(resolveColor(undefined, { hex: '#111111', finish: 'matt' }).finish, 'matt');
});

test('unknown RAL gives neutral grey and a warning', () => {
  const seen = [];
  const old = warnings.handler;
  warnings.handler = (m) => seen.push(m);
  try {
    const c = resolveColor({ ral: '1234' });
    assert.equal(c.hex, '#808080');
    assert.equal(c.unknown, true);
    assert.match(seen[0], /Unknown RAL 1234/);
  } finally {
    warnings.handler = old;
  }
});

test('invalid colours and finishes throw VisualError', () => {
  assert.throws(() => resolveColor({ hex: 'zzz' }), VisualError);
  assert.throws(() => resolveColor({ ral: '7016', finish: 'sparkly' }), /Unknown finish "sparkly"/);
  assert.throws(() => resolveColor({}), /needs "ral" or "hex"/);
  assert.throws(() => resolveColor(42), VisualError);
});

test('normalizeHex and shade', () => {
  assert.equal(normalizeHex('FFF'), '#ffffff');
  assert.equal(normalizeHex('nope'), null);
  assert.equal(shade('#808080', 0.5), '#404040');
  assert.equal(shade('#ffffff', 2), '#ffffff');
});
