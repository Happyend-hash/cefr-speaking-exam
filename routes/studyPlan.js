import express from 'express';
import { linkedCourseStudent } from '../services/CourseHomework.js';
import { isPilot, progress, storiesOf, readingItems, markStory } from '../services/StudyPlan.js';
import { dayOf } from '../services/ParentPortal.js';
import { READING_PASS } from '../content/studyPlan.js';
import { APIError } from '../middleware/errorHandler.js';

/**
 * The student's study-plan dashboard ("Mening rejam", 2026-12-01).
 * GET /api/plan/me → { pilot: false } for everyone not in the pilot.
 */
const router = express.Router();

router.get('/me', async (req, res, next) => {
  try {
    const student = await linkedCourseStudent(req.user.id);
    if (!student || !(await isPilot(student))) return res.json({ success: true, data: { pilot: false } });
    res.json({ success: true, data: await progress(student, { userId: req.user.id }) });
  } catch (error) { next(error); }
});

/** The pilot student and one of their level's stories, if it is theirs to read now. */
async function storyFor(req) {
  const student = await linkedCourseStudent(req.user.id);
  if (!student || !(await isPilot(student))) throw new APIError('Bu bo‘lim hali siz uchun ochilmagan', 403);
  const stories = storiesOf(student.level);
  const n = Number(req.params.n);
  const story = stories.find(x => x.n === n);
  if (!story) throw new APIError('Hikoya topilmadi', 404);
  const item = readingItems(student, stories).find(x => x.n === n);
  if (item.state === 'locked') throw new APIError(`Avval oldingi hikoyani ${READING_PASS}% bilan topshiring`, 400);
  return { student, story, item };
}

const shuffle = list => { const a = [...list]; for (let i = a.length - 1; i > 0; i -= 1) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };

/**
 * Reading (2026-12-02): a story, its words and its test. The answers stay on
 * the server; a multiple-choice option is sent with its original index as id,
 * in a shuffled order.
 */
router.get('/story/:n', async (req, res, next) => {
  try {
    const { story, item } = await storyFor(req);
    res.json({
      success: true,
      data: {
        n: story.n, title: story.title, week: story.week, text: story.text, words: story.words,
        best: item.best, attempts: item.attempts.length, passed: item.passed, pass: READING_PASS,
        questions: story.questions.map((q, i) => (q.type === 'mc'
          ? { i, type: 'mc', q: q.q, options: shuffle(q.options.map((text, id) => ({ id, text }))) }
          : { i, type: 'gap', q: q.q }))
      }
    });
  } catch (error) { next(error); }
});

/** { answers: [...] } → the mark. The right answers are shown only once the story is passed. */
router.post('/story/:n', async (req, res, next) => {
  try {
    const { student, story } = await storyFor(req);
    const answers = Array.isArray(req.body?.answers) ? req.body.answers.slice(0, story.questions.length) : [];
    const mark = markStory(story, answers);
    student.planTests.push({ level: student.level, section: 'reading', item: story.n, percent: mark.percent, right: mark.right, total: mark.total, date: dayOf() });
    await student.save();
    const item = readingItems(student, storiesOf(student.level)).find(x => x.n === story.n);
    res.json({
      success: true,
      data: {
        ...mark, passed: item.passed, best: item.best, pass: READING_PASS,
        answers: item.passed ? story.questions.map(q => (q.type === 'mc' ? q.options[q.answer] : q.answer)) : null
      }
    });
  } catch (error) { next(error); }
});

export default router;
