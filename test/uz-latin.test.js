/**
 * Uzbek meanings are always in the Latin alphabet (2026-12-03).
 */
import test from 'node:test';
import assert from 'node:assert/strict';
import { readdirSync, readFileSync } from 'node:fs';
import { toLatinUz } from '../utils/uzLatin.js';

test('Cyrillic Uzbek is turned into Latin; Latin text is left alone', () => {
  assert.equal(toLatinUz('jismonan bақувват'), 'jismonan baquvvat');
  assert.equal(toLatinUz('matо'), 'mato', 'a single look-alike letter');
  assert.equal(toLatinUz('Ўзбекистон'), 'O‘zbekiston');
  assert.equal(toLatinUz('ёзмоқ'), 'yozmoq');
  assert.equal(toLatinUz('ер'), 'yer');
  assert.equal(toLatinUz('шаҳар'), 'shahar');
  assert.equal(toLatinUz('tanimoq; anglamoq'), 'tanimoq; anglamoq');
  assert.equal(toLatinUz(null), '');
});

test('no vocabulary book has a Cyrillic letter in it', () => {
  const dir = new URL('../content/', import.meta.url);
  const bad = [];
  for (const f of readdirSync(dir).filter(n => /^vocabPack.*\.js$/.test(n))) {
    readFileSync(new URL(f, dir), 'utf8').split('\n').forEach((line, i) => { if (/[Ѐ-ӿ]/.test(line)) bad.push(`${f}:${i + 1}`); });
  }
  assert.deepEqual(bad, []);
});
