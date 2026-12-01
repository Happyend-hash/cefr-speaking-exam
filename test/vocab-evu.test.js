/**
 * English Vocabulary in Use Upper-Intermediate (2026-12-01): the whole book,
 * playable as a unit test and a 5-words-per-unit whole-book test; words with
 * the same meaning are never offered as each other's wrong answer.
 */
import test from 'node:test';
import assert from 'node:assert/strict';
import { VOCAB_PACKS } from '../content/vocabPacks.js';
import { VocabRaceHub, NEXT_MS } from '../services/VocabRaceHub.js';
import { bookView } from '../services/ParentPortal.js';

const KEY = 'english-vocabulary-in-use-upper-intermediate';
const pack = VOCAB_PACKS.find(p => p.key === KEY);

test('the book: 101 units, 1,788 words, each with an Uzbek meaning', () => {
  assert.ok(pack);
  assert.equal(pack.title, 'English Vocabulary in Use Upper-Intermediate');
  assert.deepEqual(pack.units.map(u => Number(u.id)), Array.from({ length: 101 }, (_, i) => i + 1));
  assert.equal(pack.units.reduce((a, u) => a + u.words.length, 0), 1788);
  for (const u of pack.units) {
    assert.ok(u.words.length >= 4, `unit ${u.id} has enough for four options`);
    assert.equal(new Set(u.words.map(w => w.word.toLowerCase())).size, u.words.length, `no repeats in unit ${u.id}`);
    for (const w of u.words) assert.ok(w.word && w.uz, `unit ${u.id}: ${w.word}`);
  }
  assert.ok(!pack.units.some(u => u.words.some(w => /[og]'/i.test(w.uz))), 'Uzbek o‘ and g‘ use the proper letter');
  const view = bookView(KEY);
  assert.equal(view.units.length, 101);
  assert.equal(view.generalPerUnit, 5);
  assert.equal(view.units[48].title, 'Unit 49: Emotions and moods');
});

test('two words with the same Uzbek meaning are never both offered', () => {
  const hub = new VocabRaceHub({ packs: VOCAB_PACKS, random: Math.random });
  const room = { pool: hub.pool(pack, ['49']), optionPool: null };
  for (let i = 0; i < 30; i += 1) {
    for (const q of hub.buildQuestions(room)) {
      if (q.kicker.startsWith('Inglizcha') && q.prompt === 'juda baxtiyor bo‘lmoq') {
        const both = ['to be on cloud nine', 'to be on top of the world'].filter(w => q.options.includes(w));
        assert.equal(both.length, 1, q.options.join(' | '));
      }
    }
  }
});

test('the whole-book test plays through with 5 words from every unit', async () => {
  let now = 1_000_000;
  const timers = [];
  const c = {
    now: () => now,
    setTimer: (fn, ms) => { const t = { at: now + ms, fn, done: false }; timers.push(t); return t; },
    clearTimer: t => { if (t) t.done = true; },
    advance(ms) { const until = now + ms; for (;;) { const n = timers.filter(t => !t.done && t.at <= until).sort((a, b) => a.at - b.at)[0]; if (!n) break; now = n.at; n.done = true; n.fn(); } now = until; }
  };
  const saved = [];
  const hub = new VocabRaceHub({ packs: VOCAB_PACKS, now: c.now, setTimer: c.setTimer, clearTimer: c.clearTimer, random: () => 0.4,
    onHomework: async ({ homework }) => { saved.push(homework); } });
  hub.connect({ id: 'stu' }, { write() {} });
  const out = hub.solo('stu', KEY, pack.units.map(u => u.id), 'track', { homework: { kind: 'general' }, perUnit: 5 });
  assert.equal(out.ok, true);
  const room = [...hub.rooms.values()].find(r => !r.over && r.players.has('stu'));
  const player = room.players.get('stu');
  assert.equal(player.qs.length, 505);
  while (!player.finished) { hub.answer('stu', player.cursor, player.qs[player.cursor].answer); c.advance(NEXT_MS + 1); }
  await new Promise(r => setImmediate(r));
  assert.equal(saved.length, 1);
  assert.equal(Object.keys(saved[0].perUnit).length, 101);
});
