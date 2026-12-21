/** "Eshit va yoz" (Listen & Type, 2026-12-08): content, checking, points, progress and the kept voice files. */
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { typingLevel, markTyped, typingWord, sentencePoints, lessonList, levelSummary, levelsFor } from '../services/Typing.js';

for (const lv of ['A1', 'A2', 'B1', 'B2', 'C1']) test(`${lv} has 36 lessons of 20 sentences, every word in exactly one chunk, no sentence twice`, () => {
  const data = typingLevel(lv);
  assert.equal(data.level, lv);
  assert.equal(data.lessons.length, 36);
  const seen = new Set();
  for (const l of data.lessons) {
    assert.equal(l.sentences.length, 20, `lesson ${l.n}`);
    for (const s of l.sentences) {
      assert.ok(!seen.has(s.text.toLowerCase()), s.text); seen.add(s.text.toLowerCase());
      let next = 0;
      for (const c of s.chunks) { assert.equal(c.from, next, s.text); assert.ok(c.to >= c.from); next = c.to + 1; }
      assert.equal(next, s.words.length, s.text);
      for (const w of s.words) assert.ok(w.w && w.pos && w.ipa, `${s.text}: ${w.w}`);
    }
  }
  assert.equal(seen.size, 720);
});

test('A2 sentences are new: none of them is already in A1, and they are longer on average', () => {
  const text = lv => typingLevel(lv).lessons.flatMap(l => l.sentences.map(s => s.text));
  const a1 = new Set(text('A1').map(t => t.toLowerCase()));
  const a2 = text('A2');
  assert.deepEqual(a2.filter(t => a1.has(t.toLowerCase())), []);
  const avg = lv => typingLevel(lv).lessons.flatMap(l => l.sentences).reduce((n, s) => n + s.words.length, 0) / 720;
  assert.ok(avg('A2') > avg('A1') + 1, `A2 ${avg('A2')} vs A1 ${avg('A1')}`);
});

test('B1 sentences are new: none of them is already in A1 or A2, and they are longer than A2 on average', () => {
  const text = lv => typingLevel(lv).lessons.flatMap(l => l.sentences.map(s => s.text));
  const before = new Set([...text('A1'), ...text('A2')].map(t => t.toLowerCase()));
  assert.deepEqual(text('B1').filter(t => before.has(t.toLowerCase())), []);
  const avg = lv => typingLevel(lv).lessons.flatMap(l => l.sentences).reduce((n, s) => n + s.words.length, 0) / 720;
  assert.ok(avg('B1') > avg('A2') + 1, `B1 ${avg('B1')} vs A2 ${avg('A2')}`);
});

test('B2 sentences are new: none of them is already in A1, A2 or B1, and they are longer than B1 on average', () => {
  const text = lv => typingLevel(lv).lessons.flatMap(l => l.sentences.map(s => s.text));
  const before = new Set([...text('A1'), ...text('A2'), ...text('B1')].map(t => t.toLowerCase()));
  assert.deepEqual(text('B2').filter(t => before.has(t.toLowerCase())), []);
  const avg = lv => typingLevel(lv).lessons.flatMap(l => l.sentences).reduce((n, s) => n + s.words.length, 0) / 720;
  assert.ok(avg('B2') > avg('B1') + 1, `B2 ${avg('B2')} vs B1 ${avg('B1')}`);
});

test('C1 sentences are new: none of them is already in A1, A2, B1 or B2, and they are longer than B2 on average', () => {
  const text = lv => typingLevel(lv).lessons.flatMap(l => l.sentences.map(s => s.text));
  const before = new Set([...text('A1'), ...text('A2'), ...text('B1'), ...text('B2')].map(t => t.toLowerCase()));
  assert.deepEqual(text('C1').filter(t => before.has(t.toLowerCase())), []);
  const avg = lv => typingLevel(lv).lessons.flatMap(l => l.sentences).reduce((n, s) => n + s.words.length, 0) / 720;
  assert.ok(avg('C1') > avg('B2') + 0.5, `C1 ${avg('C1')} vs B2 ${avg('B2')}`);
});

test('typed words: case, punctuation and apostrophes do not matter', () => {
  const s = { words: [{ w: "I'm" }, { w: 'from' }, { w: 'Samarkand', after: '.' }] };
  assert.deepEqual(markTyped(s, ['im', 'From', 'samarkand.']), [true, true, true]);
  assert.deepEqual(markTyped(s, ['I am', 'form', '']), [false, false, false]);
  assert.equal(typingWord('Café'), 'cafe');
});

