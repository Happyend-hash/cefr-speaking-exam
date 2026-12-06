/**
 * The study plan's speaking bank (2026-12-02): questions from the site's mocks,
 * one mock a day per part, pass at 4, next question only after a pass, scored
 * by the cheap model.
 */
import test from 'node:test';
import assert from 'node:assert/strict';
import { bankFor, bankStates, scoreAnswer, SPEAKING_PASS } from '../services/SpeakingBank.js';
import { progress } from '../services/StudyPlan.js';
import AIEvaluationService from '../services/AIEvaluationService.js';

const q = (part, taskNumber, text, extra = {}) => ({ taskNumber, part, text, prepTime: 5, answerTime: 30, images: [], topic: '', pros: [], cons: [], ...extra });
const mock = (n, id) => ({
  id, title: `Speaking Mock ${n}`, number: n,
  questions: [
    q('1.1', 1, `M${n} Q1`), q('1.1', 2, `M${n} Q2`), q('1.1', 3, `M${n} Q3`),
    q('1.2', 4, `M${n} compare`, { images: ['a'.repeat(24), 'b'.repeat(24)] }),
    q('2', 7, `M${n} part 2`, { topic: 'A trip' }),
    q('3', 8, `M${n} part 3`, { topic: 'Homework should be banned', pros: ['rest'], cons: ['practice'] })
  ]
});
const MOCKS = [mock(1, 'e1'), mock(2, 'e2'), mock(3, 'e3')];

test('A2: Part 1.1 lessons follow the mocks in order — mock 1 is lesson 1, three questions each', async () => {
  const [track] = await bankFor('A2', MOCKS);
  assert.equal(track.part, '1.1');
  assert.equal(track.items.length, 9);
  assert.deepEqual(track.items.slice(0, 4).map(it => [it.key, it.lesson, it.text]), [
    ['e1:1', 1, 'M1 Q1'], ['e1:2', 1, 'M1 Q2'], ['e1:3', 1, 'M1 Q3'], ['e2:1', 2, 'M2 Q1']
  ]);
  assert.equal(track.max, 5);
});

test('B1 has Part 1.2 (with the pictures) and Part 2; B2 has Part 2 and Part 3 (out of 6); A1 has none', async () => {
  const b1 = await bankFor('B1', MOCKS);
  assert.deepEqual(b1.map(t => t.part), ['1.2', '2']);
  assert.equal(b1[0].items[0].images.length, 2);
  assert.equal(b1[1].items[0].topic, 'A trip');
  const b2 = await bankFor('B2', MOCKS);
  assert.deepEqual(b2.map(t => [t.part, t.max]), [['2', 5], ['3', 6]]);
  assert.deepEqual(b2[1].items[0].pros, ['rest']);
  assert.deepEqual(await bankFor('A1', MOCKS), []);
});

test('the next question opens only after a pass (4); the next mock waits for its day', async () => {
  const tracks = await bankFor('A2', MOCKS);
  const st = { level: 'A2', planTests: [], planPassed: [] };
  let items = bankStates(st, tracks, 0)[0].items;
  assert.deepEqual(items.slice(0, 3).map(i => i.state), ['open', 'locked', 'locked']);
  st.planTests.push({ level: 'A2', section: 'speaking', key: 'e1:1', band: 3, date: '2026-12-02' });
  items = bankStates(st, tracks, 0)[0].items;
  assert.equal(items[0].state, 'open', '3 is not a pass: try again');
  assert.equal(items[0].best, 3);
  st.planTests.push({ level: 'A2', section: 'speaking', key: 'e1:1', band: SPEAKING_PASS, date: '2026-12-02' },
    { level: 'A2', section: 'speaking', key: 'e1:2', band: 5, date: '2026-12-02' },
    { level: 'A2', section: 'speaking', key: 'e1:3', band: 4, date: '2026-12-02' });
  items = bankStates(st, tracks, 0)[0].items;
  assert.deepEqual(items.slice(0, 4).map(i => i.state), ['passed', 'passed', 'passed', 'later']);
  assert.equal(bankStates(st, tracks, 1)[0].items[3].state, 'open', 'mock 2 opens the next day');
  st.planPassed.push({ level: 'A2', section: 'speaking', book: 'e2:1' });
  assert.equal(bankStates(st, tracks, 1)[0].items[3].state, 'passed', 'the teacher can pass a question');
});

