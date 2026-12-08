/** SAT prep vocab (random question kinds, incl. antonym and definition) and the teacher's own groups (2026-12-08). */
import test from 'node:test';
import assert from 'node:assert/strict';
import { VocabRaceHub } from '../services/VocabRaceHub.js';
import { VOCAB_PACK_SAT } from '../content/vocabPackSAT.js';
import CourseStudent, { LEVELS, CEFR_LEVELS } from '../models/CourseStudent.js';
import { cleanGroupName } from '../services/CourseGroups.js';

test('SAT prep vocab: 65 sets, 1,620 words, each with Uzbek, definition, synonyms and antonyms', () => {
  assert.equal(VOCAB_PACK_SAT.units.length, 65);
  const words = VOCAB_PACK_SAT.units.flatMap(u => u.words);
  assert.equal(words.length, 1620);
  for (const w of words) assert.ok(w.word && w.uz && w.def && w.synonyms.length && w.antonyms.length, w.word);
});

test('a SAT test mixes Uzbek, English, definition, synonym and antonym questions; no other right answer is offered as wrong', () => {
  let seed = 7;
  const random = () => { seed = (seed * 16807) % 2147483647; return (seed - 1) / 2147483646; };
  const hub = new VocabRaceHub({ packs: [VOCAB_PACK_SAT], random });
  const pool = hub.pool(VOCAB_PACK_SAT, ['1', '2', '3', '4']);
  const qs = hub.buildQuestions({ pool });
  const kinds = new Set(qs.map(q => q.kicker));
  assert.equal(kinds.size, 5, [...kinds].join(' | '));
  for (const q of qs) {
    const w = pool.find(e => e.word === q.word);
    const wrong = q.options.filter((o, i) => i !== q.answer).map(o => o.toLowerCase());
    if (/sinonim/i.test(q.kicker)) for (const s of w.synonyms) assert.ok(!wrong.includes(s.toLowerCase()), `${q.word}: ${s}`);
    if (/Antonim/.test(q.kicker)) { for (const a of w.antonyms) assert.ok(!wrong.includes(a.toLowerCase()), `${q.word}: ${a}`); assert.ok(w.antonyms.includes(q.options[q.answer])); }
    if (/ta'rif/.test(q.kicker)) { assert.equal(q.prompt, w.def); assert.equal(q.options[q.answer], w.word); }
  }
});

test('the teacher\'s own groups: names are checked, and a student can be in one once it is added', () => {
  assert.equal(cleanGroupName('  SAT  '), 'SAT');
  assert.equal(cleanGroupName('Kids 1'), 'Kids 1');
  assert.throws(() => cleanGroupName('a.b'));
  assert.throws(() => cleanGroupName(''));
  assert.throws(() => cleanGroupName('x'.repeat(21)));
  assert.ok(new CourseStudent({ name: 'A', level: 'SAT' }).validateSync()?.errors?.level, 'not before it is added');
  LEVELS.push('SAT');
  try {
    assert.equal(new CourseStudent({ name: 'A', level: 'SAT' }).validateSync()?.errors?.level, undefined);
    assert.deepEqual(LEVELS.slice(0, 5), CEFR_LEVELS);
  } finally { LEVELS.splice(CEFR_LEVELS.length); }
});

test('renaming a group changes every level in a student record, and nothing else', async () => {
  const { renameIn } = await import('../services/CourseGroups.js');
  const mongoose = (await import('mongoose')).default;
  const id = new mongoose.Types.ObjectId();
  const at = new Date('2026-12-01');
  const doc = { _id: id, name: 'SAT', level: 'SAT', testLevel: '', periods: [{ from: '2026-11', level: 'B2' }, { from: '2026-12', level: 'SAT' }],
    vocab: [{ level: 'SAT', unit: 1, percent: 80, date: '2026-12-02' }], results: [{ date: at, level: 'SAT', title: 'SAT' }] };
  assert.equal(renameIn(doc, 'SAT', 'SAT Prep'), true);
  assert.equal(doc.level, 'SAT Prep');
  assert.deepEqual(doc.periods.map(p => p.level), ['B2', 'SAT Prep']);
  assert.equal(doc.vocab[0].level, 'SAT Prep');
  assert.equal(doc.results[0].level, 'SAT Prep');
  assert.equal(doc.results[0].title, 'SAT', 'other fields keep their text');
  assert.equal(doc.name, 'SAT');
  assert.ok(doc._id === id && doc.results[0].date === at);
  assert.equal(renameIn({ level: 'B1' }, 'SAT', 'X'), false);
});
