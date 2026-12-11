import { speakingMocks } from './SpeakingBank.js';
import { speakingPart, SECTION_PART_TO_KEY } from '../content/speakingRubric.js';

/**
 * A2 speaking homework with Lesley, the AI teacher (Jamshid, 2026-12-11).
 *
 * The level's speaking questions come in 20 mocks: mock N is the Part 1.1
 * questions of the site's Speaking Mock N (three questions). The student
 * tells Lesley which mock they are submitting; she asks only its questions,
 * one at a time. Each answer is recorded, transcribed and scored on the
 * server by the same cheap examiner as the speaking bank (0–5). The mock's
 * score is the average of its answers; 3 out of 5 or more passes it and opens
 * the next mock. Under 3, Lesley suggests preparing better and trying again.
 *
 * The same mocks can be submitted without Lesley, by recording each answer on
 * the page (students who cannot use the live voice: under 18, no Gemini).
 *
 * Note: the rest of the study plan passes at 80% (4 of 5); these mocks pass at
 * 3 of 5 because Jamshid asked for that.
 *
 * Results: CourseStudent.speakingMocks, one entry per attempt with its answers.
 */

export const LESLEY = { A2: { part: '1.1', mocks: 20 } };
export const MOCK_MAX = 5;
export const MOCK_PASS = 3;            // average band out of 5 (Jamshid, 2026-12-11)
export const MOCK_PASS_PCT = Math.round((MOCK_PASS / MOCK_MAX) * 100);
/** An attempt left unfinished this long can no longer take answers. */
export const ATTEMPT_HOURS = 3;

export const usesLesley = level => Boolean(LESLEY[level]);

/** One mock's score: the average band of its answers, to one decimal. */
export const mockScore = answers => {
  const bands = (answers || []).map(a => Number(a.band) || 0);
  return bands.length ? Math.round((bands.reduce((s, b) => s + b, 0) / bands.length) * 10) / 10 : 0;
};
export const passes = score => Number(score) >= MOCK_PASS - 1e-9;

/**
 * The level's mocks: [{ n, mockId, title, part, partKey, max, questions: [{ i, key, text, prepTime, answerTime }] }].
 * `list` (tests) replaces the site's published mocks.
 */
export async function lesleyMocksFor(level, list = null) {
  const cfg = LESLEY[level];
  if (!cfg) return [];
  const all = list || await speakingMocks();
  const partKey = SECTION_PART_TO_KEY[cfg.part];
  const max = speakingPart(partKey)?.max || MOCK_MAX;
  const out = [];
  for (const m of all) {
    const qs = m.questions.filter(q => q.part === cfg.part && String(q.text || '').trim());
    if (!qs.length) continue;
    out.push({
      n: out.length + 1, mockId: m.id, title: m.title, part: cfg.part, partKey, max,
      questions: qs.map((q, k) => ({
        i: k + 1, key: `${m.id}:${q.taskNumber}`, text: q.text,
        prepTime: q.prepTime ?? 5, answerTime: q.answerTime ?? 30,
        images: q.images || [], topic: q.topic || '', pros: q.pros || [], cons: q.cons || []
      }))
    });
    if (out.length >= cfg.mocks) break;
  }
  return out;
}

/** The item the bank's examiner scores (services/SpeakingBank.js scoreAnswer). */
export const scoringItem = (mock, q) => ({
  key: q.key, part: mock.part, partKey: mock.partKey, max: mock.max, text: q.text,
  answerTime: q.answerTime, images: q.images, topic: q.topic, pros: q.pros, cons: q.cons
});

const attemptsOf = (student, n) => (student.speakingMocks || [])
  .filter(a => a.level === student.level && a.mock === n);

/** A mock the teacher marked as passed (planPassed, section speaking, book "lesley:<n>"). */
export const teacherKey = n => `lesley:${n}`;

/**
 * Each mock with its state:
 *   passed · open (submit it, or try again) · locked (the mock before is not passed yet).
 * Passed mocks can be submitted again for practice; a lower score never takes a pass away.
 */
export function mockStates(student, mocks, now = Date.now()) {
  let prevPassed = true;
  return mocks.map(m => {
    const all = attemptsOf(student, m.n);
    const done = all.filter(a => a.finishedAt);
    const best = done.length ? Math.max(...done.map(a => a.score ?? 0)) : null;
    const teacher = (student.planPassed || []).some(p => p.level === student.level && p.section === 'speaking' && p.book === teacherKey(m.n));
    const passed = teacher || (best !== null && passes(best));
    const last = done.sort((a, b) => new Date(b.finishedAt) - new Date(a.finishedAt))[0] || null;
    const passedOn = done.filter(a => passes(a.score)).map(a => a.date).sort()[0] || null;
    const open = all.find(a => !a.finishedAt && now - new Date(a.startedAt).getTime() < ATTEMPT_HOURS * 3600e3) || null;
    const state = passed ? 'passed' : prevPassed ? 'open' : 'locked';
    prevPassed = passed;
    return { ...m, state, best, teacher, passed, passedOn, attempts: done.length, last, unfinished: open };
  });
}

/** A mock's % for the study plan: best score of 5; a mock the teacher passed counts at least as a pass. */
export const mockPct = m => {
  const pct = m.best === null ? 0 : Math.round((m.best / MOCK_MAX) * 100);
  return m.teacher ? Math.max(pct, MOCK_PASS_PCT) : pct;
};

/** How many mocks are due by plan day `day` (0 = first): spread evenly over the level. */
export const mocksDue = (total, day, levelDays) =>
  Math.min(total, Math.floor((Math.max(0, day) * total) / Math.max(1, levelDays)) + 1);

/** What the student (and Lesley) sees of one mock: its questions only once it is open or passed. */
export function publicMock(m) {
  const seen = m.state !== 'locked';
  return {
    n: m.n, title: m.title, part: m.part, max: MOCK_MAX, state: m.state, best: m.best, passed: m.passed,
    teacher: m.teacher, attempts: m.attempts, count: m.questions.length,
    ...(seen ? { questions: m.questions.map(q => ({ i: q.i, text: q.text, prepTime: q.prepTime, answerTime: q.answerTime })) } : {}),
    last: m.last ? {
      score: m.last.score, passed: passes(m.last.score), date: m.last.date, by: m.last.by,
      answers: (m.last.answers || []).slice().sort((a, b) => a.i - b.i)
        .map(a => ({ i: a.i, band: a.band, feedback: a.feedback, tip: a.tip, transcript: a.transcript }))
    } : null
  };
}

export default { LESLEY, MOCK_PASS, MOCK_MAX, MOCK_PASS_PCT, usesLesley, lesleyMocksFor, mockStates, mockScore, passes, mockPct, mocksDue, publicMock, scoringItem, teacherKey };