test('the speaking section: everything due so far, best band as %, averaged with the teacher’s marks', async () => {
  const tracks = await bankFor('A2', MOCKS);
  const st = { name: 'T', level: 'A2', vocab: [], vocabTests: [], planPassed: [], planStart: '2026-12-01',
    planMarks: [{ level: 'A2', section: 'speaking', date: '2026-12-01', percent: 60 }],
    planTests: [{ level: 'A2', section: 'speaking', key: 'e1:1', item: 1, band: 5, max: 5, percent: 100, date: '2026-12-01' }] };
  const p = await progress(st, { now: Date.parse('2026-12-02T09:00:00Z'), bank: tracks });   // day 2: mocks 1 and 2 due → 6 questions
  const sp = p.sections.find(s => s.key === 'speaking');
  assert.equal(sp.pct, Math.round((Math.round(100 / 6) + 60) / 2));
  assert.equal(sp.state, 'behind');
  assert.match(sp.now, /Part 1\.1 · 1 \/ 9 savol/);
  assert.deepEqual(sp.coming, []);
  const task = p.today.find(t => t.section === 'speaking' && !t.done);
  assert.deepEqual(task.action, { type: 'speaking', part: '1.1' });
  assert.match(task.title, /2-savol/);
  assert.deepEqual(p.speaking.tracks[0], { part: '1.1', name: 'Part 1.1', max: 5, total: 9, passed: 1, due: 6 });
});

test('scoring: too short is 0 without a model call; the band is clamped to the part’s scale', async () => {
  const [track] = await bankFor('A2', MOCKS);
  const item = track.items[0];
  const original = AIEvaluationService.callClaudeAPI;
  let calls = 0;
  let sent = null;
  AIEvaluationService.callClaudeAPI = async prompt => { calls += 1; sent = prompt; return 'Here: {"band": 9, "feedback": "Yaxshi", "tip": "Sabab qo‘shing"}'; };
  try {
    assert.equal((await scoreAnswer(item, { transcript: 'yes' })).band, 0);
    assert.equal(calls, 0);
    const mark = await scoreAnswer(item, { transcript: 'I live in Tashkent with my family and I like it.', seconds: 12 });
    assert.deepEqual(mark, { band: 5, feedback: 'Yaxshi', tip: 'Sabab qo‘shing' });
    assert.match(sent.model, /haiku/);
    assert.match(sent.cached, /Part 1\.1/);
    assert.match(sent.user, /M1 Q1/);
    AIEvaluationService.callClaudeAPI = async () => 'no json here';
    await assert.rejects(scoreAnswer(item, { transcript: 'I live in Tashkent with my family.' }), /could not be scored/);
  } finally {
    AIEvaluationService.callClaudeAPI = original;
  }
});

test('speaking passes at 80% of the part\u2019s maximum, like every other homework (2026-12-06)', async () => {
  const { speakingPass, SPEAKING_PASS_PCT } = await import('../services/SpeakingBank.js');
  const { PASS, VOCAB_PASS, GRAMMAR_PASS, READING_PASS, LISTENING_PASS } = await import('../content/studyPlan.js');
  assert.equal(PASS, 80);
  assert.deepEqual([VOCAB_PASS, GRAMMAR_PASS, READING_PASS, LISTENING_PASS, SPEAKING_PASS_PCT], [80, 80, 80, 80, 80]);
  assert.equal(speakingPass(5), 4);
  assert.equal(speakingPass(6), 5, '4.8 of 6 rounds up to 5');
  assert.equal(speakingPass(10), 8);
});
