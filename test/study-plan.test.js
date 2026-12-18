/**
 * The A1→B2 study plan (2026-12-01): units due by the day, the 85% gate with
 * the Xatolarim retake, section and overall %, and today's tasks.
 */
import test from 'node:test';
import assert from 'node:assert/strict';
import { recordUnitResult } from '../services/CourseVocab.js';
import { planBooks, unitsDue, vocabUnits, vocabGate, progress, levelStart, recentActivity } from '../services/StudyPlan.js';
import { STUDY_PLAN } from '../content/studyPlan.js';

const A2 = planBooks('A2');
const at = day => Date.parse(`${day}T09:00:00Z`);
const student = (extra = {}) => ({ name: 'Test', level: 'A2', vocab: [], vocabTests: [], planMarks: [], planPassed: [], periods: [{ from: '2026-11', to: null, level: 'A2' }], ...extra });
const online = (st, book, unit, percent, date = '2026-11-03') => recordUnitResult(st, { unit, percent, date, via: 'online', book, firstBook: A2[0].key });

test('every level of the plan has its vocabulary books on the site (B2 "Reading analyses" still to come)', () => {
  for (const [level, plan] of Object.entries(STUDY_PLAN)) {
    assert.equal(planBooks(level).length, plan.vocab.length, level);
  }
  assert.deepEqual(A2.map(b => b.key), ['essential-2', 'master-vocabulary-1', 'master-vocabulary-2']);
});

test('the level starts with its period; one book a month, units spread over the month', () => {
  const st = student({ level: 'B2', periods: [{ from: '2026-11', to: null, level: 'B2' }] });   // B2: not live, its own period counts
  assert.equal(levelStart(st), '2026-11-01');
  assert.equal(levelStart(student()), '2026-12-16', 'A2 is live from 2026-12-16 (2026-12-15)');
  assert.equal(levelStart({ ...st, planStart: '2026-11-10' }), '2026-11-10');
  assert.deepEqual(unitsDue(A2, '2026-11-01', '2026-11-01'), [1, 0, 0]);
  assert.deepEqual(unitsDue(A2, '2026-11-01', '2026-11-15'), [15, 0, 0]);
  assert.deepEqual(unitsDue(A2, '2026-11-01', '2026-12-01'), [30, 1, 0]);
  assert.deepEqual(unitsDue(A2, '2026-11-01', '2027-03-01'), [30, 20, 20]);
});

test('with the gate on: 80% to pass (one mark for all homework); under it: learn the missed words, then one retake; then only the teacher', () => {
  const st = student();
  const book = A2[0].key;
  const unitId = A2[0].units[1].id;
  online(st, book, 1, 90);
  online(st, book, 2, 70);
  let units = vocabUnits(st, A2, new Map([[`${book}|${unitId}`, 4]]), true)[0].units;
  assert.equal(units[0].state, 'passed');
  assert.equal(units[1].state, 'learn');
  assert.equal(units[2].state, 'locked');
  assert.match(vocabGate(st, A2, book, 2, new Map([[`${book}|${unitId}`, 4]]), true).reason, /4 ta so‘zni/);
  assert.equal(vocabGate(st, A2, book, 2, new Map(), true).ok, true, 'words learnt: the retake is open');
  online(st, book, 2, 79, '2026-11-04');
  units = vocabUnits(st, A2, new Map(), true)[0].units;
  assert.equal(units[1].state, 'stuck', '79% is under the mark');
  assert.equal(vocabGate(st, A2, book, 3, new Map(), true).ok, false);
  st.planPassed.push({ level: 'A2', section: 'vocab', book, unit: 2 });
  units = vocabUnits(st, A2, new Map(), true)[0].units;
  assert.equal(units[1].state, 'passed');
  assert.equal(units[2].state, 'open', 'the teacher passing it opens the next unit');
});

test('for now (VOCAB_GATE off, 2026-12-03): every unit open, any result is submitted once', () => {
  const st = student();
  const book = A2[0].key;
  online(st, book, 1, 30);
  const units = vocabUnits(st, A2)[0].units;
  assert.deepEqual(units.slice(0, 3).map(u => u.state), ['done', 'open', 'open']);
  assert.equal(units[0].passed, true, '30% counts as submitted');
  assert.equal(vocabUnits(st, A2)[2].units[5].state, 'open', 'even the last book is open');
  assert.equal(vocabGate(st, A2, book, 5).ok, true);
  assert.match(vocabGate(st, A2, book, 1).reason, /topshirilgan \(30%\)/);
});

