/**
 * The A1→B2 study plan (Jamshid's "Dars_plan", 2026-12-01; see the project
 * doc STUDY-PLAN.md). Each level lasts about three months.
 *
 * Sections (each weighs the same in the overall %):
 *  - vocab:     one book a month, unit by unit; a unit passes at 85%.
 *  - grammar:   video + test per unit, 70% to pass   (content: coming).
 *  - listening: A1–B2 (Jamshid, 2026-12-13): short videos with 5 questions
 *               (4/5 to pass), "Listen and Write" homework the teacher marks (%),
 *               and Eshit va yoz (36 lessons, 3 a week; services/StudyPlan.js).
 *  - reading:   stories with 5–10 questions, 80% to pass  (stories: coming).
 *  - writing:   homework the teacher marks (%).
 *  - speaking:  homework the teacher marks (%), and from A2 ready-made CEFR
 *               questions answered on the site and scored by it at once
 *               (services/SpeakingBank.js — taken from the site's speaking
 *               mocks; `coming` shows only while no mock has that part).
 *
 * `marks`: what the teacher marks by hand for that section at that level,
 * one % per homework. `coming`: parts of a section whose content is not on
 * the site yet — shown as "Tez orada", never counted.
 */

export const PLAN_MONTH_DAYS = 30;
// One pass mark for every homework (Jamshid, 2026-12-06: "every single part of the
// homework should resonate the same percentage"; 80% chosen): 4 of 5 on a video,
// 8 of 10 on a story or a grammar test, 80% of a unit's words, 80% of a speaking
// part's maximum. Was 85 (vocabulary) and 70 (grammar).
export const PASS = 80;
export const VOCAB_PASS = PASS;
// Jamshid, 2026-12-03: "for now open all vocabulary without locking, let students
// submit even 30%". false = every unit open, any result counts as submitted
// (once per unit, as for everyone); true = the 85% gate with Xatolarim and one retake.
export const VOCAB_GATE = false;
export const GRAMMAR_PASS = PASS;
export const READING_PASS = PASS;
export const LISTENING_PASS = PASS;   // short videos: 4 of 5

/**
 * Lessons (Jamshid, 2026-12-18): the group meets three times a week, on plan days 0, 2 and 4 of each
 * week, and each lesson's homework is fixed: vocabulary 2 units (A1, A2, B1), grammar 1 unit, reading 1
 * passage, listening 1 short video + Listen and Write + 1 Eshit va yoz lesson, writing and speaking.
 * Levels not listed here keep one vocabulary book a month.
 */
export const VOCAB_PER_LESSON = { A1: 2, A2: 2, B1: 2 };

export const SECTIONS = [
  { key: 'vocab', name: 'Lug‘at', color: '#4f46e5' },
  { key: 'grammar', name: 'Grammar', color: '#0f766e' },
  { key: 'listening', name: 'Listening', color: '#c2410c' },
  { key: 'reading', name: 'Reading', color: '#7c3aed' },
  { key: 'writing', name: 'Writing', color: '#0369a1' },
  { key: 'speaking', name: 'Speaking', color: '#8a5a00' }
];

/**
 * Levels where the whole study plan is live for every course student (Jamshid, 2026-12-14:
 * "apply everything in the study plan project on A1 level", then B1): the plan, the Kurs space (grammar
 * videos, Kino, Eshit va yoz, Listen and Write audio), the plan in the teacher's panel instead of the
 * daily homework entry, and the plan % in the ranking and on the parents' page.
 * level → go-live day: homework counts as due from that day (a student who joins the level later
 * starts from their own day; a start date set by hand in the Study plan always wins).
 */
export const LIVE_LEVELS = { A1: '2026-12-15', A2: '2026-12-16', B1: '2026-12-15' };   // B1 added 2026-12-14 ("Now apply for the B1 level"), A2 on 2026-12-15 ("Appy study plan to A2 as well")

export const STUDY_PLAN = {
  A1: {
    months: 3,
    vocab: ['grammarway-1', 'grammarway-2', 'essential-1'],
    grammar: { coming: 'Grammarway 1 — video darslar va testlar' },
    listening: { marks: 'Listen and Write A1', videos: 'A1' },   // content/videos/videosA1.js — English for Beginner, 3 a week
    reading: { stories: 'A1-ielts' },    // content/stories/readingA1.js — 36 IELTS Passage 1 style passages, 3 a week (2026-12-13; was storiesA1.js)
    writing: { marks: 'Translate & Write A1' },
    speaking: { marks: 'Translate & Write A1 (gapirish)' }
  },
  A2: {
    months: 3,
    vocab: ['essential-2', 'master-vocabulary-1', 'master-vocabulary-2'],
    grammar: { coming: 'Grammarway 2 — video darslar va testlar' },
    listening: { marks: 'Listen and Write A2', videos: 'A2' },   // content/videos/videosA2.js — Teen Drama English, 3 a week
    reading: { stories: 'A2-ielts' },    // content/stories/readingA2.js — 36 IELTS Passage 1 style passages, 3 a week (2026-12-13; was storiesA2.js)
    writing: { marks: 'Translate & Write A2' },
    speaking: { marks: 'Speaking uyga vazifa', coming: 'CEFR Part 1.1 — 100 ta savol' }
  },
  B1: {
    months: 3,
    vocab: ['master-vocabulary-3', 'master-vocabulary-4', 'master-vocabulary-5'],
    grammar: { coming: 'Translate & Write B1, B2' },
    listening: { marks: 'Listen and Write B1, B2', videos: 'B1' },   // content/videos/videosB1.js — 6 Minute English, 3 a week
    reading: { stories: 'B1-ielts' },    // content/stories/readingB1.js — 36 IELTS Passage 1 style passages, 3 a week (2026-12-13; was storiesB1.js)
    writing: { marks: 'Letter writing 1.1, 1.2' },
    speaking: { marks: 'Speaking uyga vazifa', coming: 'CEFR Part 1.2 — 25 ta, Part 2 — 10 ta savol' }
  },
  B2: {
    months: 2,
    vocab: ['essential-b2-words'],
    vocabComing: 'Reading analyses',
    grammar: { coming: 'Translate & Write C1' },
    listening: { marks: 'Listen and Write B2', videos: 'B2' },   // content/videos/videosB2.js — 6 Minute English, 3 a week
    reading: { stories: 'B2-ielts', marks: 'CEFR mock — Reading' },   // content/stories/readingB2.js — 36 IELTS-style passages, 3 a week (2026-12-13), averaged with the mock marks
    writing: { marks: 'CEFR mock — Writing 1.1, 1.2, 2' },
    speaking: { marks: 'Speaking uyga vazifa', coming: 'CEFR Part 2 — 15 ta, Part 3 — 10 ta savol' }
  }
};

export default { VOCAB_PER_LESSON, LIVE_LEVELS, STUDY_PLAN, SECTIONS, PLAN_MONTH_DAYS, PASS, VOCAB_PASS, VOCAB_GATE, GRAMMAR_PASS, READING_PASS, LISTENING_PASS };
