/**
 * Speaking homework with Lesley (Jamshid, 2026-12-11): A2 = 20 mocks of Part
 * 1.1; B1 = every Part 1.2, then 10 Part 2; B2 = the rest of Part 2, then 10
 * Part 3. A mock's score is the average of its answers, 3 out of 5 (60%)
 * opens the next mock, every attempt is kept.
 */
import test from 'node:test';
import assert from 'node:assert/strict';
import { lesleyMocksFor, mockStates, mockScore, passes, passMark, publicMock, mocksDue, mockPct, MOCK_PASS, teacherKey } from '../services/LesleyMocks.js';
import { progress, recentActivity } from '../services/StudyPlan.js';
import { setupMessage } from '../services/SpeakingAssistant.js';

const q = (part, taskNumber, text) => ({ taskNumber, part, text, prepTime: 5, answerTime: 30, images: [], topic: '', pros: [], cons: [] });
const site = n => ({
  id: `e${n}`, title: `Speaking Mock ${n}`, number: n,
  questions: [q('1.1', 1, `M${n} Q1`), q('1.1', 2, `M${n} Q2`), q('1.1', 3, `M${n} Q3`),
    { ...q('1.2', 4, `M${n} pictures`), images: ['a'.repeat(24)] }, q('1.2', 5, `M${n} opinion 1`), q('1.2', 6, `M${n} opinion 2`),
    q('2', 7, `M${n} part 2`), { ...q('3', 8, `M${n} part 3`), topic: `Topic ${n}`, pros: ['yes'], cons: ['no'] }]
});
const SITE = Array.from({ length: 22 }, (_, k) => site(k + 1));
const attempt = (mock, bands, finishedAt = '2026-12-11T10:00:00Z', date = '2026-12-11', part = '1.1', level = 'A2') => ({
  level, part, mock, by: 'lesley', startedAt: finishedAt, finishedAt, date,
  score: mockScore(bands.map(band => ({ band }))), passed: passes(mockScore(bands.map(band => ({ band })))),
  answers: bands.map((band, k) => ({ i: k + 1, band, max: 5 }))
});

test('A2 gets 20 mocks of the site’s Part 1.1 questions; other levels get none', async () => {
  const mocks = await lesleyMocksFor('A2', SITE);
  assert.equal(mocks.length, 20);
  assert.deepEqual(mocks[0].questions.map(x => [x.i, x.key, x.text]), [[1, 'e1:1', 'M1 Q1'], [2, 'e1:2', 'M1 Q2'], [3, 'e1:3', 'M1 Q3']]);
  assert.equal(mocks[19].title, 'Speaking Mock 20');
  assert.deepEqual(await lesleyMocksFor('A1', SITE), []);
});

test('B1: every Part 1.2 (22 here), then Part 2 of Mocks 1-10; B2: Part 2 from Mock 11, then Part 3 of Mocks 1-10', async () => {
  const b1 = await lesleyMocksFor('B1', SITE);
  assert.equal(b1.length, 32);
  assert.deepEqual(b1.slice(0, 2).map(m => [m.n, m.part, m.mock, m.questions.length]), [[1, '1.2', 1, 3], [2, '1.2', 2, 3]]);
  assert.deepEqual(b1.slice(21, 23).map(m => [m.n, m.part, m.mock]), [[22, '1.2', 22], [23, '2', 1]]);
  assert.deepEqual(b1.at(-1).questions.map(x => x.text), ['M10 part 2']);
  assert.equal(b1[0].questions[0].images.length, 1);
  const b2 = await lesleyMocksFor('B2', SITE);
  assert.deepEqual(b2.filter(m => m.part === '2').map(m => m.mock), [11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22]);
  assert.deepEqual(b2.filter(m => m.part === '3').map(m => m.mock), [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]);
  assert.equal(b2.find(m => m.part === '3').max, 6);
  const p3 = publicMock(mockStates({ level: 'B2', speakingMocks: [], planPassed: [] }, b2)[0]);
  assert.equal(p3.part, '2');
});

