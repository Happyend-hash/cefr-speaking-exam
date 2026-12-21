import express from 'express';
import User from '../models/User.js';
import TypingProgress from '../models/TypingProgress.js';
import { APIError } from '../middleware/errorHandler.js';
import { isTestEmail, courseSpaceOn, withAssignLocks } from '../services/StudyPlan.js';
import { linkedCourseStudent } from '../services/CourseHomework.js';
import { TYPING_LEVELS, WORD_REVEALS, levelsFor, typingLevel, lessonList, levelSummary, lessonResult, runPct } from '../services/Typing.js';
import { sentenceAudio, ttsEngine } from '../services/TypingAudio.js';

/**
 * "Eshit va yoz" (Listen & Type). Only for the teacher's test profile until Jamshid opens it
 * (TYPING_ALL=1 opens it to every student; COURSE_SPACE_ALL=1 to every course student, as it is part
 * of the study plan's Listening).
 *
 * Each student plays only their own level (Jamshid, 2026-12-11): a course student's level is the
 * one the teacher set (for the test profile, the level it is looking at); a website account that is
 * no course student uses the level on its profile. Admins see every level.
 */
const router = express.Router();

async function access(req) {
  const u = await User.findById(req.user.id).select('email role social.level').lean();
  if (!u) return { allowed: false, levels: [] };
  const staff = u.role === 'admin';
  if (staff) return { allowed: true, own: null, levels: levelsFor({ staff: true }) };
  // Open with TYPING_ALL=1, for the test profile, and — as part of Listening (2026-12-13) — wherever
  // the Kurs space is on (COURSE_SPACE_ALL=1), so the plan never asks for a game the student can't open.
  const student = (process.env.TYPING_ALL === '1' || await isTestEmail(u.email)) ? await linkedCourseStudent(req.user.id)
    : await linkedCourseStudent(req.user.id).then(async s => (s && await courseSpaceOn(s) ? s : false));
  if (student === false) return { allowed: false, levels: [] };
  const own = student ? student.level : (u.social?.level || '');
  return { allowed: true, own: own || null, levels: levelsFor({ level: own }) };
}
const guard = handler => async (req, res, next) => {
  try {
    const acc = await access(req);
    if (!acc.allowed) throw new APIError('Bu o‘yin hali siz uchun ochilmagan', 403);
    await handler(req, res, acc);
  } catch (error) { next(error); }
};
/** The level asked for, when it is one this student may play. */
function levelOf(acc, raw) {
  const level = String(raw);
  if (!TYPING_LEVELS.includes(level)) throw new APIError('Bunday daraja yo‘q', 404);
  if (!acc.levels.includes(level)) throw new APIError('Bu daraja sizning darajangiz emas', 403);
  return level;
}
const rowsOf = userId => TypingProgress.find({ user: userId }).lean();

/**
 * The level's lessons for this account, with the teacher's assignments (2026-12-19): a lesson he set for the
 * next class or earlier is open even when the one before it is not finished; one he took off holds nothing back.
 */
async function lessonsFor(req, acc, level) {
  const list = lessonList(level, await rowsOf(req.user.id));
  if (level !== acc.own) return list;
  const student = await linkedCourseStudent(req.user.id).catch(() => null);
  if (!student) return list;
  const states = await withAssignLocks(student, 'typing', list.map(x => ({ ...x, state: x.done ? 'passed' : x.open ? 'open' : 'locked' })), x => x.done);
  return list.map((x, i) => (states[i].state === 'locked' || x.open ? x : { ...x, open: true }));
}
const lessonOf = (level, n) => {
  const data = typingLevel(level);
  const lesson = data?.lessons.find(l => l.n === Number(n));
  if (!lesson) throw new APIError('Bu dars topilmadi', 404);
  return lesson;
};

router.get('/me', async (req, res, next) => {
  try {
    const acc = await access(req);
    if (!acc.allowed) return res.json({ success: true, data: { allowed: false } });
    res.json({ success: true, data: { allowed: true, own: acc.own, voice: Boolean(ttsEngine()), ...levelSummary(await rowsOf(req.user.id), acc.levels) } });
  } catch (error) { next(error); }
});

router.get('/level/:level', guard(async (req, res, acc) => {
  const level = levelOf(acc, req.params.level);
  const rows = await rowsOf(req.user.id);
  res.json({ success: true, data: { level, own: acc.own, lessons: await lessonsFor(req, acc, level), ...levelSummary(rows, acc.levels) } });
}));

router.get('/level/:level/:n', guard(async (req, res, acc) => {
  const level = levelOf(acc, req.params.level);
  const list = await lessonsFor(req, acc, level);
  const item = list.find(l => l.n === Number(req.params.n));
  if (!item) throw new APIError('Bu dars topilmadi', 404);
  if (!item.open) throw new APIError('Avval oldingi darsni tugating', 400);
  const lesson = lessonOf(level, item.n);
  const row = await TypingProgress.findOne({ user: req.user.id, level, lesson: item.n }).select('draft draftSeconds').lean();
  const draft = (row?.draft || []).slice(0, lesson.sentences.length);
  res.json({ success: true, data: { level, n: item.n, title: item.title, en: item.en, best: item.best, pct: item.pct, wordReveals: WORD_REVEALS, done: item.done, last: item.n === list.length, sentences: lesson.sentences, draft, draftSeconds: draft.length ? row.draftSeconds || 0 : 0 } });
}));

