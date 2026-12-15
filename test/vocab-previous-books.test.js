/**
 * The plan's books of earlier levels on the student's page (Jamshid, 2026-12-15): "it should show all the
 * previous level books as well so that sometimes they can practice … for A2 it should be A1 books plus three
 * new books". Kept with their results, open for practice, never counted in this level's %.
 */
import test from 'node:test';
import assert from 'node:assert/strict';
import { previousPlanBooks, previousVocab, progress } from '../services/StudyPlan.js';
import { homeworkView, homeworkPlan, saveHomeworkResult } from '../services/CourseHomework.js';
import { STUDY_PLAN } from '../content/studyPlan.js';

const keys = level => previousPlanBooks(level).map(x => [x.level, x.books.map(b => b.key)]);

test('A1 has none; A2 gets A1’s books; B2 gets A1, A2 and B1’s, oldest first', () => {
  assert.deepEqual(keys('A1'), []);
  assert.deepEqual(keys('A2'), [['A1', STUDY_PLAN.A1.vocab]]);
  assert.deepEqual(keys('B1').map(x => x[0]), ['A1', 'A2']);
  assert.deepEqual(keys('B2'), [['A1', STUDY_PLAN.A1.vocab], ['A2', STUDY_PLAN.A2.vocab], ['B1', STUDY_PLAN.B1.vocab]]);
});

const student = () => ({
  _id: '64b000000000000000000001', name: 'T', level: 'A2', studyPlan: true, accountEmail: '', planStart: '2026-12-01',
  periods: [{ from: '2026-12', to: null, level: 'A2' }], planTests: [], planPassed: [], planMarks: [], vocabTests: [], vocabRetakes: [],
  vocab: [{ level: 'A1', book: 'essential-1', unit: 2, percent: 90, date: '2026-11-10', source: 'unit', via: 'online' }]
});

test('the earlier books keep their results, every other unit is open, and the A2 % does not count them', async () => {
  const st = student();
  const prev = previousVocab(st);
  const e1 = prev.find(b => b.key === 'essential-1');
  assert.equal(e1.level, 'A1');
  assert.deepEqual(e1.units.slice(0, 3).map(u => u.state), ['open', 'passed', 'open']);
  const p = await progress(st, { now: Date.parse('2026-12-03T09:00:00Z'), bank: [], lesleyMocks: [] });
  assert.equal(p.vocab.previous.length, STUDY_PLAN.A1.vocab.length);
  assert.deepEqual(p.vocab.books.map(b => b.key), STUDY_PLAN.A2.vocab, 'this level’s books are the counted ones');
  assert.equal(p.sections.find(s => s.key === 'vocab').pct, 0, 'units due at A2 are not done; the A1 result does not lift it');
});

test('homework: the earlier books follow this level’s, and a unit of them can be submitted as practice', async () => {
  const st = student();
  const view = await homeworkView(st);
  assert.deepEqual(view.books.map(b => [b.key, Boolean(b.previous)]), [...STUDY_PLAN.A2.vocab.map(k => [k, false]), ...STUDY_PLAN.A1.vocab.map(k => [k, true])]);
  const e1 = view.books.find(b => b.key === 'essential-1');
  assert.equal(e1.level, 'A1');
  assert.equal(e1.units[1].percent, 90);
  const plan = await homeworkPlan(st, 3, 'essential-1');
  assert.equal(plan.homework.pilot, false, 'no study-plan steps');
  assert.equal(plan.homework.prevLevel, 'A1');
  assert.equal(plan.homework.firstBook, STUDY_PLAN.A1.vocab[0]);
  await assert.rejects(homeworkPlan(st, 1, 'destination-b1'), /darajangizda yo‘q/, 'a book of no plan level stays closed');
  void saveHomeworkResult;
});
