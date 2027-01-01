import { WRITING_BANK } from './writingBank.js';
import { WRITING_BANK_MASTER3 } from './writingBankMaster3.js';

/**
 * Writing tests.
 *
 * Kept as code rather than in the database: a writing test is four short
 * passages that change rarely, and a file under version control means a
 * wording fix is reviewed, dated and reversible. Adding a test is adding an
 * object to this array — nothing else in the app needs to change.
 *
 * The task text is the teacher's, verbatim. Do not tidy it: the marker is told
 * to judge task fulfilment against exactly these words, and a student comparing
 * the screen against a printed paper must find the same sentences.
 *
 * `minWords` is the recommended minimum. It drives two things:
 *   - the word counter's target on screen
 *   - the official under-length caps (see WRITING_LENGTH_RULE below)
 */

/**
 * The official under-length caps (Jamshid's decision, 2026-10-06, after the
 * board's Writing Assessor Training said "follow the rating scales").
 *
 * The scales for Parts 1.2 and 2 place a substantially underlength response
 * (under 50% of the required length) at band 2, and under 25% at band 1. So
 * a part below a share of its required minimum can score at most that band;
 * the marker still marks the writing itself. Checked from the smallest share
 * up. Part 1.1 has no length rule in its scale.
 *
 * This replaces the school's earlier, stricter rule (Part 2 under 50% and
 * Part 1.2 under 25% scored 0), which marked short answers below the exam.
 */
export const WRITING_LENGTH_RULE = Object.freeze({
  part11: null,
  part12: [{ share: 0.25, cap: 1 }, { share: 0.5, cap: 2 }],
  part2: [{ share: 0.25, cap: 1 }, { share: 0.5, cap: 2 }]
});

/**
 * The official recommended minimums, used when a student checks their own
 * writing without a test attached. The exam format is fixed, so these do not
 * vary between papers.
 */
export const DEFAULT_MIN_WORDS = Object.freeze({
  part11: 50,
  part12: 120,
  part2: 180
});

/** A mock's time limit — all three parts together. */
export const WRITING_TIME_LIMIT_SECONDS = 60 * 60;

export const WRITING_TESTS = [
  {
    id: 'writing-01',
    title: 'Writing Mock 1',
    // Shared by Parts 1.1 and 1.2: both reply to the same message.
    stimulus: {
      intro: 'You are a student at a language school. You received this message from the school magazine editor.',
      text:
        'Dear Student,\n' +
        'We are starting a new section in the school magazine called Student Voices, and we’d like to include more opinions and ideas. What topics would you like to read about? Would you be interested in writing something? What would you write about? Please send us your suggestions by email.\n' +
        'The Editor'
    },
    parts: {
      part11: {
        task:
          'Write a letter to your friend, who is also a student at this school. Write about your feelings and what you think the magazine management should do about the situation.',
        wordGuide: 'Write about 50 words.',
        minWords: 50,
        maxWords: null
      },
      part12: {
        task:
          'Write a letter to the manager. Write about your feelings and what you think the magazine management should do about the situation.',
        wordGuide: 'Write about 120-150 words.',
        minWords: 120,
        maxWords: 150
      },
      part2: {
        task:
          'You are writing a blog post about the advantages and disadvantages of working from home. Explain your opinion and give examples to support your ideas.',
        wordGuide: 'Write 180–200 words.',
        minWords: 180,
        maxWords: 200
      }
    }
  },
  // Writing Mocks 2–12: the teacher's eleven full mocks (content/writingBank.js).
  ...WRITING_BANK
];

/** Every mock there is, the test-only ones too (2027-01-01). WRITING_TESTS stays what every student has. */
const TEST_ONLY = WRITING_BANK_MASTER3.filter(t => t.testOnly);
WRITING_TESTS.push(...WRITING_BANK_MASTER3.filter(t => !t.testOnly));

/** The mocks one student can take: the test-only ones only for the test profile and admins. */
export const writingTestsFor = (canTest = false) => (canTest ? [...WRITING_TESTS, ...TEST_ONLY] : WRITING_TESTS);

/**
 * The next mock for a student who asks for a random one (2026-12-20).
 *
 * `used` maps a test id to how many times this student has already written it
 * (attempts that were handed in or are still open — a cancelled, empty attempt
 * does not count). The pick is random among the tests written the fewest
 * times, so nobody gets the same mock twice until they have written every
 * mock in the bank; then a new round starts.
 */
export function pickWritingTest(used = {}, random = Math.random, tests = WRITING_TESTS) {
  if (!tests.length) return null;
  const count = t => used[t.id] || 0;
  const fewest = Math.min(...tests.map(count));
  const pool = tests.filter(t => count(t) === fewest);
  return pool[Math.min(pool.length - 1, Math.floor(random() * pool.length))];
}

/** One mock by its id. Marking and old attempts need every mock, so test-only ones are found unless told otherwise. */
export const writingTest = (id, canTest = true) => writingTestsFor(canTest).find(t => t.id === id) || null;

/**
 * The public shape of a test, for the student's screen. Everything in a
 * writing test is meant to be read by the candidate, so this is the whole test
 * — it exists so the route never hands over the internal object by reference.
 */
export function publicWritingTest(test) {
  if (!test) return null;
  return JSON.parse(JSON.stringify({ ...test, timeLimit: WRITING_TIME_LIMIT_SECONDS }));
}

export default {
  WRITING_TESTS,
  WRITING_LENGTH_RULE,
  DEFAULT_MIN_WORDS,
  WRITING_TIME_LIMIT_SECONDS,
  writingTest,
  writingTestsFor,
  pickWritingTest,
  publicWritingTest
};
