/**
 * Word games (2026-12-14): the engine every game uses (services/WordGames.js) and the crossword
 * builder of the page (public/word-games.js).
 */
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'fs';
import vm from 'vm';
import {
  speakable, isSingle, wordsOf, wordById, NEEDS, nextBox, pickWords, xpFor, levelOf, nextStreak, dailyWord, cleanExample, unitExamples, addDays
} from '../services/WordGames.js';
import { VOCAB_PACKS } from '../content/vocabPacks.js';
import { STUDY_PLAN } from '../content/studyPlan.js';

test('what the American voice reads and the student types', () => {
  assert.equal(speakable('get in(to)'), 'get in');
  assert.equal(speakable('in the middle (of)'), 'in the middle');
  assert.equal(speakable('on/off duty'), 'on duty');
  assert.equal(speakable('by air/sea/bus/car/etc'), 'by air');
  assert.equal(speakable('by e- mail/phone/letter'), 'by e-mail');
  assert.equal(speakable('beat'), 'beat');
  assert.equal(isSingle('beat'), true);
  assert.equal(isSingle('board game'), false);
  assert.equal(isSingle('go'), false);
});

test('every book works: words carry ids, and each plan book has enough words for every game', () => {
  for (const pack of VOCAB_PACKS) {
    const all = wordsOf(pack.key);
    assert.ok(all.length > 10, pack.key);
    const w = all[3];
    assert.deepEqual(wordById(w.id).word, w.word);
  }
  const planBooks = new Set(Object.values(STUDY_PLAN).flatMap(p => p.vocab));
  for (const key of planBooks) {
    for (const need of ['any', 'single', 'speak']) assert.ok(wordsOf(key).filter(NEEDS[need]).length >= 8, `${key} ${need}`);
  }
  assert.ok(wordsOf('grammarway-1', ['1']).every(w => w.unit === '1'));
});

test('Leitner boxes: right moves up (1, 3, 7, 14, 30 days), wrong goes back to box 1 today', () => {
  const day = '2026-12-14';
  assert.deepEqual(nextBox(null, true, day), { box: 1, due: '2026-12-15' });
  assert.deepEqual(nextBox({ box: 1 }, true, day), { box: 2, due: '2026-12-17' });
  assert.deepEqual(nextBox({ box: 4 }, true, day), { box: 5, due: addDays(day, 30) });
  assert.deepEqual(nextBox({ box: 5 }, true, day), { box: 5, due: addDays(day, 30) });
  assert.deepEqual(nextBox({ box: 4 }, false, day), { box: 1, due: day });
});

test('a game gets due words first, then new ones, then the rest', () => {
  const pool = wordsOf('grammarway-1', ['1']).slice(0, 10);
  const today = '2026-12-14';
  const memory = new Map([
    [pool[0].id, { box: 3, due: '2026-12-10' }],
    [pool[1].id, { box: 1, due: '2026-12-14' }],
    [pool[2].id, { box: 5, due: '2027-01-30' }]
  ]);
  const picked = pickWords(pool, memory, 4, today, () => 0.5);
  const ids = new Set(picked.map(w => w.id));
  assert.ok(ids.has(pool[0].id) && ids.has(pool[1].id), 'both due words');
  assert.ok(!ids.has(pool[2].id), 'a word not due waits while there are new ones');
  assert.equal(picked.find(w => w.id === pool[0].id).box, 3);
});

test('XP, levels and the daily streak', () => {
  assert.equal(xpFor([{ correct: true }, { correct: false }]), 12);
  assert.equal(xpFor(Array(5).fill({ correct: true })), 70, 'a perfect game: +20');
  assert.deepEqual(levelOf(0), { level: 1, from: 0, to: 100 });
  assert.deepEqual(levelOf(100), { level: 2, from: 100, to: 300 });
  assert.equal(levelOf(650).level, 4);
  assert.deepEqual(nextStreak({ lastDay: '2026-12-13', streak: 4, days: 9 }, '2026-12-14'), { streak: 5, days: 10, lastDay: '2026-12-14' });
  assert.equal(nextStreak({ lastDay: '2026-12-11', streak: 4, days: 9 }, '2026-12-14').streak, 1, 'a missed day starts again');
  assert.equal(nextStreak({ lastDay: '2026-12-14', streak: 4, days: 9 }, '2026-12-14').streak, 4, 'twice a day counts once');
});

