/**
 * Levelled reading (Jamshid, 2026-12-19): "transfer all the reading tests in the Kurs to the reading
 * section of the main website… Reading › Levelled reading › A1 / A2 / B1".
 *
 * The same passages the study plan sets as Kurs reading homework (content/stories/reading*.js, with the
 * teacher's Admin-panel changes), opened as free practice in the site's Reading section: any level, any
 * passage, in any order, as often as the student likes. Results are kept apart from the plan
 * (models/LevelledReadingAttempt.js), so practising here never counts as, or changes, Kurs homework.
 * As in the Kurs, the right answers are shown only once a passage is passed (80%), so the practice copy
 * can never hand out the homework's answers.
 */
import { STUDY_PLAN, READING_PASS } from '../content/studyPlan.js';
import { mergeContent } from './PlanContent.js';
import { baseStories, markStory } from './StudyPlan.js';

/** The levels in the folder, in order. B2 has a Kurs reading book too; add 'B2' here to show it. */
export const LR_LEVELS = ['A1', 'A2', 'B1'];
export const LR_PASS = READING_PASS;

/** The Kurs reading book a level uses (e.g. 'A1-ielts'). */
export const lrBookOf = level => (LR_LEVELS.includes(level) ? STUDY_PLAN[level]?.reading?.stories || null : null);

/** A level's passages as the Kurs has them now (removed ones hidden, added ones in). */
export const lrPassages = level => {
  const book = lrBookOf(level);
  return book ? mergeContent('reading', book, baseStories(book)) : [];
};

/** Best percent per passage for one level, from a student's attempts ([{ level, n, percent }]). */
export function lrBest(attempts, level) {
  const best = new Map();
  for (const a of attempts) if (a.level === level) best.set(a.n, Math.max(best.get(a.n) ?? -1, a.percent));
  return best;
}

/** The folder: each level with its passages (no questions) and the student's best results. */
export function lrFolder(attempts = []) {
  return LR_LEVELS.map(level => {
    const best = lrBest(attempts, level);
    const items = lrPassages(level).map(st => ({
      n: st.n, title: st.title, topic: st.topic || '', week: st.week || null, length: st.length || null,
      best: best.has(st.n) ? best.get(st.n) : null, passed: (best.get(st.n) ?? -1) >= LR_PASS
    }));
    return { level, count: items.length, done: items.filter(x => x.passed).length, items };
  });
}

const shuffle = list => { const a = [...list]; for (let i = a.length - 1; i > 0; i -= 1) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };

/** One passage for the page: text, words, meanings and questions; never the answers. */
export function lrPublic(level, st, best = null) {
  return {
    lr: level, n: st.n, title: st.title, week: st.week || null, text: st.text, words: st.words || [],
    topic: st.topic || '', marks: st.marks || [], gloss: st.gloss || null, ideas: st.ideas || [], length: st.length || null, gapWords: st.gapWords || 1,
    best, attempts: 0, passed: best !== null && best >= LR_PASS, pass: LR_PASS,
    questions: st.questions.map((q, i) => (q.type === 'mc'
      ? { i, type: 'mc', q: q.q, options: shuffle(q.options.map((text, id) => ({ id, text }))) }
      : q.type === 'tfng' ? { i, type: 'tfng', q: q.q } : { i, type: 'gap', q: q.q }))
  };
}

/** The right answers as text, in question order. */
export const lrAnswers = st => st.questions.map(q => (q.type === 'mc' ? q.options[q.answer] : q.type === 'tfng' ? { T: 'TRUE', F: 'FALSE', NG: 'NOT GIVEN' }[q.answer] : String(q.answer).split('|')[0]));

export { markStory as lrMark };

export default { LR_LEVELS, LR_PASS, lrBookOf, lrPassages, lrBest, lrFolder, lrPublic, lrAnswers };
