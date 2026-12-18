/**
 * Kurs design C (2026-12-18): the student's own week, Monday to Sunday, each day with the plan work that
 * becomes due on it and whether it is done. A missed item keeps its action so it can be done later.
 */
import test from 'node:test';
import assert from 'node:assert/strict';
import { recordUnitResult } from '../services/CourseVocab.js';
import { planBooks, progress, courseWeek } from '../services/StudyPlan.js';

const at = day => Date.parse(`${day}T09:00:00Z`);
const A2 = planBooks('A2');
const student = (extra = {}) => ({ name: 'Test', level: 'A2', vocab: [], vocabTests: [], planMarks: [], planPassed: [], planTests: [], periods: [{ from: '2026-11', to: null, level: 'A2' }], planStart: '2026-11-02', ...extra });

test('the week runs Monday to Sunday, with today marked and lesson days holding the vocabulary units', async () => {
  const st = student();
  const now = at('2026-11-11');   // a Wednesday, plan day 9
  const p = await progress(st, { now, pauses: [] });
  const w = await courseWeek(st, p, { now, pauses: [] });
  assert.equal(w.from, '2026-11-09');
  assert.equal(w.to, '2026-11-15');
  assert.equal(w.today, 2);
  assert.deepEqual(w.days.map(d => d.today), [false, false, true, false, false, false, false]);
  assert.deepEqual(w.days.map(d => d.past), [true, true, false, false, false, false, false]);
  const vocabOn = w.days.map(d => d.items.filter(i => i.section === 'vocab').length);
  assert.ok(vocabOn[0] > 0 && vocabOn[2] > 0 && vocabOn[4] > 0, 'units come on Monday, Wednesday and Friday');
  assert.equal(vocabOn[1] + vocabOn[3] + vocabOn[5] + vocabOn[6], 0);
  assert.ok(w.days[0].items.every(i => i.done === false && i.action), 'nothing done yet, each item can be opened');
});

test('a unit done after its day shows as done on the day it was due', async () => {
  const st = student();
  const now = at('2026-11-11');
  const p0 = await progress(st, { now, pauses: [] });
  const monday = (await courseWeek(st, p0, { now, pauses: [] })).days[0].items.find(i => i.section === 'vocab');
  recordUnitResult(st, { unit: monday.action.unit, percent: 90, date: '2026-11-11', via: 'online', book: monday.action.book, firstBook: A2[0].key });
  const p = await progress(st, { now, pauses: [] });
  const again = (await courseWeek(st, p, { now, pauses: [] })).days[0].items.find(i => i.section === 'vocab' && i.action.unit === monday.action.unit);
  assert.equal(again.done, true);
});
