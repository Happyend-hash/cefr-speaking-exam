/**
 * The study plan's speaking bank (2026-12-02): questions from the site's mocks,
 * (A2 moved to Lesley's mocks on 2026-12-11: test/lesley-mocks.test.js)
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
// The bank's old settings (before Lesley took over every level on 2026-12-11), to test the engine.
const OLD = { B1: [{ part: '1.2', count: 25 }, { part: '2', count: 10 }], B2: [{ part: '2', count: 15 }, { part: '3', count: 10 }] };
const bank = level => bankFor(level, MOCKS, OLD[level] || []);

test('no level uses the bank any more (Lesley checks speaking in mocks, 2026-12-11); Part 1.2 lessons follow the mocks in order', async () => {
  for (const level of ['A1', 'A2', 'B1', 'B2']) assert.deepEqual(await bankFor(level, MOCKS), []);
  const [track] = await bank('B1');
  assert.equal(track.part, '1.2');
  assert.deepEqual(track.items.map(it => [it.key, it.lesson, it.text]), [
    ['e1:4', 1, 'M1 compare'], ['e2:4', 2, 'M2 compare'], ['e3:4', 3, 'M3 compare']
  ]);
  assert.equal(track.max, 5);
});

test('the old settings: Part 1.2 (with the pictures) and Part 2; Part 2 and Part 3 (out of 6)', async () => {
  const b1 = await bank('B1');
  assert.deepEqual(b1.map(t => t.part), ['1.2', '2']);
  assert.equal(b1[0].items[0].images.length, 2);
  assert.equal(b1[1].items[0].topic, 'A trip');
  const b2 = await bank('B2');
  assert.deepEqual(b2.map(t => [t.part, t.max]), [['2', 5], ['3', 6]]);
  assert.deepEqual(b2[1].items[0].pros, ['rest']);
  assert.deepEqual(await bank('A1'), []);
});

test('the next question opens only after a pass (4); the next mock waits for its day', async () => {
  const tracks = await bank('B1');
  const st = { level: 'B1', planTests: [], planPassed: [] };
  let items = bankStates(st, tracks, 0)[0].items;
  assert.deepEqual(items.map(i => i.state), ['open', 'locked', 'locked']);
  st.planTests.push({ level: 'B1', section: 'speaking', key: 'e1:4', band: 3, date: '2026-12-02' });
  items = bankStates(st, tracks, 0)[0].items;
  assert.equal(items[0].state, 'open', '3 is not a pass: try again');
  assert.equal(items[0].best, 3);
  st.planTests.push({ level: 'B1', section: 'speaking', key: 'e1:4', band: SPEAKING_PASS, date: '2026-12-02' });
  items = bankStates(st, tracks, 0)[0].items;
  assert.deepEqual(items.map(i => i.state), ['passed', 'later', 'locked']);
  assert.equal(bankStates(st, tracks, 1)[0].items[1].state, 'open', 'mock 2 opens the next day');
  st.planPassed.push({ level: 'B1', section: 'speaking', book: 'e2:4' });
  assert.equal(bankStates(st, tracks, 1)[0].items[1].state, 'passed', 'the teacher can pass a question');
});

test('the speaking section: everything due so far, best band as %, averaged with the teacher’s marks', async () => {
  const tracks = (await bank('B1')).slice(0, 1);
  const st = { name: 'T', level: 'B1', vocab: [], vocabTests: [], planPassed: [], planStart: '2026-12-01',
    planMarks: [{ level: 'B1', section: 'speaking', date: '2026-12-01', percent: 60 }],
    planTests: [{ level: 'B1', section: 'speaking', key: 'e1:4', item: 1, band: 5, max: 5, percent: 100, date: '2026-12-01' }] };
  const p = await progress(st, { now: Date.parse('2026-12-02T09:00:00Z'), bank: tracks });   // day 2: mocks 1 and 2 due → 2 questions
  const sp = p.sections.find(s => s.key === 'speaking');
  assert.equal(sp.pct, Math.round((Math.round(100 / 2) + 60) / 2));
  assert.match(sp.now, /Part 1\.2 · 1 \/ 3 savol/);
  const task = p.today.find(t => t.section === 'speaking' && !t.done);
  assert.deepEqual(task.action, { type: 'speaking', part: '1.2' });
  assert.deepEqual(p.speaking.tracks[0], { part: '1.2', name: 'Part 1.2', max: 5, total: 3, passed: 1, due: 2 });
  assert.equal(p.speaking.lesley, null);
});

test('scoring: too short is 0 without a model call; the band is clamped to the part’s scale', async () => {
  const [track] = await bank('B1');
  const item = track.items[0];
  const original = AIEvaluationService.callClaudeAPI;
  let calls = 0;
  let sent = null;
  AIEvaluationService.callClaudeAPI = async prompt => { calls += 1; sent = prompt; return 'Here: {"band": 9, "feedback": "Yaxshi", "tip": "Sabab qo‘shing"}'; };
  try {
    assert.equal((await scoreAnswer(item, { transcript: 'yes' })).band, 0);
    assert.equal(calls, 0);
    const mark = await scoreAnswer(item, { transcript: 'The first picture shows a busy city and the second one a quiet village.', seconds: 12 });
    assert.deepEqual(mark, { band: 5, feedback: 'Yaxshi', tip: 'Sabab qo‘shing' });
    assert.match(sent.model, /haiku/);
    assert.match(sent.cached, /Part 1\.2/);
    assert.match(sent.user, /M1 compare/);
    AIEvaluationService.callClaudeAPI = async () => 'no json here';
    await assert.rejects(scoreAnswer(item, { transcript: 'The first picture shows a city.' }), /could not be scored/);
  } finally {
    AIEvaluationService.callClaudeAPI = original;
  }
});

test('loosened marking (2026-12-14): a relevant, understandable answer gets at least the pass mark (3 of 5, 4 of 6); the examiner is told so', async () => {
  const { passFloor } = await import('../services/SpeakingBank.js');
  assert.deepEqual([passFloor(5), passFloor(6)], [3, 4]);
  const original = AIEvaluationService.callClaudeAPI;
  const item = { key: 'e1:4', part: '1.2', partKey: 'part12', max: 5, text: 'Compare the pictures', answerTime: 45, images: [] };
  let sent = null;
  try {
    AIEvaluationService.callClaudeAPI = async prompt => { sent = prompt; return '{"band": 2, "relevant": true, "understandable": true, "feedback": "Yaxshi", "tip": "Sabab qo‘shing"}'; };
    assert.equal((await scoreAnswer(item, { transcript: 'In first picture people is in city, second is village, village is more quiet.' })).band, 3);
    assert.match(sent.cached, /at least 3/);
    assert.doesNotMatch(sent.cached, /do not be generous/);
    AIEvaluationService.callClaudeAPI = async () => '{"band": 4, "relevant": true, "understandable": true, "feedback": "", "tip": ""}';
    assert.equal((await scoreAnswer(item, { transcript: 'A longer and developed answer with reasons and an example.' })).band, 4, 'a higher band stays');
    AIEvaluationService.callClaudeAPI = async () => '{"band": 1, "relevant": false, "understandable": true, "feedback": "", "tip": ""}';
    assert.equal((await scoreAnswer(item, { transcript: 'I like football very much and my friends too.' })).band, 1, 'off the question: no floor');
    AIEvaluationService.callClaudeAPI = async () => '{"band": 2, "relevant": true, "understandable": true, "feedback": "", "tip": ""}';
    assert.equal((await scoreAnswer({ ...item, partKey: 'part3', part: '3', max: 6 }, { transcript: 'I agree because homework is boring and students are tired.' })).band, 4);
  } finally { AIEvaluationService.callClaudeAPI = original; }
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