test('B1 Part 2 opens only when every Part 1.2 mock is passed; Part 3 passes at 60% of 6', async () => {
  const b1 = await lesleyMocksFor('B1', SITE);
  const st = { level: 'B1', planPassed: [], speakingMocks: [] };
  for (let k = 1; k <= 21; k += 1) st.speakingMocks.push(attempt(k, [3, 3, 3], '2026-12-11T10:00:00Z', '2026-12-11', '1.2', 'B1'));
  let s = mockStates(st, b1);
  assert.equal(s.find(m => m.part === '1.2' && m.mock === 22).state, 'open');
  assert.equal(s.find(m => m.part === '2' && m.mock === 1).state, 'locked');
  st.speakingMocks.push(attempt(22, [4, 3, 2], '2026-12-11T10:00:00Z', '2026-12-11', '1.2', 'B1'));
  s = mockStates(st, b1);
  assert.equal(s.find(m => m.part === '2' && m.mock === 1).state, 'open');
  assert.equal(s.find(m => m.part === '2' && m.mock === 2).state, 'locked');
  assert.equal(s.find(m => m.part === '1.2' && m.mock === 1).state, 'passed', 'an A2-style attempt of the other part does not mix in');
  assert.equal(passMark(5), 3);
  assert.equal(passMark(6), 3.6);
  assert.equal(passes(4, 6), true);
  assert.equal(passes(3, 6), false);
  const p = publicMock(s[0]);
  assert.deepEqual(p.questions[0].images, [`/api/exam/images/${'a'.repeat(24)}`]);
  const b2 = mockStates({ level: 'B2', planPassed: [], speakingMocks: [] }, await lesleyMocksFor('B2', SITE));
  const part3 = publicMock({ ...b2.find(m => m.part === '3'), state: 'open' });
  assert.deepEqual([part3.questions[0].topic, part3.questions[0].pros, part3.questions[0].cons, part3.pass, part3.max], ['Topic 1', ['yes'], ['no'], 3.6, 6]);
});

test('a mock’s score is the average of its answers; 3 out of 5 passes', () => {
  assert.equal(MOCK_PASS, 3);
  assert.equal(mockScore([{ band: 3 }, { band: 3 }, { band: 4 }]), 3.3);
  assert.equal(mockScore([{ band: 3 }, { band: 2 }, { band: 4 }]), 3);
  assert.equal(passes(3), true);
  assert.equal(passes(2.7), false);
  assert.equal(mockScore([]), 0);
});

test('the next mock opens only after a pass; a teacher can pass one; a lower retry keeps the pass', async () => {
  const mocks = await lesleyMocksFor('A2', SITE);
  const st = { level: 'A2', speakingMocks: [], planPassed: [] };
  let s = mockStates(st, mocks);
  assert.deepEqual(s.slice(0, 3).map(m => m.state), ['open', 'locked', 'locked']);
  st.speakingMocks.push(attempt(1, [3, 2, 3]));
  s = mockStates(st, mocks);
  assert.equal(s[0].state, 'open', '2.7 is not a pass: prepare better and try again');
  assert.equal(s[0].best, 2.7);
  assert.equal(s[1].state, 'locked');
  st.speakingMocks.push(attempt(1, [4, 3, 3], '2026-12-11T11:00:00Z'), attempt(1, [1, 1, 1], '2026-12-11T12:00:00Z'));
  s = mockStates(st, mocks);
  assert.deepEqual(s.slice(0, 3).map(m => m.state), ['passed', 'open', 'locked']);
  assert.equal(s[0].best, 3.3);
  assert.equal(s[0].last.score, 1, 'the newest attempt is shown, the pass stays');
  assert.equal(s[0].attempts, 3);
  st.planPassed.push({ level: 'A2', section: 'speaking', book: teacherKey(mocks[1]) });
  assert.equal(teacherKey(mocks[1]), 'lesley:1.1:2');
  s = mockStates(st, mocks);
  assert.deepEqual(s.slice(0, 3).map(m => m.state), ['passed', 'passed', 'open']);
  assert.equal(mockPct(s[1]), 60, 'a teacher pass counts as at least 3 of 5');
});

