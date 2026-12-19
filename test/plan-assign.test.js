/**
 * Assign homework (Jamshid, 2026-12-19: "Let me assign the homeworks for student for each level of study plan …
 * make it easy and simple to assign"): the teacher moves an item to another lesson or takes it off, and the plan
 * follows it — the lesson's homework, the % so far, the student's tasks, the week view and the locks.
 */
import test from 'node:test';
import assert from 'node:assert/strict';
import { recordUnitResult } from '../services/CourseVocab.js';
import { planBooks, progress, weekSchedule, assignLocks, storiesOf } from '../services/StudyPlan.js';
import { levelAssign, overrides, hasAssign } from '../services/PlanAssign.js';

const at = day => Date.parse(`${day}T09:00:00Z`);
const A2 = planBooks('A2');
const book = A2[0].key;
const student = (extra = {}) => ({ name: 'Test', level: 'A2', vocab: [], vocabTests: [], planMarks: [], planPassed: [], planTests: [], periods: [{ from: '2026-11', to: null, level: 'A2' }], planStart: '2026-11-02', ...extra });
const online = (st, unit, percent) => recordUnitResult(st, { unit, percent, date: '2026-11-03', via: 'online', book, firstBook: book });
const run = (st, day, assign) => progress(st, { now: at(day), bank: [], lesleyMocks: [], typingRows: [], pauses: [], assign });
const assign = (items, notes = {}) => levelAssign({ A2: { live: true, items, notes } }, 'A2');

test('the record is cleaned: bad lessons are dropped, empty notes are left out', () => {
  const a = levelAssign({ A2: { live: 1, items: { vocab: { [`${book}:3`]: 2, [`${book}:4`]: -1, [`${book}:5`]: 'x' }, nope: { 1: 1 } }, notes: { 3: { writing: '  page 12 ', speaking: '' }, 4: { writing: ' ' } } } }, 'A2');
  assert.equal(a.live, true);
  assert.deepEqual(a.items.vocab, { [`${book}:3`]: 2 });
  assert.equal(a.items.nope, undefined);
  assert.deepEqual(a.notes, { 3: { writing: 'page 12' } });
  assert.equal(hasAssign(levelAssign({}, 'A2')), false);
  assert.equal(overrides(null)('vocab', 'x'), undefined);
});

test('vocabulary: a unit moved to a lesson counts there, a unit taken off is not due', async () => {
  const st = student();
  online(st, 1, 100); online(st, 2, 100);
  online(st, 9, 70);
  // Lesson 2 should be units 3 and 9 (unit 4 taken off): plan day 3 is lesson 2.
  const a = assign({ vocab: { [`${book}:4`]: 0, [`${book}:9`]: 2 } });
  const p = await run(st, '2026-11-05', a);
  assert.equal(p.homework.lesson, 2);
  assert.match(p.homework.parts.vocab.label, /Unit 3, 9/);
  assert.equal(p.homework.parts.vocab.pct, Math.round((0 + 70) / 2));
  // The % so far: units 1, 2, 3 and 9 (not 4).
  assert.equal(p.sections.find(s => s.key === 'vocab').pct, Math.round((100 + 100 + 0 + 70) / 4));
  assert.equal(p.vocab.due[0], 4);
  // Without the teacher's changes it is the plan's units 3–4.
  const q = await run(st, '2026-11-05', null);
  assert.match(q.homework.parts.vocab.label, /Unit 3–4/);
});

test('reading: a passage set for the next lesson out of order is open, and is the lesson’s homework', async () => {
  const st = student();
  const stories = storiesOf('A2');
  assert.ok(stories.length >= 10, 'A2 has passages');
  const a = assign({ reading: { 10: 2, 2: 0 } });
  const p = await run(st, '2026-11-03', a);   // plan day 1: lesson 1 held, lesson 2 next
  const ten = p.reading.stories.find(r => r.n === 10);
  assert.equal(ten.state, 'open', 'set for the next lesson: open though passage 1 is not passed');
  assert.ok(p.today.some(t => t.section === 'reading' && t.action?.n === 1), 'passage 1 is still today’s');
  const q = await run(st, '2026-11-04', a);   // lesson 2
  assert.match(q.homework.parts.reading.label, /^Passage 10/);
  // Without the changes passage 10 stays locked.
  const r = await run(st, '2026-11-04', null);
  assert.equal(r.reading.stories.find(x => x.n === 10).state, 'locked');
});