test('section % counts everything due (not done = 0); overall averages the sections with something to count', async () => {
  const st = student({ planStart: '2026-11-01' });
  const book = A2[0].key;
  online(st, book, 1, 90); online(st, book, 2, 86); online(st, book, 3, 100);
  st.planMarks.push({ level: 'A2', section: 'writing', date: '2026-11-04', percent: 80 }, { level: 'A2', section: 'writing', date: '2026-11-05', percent: 60 });
  const p = await progress(st, { now: at('2026-11-05'), bank: [], typingRows: [] });   // plan day 4: 3 lessons × 2 units = 6 units due (2026-12-18)
  const vocab = p.sections.find(s => s.key === 'vocab');
  assert.equal(vocab.pct, Math.round((90 + 86 + 100 + 0 + 0 + 0) / 6));
  assert.equal(vocab.state, 'behind');
  assert.equal(vocab.behind, '3 unit orqada');
  assert.equal(p.sections.find(s => s.key === 'writing').pct, 70);
  assert.equal(p.sections.find(s => s.key === 'grammar').pct, null, 'no content yet: not counted');
  const reading = p.sections.find(s => s.key === 'reading');
  assert.equal(reading.pct, 0, 'A2 stories 1–3 are due and not read');
  assert.equal(p.sections.find(s => s.key === 'listening').pct, 0, 'A2 videos 1–3 are due and not watched');
  assert.equal(p.overall, Math.round((vocab.pct + 70 + 0 + 0) / 4));
  assert.equal(p.onPlan, false);
  assert.equal(p.today[0].action.unit, 4);
  assert.equal(p.month, 1);
});

test('recent activity lists attempts and marks of the last week', () => {
  const st = student();
  online(st, A2[0].key, 1, 90, '2026-11-20');
  online(st, A2[0].key, 2, 60, '2026-11-02');
  st.planMarks.push({ level: 'A2', section: 'listening', label: 'Listen and Write A2', date: '2026-11-19', percent: 0 });
  const r = recentActivity(st, { now: at('2026-11-21') });
  assert.equal(r.length, 2);
  assert.equal(r[0].percent, 90);
  assert.equal(r[1].missed, true);
});

test('reading (A1, IELTS-style passages since 2026-12-13): 36, 3 a week; T/F/NG, choice and completion; 80% to pass; old story results do not count', async () => {
  const { storiesOf, storyDue, readingItems, markStory, normAnswer } = await import('../services/StudyPlan.js');
  const S = storiesOf('A1');
  assert.equal(S.length, 36);
  assert.deepEqual(S.filter(st => storyDue(st, S, 6)).map(st => st.n), [1, 2, 3]);
  assert.deepEqual(S.filter(st => storyDue(st, S, 7)).map(st => st.n), [1, 2, 3, 4]);
  assert.equal(normAnswer('  Peaches. '), 'peaches');
  assert.equal(normAnswer('Looking  After!'), 'looking after');
  const s1 = S[0];
  assert.deepEqual(s1.questions.map(q => q.type), ['tfng', 'tfng', 'tfng', 'tfng', 'mc', 'mc', 'mc', 'gap', 'gap', 'gap']);
  const all = s1.questions.map(q => (q.type === 'mc' ? q.answer : q.type === 'tfng' ? q.answer.toLowerCase() : q.answer.split('|').pop().toUpperCase() + '.'));
  assert.equal(markStory(s1, all).percent, 100, 'T/F/NG in any case; any listed answer for a gap (ten or 10)');
  const two = [...all]; two[0] = 'NG'; two[9] = 'wrong';
  assert.equal(markStory(s1, two).percent, 80);
  assert.ok(s1.gloss && s1.gloss.brain && s1.marks.length && s1.ideas.length, 'every word has a meaning; topic words; idea bank');
  const st = { level: 'A1', planTests: [], planPassed: [] };
  st.planTests.push({ level: 'A1', section: 'reading', item: 1, percent: 100 });   // the old story 1
  let items = readingItems(st, S);
  assert.equal(items[0].state, 'open', 'a result of the old stories does not pass the new passage');
  assert.equal(items[1].state, 'locked');
  st.planTests.push({ level: 'A1', section: 'reading', item: 1, percent: 70, key: 'A1-ielts' }, { level: 'A1', section: 'reading', item: 1, percent: 90, key: 'A1-ielts' });
  items = readingItems(st, S);
  assert.equal(items[0].best, 90);
  assert.equal(items[0].passed, true);
  assert.equal(items[1].state, 'open');
  assert.equal(items[2].state, 'locked');
});

