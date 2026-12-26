/**
 * Holiday homework (Jamshid, 2026-12-26: "Let me put deadline and the set of homework for this deadline. And undone
 * homework should go to those students as reminder to their phone"): what a student sees as done, the items that
 * open for the holiday, who follows a set, and when the reminders go with what words.
 */
import test from 'node:test';
import assert from 'node:assert/strict';
import { recordUnitResult } from '../services/CourseVocab.js';
import { planBooks, progress, storiesOf, storyBookOf, previousPlanBooks } from '../services/StudyPlan.js';
import { setsFor, openKeys, holidayUnlock, showing, running } from '../services/HolidaySets.js';
import { setView, holidayView } from '../services/HolidayHomework.js';
import { slotFor, reminderText, dateUz, remindersOn, MOTIVATION, LAST_DAY } from '../services/HolidayReminders.js';

const A2 = planBooks('A2');
const book = A2[0].key;
// 09:00 Tashkent = 04:00 UTC.
const at = (day, hour = 9) => Date.parse(`${day}T${String(hour - 5).padStart(2, '0')}:00:00Z`);
const student = (extra = {}) => ({ name: 'Test', level: 'A2', vocab: [], vocabTests: [], planMarks: [], planPassed: [], planTests: [], periods: [{ from: '2026-11', to: null, level: 'A2' }], planStart: '2026-11-02', ...extra });
const set = (extra = {}) => ({
  _id: 'h1', level: 'A2', title: 'Ta’til vazifasi', from: '2026-12-26', deadline: '2027-01-05', live: true, remind: true, sentSlots: [],
  items: [{ section: 'vocab', key: `${book}:1`, label: 'Book · Unit 1' }, { section: 'vocab', key: `${book}:2`, label: 'Book · Unit 2' }, { section: 'reading', key: '9', label: 'Passage 9' }],
  tasks: ['Translate & Write, 1–20'], ...extra
});
const run = (st, day, sets) => progress(st, { now: at(day), bank: [], lesleyMocks: [], typingRows: [], pauses: [], assign: null, holiday: sets });

test('a submitted unit is done, the rest are not; book tasks are only shown', async () => {
  const st = student();
  recordUnitResult(st, { unit: 1, percent: 72, date: '2026-12-26', via: 'online', book, firstBook: book });
  const s = set();
  const p = await run(st, '2026-12-27', [s]);
  const v = setView(s, p, { now: at('2026-12-27') });
  assert.equal(v.total, 3);
  assert.equal(v.done, 1);
  assert.deepEqual(v.items.map(x => x.done), [true, false, false]);
  assert.equal(v.items[0].pct, 72);
  assert.deepEqual(v.items[1].action, { type: 'vocab-unit', book, unit: 2 });
  assert.equal(v.items[0].action, null, 'nothing to open for a done unit');
  assert.deepEqual(v.tasks, ['Translate & Write, 1–20']);
  assert.equal(v.daysLeft, 9);
  assert.equal(v.over, false);
});

test('a passage in the holiday set is open though the ones before it are not passed', async () => {
  const stories = storiesOf('A2');
  assert.ok(stories.length >= 9);
  const st = student();
  const p = await run(st, '2026-12-27', [set()]);
  assert.equal(p.reading.stories.find(r => r.n === 9).state, 'open');
  const q = await run(st, '2026-12-27', []);
  assert.equal(q.reading.stories.find(r => r.n === 9).state, 'locked', 'without the set it waits as before');
  // Passing it makes it done in the set.
  st.planTests.push({ level: 'A2', section: 'reading', item: 9, percent: 90, date: '2026-12-27', key: storyBookOf('A2') });
  const r = await run(st, '2026-12-27', [set()]);
  const v = setView(set(), r, { now: at('2026-12-27') });
  assert.equal(r.reading.stories.find(x => x.n === 9).passed, true);
  assert.equal(v.items.find(x => x.section === 'reading').done, true);
  assert.equal(v.done, 1);
});