/** One sentence's run. `words` = word reveals used on it; the whole lesson may use WORD_REVEALS (`spent` = used on the others). */
const cleanRun = (r, spent = 0) => {
  const words = Math.max(0, Math.min(WORD_REVEALS - spent, Math.round(Number(r?.words) || 0)));
  return { firstTry: Boolean(r?.firstTry), hint: Boolean(r?.hint) || words > 0, shown: Boolean(r?.shown), words };
};
const wordsUsed = (runs, skip = -1) => runs.reduce((n, r, k) => n + (k === skip ? 0 : Math.max(0, Number(r?.words) || 0)), 0);

/**
 * One sentence done (2026-12-17): saved at once, so a lesson can be left half-way and carried on later.
 * Body { i, firstTry, hint, shown, seconds }; `i` is the sentence's place (the next one, or one already saved).
 */
router.post('/level/:level/:n/step', guard(async (req, res, acc) => {
  const level = levelOf(acc, req.params.level);
  const list = await lessonsFor(req, acc, level);
  const item = list.find(l => l.n === Number(req.params.n));
  if (!item) throw new APIError('Bu dars topilmadi', 404);
  if (!item.open) throw new APIError('Avval oldingi darsni tugating', 400);
  const lesson = lessonOf(level, item.n);
  const i = Number(req.body?.i);
  const row = await TypingProgress.findOne({ user: req.user.id, level, lesson: item.n }).select('draft').lean();
  const draft = [...(row?.draft || [])];
  if (!Number.isInteger(i) || i < 0 || i > draft.length || i >= lesson.sentences.length) throw new APIError('Gap tartibi noto‘g‘ri', 400);
  draft[i] = cleanRun(req.body, wordsUsed(draft, i));
  const seconds = Math.max(0, Math.min(6 * 3600, Math.round(Number(req.body?.seconds) || 0)));
  await TypingProgress.updateOne(
    { user: req.user.id, level, lesson: item.n },
    { $set: { draft, draftSeconds: seconds, draftAt: new Date() }, $setOnInsert: { total: lesson.sentences.length } },
    { upsert: true }
  );
  res.json({ success: true, data: { saved: draft.length, total: lesson.sentences.length } });
}));

/** Start a lesson again from its first sentence (drops the half-way run). */
router.delete('/level/:level/:n/draft', guard(async (req, res, acc) => {
  const level = levelOf(acc, req.params.level);
  const lesson = lessonOf(level, req.params.n);
  await TypingProgress.updateOne({ user: req.user.id, level, lesson: lesson.n }, { $unset: { draft: 1 }, $set: { draftSeconds: 0, draftAt: null } });
  res.json({ success: true, data: { saved: 0 } });
}));

/**
 * A finished run (2026-12-21): the result is the share of sentences done without revealing the answer —
 * 15 of 20 is 75%. Checks and word reveals (10 a lesson) do not lower it. The best run is kept.
 */
router.post('/level/:level/:n/finish', guard(async (req, res, acc) => {
  const level = levelOf(acc, req.params.level);
  const lesson = lessonOf(level, req.params.n);
  const raw = Array.isArray(req.body?.sentences) ? req.body.sentences.slice(0, lesson.sentences.length) : [];
  if (raw.length !== lesson.sentences.length) throw new APIError('Darsning hamma gaplarini tugating', 400);
  const runs = [];
  for (const r of raw) runs.push(cleanRun(r, wordsUsed(runs)));
  const result = lessonResult(runs, lesson.sentences.length);
  const firstTry = runs.filter(r => r.firstTry && !r.hint && !r.shown).length;
  const seconds = Math.max(0, Math.min(6 * 3600, Math.round(Number(req.body?.seconds) || 0)));
  const old = await TypingProgress.findOne({ user: req.user.id, level, lesson: lesson.n }).lean();
  const oldPct = old?.doneAt ? runPct(old) : null;
  const better = oldPct === null || result.pct >= oldPct;
  const row = await TypingProgress.findOneAndUpdate(
    { user: req.user.id, level, lesson: lesson.n },
    {
      $set: {
        last: result.pct,
        ...(better ? { best: result.pct, pct: result.pct, right: result.right, words: result.words, firstTry, seconds } : {}),
        total: lesson.sentences.length, ...(old?.doneAt ? {} : { doneAt: new Date() }), draftSeconds: 0, draftAt: null
      },
      $unset: { draft: 1 },
      $inc: { plays: 1 }
    },
    { upsert: true, new: true }
  ).lean();
  const rows = await rowsOf(req.user.id);
  const summary = levelSummary(rows, acc.levels);
  const levelDone = summary.levels.find(l => l.level === level);
  res.json({ success: true, data: { ...result, score: result.pct, best: runPct(row), newBest: better && oldPct !== null && result.pct > oldPct, wordReveals: WORD_REVEALS, levelFinished: levelDone.finished, reached: summary.reached, levels: summary.levels } });
}));

/** One sentence read aloud (mp3). 204 when no voice service is set: the page then uses the browser's voice. */
router.get('/audio/:level/:n/:i', guard(async (req, res, acc) => {
  const lesson = lessonOf(levelOf(acc, req.params.level), req.params.n);
  const s = lesson.sentences[Number(req.params.i)];
  if (!s) throw new APIError('Bu gap topilmadi', 404);
  let mp3 = null;
  try { mp3 = await sentenceAudio(s.text); } catch (e) { console.warn('[typing] voice failed:', e.message); }
  if (!mp3) return res.status(204).end();
  res.set({ 'Content-Type': 'audio/mpeg', 'Cache-Control': 'private, max-age=86400' }).send(mp3);
}));

export default router;