test('locks are never stricter than the plan’s own rule', () => {
  const items = [{ n: 1, passed: false, state: 'open' }, { n: 2, passed: true, state: 'locked' }, { n: 3, passed: false, state: 'open' }, { n: 4, passed: false, state: 'locked' }];
  const ov = overrides(assign({ reading: { 2: 0, 4: 3 } }));
  const out = assignLocks(items, ov, 'reading', 1);
  assert.deepEqual(out.map(x => x.state), ['open', 'passed', 'open', 'locked'], 'passage 4 is set for lesson 3, not the next one');
  assert.deepEqual(assignLocks(items, ov, 'reading', 2).map(x => x.state), ['open', 'passed', 'open', 'open']);
  assert.equal(assignLocks(items, overrides(null), 'reading', 9), items, 'a section the teacher did not touch is left as it is');
});

test('the book homework the teacher wrote shows on the task list to read, not to tick off', async () => {
  const st = student();
  const a = assign({}, { 3: { writing: 'Translate & Write, page 12', listenwrite: 'Lesson 3' } });
  const p = await run(st, '2026-11-05', a);   // lesson 2 held: lesson 3 next
  const notes = p.today.filter(t => t.info);
  assert.equal(notes.length, 2);
  assert.equal(notes[0].title, 'Translate & Write, page 12');
  assert.match(notes[0].sub, /^3-dars uchun/);
  assert.equal(notes[1].section, 'listening');
  assert.ok(notes.every(t => !t.action && !t.done));
});

test('the week view moves an item to its new lesson day', async () => {
  const a = assign({ reading: { 5: 1 }, vocab: { [`${book}:2`]: 0 } });
  const w = await weekSchedule('A2', { start: '2026-11-02', today: '2026-11-02', pauses: [], assign: a });
  const first = w.days[0].items.map(i => i.text);
  assert.ok(first.some(t => /^Passage 5 /.test(t)), 'passage 5 on lesson 1');
  assert.ok(first.some(t => /unit 1$/.test(t)), 'unit 2 taken off: only unit 1 on day 1');
  const all = w.days.flatMap(d => d.items.map(i => i.text));
  assert.equal(all.filter(t => /^Passage 5 /.test(t)).length, 1, 'not on its old day too');
});

test('assigning a lesson keeps only what differs from the plan; back to the plan undoes it', async () => {
  const { applyAssign, resetAssign } = await import('../routes/studyPlanAdmin.js');
  const items = (sec, list) => ({ key: sec, groups: [{ title: '', items: list.map(([key, def, lesson = def]) => ({ key: String(key), def, lesson })) }] });
  const sections = [items('reading', [[1, 1], [2, 2], [3, 3], [9, 9]]), items('video', [[3, 3]])];
  const rec = levelAssign({}, 'A2');
  applyAssign(rec, sections, 3, { items: { reading: ['9', '3'] }, notes: { writing: ' page  14 ', speaking: '' } });
  assert.deepEqual(rec.items.reading, { 9: 3 }, 'passage 3 is the plan’s own lesson 3: nothing to keep');
  assert.deepEqual(rec.items.video, {}, 'a section left out stays as it is');
  assert.deepEqual(rec.notes, { 3: { writing: 'page 14' } });
  // Untick passage 3 (the plan's) and 9 (moved here): both are taken off.
  const after = [items('reading', [[1, 1], [2, 2], [3, 3], [9, 9, 3]])];
  applyAssign(rec, after, 3, { items: { reading: [] } });
  assert.deepEqual(rec.items.reading, { 3: 0, 9: 0 });
  resetAssign(rec, after, 3);
  assert.deepEqual(rec.items.reading, { 9: 0 }, 'passage 3 is back; 9 was taken off from its own lesson 9, not from 3');
  assert.equal(rec.notes[3], undefined);
  resetAssign(rec, after, null);
  assert.deepEqual(rec.items.reading, {});
});
