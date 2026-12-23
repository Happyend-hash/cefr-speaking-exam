import express from 'express';
import User from '../models/User.js';
import LevelledReadingAttempt from '../models/LevelledReadingAttempt.js';
import { APIError } from '../middleware/errorHandler.js';
import { isTestEmail } from '../services/StudyPlan.js';
import { LR_LEVELS, lrBookOf, lrPassages, lrFolder, lrPublic, lrAnswers, lrMark, lrBest, LR_PASS } from '../services/LevelledReading.js';

/**
 * Levelled reading (2026-12-19): Reading › Levelled reading › A1 / A2 / B1, the Kurs reading passages as
 * free practice, for every signed-in student since 2026-12-23 (the new menu has a Reading tab for all).
 * LEVELLED_READING_ALL=0 closes it again to all but the teacher's test profile and admins.
 *
 * GET  /api/reading/levelled            → { enabled, pass, levels: [{ level, count, done, items }] }
 * GET  /api/reading/levelled/:level/:n  → one passage and its questions (no answers)
 * POST /api/reading/levelled/:level/:n  → { answers } → the mark; right answers once passed
 */
const router = express.Router();

async function allowed(req) {
  if (process.env.LEVELLED_READING_ALL !== '0') return true;
  const u = await User.findById(req.user.id).select('email role').lean();
  return Boolean(u) && (u.role === 'admin' || await isTestEmail(u.email));
}

const mine = (req, level) => LevelledReadingAttempt.find(level ? { user: String(req.user.id), level } : { user: String(req.user.id) }).select('level n percent').lean();

async function passageOf(req) {
  if (!(await allowed(req))) throw new APIError('Bu bo‘lim hali siz uchun ochilmagan', 403);
  const level = String(req.params.level || '').toUpperCase();
  if (!LR_LEVELS.includes(level)) throw new APIError('Bunday daraja yo‘q', 404);
  const st = lrPassages(level).find(x => x.n === Number(req.params.n));
  if (!st) throw new APIError('Matn topilmadi', 404);
  return { level, st };
}

router.get('/levelled', async (req, res, next) => {
  try {
    if (!(await allowed(req))) return res.json({ success: true, data: { enabled: false } });
    res.json({ success: true, data: { enabled: true, pass: LR_PASS, levels: lrFolder(await mine(req)) } });
  } catch (error) { next(error); }
});

router.get('/levelled/:level/:n', async (req, res, next) => {
  try {
    const { level, st } = await passageOf(req);
    const tries = (await mine(req, level)).filter(a => a.n === st.n);
    const best = tries.length ? Math.max(...tries.map(a => a.percent)) : null;
    res.json({ success: true, data: { ...lrPublic(level, st, best), attempts: tries.length } });
  } catch (error) { next(error); }
});

router.post('/levelled/:level/:n', async (req, res, next) => {
  try {
    const { level, st } = await passageOf(req);
    const answers = Array.isArray(req.body?.answers) ? req.body.answers.slice(0, st.questions.length) : [];
    const mark = lrMark(st, answers);
    await LevelledReadingAttempt.create({ user: String(req.user.id), level, book: lrBookOf(level) || '', n: st.n, percent: mark.percent, right: mark.right, total: mark.total });
    const best = lrBest(await mine(req, level), level).get(st.n) ?? mark.percent;
    // This try passed or not; the right answers once any try has passed (as in the Kurs).
    res.json({ success: true, data: { ...mark, passed: mark.percent >= LR_PASS, best, pass: LR_PASS, answers: best >= LR_PASS ? lrAnswers(st) : null } });
  } catch (error) { next(error); }
});

export default router;
