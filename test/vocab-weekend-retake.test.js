/**
 * Weekend resubmission of vocabulary units (Jamshid, 2026-12-12): a unit that
 * already has a result can be submitted again on Saturday and Sunday (Tashkent),
 * once that weekend. The new score becomes the unit's result, higher or lower;
 * the earlier results stay as history.
 */
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { recordUnitResult, currentUnitPercent } from '../services/CourseVocab.js';
import { retakeWindow, retakeUsed, unitRetake, applyRetake } from '../services/CourseHomework.js';
import { dayOf } from '../services/ParentPortal.js';

const student = () => ({ level: 'B1', vocab: [], vocabTests: [], vocabRetakes: [] });
const WHERE = { book: 'bk', firstBook: 'bk' };
const done = (st, unit, percent, date = '2026-12-01') => recordUnitResult(st, { unit, percent, date, via: 'online', ...WHERE });
const homework = (unit, percent, week) => ({ kind: 'unit', retake: true, retakeWeek: week, unit, percent, level: 'B1', bookKey: 'bk', firstBook: 'bk' });

test('the window is Saturday and Sunday, and its week is that Saturday', () => {
  assert.deepEqual(retakeWindow('2026-12-12'), { open: true, week: '2026-12-12', from: '2026-12-12', to: '2026-12-13', next: '2026-12-19' });
  assert.deepEqual(retakeWindow('2026-12-13'), { open: true, week: '2026-12-12', from: '2026-12-12', to: '2026-12-13', next: '2026-12-19' }, 'Sunday belongs to the same weekend');
  for (const day of ['2026-12-14', '2026-12-16', '2026-12-18']) {
    const w = retakeWindow(day);
    assert.equal(w.open, false, day);
    assert.equal(w.next, '2026-12-19', `${day}: the next Saturday`);
  }
});

test('weekend days are Tashkent days, not UTC', () => {
  // Friday 19:30 UTC is already Saturday 00:30 in Tashkent; Sunday 19:30 UTC is Monday there.
  assert.equal(retakeWindow(dayOf(Date.parse('2026-12-11T19:30:00Z'))).open, true);
  assert.equal(retakeWindow(dayOf(Date.parse('2026-12-11T18:30:00Z'))).open, false);
  assert.equal(retakeWindow(dayOf(Date.parse('2026-12-13T19:30:00Z'))).open, false);
});

test('a done unit: closed on weekdays, open at the weekend, then used for that weekend', () => {
  const st = student();
  done(st, 1, 60);
  const cur = currentUnitPercent(st, { unit: 1, ...WHERE });
  assert.equal(unitRetake(st, { unit: 1, ...WHERE, current: cur }, '2026-12-10').state, 'closed');
  assert.match(unitRetake(st, { unit: 1, ...WHERE, current: cur }, '2026-12-10').reason, /shanba va yakshanba/);
  assert.equal(unitRetake(st, { unit: 1, ...WHERE, current: cur }, '2026-12-12').state, 'open');
  applyRetake(st, homework(1, 50, '2026-12-12'), '2026-12-12');
  assert.equal(unitRetake(st, { unit: 1, ...WHERE, current: 60 }, '2026-12-12').state, 'used', 'once that weekend');
  assert.equal(unitRetake(st, { unit: 1, ...WHERE, current: 60 }, '2026-12-13').state, 'used', 'Sunday too');
  assert.match(unitRetake(st, { unit: 1, ...WHERE, current: 60 }, '2026-12-13').reason, /19\.12\.2026/);
  assert.equal(unitRetake(st, { unit: 1, ...WHERE, current: 60 }, '2026-12-19').state, 'open', 'open again next Saturday');
});

test('once per unit: resubmitting one unit leaves the other units open', () => {
  const st = student();
  done(st, 1, 60); done(st, 2, 70);
  applyRetake(st, homework(1, 90, '2026-12-12'), '2026-12-12');
  assert.equal(retakeUsed(st, { unit: 1, ...WHERE, week: '2026-12-12' }), true);
  assert.equal(retakeUsed(st, { unit: 2, ...WHERE, week: '2026-12-12' }), false);
  assert.equal(unitRetake(st, { unit: 2, ...WHERE, current: 70 }, '2026-12-13').state, 'open');
});

