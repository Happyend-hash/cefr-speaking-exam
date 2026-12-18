/**
 * Lesson homework (Jamshid, 2026-12-18): three lessons a week (plan days 0, 2, 4), each with its homework —
 * vocabulary 2 units (A1, A2, B1), grammar 1 unit, a passage, a video and an Eshit va yoz lesson — and the
 * teacher's main view shows only the result of the latest lesson's homework; work done ahead is left out.
 */
import test from 'node:test';
import assert from 'node:assert/strict';
import { recordUnitResult } from '../services/CourseVocab.js';
import { planBooks, progress, lessonDay, lessonsBy, lessonFor, vocabDueAt, vocabLessons, latestSet, mockDueDay } from '../services/StudyPlan.js';
import { mocksDue } from '../services/LesleyMocks.js';

const at = day => Date.parse(`${day}T09:00:00Z`);
const A2 = planBooks('A2');
const student = (extra = {}) => ({ name: 'Test', level: 'A2', vocab: [], vocabTests: [], planMarks: [], planPassed: [], planTests: [], periods: [{ from: '2026-11', to: null, level: 'A2' }], planStart: '2026-11-02', ...extra });
const online = (st, unit, percent, book = A2[0].key, date = '2026-11-03') => recordUnitResult(st, { unit, percent, date, via: 'online', book, firstBook: A2[0].key });