test('points: 100 a sentence right at once, +20 for each one in a row', () => {
  assert.equal(sentencePoints({ firstTry: true, combo: 1 }), 100);
  assert.equal(sentencePoints({ firstTry: true, combo: 2 }), 120);
  assert.equal(sentencePoints({ firstTry: true, combo: 5 }), 180);
  assert.equal(sentencePoints({ firstTry: false, combo: 0 }), 0);
});

test('lessons open one after another; a level is reached when all its lessons are done', () => {
  const rows = [{ level: 'A1', lesson: 1, doneAt: new Date(), best: 900 }];
  const list = lessonList('A1', rows);
  assert.deepEqual(list.slice(0, 3).map(l => [l.done, l.open]), [[true, true], [false, true], [false, false]]);
  assert.equal(levelSummary(rows).reached, null);
  const all = Array.from({ length: 36 }, (_, i) => ({ level: 'A1', lesson: i + 1, doneAt: new Date(), best: 100 }));
  const sum = levelSummary(all);
  assert.equal(sum.reached, 'A1');
  assert.equal(sum.levels.find(l => l.level === 'A1').done, 36);
});

test('a sentence is voiced once and then read from the kept file', async () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'ty-'));
  Object.assign(process.env, { TYPING_AUDIO_DIR: dir, AZURE_SPEECH_KEY: 'k', AZURE_SPEECH_REGION: 'r' });
  const { sentenceAudio } = await import('../services/TypingAudio.js');
  let calls = 0;
  const make = { azure: async text => { calls += 1; return Buffer.from(`mp3:${text}`); } };
  const [a, b] = await Promise.all([sentenceAudio('Hello.', { make }), sentenceAudio('Hello.', { make })]);
  assert.equal(String(a), 'mp3:Hello.'); assert.equal(String(b), 'mp3:Hello.');
  assert.equal(String(await sentenceAudio('Hello.', { make })), 'mp3:Hello.');
  assert.equal(calls, 1);
  assert.equal(fs.readdirSync(dir).length, 1);
  delete process.env.AZURE_SPEECH_KEY; delete process.env.AZURE_SPEECH_REGION; delete process.env.TYPING_AUDIO_DIR;
});

test('each student plays only their own level; the teacher sees every level (2026-12-11)', () => {
  assert.deepEqual(levelsFor({ level: 'A1' }), ['A1']);
  assert.deepEqual(levelsFor({ level: 'A2' }), ['A2']);
  assert.deepEqual(levelsFor({ level: 'C2' }), []);
  assert.deepEqual(levelsFor({ level: '' }), []);
  assert.deepEqual(levelsFor({ staff: true }), ['A1', 'A2', 'B1', 'B2', 'C1']);
  const rows = Array.from({ length: 36 }, (_, i) => ({ level: 'A1', lesson: i + 1, doneAt: new Date(), best: 100 }));
  const a2 = levelSummary(rows, levelsFor({ level: 'A2' }));
  assert.deepEqual(a2.levels.map(l => l.level), ['A2']);
  assert.equal(a2.reached, null);
  assert.deepEqual(levelSummary(rows, ['A1']).levels.map(l => [l.level, l.ready, l.finished]), [['A1', true, true]]);
});

test('every level route of the game checks the student\'s own level', () => {
  const src = fs.readFileSync(new URL('../routes/typing.js', import.meta.url), 'utf8');
  const routes = src.match(/router\.(get|post|delete)\('\/(level|audio)\/[^']*'/g);
  // level, lesson, step and draft (saving half-way, 2026-12-17), finish, audio
  assert.equal(routes.length, 6);
  assert.equal((src.match(/levelOf\(acc, req\.params\.level\)/g) || []).length, 6);
});

test('lesson result (2026-12-21): 15 of 20 sentences without the answer revealed is 75%; checks and word reveals are free', async () => {
  const { lessonResult, runPct, sentenceCounts, WORD_REVEALS } = await import('../services/Typing.js');
  assert.equal(WORD_REVEALS, 10);
  const runs = Array.from({ length: 20 }, (_, i) => ({ firstTry: i % 2 === 0, hint: i < 4, words: i < 4 ? 2 : 0, shown: i >= 15 }));
  const r = lessonResult(runs, 20);
  assert.deepEqual([r.right, r.pct, r.words, r.shown], [15, 75, 8, 5]);
  assert.equal(sentenceCounts({ firstTry: false, hint: true, shown: false }), true);
  assert.equal(sentenceCounts({ firstTry: true, shown: true }), false);
  assert.equal(runPct({ pct: 75, firstTry: 3, total: 20 }), 75);
  assert.equal(runPct({ firstTry: 17, total: 20 }), 85, 'a run saved before the new rule keeps its old %');
  const [one] = lessonList('A1', [{ level: 'A1', lesson: 1, doneAt: new Date(), best: 75, pct: 75 }]);
  assert.equal(one.pct, 75);
});
