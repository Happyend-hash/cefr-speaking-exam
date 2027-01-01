import express from 'express';
import User from '../models/User.js';
import CefrBookAttempt from '../models/CefrBookAttempt.js';
import { APIError } from '../middleware/errorHandler.js';
import { isTestEmail } from '../services/StudyPlan.js';
import { cbFolder, cbFind, cbPublic, cbMark } from '../services/CefrBooks.js';

/**
 * CEFR books analysis (2026-12-19): Reading › CEFR books analysis › a book › Test n › Part 4 / Part 5.
 * Open to every signed-in student since 2027-01-01 (Jamshid: Multilevel Master 3 "live for the main website";
 * he confirmed he has the right to publish it). CEFR_BOOKS_ALL=0 closes the folder to students again.
 * A book marked test-only (Achiever C1: no permission confirmed yet) shows only to the test profile and admins.
 *
 * GET  /api/reading/cefr-books               → { enabled, books: [{ key, title, tests: [{ test, parts }] }] }
 * GET  /api/reading/cefr-books/:book/:id     → one reading, its sentences and questions (no answers)
 * POST /api/reading/cefr-books/:book/:id     → { answers, spots } → marks, right answers, right spots, explanations
 */
const router = express.Router();

async function who(req) {
  const u = await User.findById(req.user.id).select('email role').lean();
  const canTest = Boolean(u) && (u.role === 'admin' || await isTestEmail(u.email));
  return { canTest, allowed: process.env.CEFR_BOOKS_ALL !== '0' || canTest };
}

const mine = (req, book) => CefrBookAttempt.find(book ? { user: String(req.user.id), book } : { user: String(req.user.id) }).select('book item percent spotPercent').lean();

async function readingOf(req) {
  const w = await who(req);
  if (!w.allowed) throw new APIError('Bu bo‘lim hali siz uchun ochilmagan', 403);
  const hit = cbFind(String(req.params.book || ''), String(req.params.id || ''), w.canTest);
  if (!hit) throw new APIError('Matn topilmadi', 404);
  return hit;
}

router.get('/', async (req, res, next) => {
  try {
    const w = await who(req);
    if (!w.allowed) return res.json({ success: true, data: { enabled: false } });
    const books = cbFolder(await mine(req), w.canTest);
    res.json({ success: true, data: { enabled: books.length > 0, books } });
  } catch (error) { next(error); }
});

router.get('/:book/:id', async (req, res, next) => {
  try {
    const { book, item } = await readingOf(req);
    const tries = (await mine(req, book.key)).filter(a => a.item === item.id);
    const best = tries.length ? Math.max(...tries.map(a => a.percent)) : null;
    res.json({ success: true, data: cbPublic(book, item, best, tries.length) });
  } catch (error) { next(error); }
});

router.post('/:book/:id', async (req, res, next) => {
  try {
    const { book, item } = await readingOf(req);
    const n = item.questions.length;
    const answers = Array.isArray(req.body?.answers) ? req.body.answers.slice(0, n) : [];
    const spots = Array.isArray(req.body?.spots) ? req.body.spots.slice(0, n).map(s => (s === null || s === '' ? null : Number(s))) : [];
    const mark = cbMark(item, answers, spots);
    await CefrBookAttempt.create({
      user: String(req.user.id), book: book.key, item: item.id, percent: mark.percent, right: mark.right, total: mark.total,
      spotPercent: mark.spotPercent, spotRight: mark.spotRight, spotTotal: mark.spotTotal,
      answers: answers.map(a => (a === null || a === undefined ? null : typeof a === 'number' ? a : String(a).slice(0, 80))), spots
    });
    const tries = (await mine(req, book.key)).filter(a => a.item === item.id);
    res.json({ success: true, data: { ...mark, best: Math.max(...tries.map(a => a.percent)), attempts: tries.length } });
  } catch (error) { next(error); }
});

export default router;