test('the daily word is the same all day, one word of 4–7 letters', () => {
  const a = dailyWord('essential-1', '2026-12-14');
  assert.deepEqual(dailyWord('essential-1', '2026-12-14'), a);
  assert.match(a.word, /^[a-z]{4,7}$/i);
});

test('example sentences: kept only with the word marked; made once per unit', async () => {
  assert.equal(cleanExample('I [[beat]] my brother at chess.', 'beat'), 'I [[beat]] my brother at chess.');
  assert.equal(cleanExample('I won at chess.', 'beat'), null);
  assert.equal(cleanExample('She [[went]] home.', 'board game'), null);
  const items = await unitExamples('grammarway-1', '1', { make: async p => {
    assert.match(p.user, /Words:/);
    return JSON.stringify({ items: [{ i: 0, sentence: `This is a [[${wordsOf('grammarway-1', ['1'])[0].word}]].` }, { i: 1, sentence: 'No mark here.' }] });
  } });
  assert.equal(items.length, 1);
});

test('the page builds a crossword whose crossing letters agree', () => {
  const src = fs.readFileSync(new URL('../public/word-games.js', import.meta.url), 'utf8');
  const window = {};
  vm.runInNewContext(src, { window, document: { addEventListener() {} }, localStorage: { getItem: () => null, setItem() {} }, console });
  const { makeCrossword, close, norm } = window.WordGames._test;
  const words = ['teacher', 'apple', 'tiger', 'river', 'eagle', 'cat'].map((w, i) => ({ id: String(i), word: w }));
  const cw = makeCrossword(words);
  assert.ok(cw.words.length >= 4);
  const cells = new Map();
  for (const p of cw.words) for (let i = 0; i < p.t.length; i += 1) {
    const k = `${p.r + p.dr * i},${p.c + p.dc * i}`;
    if (cells.has(k)) assert.equal(cells.get(k), p.t[i], 'crossing letters agree');
    cells.set(k, p.t[i]);
  }
  assert.ok(cw.words.every(p => p.num >= 1));
  assert.equal(norm('Look-After!'), 'look after');
  assert.equal(close('the teacher', 'teacher'), true);
  assert.equal(close('teecher', 'teacher'), true);
  assert.equal(close('banana', 'teacher'), false);
});

test('the word games are wired: route, page script, screen; open to every student', () => {
  const server = fs.readFileSync(new URL('../server.js', import.meta.url), 'utf8');
  assert.match(server, /\/api\/word-games', authenticate/);
  const html = fs.readFileSync(new URL('../public/index.html', import.meta.url), 'utf8');
  assert.match(html, /word-games\.js/);
  const app = fs.readFileSync(new URL('../public/app.js', import.meta.url), 'utf8');
  assert.match(app, /'word-games': wordGamesScreen/);
  const route = fs.readFileSync(new URL('../routes/wordGames.js', import.meta.url), 'utf8');
  // 2026-12-17: every student; a course student's level, anyone else's chosen level.
  assert.doesNotMatch(route, /isTestProfile|hali sinovda/);
  assert.match(route, /LEVELS\.includes\(asked\)/);
  assert.match(route, /course: Boolean\(student\)/);
  // Entry points: the homework page (Lug'at and each book) and Klub → O'yinlar.
  assert.match(app, /const wgOk = \(\) => Boolean\(state\.user\)/);
  assert.match(app, /wgBookLink\(b\.key\)/);
  assert.match(app, /\$\{wordCard\}/);
  const games = fs.readFileSync(new URL('../public/word-games.js', import.meta.url), 'utf8');
  assert.match(games, /data-level=/);
  assert.match(games, /mount\(el, \{ api, token, book = null \}\)/);
});