test('holidayUnlock opens only locked items of the set', () => {
  const open = openKeys([set()]);
  const items = [{ n: 8, state: 'locked' }, { n: 9, state: 'locked' }, { n: 10, state: 'passed' }];
  assert.deepEqual(holidayUnlock(items, 'reading', open).map(x => x.state), ['locked', 'open', 'passed']);
  assert.equal(holidayUnlock(items, 'reading', new Set()), items);
});

test('who follows a set: the group, and a set that is not live only the test profile', async () => {
  const live = set(), test1 = set({ _id: 'h2', live: false }), other = set({ _id: 'h3', level: 'B1' }), later = set({ _id: 'h4', from: '2027-01-10', deadline: '2027-01-20' });
  const all = [live, test1, other, later];
  const now = at('2026-12-28');
  assert.deepEqual((await setsFor(student(), { now, sets: all, isTest: async () => false })).map(s => s._id), ['h1']);
  assert.deepEqual((await setsFor(student(), { now, sets: all, isTest: async () => true })).map(s => s._id), ['h1', 'h2']);
  // Shown three days after the deadline, then gone; reminders only up to the deadline.
  assert.equal(showing(live, '2027-01-08'), true);
  assert.equal(showing(live, '2027-01-09'), false);
  assert.equal(running(live, '2027-01-06'), false);
});

test('reminders go at 18:00 each day, also at 10:00 on the last two days, never at night or twice', () => {
  const s = set();
  assert.equal(slotFor(s, at('2026-12-27', 9)), null, 'morning of an ordinary day: nothing');
  assert.equal(slotFor(s, at('2026-12-27', 17)), null);
  assert.equal(slotFor(s, at('2026-12-27', 18)), '2026-12-27@18');
  assert.equal(slotFor(s, at('2026-12-27', 20)), '2026-12-27@18', 'a round missed while the server was away goes later');
  assert.equal(slotFor(s, at('2026-12-27', 21)), null, 'quiet from 21:00');
  assert.equal(slotFor({ ...s, sentSlots: ['2026-12-27@18'] }, at('2026-12-27', 19)), null, 'never twice');
  assert.equal(slotFor(s, at('2027-01-04', 10)), '2027-01-04@10', 'the day before the deadline: morning too');
  assert.equal(slotFor(s, at('2027-01-05', 12)), '2027-01-05@10');
  assert.equal(slotFor(s, at('2027-01-05', 19)), '2027-01-05@18');
  assert.equal(slotFor(s, at('2027-01-06', 18)), null, 'after the deadline: none');
  assert.equal(slotFor(set({ remind: false }), at('2026-12-27', 18)), null, 'reminders off for the set');
  assert.equal(slotFor(s, at('2026-12-25', 18)), null, 'before the first day');
});

test('the reminder names what is not done, the deadline and a motivating line', () => {
  const s = set();
  const undone = [{ label: 'Book · Unit 2' }, { label: 'Passage 9' }, { label: 'Video 3' }];
  const n = reminderText(s, undone, { now: at('2027-01-01', 18), seed: 'u1' });
  assert.ok(MOTIVATION.includes(n.title));
  assert.equal(n.body, 'Bajarilmagan vazifa: Book · Unit 2, Passage 9 va yana 1 ta. Muddat: 5-yanvar (4 kun qoldi).');
  assert.equal(n.url, '/?open=holiday');
  const last = reminderText(s, undone.slice(0, 1), { now: at('2027-01-05', 10), seed: 'u1' });
  assert.ok(LAST_DAY.includes(last.title));
  assert.equal(last.body, 'Bajarilmagan vazifa: Book · Unit 2. Muddat bugun tugaydi.');
  // Different students, different days: not always the same line.
  const titles = new Set(['a', 'b', 'c', 'd', 'e', 'f'].map(seed => reminderText(s, undone, { now: at('2026-12-28', 18), seed }).title));
  assert.ok(titles.size > 1);
  assert.equal(dateUz('2026-12-31'), '31-dekabr');
});

