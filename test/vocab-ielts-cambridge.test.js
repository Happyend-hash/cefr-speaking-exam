/** IELTS CAMBRIDGE words (2026-12-12): Jamshid's "Cambridge 14+ Vocabularies" book in the vocabulary section. */
import test from 'node:test';
import assert from 'node:assert/strict';
import { VocabRaceHub } from '../services/VocabRaceHub.js';
import { VOCAB_PACKS } from '../content/vocabPacks.js';
import { VOCAB_PACK_IELTS_CAMBRIDGE as PACK } from '../content/vocabPackIeltsCambridge.js';

test('IELTS CAMBRIDGE words: 30 units of 20 words, each with Uzbek, part of speech, English meaning, collocations and an example', () => {
  assert.equal(PACK.title, 'IELTS CAMBRIDGE words');
  assert.ok(VOCAB_PACKS.some(p => p.key === PACK.key), 'listed among the vocabulary books');
  assert.equal(PACK.units.length, 30);
  assert.deepEqual(PACK.units.map(u => u.id), Array.from({ length: 30 }, (_, i) => String(i + 1)));
  for (const u of PACK.units) assert.equal(u.words.length, 20, u.title);
  const words = PACK.units.flatMap(u => u.words);
  assert.equal(words.length, 600);
  assert.equal(new Set(words.map(w => w.word)).size, 600, 'no word twice');
  for (const w of words) assert.ok(w.word && w.uz && w.pos && w.def && w.collocations.length && w.example, w.word);
  assert.equal(PACK.units[0].words[0].word, 'capacity');
  assert.equal(PACK.units[29].words[19].word, 'schooling');
});

test('an IELTS CAMBRIDGE test asks the Uzbek meaning, the word from Uzbek and the word from its English meaning', () => {
  let seed = 11;
  const random = () => { seed = (seed * 16807) % 2147483647; return (seed - 1) / 2147483646; };
  const hub = new VocabRaceHub({ packs: [PACK], random });
  const pool = hub.pool(PACK, ['1', '2']);
  assert.equal(pool.length, 40);
  const qs = hub.buildQuestions({ pool });
  assert.equal(new Set(qs.map(q => q.kicker)).size, 3);
  for (const q of qs) assert.equal(new Set(q.options).size, 4, q.word);
});
