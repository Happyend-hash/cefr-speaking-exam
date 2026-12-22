/**
 * Pausing a group's homework for holidays (2026-12-17) and Eshit va yoz lessons saved half-way.
 */
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { pausedDays, planClock, openPause, typingItems } from '../services/StudyPlan.js';

const student = { level: 'B2', planStart: '2026-12-01', periods: [] };

test('no pause: the plan day is the days since the start', () => {
  const c = planClock(student, '2026-12-11', []);
  assert.equal(c.day, 10);
  assert.equal(c.planToday, '2026-12-11');
  assert.equal(c.paused, null);
});

test('a pause going on stops the clock at the day before it began', () => {
  const pauses = [{ level: 'B2', from: '2026-12-08', to: null }];
  const c = planClock(student, '2026-12-11', pauses);
  assert.equal(c.day, 6);                       // 1–7 December counted; 8–11 paused
  assert.equal(c.planToday, '2026-12-07');
  assert.deepEqual(c.paused, pauses[0]);
  // the next day changes nothing while it is paused
  assert.equal(planClock(student, '2026-12-14', pauses).day, 6);
});

test('after it is turned back on, the plan carries on where it stopped', () => {
  const pauses = [{ level: 'B2', from: '2026-12-08', to: '2026-12-12' }];   // 8–11 paused, back on the 12th
  assert.equal(planClock(student, '2026-12-12', pauses).day, 7);
  assert.equal(planClock(student, '2026-12-15', pauses).day, 10);
  assert.equal(planClock(student, '2026-12-15', pauses).paused, null);
});

test('only the group\u2019s own pauses count, and pauses before the start do not', () => {
  assert.equal(pausedDays([{ level: 'A1', from: '2026-12-02', to: null }], 'B2', '2026-12-01', '2026-12-11'), 0);
  assert.equal(pausedDays([{ level: 'B2', from: '2026-11-20', to: '2026-11-25' }], 'B2', '2026-12-01', '2026-12-11'), 0);
  // a pause that began before the start and goes on: none of the student's days count yet
  assert.equal(pausedDays([{ level: 'B2', from: '2026-11-28', to: null }], 'B2', '2026-12-01', '2026-12-05'), 4);
  assert.equal(openPause([{ level: 'B2', from: '2026-12-08', to: '2026-12-09' }], 'B2'), null);
});

test('an Eshit va yoz lesson left half-way counts what is done and says how far it got', () => {
  // 2026-12-21: a sentence counts unless its answer was revealed (a wrong first check or a word reveal is free).
  const draft = Array.from({ length: 10 }, (_, i) => ({ firstTry: i < 5, hint: i === 6, shown: i >= 8, words: i === 6 ? 2 : 0 }));
  const [first] = typingItems('A1', [{ level: 'A1', lesson: 1, draft, doneAt: null, plays: 0 }]);
  assert.equal(first.done, false);
  assert.equal(first.saved, 10);
  assert.equal(first.pct, Math.round((8 / first.total) * 100));
  const [fresh] = typingItems('A1', []);
  assert.equal(fresh.pct, null);
  assert.equal(fresh.saved, 0);
});

test('a group\u2019s week: what becomes due each day, nothing while it is paused', async () => {
  const { weekSchedule } = await import('../services/StudyPlan.js');
  const w = await weekSchedule('A1', { start: '2026-12-15', today: '2026-12-15', pauses: [], days: 3 });
  assert.equal(w.days.length, 3);
  assert.equal(w.days[0].date, '2026-12-15');
  assert.ok(w.days[0].items.some(i => i.section === 'vocab'), 'the first units are due on day 1');
  const p = await weekSchedule('A1', { start: '2026-12-15', today: '2026-12-20', pauses: [{ level: 'A1', from: '2026-12-18', to: null }], days: 2 });
  assert.deepEqual(p.paused, { from: '2026-12-18' });
  assert.equal(p.days[0].date, null);
  assert.equal(p.days[0].day, 3);                   // 15–17 December counted, then paused
});

test('mapLimit runs at most N at a time and keeps the order (2026-12-22: the admin lists work students out in parallel)', async () => {
  const { mapLimit } = await import('../services/StudyPlan.js');
  let live = 0, peak = 0;
  const out = await mapLimit([5, 1, 4, 2, 3, 0, 6, 7, 8, 9], 3, async x => {
    live += 1; peak = Math.max(peak, live);
    await new Promise(r => setTimeout(r, x));
    live -= 1;
    return x * 10;
  });
  assert.deepEqual(out, [50, 10, 40, 20, 30, 0, 60, 70, 80, 90]);
  assert.equal(peak, 3);
  assert.deepEqual(await mapLimit([], 8, async x => x), []);
});