test('three lessons a week on plan days 0, 2 and 4', () => {
  assert.deepEqual([1, 2, 3, 4, 5, 6].map(lessonDay), [0, 2, 4, 7, 9, 11]);
  assert.deepEqual([0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map(lessonsBy), [1, 1, 2, 2, 3, 3, 3, 4, 4, 5]);
  assert.equal(lessonsBy(-1), 0);
  assert.deepEqual([0, 1, 2, 5, 6, 7].map(lessonFor), [1, 2, 2, 4, 4, 4], 'a homework due between lessons is checked at the next one');
  for (let k = 1; k < 40; k += 1) assert.equal(lessonsBy(lessonDay(k)), k);
});

test('vocabulary: 2 units a lesson at A1–B1, book after book; B2 keeps a book a month', () => {
  assert.deepEqual(vocabDueAt('A2', A2, '2026-11-02', 0), [2, 0, 0]);
  assert.deepEqual(vocabDueAt('A2', A2, '2026-11-02', 3), [4, 0, 0]);
  assert.deepEqual(vocabDueAt('A2', A2, '2026-11-02', 7 * 5), [30, 2, 0], 'lesson 16: unit 31–32 are the second book’s 1–2');
  const L = vocabLessons('A2', A2, '2026-11-02');
  assert.deepEqual(L.slice(0, 6), [1, 1, 2, 2, 3, 3]);
  const B2 = planBooks('B2');
  const b2 = vocabLessons('B2', B2, '2026-11-02');
  assert.equal(b2.length, B2[0].units.length);
  assert.ok(b2.every((n, i) => i === 0 || n >= b2[i - 1]), 'B2 units keep their order');
});

test('the main view shows only the latest lesson’s vocabulary units, not the units done ahead', async () => {
  const st = student();
  online(st, 1, 100); online(st, 2, 100);   // lesson 1
  online(st, 3, 90);                        // lesson 2: unit 4 not done
  online(st, 7, 100); online(st, 8, 100);   // done ahead (lesson 4)
  const p = await progress(st, { now: at('2026-11-05'), bank: [], lesleyMocks: [], typingRows: [] });   // plan day 3: lesson 2
  assert.equal(p.homework.lesson, 2);
  assert.equal(p.homework.parts.vocab.lesson, 2);
  assert.equal(p.homework.parts.vocab.pct, 45, '(90 + 0) / 2');
  assert.match(p.homework.parts.vocab.label, /Unit 3–4/);
  assert.equal(p.homework.parts.vocab.items.length, 2);
  // The all-homework average: units 1–4 set so far; 7 and 8 do not count.
  assert.equal(p.sections.find(s => s.key === 'vocab').pct, Math.round((100 + 100 + 90 + 0) / 4));
  // The next lesson shows the next lesson's units.
  const q = await progress(st, { now: at('2026-11-06'), bank: [], lesleyMocks: [], typingRows: [] });
  assert.equal(q.homework.lesson, 3);
  assert.match(q.homework.parts.vocab.label, /Unit 5–6/);
  assert.equal(q.homework.parts.vocab.pct, 0);
});

test('reading and the short video: the lesson’s passage and video only', async () => {
  const st = student();
  st.planTests.push({ level: 'A2', section: 'reading', item: 1, percent: 60, date: '2026-11-02', key: 'A2-ielts' });
  st.planTests.push({ level: 'A2', section: 'reading', item: 3, percent: 100, date: '2026-11-03', key: 'A2-ielts' });
  st.planTests.push({ level: 'A2', section: 'listening', item: 1, percent: 80, date: '2026-11-02' });
  const p = await progress(st, { now: at('2026-11-02'), bank: [], lesleyMocks: [], typingRows: [] });   // lesson 1
  assert.equal(p.homework.parts.reading.pct, 60);
  assert.match(p.homework.parts.reading.label, /^Passage 1/);
  assert.equal(p.homework.parts.video.pct, 80);
  const q = await progress(st, { now: at('2026-11-04'), bank: [], lesleyMocks: [], typingRows: [] });    // lesson 2: passage 2 not read (3 was done ahead)
  assert.equal(q.homework.parts.reading.pct, 0);
  assert.match(q.homework.parts.reading.label, /^Passage 2/);
});

test('the teacher’s boxes: Listen and Write, Writing and (no website speaking) Speaking hold this lesson’s mark', async () => {
  const st = student({ level: 'A1', periods: [{ from: '2026-11', to: null, level: 'A1' }] });
  st.planMarks.push({ _id: 'm1', level: 'A1', section: 'writing', date: '2026-11-04', percent: 70, lesson: 2 });
  st.planMarks.push({ _id: 'm0', level: 'A1', section: 'writing', date: '2026-11-02', percent: 40, lesson: 1 });
  st.planMarks.push({ _id: 'm2', level: 'A1', section: 'listening', date: '2026-11-01', percent: 20 });   // an older mark without a lesson
  const p = await progress(st, { now: at('2026-11-05'), bank: [], lesleyMocks: [], typingRows: [] });   // lesson 2
  assert.deepEqual({ ...p.homework.parts.writing }, { lesson: 2, box: true, pct: 70, id: 'm1' });
  assert.equal(p.homework.parts.listenwrite.pct, null, 'no Listen and Write mark for lesson 2 yet');
  assert.equal(p.homework.parts.speaking.box, true);
  assert.equal(p.sections.find(s => s.key === 'writing').pct, 55, 'the student view keeps the average of every mark');
  assert.ok(p.listeningParts.some(x => x.key === 'listenwrite' && x.pct === 20));
});

test('Lesley’s mocks: each is checked at the lesson on or after the day it becomes due', () => {
  for (const [total, days] of [[20, 90], [30, 90], [10, 60]]) {
    for (let n = 1; n <= total; n += 1) {
      const d = mockDueDay(n, total, days);
      assert.ok(mocksDue(total, d, days) >= n, `mock ${n} due by day ${d}`);
      if (d > 0) assert.ok(mocksDue(total, d - 1, days) < n, `mock ${n} not due before day ${d}`);
    }
  }
  assert.deepEqual(latestSet([{ lesson: 1 }, { lesson: 3 }, { lesson: 3 }, { lesson: 5 }], 4), { lesson: 3, items: [{ lesson: 3 }, { lesson: 3 }] });
  assert.equal(latestSet([{ lesson: 2 }], 1), null);
});