test('the new score becomes the result, higher or lower; the earlier ones stay as history (2026-12-12)', () => {
  const st = student();
  done(st, 1, 60); done(st, 2, 60);
  const up = applyRetake(st, homework(1, 85, '2026-12-12'), '2026-12-12');
  assert.deepEqual(up, { retake: true, raised: true, kept: 85, before: 60 });
  assert.equal(currentUnitPercent(st, { unit: 1, ...WHERE }), 85);
  const down = applyRetake(st, homework(2, 40, '2026-12-12'), '2026-12-12');
  assert.deepEqual(down, { retake: true, raised: false, kept: 40, before: 60 });
  assert.equal(currentUnitPercent(st, { unit: 2, ...WHERE }), 40, 'a lower score is recorded too: they may have forgotten the words');
  assert.deepEqual(st.vocab.filter(r => r.unit === 2).map(r => r.percent), [60, 40], 'the earlier score is kept in the history');
  assert.equal(st.vocabRetakes.length, 2, 'both resubmissions are kept');
  assert.deepEqual(st.vocabRetakes.map(r => [r.unit, r.percent, r.before, r.raised, r.week]), [[1, 85, 60, true, '2026-12-12'], [2, 40, 60, false, '2026-12-12']]);
});

test('a second save for the same weekend (two tabs) is refused', () => {
  const st = student();
  done(st, 1, 60);
  applyRetake(st, homework(1, 70, '2026-12-12'), '2026-12-12');
  assert.throws(() => applyRetake(st, homework(1, 95, '2026-12-12'), '2026-12-13'), /shu hafta/);
  assert.equal(currentUnitPercent(st, { unit: 1, ...WHERE }), 70, 'the first resubmission stands');
});

test('a test started on Sunday and finished after midnight still counts for that weekend', () => {
  const st = student();
  done(st, 1, 50);
  applyRetake(st, homework(1, 80, '2026-12-12'), '2026-12-14');
  assert.equal(currentUnitPercent(st, { unit: 1, ...WHERE }), 80);
  assert.equal(retakeUsed(st, { unit: 1, ...WHERE, week: '2026-12-12' }), true);
});

test('nothing to resubmit: no result yet, or 100%', () => {
  const st = student();
  assert.equal(unitRetake(st, { unit: 1, ...WHERE, current: null }, '2026-12-12').state, 'none');
  assert.equal(unitRetake(st, { unit: 1, ...WHERE, current: 100 }, '2026-12-12').state, 'full');
});

test('another book does not share the weekend chance; the same book does at any level (results go up with the student)', () => {
  const st = student();
  st.vocabRetakes.push({ level: 'B1', book: 'other', unit: 1, date: '2026-12-12', week: '2026-12-12', percent: 50, before: 40, raised: true });
  assert.equal(retakeUsed(st, { unit: 1, ...WHERE, week: '2026-12-12' }), false);
  st.vocabRetakes.push({ level: 'A2', book: 'bk', unit: 1, date: '2026-12-12', week: '2026-12-12', percent: 50, before: 40, raised: true });
  assert.equal(retakeUsed(st, { unit: 1, ...WHERE, week: '2026-12-12' }), true, 'the same book taken at A2 is the same unit after moving up');
});

test('the student screen offers the resubmission and shows the weekend rule', () => {
  const src = fs.readFileSync(new URL('../public/app.js', import.meta.url), 'utf8');
  assert.ok(src.includes("u.retake === 'open' ? retakeRow(u)"), 'a done unit is offered again at the weekend');
  assert.ok(src.includes('GM_UZ.vrHwRetakeOpen(') && src.includes('GM_UZ.vrHwRetakeClosed('), 'the banner says when the window is open');
  assert.ok(src.includes('vrHwRetakeUsed'), 'a unit used this weekend says so');
  assert.ok(!src.includes('Faqat yaxshiroq natija yoziladi'), 'the screen does not promise that only a better score counts');
  assert.ok(!src.includes("qayta topshirib bo'lmaydi."), 'no text says units can never be resubmitted');
  const model = fs.readFileSync(new URL('../models/CourseStudent.js', import.meta.url), 'utf8');
  assert.ok(model.includes('vocabRetakes: [vocabRetakeSchema]'), 'resubmissions are stored on the student');
});
