import { speakingMocks } from './SpeakingBank.js';
import { speakingPart, SECTION_PART_TO_KEY } from '../content/speakingRubric.js';

/**
 * Speaking homework with Lesley, the AI teacher (Jamshid, 2026-12-11).
 *
 * A level's speaking homework is a list of mocks, taken in order:
 *   A2: Part 1.1 of the site's Speaking Mocks 1-20 (three short questions each).
 *   B1: Part 1.2 of every Speaking Mock (the pictures and their three
 *       questions), then Part 2 of Mocks 1-10. Part 2 opens only once every
 *       Part 1.2 mock is passed.
 *   B2: the rest of Part 2 (Mock 11 on), then Part 3 of Mocks 1-10.
 * The student tells Lesley which mock they are submitting; she asks only its
 * questions, one at a time. Each answer is recorded, transcribed and scored on
 * the server by the same examiner as the speaking bank (0-5, Part 3 0-6). The
 * mock's score is the average of its answers; 3 out of 5 (60% of the part's
 * maximum, so 3.6 of 6 in Part 3) passes it and opens the next mock. Under
 * that, Lesley suggests preparing better and trying again.
 *
 * The same mocks can be submitted without Lesley, by recording each answer on
 * the page (students who cannot use the live voice: under 18, no Gemini).
 *
 * Note: the rest of the study plan passes at 80%; these mocks pass at 60%
 * (3 of 5) because Jamshid asked for that for A2, and the same rule is used
 * for B1 and B2.
 *
 * Results: CourseStudent.speakingMocks, one entry per attempt with its answers
 * ({ part, mock } name the mock: Part 1.2 of Speaking Mock 3 is { '1.2', 3 }).
 */

/** Each level's stages, in order. count: how many (none = all); from: the first mock of the part to use (1 = first). */
export const LESLEY = {
  A2: [{ part: '1.1', count: 20 }],
  B1: [{ part: '1.2' }, { part: '2', count: 10 }],
  B2: [{ part: '2', from: 11 }, { part: '3', count: 10 }]
};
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
/** The score a mock needs: 60% of its part's maximum (3 of 5, 3.6 of 6). */
export const passMark = (max = MOCK_MAX) => Math.round(max * MOCK_PASS_PCT) / 100;
export const passes = (score, max = MOCK_MAX) => Number(score) >= passMark(max) - 1e-9;

/**
 * The level's mocks, in order: [{ n, part, mock, mockId, title, partKey, max, questions: [{ i, key, text, prepTime, answerTime, images, topic, pros, cons }] }].
 * n is the place in the level's list; { part, mock } is stable (mock = the
 * site mock's place among those that have this part). `list` (tests) replaces
 * the site's published mocks.
 */
export async function lesleyMocksFor(level, list = null) {
  const stages = LESLEY[level];
  if (!stages) return [];
  const all = list || await speakingMocks();
  const out = [];
  for (const stage of stages) {
    const partKey = SECTION_PART_TO_KEY[stage.part];
    const max = speakingPart(partKey)?.max || MOCK_MAX;
    let place = 0;
    let taken = 0;
    for (const m of all) {
      const qs = m.questions.filter(q => q.part === stage.part && String(q.text || '').trim());
      if (!qs.length) continue;
      place += 1;
      if (place < (stage.from || 1)) continue;
      if (stage.count && taken >= stage.count) break;
      taken += 1;
      out.push({
        n: out.length + 1, part: stage.part, mock: place, mockId: m.id, title: m.title, partKey, max,
        questions: qs.map((q, k) => ({
          i: k + 1, key: `${m.id}:${q.taskNumber}`, text: q.text,
          prepTime: q.prepTime ?? 5, answerTime: q.answerTime ?? 30,
          images: q.images || [], topic: q.topic || '', pros: q.pros || [], cons: q.cons || []
        }))
      });
    }
  }
  return out;
}

/** The item the bank's examiner scores (services/SpeakingBank.js scoreAnswer). */
export const scoringItem = (mock, q) => ({
  key: q.key, part: mock.part, partKey: mock.partKey, max: mock.max, text: q.text,
  answerTime: q.answerTime, images: q.images, topic: q.topic, pros: q.pros, cons: q.cons
});

