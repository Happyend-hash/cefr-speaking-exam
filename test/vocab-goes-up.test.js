/**
 * Vocabulary results go up with the student (Jamshid, 2026-12-13): "when student go up the level
 * their vocabulary book results should go up along with the person, A1 3 books, A2 6, B1 9, B2 12".
 * A result belongs to its book at every level; old results without a book belong to the first book
 * of the level they were taken at. A level may list up to 20 books (was 8).
 */
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { recordUnitResult, currentUnitPercent, ofBook } from '../services/CourseVocab.js';
import { vocabSummary, MAX_LEVEL_BOOKS } from '../services/ParentPortal.js';
import { bookStatus } from '../services/CourseHomework.js';

const book = (key, n) => ({ key, title: key, units: Array.from({ length: n }, (_, i) => ({ n: i + 1, id: `${key}-${i + 1}`, title: `Unit ${i + 1}`, words: 20 })) });
const A1 = [book('gw1', 4), book('gw2', 4), book('es1', 4)];
const A2 = [...A1, book('es2', 4), book('mv1', 4), book('mv2', 4)];

test('A1 results show at A2 when A2 lists the same books; new books start empty', () => {
  const st = { level: 'A1', vocab: [], vocabTests: [] };
  recordUnitResult(st, { unit: 1, percent: 90, date: '2026-11-02', via: 'online', book: 'gw1', firstBook: 'gw1' });
  recordUnitResult(st, { unit: 2, percent: 70, date: '2026-11-03', via: 'online', book: 'gw2', firstBook: 'gw1' });
  st.vocab.push({ level: 'A1', unit: 3, percent: 60, date: '2026-10-01', source: 'unit', via: 'teacher' });   // old, no book: A1's first book
  st.level = 'A2';
  const v = vocabSummary(st, 0, 'A2', A2);
  assert.equal(v.tracks.length, 6);
  assert.deepEqual(v.tracks[0].list.map(u => u.percent), [90, null, null, null], 'the old result without a book stays at A1 until it is named');
  assert.deepEqual(v.tracks[1].list.map(u => u.percent), [null, 70, null, null]);
  assert.equal(v.tracks[3].list.filter(u => u.percent !== null).length, 0, 'A2’s own books start empty');
  assert.equal(currentUnitPercent(st, { unit: 1, book: 'gw1', firstBook: 'gw1' }), 90, 'a unit done at A1 counts as done at A2 (no second first submission)');
  // once the old result is named (tagUntaggedResults), it goes up too
  st.vocab[2].book = 'gw1';
  assert.equal(vocabSummary(st, 0, 'A2', A2).tracks[0].list[2].percent, 60);
  // and A1 still shows everything
  assert.equal(vocabSummary(st, 0, 'A1', A1).overall.done, 3);
});

test('a book’s whole-book test counts at every level (once a week)', () => {
  const st = { level: 'A2', vocab: [], vocabTests: [{ level: 'A1', book: 'gw1', date: '2026-12-10', via: 'online', percent: 80 }] };
  assert.equal(bookStatus(st, A1[0], 'gw1', '2026-12-12').generalOpen, false, 'taken 2 days ago at A1');
  assert.equal(bookStatus(st, A2[3], 'gw1', '2026-12-12').generalOpen, true, 'another book is free');
});

test('which book a result belongs to', () => {
  assert.equal(ofBook({ level: 'A1', book: 'gw1' }, 'B1', 'gw1', 'mv3'), true);
  assert.equal(ofBook({ level: 'A1', book: 'gw1' }, 'A1', 'gw2', 'gw1'), false);
  assert.equal(ofBook({ level: 'A1' }, 'A1', 'gw1', 'gw1'), true);
  assert.equal(ofBook({ level: 'A1' }, 'A2', 'gw1', 'gw1'), false, 'an old result without a book only at its own level');
});

test('up to 20 books a level; the panel can copy the level below’s books', () => {
  assert.equal(MAX_LEVEL_BOOKS, 20);
  const admin = fs.readFileSync(new URL('../public/admin.js', import.meta.url), 'utf8');
  assert.match(admin, /chosen\.length < 20/);
  assert.match(admin, /data-cs-bookprev/);
  const server = fs.readFileSync(new URL('../server.js', import.meta.url), 'utf8');
  assert.match(server, /tagUntaggedResults\(\)/);
});
