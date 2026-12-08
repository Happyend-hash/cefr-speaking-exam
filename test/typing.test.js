/** "Eshit va yoz" (Listen & Type, 2026-12-08): content, checking, points, progress and the kept voice files. */
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { typingLevel, markTyped, typingWord, sentencePoints, lessonList, levelSummary } from '../services/Typing.js';

test('A1 has 36 lessons of 20 sentences, every word in exactly one chunk, no sentence twice', () => {
  const a1 = typingLevel('A1');
  assert.equal(a1.lessons.length, 36);
  const seen = new Set();
  for (const l of a1.lessons) {
    assert.equal(l.sentences.length, 20, `lesson ${l.n}`);
    for (const s of l.sentences) {
      assert.ok(!seen.has(s.text.toLowerCase()), s.text); seen.add(s.text.toLowerCase());
      let next = 0;
      for (const c of s.chunks) { assert.equal(c.from, next, s.text); assert.ok(c.to >= c.from); next = c.to + 1; }
      assert.equal(next, s.words.length, s.text);
      for (const w of s.words) assert.ok(w.w && w.pos, s.text);
    }
  }
  assert.equal(seen.size, 720);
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