test('reminders are on unless the student turned them off', () => {
  assert.equal(remindersOn({ preferences: {} }), true);
  assert.equal(remindersOn({ preferences: { homeworkReminders: true } }), true);
  assert.equal(remindersOn({ preferences: { homeworkReminders: false } }), false);
});

test('the student sees only what is still to do: homework submitted before the set (or since) is not listed', async () => {
  const st = student();
  recordUnitResult(st, { unit: 1, percent: 72, date: '2026-12-10', via: 'online', book, firstBook: book });   // before the set
  const s = set();
  const p = await run(st, '2026-12-27', [s]);
  const [v] = await holidayView(st, { plan: p, now: at('2026-12-27'), sets: [s] });
  assert.deepEqual(v.items.map(x => x.key), [`${book}:2`, '9']);
  assert.equal(v.left, 2);
  assert.equal(v.total, 3);
  recordUnitResult(st, { unit: 2, percent: 90, date: '2026-12-27', via: 'online', book, firstBook: book });
  const [w] = await holidayView(st, { plan: await run(st, '2026-12-27', [s]), now: at('2026-12-27'), sets: [s] });
  assert.deepEqual(w.items.map(x => x.key), ['9']);
  assert.equal(w.left, 1);
});

test('with the group paused for the holiday, the regular homework list is empty and the holiday set still works', async () => {
  const st = student();
  const s = set();
  const pauses = [{ level: 'A2', from: '2026-12-26', to: null }];
  const p = await progress(st, { now: at('2026-12-27'), bank: [], lesleyMocks: [], typingRows: [], pauses, assign: null, holiday: [s] });
  assert.ok(p.paused);
  assert.deepEqual(p.today, [], 'no regular tasks while paused');
  assert.ok(p.sections.every(x => x.state !== 'behind'), 'nobody is behind');
  const q = await progress(st, { now: at('2026-12-27'), bank: [], lesleyMocks: [], typingRows: [], pauses: [], assign: null, holiday: [s] });
  assert.ok(q.today.length > 0, 'without the pause the regular tasks are there');
  const [v] = await holidayView(st, { plan: p, now: at('2026-12-27'), sets: [s] });
  assert.equal(v.left, 3);
  assert.equal(p.reading.stories.find(r => r.n === 9).state, 'open');
});

test('the week view has nothing due while the group is paused', async () => {
  const { courseWeek } = await import('../services/StudyPlan.js');
  const st = student();
  const pauses = [{ level: 'A2', from: '2026-12-20', to: null }];
  const now = at('2026-12-27');
  const p = await progress(st, { now, bank: [], lesleyMocks: [], typingRows: [], pauses, assign: null, holiday: [] });
  const w = await courseWeek(st, p, { now, pauses });
  assert.equal(w.paused, true);
  assert.equal(w.days.flatMap(d => d.items).length, 0);
});

test('a unit of a lower level’s book can be holiday homework: done once submitted', async () => {
  const lower = previousPlanBooks('A2')[0].books[0];
  const st = student();
  const s = set({ items: [{ section: 'vocab', key: `${lower.key}:1`, label: 'A1 · Unit 1' }, { section: 'vocab', key: `${lower.key}:2`, label: 'A1 · Unit 2' }] });
  recordUnitResult(st, { unit: 1, percent: 60, date: '2026-12-27', via: 'online', book: lower.key, firstBook: lower.key, level: 'A1' });
  const p = await run(st, '2026-12-27', [s]);
  const v = setView(s, p, { now: at('2026-12-27') });
  assert.equal(v.total, 2);
  assert.deepEqual(v.items.map(x => x.done), [true, false]);
  assert.deepEqual(v.items[1].action, { type: 'vocab-unit', book: lower.key, unit: 2 });
});