test('an unfinished attempt is found again for 3 hours; another level’s attempts do not count', async () => {
  const mocks = await lesleyMocksFor('A2', SITE);
  const st = { level: 'A2', planPassed: [], speakingMocks: [
    { level: 'B1', mock: 1, startedAt: '2026-12-11T09:00:00Z', finishedAt: '2026-12-11T09:05:00Z', score: 5, answers: [] },
    { level: 'A2', mock: 1, startedAt: '2026-12-11T09:00:00Z', answers: [{ i: 1, band: 4 }] }   // saved without a part: Part 1.1
  ] };
  assert.equal(mockStates(st, mocks, Date.parse('2026-12-11T10:00:00Z'))[0].unfinished.mock, 1);
  assert.equal(mockStates(st, mocks, Date.parse('2026-12-11T13:00:00Z'))[0].unfinished, null);
  assert.equal(mockStates(st, mocks)[0].state, 'open');
});

test('the student sees a locked mock’s number but not its questions', async () => {
  const s = mockStates({ level: 'A2', speakingMocks: [], planPassed: [] }, await lesleyMocksFor('A2', SITE));
  assert.equal(publicMock(s[0]).questions.length, 3);
  assert.equal(publicMock(s[1]).questions, undefined);
  assert.equal(publicMock(s[1]).count, 3);
});

test('mocks are spread over the level: the first is due on day one, all 20 by the end', () => {
  assert.equal(mocksDue(20, 0, 90), 1);
  assert.equal(mocksDue(20, 45, 90), 11);
  assert.equal(mocksDue(20, 200, 90), 20);
});

test('the study plan’s A2 speaking: Lesley’s mocks, today’s task, and the recent results', async () => {
  const lesleyMocks = SITE;
  const st = { name: 'T', level: 'A2', vocab: [], vocabTests: [], planPassed: [], planMarks: [], planTests: [], planStart: '2026-12-01',
    speakingMocks: [attempt(1, [4, 3, 3], '2026-12-05T10:00:00Z', '2026-12-05'), attempt(2, [2, 2, 3], '2026-12-06T10:00:00Z', '2026-12-06')] };
  const p = await progress(st, { now: Date.parse('2026-12-11T09:00:00Z'), bank: [], lesleyMocks });
  assert.equal(p.speaking.lesley.total, 20);
  assert.equal(p.speaking.lesley.passed, 1);
  assert.equal(p.speaking.lesley.next, 2);
  assert.equal(p.speaking.lesley.pass, 3);
  const sp = p.sections.find(s => s.key === 'speaking');
  assert.match(sp.now, /Lesley bilan mocklar · 1 \/ 20/);
  const task = p.today.find(t => t.section === 'speaking' && !t.done);
  assert.deepEqual(task.action, { type: 'speaking', part: 'lesley' });
  assert.match(task.title, /Part 1\.1 · Mock 2/);
  assert.equal(p.speaking.lesley.nextName, 'Part 1.1 · Mock 2');
  assert.equal(p.speaking.lesley.list.length, 20);
  const recent = recentActivity(st, { now: Date.parse('2026-12-11T09:00:00Z') }).filter(r => r.section === 'speaking');
  assert.equal(recent.length, 2);
  assert.match(recent[0].title, /Lesley · Part 1\.1 · Mock 2 · 2\.3\/5/);
  assert.equal(recent[0].passed, false);
});

test('Lesley’s homework mode has its own instructions and the four homework tools', () => {
  const hw = setupMessage({ mode: 'homework', studentName: 'Ali' }).setup;
  const names = hw.tools.flatMap(t => t.functionDeclarations || []).map(f => f.name).sort();
  assert.deepEqual(names, ['finish_homework_mock', 'list_homework_mocks', 'start_homework_mock', 'submit_answer']);
  assert.match(hw.systemInstruction.parts[0].text, /start_homework_mock/);
  assert.match(hw.systemInstruction.parts[0].text, /questions and read its tasks in ENGLISH[\s\S]*EVERYTHING ELSE in UZBEK/, 'questions in English, all feedback in Uzbek (Jamshid)');
  const chat = setupMessage({ mode: 'chat' }).setup;
  assert.ok(!chat.tools.flatMap(t => t.functionDeclarations || []).some(f => f.name === 'submit_answer'));
});
