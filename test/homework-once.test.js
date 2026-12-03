/**
 * Uyga vazifa, one submission (2026-12-01): a unit is submitted once; the
 * whole-book test (open any time since 2026-12-03) is once a week, fills empty units and only raises done ones;
 * Xatolarim no longer raises homework results.
 */
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { recordUnitResult, recordGeneralTest, currentUnitPercent } from '../services/CourseVocab.js';
import { bookStatus, GENERAL_EVERY_DAYS } from '../services/CourseHomework.js';

const BOOK = { key: 'bk', title: 'Book', units: [{ n: 1 }, { n: 2 }, { n: 3 }] };
const student = () => ({ level: 'B1', vocab: [], vocabTests: [] });

test('everyone: the whole-book test opens only when every unit has a result', () => {
  const st = student();
  recordUnitResult(st, { unit: 1, percent: 80, date: '2026-12-01', via: 'online', book: 'bk', firstBook: 'bk' });
  recordUnitResult(st, { unit: 2, percent: 60, date: '2026-12-01', via: 'online', book: 'bk', firstBook: 'bk' });
  assert.equal(bookStatus(st, BOOK, 'bk', '2026-12-01').generalOpen, false);
  recordUnitResult(st, { unit: 3, percent: 40, date: '2026-12-02', via: 'online', book: 'bk', firstBook: 'bk' });
  assert.equal(bookStatus(st, BOOK, 'bk', '2026-12-02').generalOpen, true);
});

test('test account only: the whole-book test is open before all units are done, and fills the empty ones (2026-12-03)', () => {
  const st = student();
  recordUnitResult(st, { unit: 1, percent: 80, date: '2026-12-01', via: 'online', book: 'bk', firstBook: 'bk' });
  let s = bookStatus(st, BOOK, 'bk', '2026-12-01', { anytime: true });
  assert.deepEqual(s.missing, [2, 3]);
  assert.equal(s.generalOpen, true);
  assert.equal(bookStatus(st, BOOK, 'bk', '2026-12-01').generalOpen, false, 'not for everyone else');
  recordGeneralTest(st, { date: '2026-12-02', perUnit: { 1: 70, 2: 90, 3: 55 }, via: 'online', book: 'bk', firstBook: 'bk', onlyRaise: true });
  assert.equal(currentUnitPercent(st, { unit: 1, book: 'bk', firstBook: 'bk' }), 80, 'a done unit only rises');
  assert.equal(currentUnitPercent(st, { unit: 2, book: 'bk', firstBook: 'bk' }), 90, 'an empty unit is filled');
  assert.equal(currentUnitPercent(st, { unit: 3, book: 'bk', firstBook: 'bk' }), 55);
  s = bookStatus(st, BOOK, 'bk', '2026-12-03', { anytime: true });
  assert.deepEqual(s.missing, []);
  assert.equal(s.generalOpen, false, 'still once a week');
});

test('the whole-book test only raises units, and opens again after a week', () => {
  const st = student();
  for (const [u, p] of [[1, 80], [2, 60], [3, 40]]) recordUnitResult(st, { unit: u, percent: p, date: '2026-12-01', via: 'online', book: 'bk', firstBook: 'bk' });
  recordGeneralTest(st, { date: '2026-12-03', perUnit: { 1: 70, 2: 90, 3: 40 }, via: 'online', book: 'bk', firstBook: 'bk', onlyRaise: true });
  assert.equal(currentUnitPercent(st, { unit: 1, book: 'bk', firstBook: 'bk' }), 80, 'a lower result does not replace');
  assert.equal(currentUnitPercent(st, { unit: 2, book: 'bk', firstBook: 'bk' }), 90, 'a better result does');
  assert.equal(currentUnitPercent(st, { unit: 3, book: 'bk', firstBook: 'bk' }), 40, 'an equal result changes nothing');
  assert.equal(st.vocabTests.length, 1, 'the test itself is still recorded');
  let s = bookStatus(st, BOOK, 'bk', '2026-12-09');
  assert.equal(s.generalOpen, false);
  assert.equal(s.generalNextDay, '2026-12-10');
  s = bookStatus(st, BOOK, 'bk', `2026-12-${String(3 + GENERAL_EVERY_DAYS).padStart(2, '0')}`);
  assert.equal(s.generalOpen, true);
});

test('a teacher-typed general test does not start the weekly wait', () => {
  const st = student();
  for (const u of [1, 2, 3]) recordUnitResult(st, { unit: u, percent: 50, date: '2026-12-01', via: 'online', book: 'bk', firstBook: 'bk' });
  recordGeneralTest(st, { date: '2026-12-02', perUnit: { 1: 60 }, via: 'teacher', book: 'bk', firstBook: 'bk' });
  assert.equal(bookStatus(st, BOOK, 'bk', '2026-12-02').generalOpen, true);
});

test('learning a word in Xatolarim no longer raises homework results', () => {
  const src = fs.readFileSync(new URL('../services/GameRooms.js', import.meta.url), 'utf8');
  assert.ok(!src.includes('raiseHomeworkForLearntWord'));
});
