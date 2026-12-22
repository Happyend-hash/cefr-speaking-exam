/**
 * The admin panel's general % (Jamshid, 2026-12-22): "should show only the latest homework percentage, not the
 * overall percentage of all homework". planSummaries gives `latest` (the latest lesson's homework %) beside
 * `overall` (all homework, still used by the students' and parents' pages and the monthly ranking).
 */
import test from 'node:test';
import assert from 'node:assert/strict';
import { planSummaries, progress } from '../services/StudyPlan.js';

const student = (extra = {}) => ({ _id: 'x1', name: 'Test', level: 'A1', accountEmail: '', vocab: [], vocabTests: [], planMarks: [], planPassed: [], planTests: [], periods: [{ from: '2026-10', to: null, level: 'A1' }], updatedAt: new Date(), ...extra });

test('latest = the latest lesson homework %, overall = all homework', async () => {
  const st = student();
  const p = await progress(st, {});
  const L = p.homework.lesson;
  st.planMarks.push({ level: 'A1', section: 'writing', lesson: L, percent: 40, date: '2026-12-20' });
  st.planMarks.push({ level: 'A1', section: 'writing', lesson: 1, percent: 100, date: '2026-12-16' });   // an older homework
  st.updatedAt = new Date(Date.now() + 1000);
  const p2 = await progress(st, {});
  const sums = await planSummaries([st]);
  const sum = sums.get('x1');
  assert.ok(sum, 'the student is on the plan');
  assert.equal(sum.latest, p2.homework.pct, 'latest is the lesson homework %');
  assert.equal(sum.lesson, L);
  assert.equal(sum.overall, p2.overall, 'overall is still there for the ranking');
  assert.notEqual(sum.latest, sum.overall, 'the older 100% counts in overall only');
  assert.ok(sum.latest < sum.overall);
});

test('a student not on the plan gets no plan figure', async () => {
  const st = student({ _id: 'x2', level: 'B2', periods: [{ from: '2026-11', to: null, level: 'B2' }], studyPlan: false });
  const sums = await planSummaries([st]);
  assert.equal(sums.has('x2'), false, 'not on the plan: no plan figure at all');
});