/** Attempts at one mock. Attempts saved without a part are A2's first ones (Part 1.1). */
export const attemptsOf = (student, m) => (student.speakingMocks || [])
  .filter(a => a.level === student.level && (a.part || '1.1') === m.part && a.mock === m.mock);

/** A mock the teacher marked as passed (planPassed, section speaking, book "lesley:<part>:<mock>"). */
export const teacherKey = m => `lesley:${m.part}:${m.mock}`;

/**
 * Each mock with its state:
 *   passed · open (submit it, or try again) · locked (the mock before is not passed yet).
 * Passed mocks can be submitted again for practice; a lower score never takes a pass away.
 */
export function mockStates(student, mocks, now = Date.now()) {
  let prevPassed = true;
  return mocks.map(m => {
    const all = attemptsOf(student, m);
    const done = all.filter(a => a.finishedAt);
    const best = done.length ? Math.max(...done.map(a => a.score ?? 0)) : null;
    const teacher = (student.planPassed || []).some(p => p.level === student.level && p.section === 'speaking' && p.book === teacherKey(m));
    const passed = teacher || (best !== null && passes(best, m.max));
    const last = done.sort((a, b) => new Date(b.finishedAt) - new Date(a.finishedAt))[0] || null;
    const passedOn = done.filter(a => passes(a.score, m.max)).map(a => a.date).sort()[0] || null;
    const open = all.find(a => !a.finishedAt && now - new Date(a.startedAt).getTime() < ATTEMPT_HOURS * 3600e3) || null;
    const state = passed ? 'passed' : prevPassed ? 'open' : 'locked';
    prevPassed = passed;
    return { ...m, state, best, teacher, passed, passedOn, attempts: done.length, last, unfinished: open };
  });
}

/** A mock's % for the study plan: best score of 5; a mock the teacher passed counts at least as a pass. */
export const mockPct = m => {
  const pct = m.best === null ? 0 : Math.round((m.best / (m.max || MOCK_MAX)) * 100);
  return m.teacher ? Math.max(pct, MOCK_PASS_PCT) : pct;
};

/** How many mocks are due by plan day `day` (0 = first): spread evenly over the level. */
export const mocksDue = (total, day, levelDays) =>
  Math.min(total, Math.floor((Math.max(0, day) * total) / Math.max(1, levelDays)) + 1);

/** What the student sees with a question besides its text: Part 1.2's pictures, Part 2/3's topic and arguments. */
export function questionExtras(m, q) {
  const out = {};
  if (q.images?.length) out.images = q.images.map(k => `/api/exam/images/${k}`);
  if ((m.part === '2' || m.part === '3') && q.topic) out.topic = q.topic;
  if (m.part === '3') { out.pros = q.pros || []; out.cons = q.cons || []; }
  return out;
}

/** A mock's name for people: "Part 1.2 · Mock 3". */
export const mockName = m => `Part ${m.part} · Mock ${m.mock}`;

/** What the student (and Lesley) sees of one mock: its questions only once it is open or passed. */
export function publicMock(m) {
  const seen = m.state !== 'locked';
  return {
    n: m.n, part: m.part, mock: m.mock, title: m.title, max: m.max, pass: passMark(m.max), state: m.state, best: m.best, passed: m.passed,
    teacher: m.teacher, attempts: m.attempts, count: m.questions.length,
    ...(seen ? { questions: m.questions.map(q => ({ i: q.i, text: q.text, prepTime: q.prepTime, answerTime: q.answerTime, ...questionExtras(m, q) })) } : {}),
    last: m.last ? {
      score: m.last.score, passed: passes(m.last.score, m.max), date: m.last.date, by: m.last.by,
      answers: (m.last.answers || []).slice().sort((a, b) => a.i - b.i)
        .map(a => ({ i: a.i, band: a.band, feedback: a.feedback, tip: a.tip, transcript: a.transcript }))
    } : null
  };
}

export default { LESLEY, MOCK_PASS, MOCK_MAX, MOCK_PASS_PCT, usesLesley, lesleyMocksFor, mockStates, mockScore, passes, passMark, mockPct, mocksDue, publicMock, scoringItem, teacherKey, attemptsOf, mockName, questionExtras };