test('reading (A2, B1, B2: IELTS-style passages since 2026-12-13): 36 each, 3 a week, 10 questions, every word glossed; B2 averages with the mock marks', async () => {
  const { storiesOf, markStory, storyBookOf } = await import('../services/StudyPlan.js');
  const words = { A2: [240, 360], B1: [390, 560], B2: [520, 740] };
  for (const level of ['A2', 'B1', 'B2']) {
    assert.equal(storyBookOf(level), `${level}-ielts`);
    const S = storiesOf(level);
    assert.equal(S.length, 36, level);
    assert.deepEqual(S.slice(0, 4).map(st => st.week), [1, 1, 1, 2], `${level}: 3 a week`);
    for (const st of S) {
      assert.equal(st.questions.length, 10, `${level} passage ${st.n}`);
      assert.ok(st.length >= words[level][0] && st.length <= words[level][1], `${level} passage ${st.n}: ${st.length} words`);
      assert.ok(st.marks.length && st.ideas.length && st.topic, `${level} passage ${st.n}: topic words, idea bank`);
      for (const w of st.text.join(' ').match(/\p{L}+(?:['’]\p{L}+)?/gu)) assert.ok(st.gloss[w.toLowerCase()], `${level} passage ${st.n}: "${w}" has a meaning`);
      const answers = st.questions.map(q => (q.type === 'gap' ? q.answer.split('|')[0] : q.answer));
      assert.equal(markStory(st, answers).percent, 100, `${level} passage ${st.n}`);
    }
  }
  const st = { ...student(), level: 'B2', planStart: '2026-11-01', planTests: [], planPassed: [],
    planMarks: [{ level: 'B2', section: 'reading', date: '2026-11-03', percent: 80, label: 'CEFR mock — Reading' }] };
  const p = await progress(st, { now: at('2026-11-05'), bank: [] });
  const reading = p.sections.find(s => s.key === 'reading');
  assert.equal(reading.pct, 40, 'passages 1–3 due and not read (0) averaged with the 80% mock');
  assert.equal(reading.marks.length, 1, 'the mock marks are still listed');
});

test('your % (2026-12-14): a section with no website homework at the level counts the teacher\'s own %; the ranking uses the plan %', async () => {
  const { leaderboard } = await import('../services/ParentPortal.js');
  const st = { ...student(), level: 'A1', planStart: '2026-11-01', planTests: [], planPassed: [],
    planMarks: [{ level: 'A1', section: 'grammar', date: '2026-11-04', percent: 70, label: 'Grammar homework' }, { level: 'A1', section: 'grammar', date: '2026-11-05', percent: 90, label: 'Grammar homework' }] };
  const p = await progress(st, { now: at('2026-11-05'), bank: [] });
  const g = p.sections.find(s => s.key === 'grammar');
  assert.equal(g.active, true);
  assert.equal(g.pct, 80);
  assert.equal(g.marks.length, 2);
  const a = { _id: 'a', name: 'Ali', level: 'A1', results: [] };
  const b = { _id: 'b', name: 'Bek', level: 'A1', results: [{ date: new Date(), level: 'A1', skills: { vocabulary: 90 } }] };
  const board = leaderboard([a, b], 'A1', undefined, new Map([['a', 95]]));
  assert.deepEqual(board.rows.map(r => [r.name, r.percent, r.rank, Boolean(r.plan)]), [['Ali', 95, 1, true], ['Bek', 90, 2, false]]);
  assert.equal(leaderboard([a, b], 'A1', undefined, new Map([['a', null]])).rows[1].rank, null, 'on the plan with nothing due: not ranked');
});

test('A1 and B1 are live (2026-12-14): every A1 student is on the plan with the Kurs space, counted from the go-live day', async () => {
  const { isPilot, courseSpaceOn, liveLevel } = await import('../services/StudyPlan.js');
  const a1 = student({ level: 'A1', accountEmail: '', periods: [{ from: '2026-10', to: null, level: 'A1' }] });
  assert.equal(liveLevel(a1), true);
  assert.equal(await isPilot(a1), true);
  assert.equal(await courseSpaceOn(a1), true);
  assert.equal(levelStart(a1), '2026-12-15', 'already in A1: from the go-live day');
  assert.equal(levelStart(student({ level: 'A1', periods: [{ from: '2027-01', to: null, level: 'A1' }] })), '2027-01-01', 'joins later: their own day');
  assert.equal(levelStart({ ...a1, planStart: '2026-12-01' }), '2026-12-01', 'a date set by hand wins');
  const b1 = student({ level: 'B1', accountEmail: '', periods: [{ from: '2026-09', to: null, level: 'B1' }] });
  assert.equal(await isPilot(b1), true, 'B1 is live too');
  assert.equal(await courseSpaceOn(b1), true);
  assert.equal(levelStart(b1), '2026-12-15');
  const a2 = student({ accountEmail: '' });
  assert.equal(liveLevel(a2), true, 'A2 is live too (2026-12-15)');
  assert.equal(levelStart(a2), '2026-12-16');
  const b2 = student({ level: 'B2', accountEmail: '', periods: [{ from: '2026-11', to: null, level: 'B2' }] });
  assert.equal(liveLevel(b2), false);
  assert.equal(await isPilot(b2), false, 'B2 stays as it was');
  assert.equal(levelStart(b2), '2026-11-01');
});

test('the Kurs space (2026-12-06): off for everyone but the test profile until COURSE_SPACE_ALL=1', async () => {
  const { courseSpaceOn } = await import('../services/StudyPlan.js');
  assert.equal(await courseSpaceOn(null), false);
  assert.equal(await courseSpaceOn(student({ level: 'B2', accountEmail: '' })), false, 'no linked Gmail, no Kurs (B2: not live)');
  process.env.COURSE_SPACE_ALL = '1';
  try { assert.equal(await courseSpaceOn(student({ level: 'B2', accountEmail: '' })), true); } finally { delete process.env.COURSE_SPACE_ALL; }
});
