import express from 'express';
import User from '../models/User.js';
import { WordMemory, WordGameStats } from '../models/WordGame.js';
import { APIError } from '../middleware/errorHandler.js';
import { linkedCourseStudent } from '../services/CourseHomework.js';
import { planBooks } from '../services/StudyPlan.js';
import { VOCAB_PACKS } from '../content/vocabPacks.js';
import { recordAnswer } from '../services/VocabMistakes.js';
import { sentenceAudio } from '../services/TypingAudio.js';
import {
  wordsOf, wordById, NEEDS, pickWords, nextBox, xpFor, levelOf, nextStreak, dailyWord, unitExamples, dayOf, packOf, MASTERED_BOX
} from '../services/WordGames.js';

/**
 * Word games: /api/word-games. Built 2026-12-14 for Jamshid's test profile; open to every student
 * since 2026-12-17 ("apply vocab games to all the website and the students homework page").
 * Words come from any vocabulary book. A course student gets their level's plan books first (the
 * test bar's level for the test profile); anyone else picks a level (?level=A1…B2) and any book.
 */
const router = express.Router();

export const GAMES = ['sprint', 'match', 'rain', 'balloon', 'scramble', 'listen', 'synonym', 'search', 'crossword', 'say', 'boss', 'gap', 'daily'];
export const LEVELS = ['A1', 'A2', 'B1', 'B2'];

async function access(req) {
  const user = await User.findById(req.user.id).select('email role').lean();
  if (!user) throw new APIError('Hisob topilmadi', 404);
  const student = await linkedCourseStudent(req.user.id).catch(() => null);
  const asked = String(req.query.level || '').toUpperCase();
  const level = (student && LEVELS.includes(student.level) ? student.level : null) || (LEVELS.includes(asked) ? asked : 'A1');
  return { user, student, level };
}
const guard = fn => async (req, res, next) => { try { await fn(req, res, await access(req)); } catch (error) { next(error); } };

async function statsOf(userId) {
  return (await WordGameStats.findOne({ user: userId }).lean()) || { xp: 0, streak: 0, bestStreak: 0, lastDay: '', days: 0, games: 0, best: {}, daily: {} };
}
const plain = m => (m instanceof Map ? Object.fromEntries(m) : m || {});
function statsView(s, today = dayOf()) {
  const lv = levelOf(s.xp || 0);
  const alive = s.lastDay === today || s.lastDay === new Date(Date.parse(`${today}T00:00:00Z`) - 864e5).toISOString().slice(0, 10);
  return { xp: s.xp || 0, ...lv, streak: alive ? s.streak || 0 : 0, bestStreak: s.bestStreak || 0, playedToday: s.lastDay === today, days: s.days || 0, games: s.games || 0, best: plain(s.best), daily: plain(s.daily)[today] || null };
}

/** Per book: words in the collection (box 4+) and words due today. */
async function mastery(userId, keys, today) {
  const rows = await WordMemory.aggregate([
    { $match: { user: userId, pack: { $in: keys } } },
    { $group: { _id: '$pack', mastered: { $sum: { $cond: [{ $gte: ['$box', MASTERED_BOX] }, 1, 0] } }, seen: { $sum: 1 }, due: { $sum: { $cond: [{ $lte: ['$due', today] }, 1, 0] } } } }
  ]);
  return new Map(rows.map(r => [r._id, r]));
}

router.get('/me', guard(async (req, res, { user, student, level }) => {
  const today = dayOf();
  const plan = planBooks(level).map(b => b.key);
  const all = VOCAB_PACKS.map(p => ({ key: p.key, title: p.title, units: p.units.map(u => ({ id: String(u.id), title: u.title, words: u.words.length })), words: p.units.reduce((n, u) => n + u.words.length, 0), plan: plan.includes(p.key) }));
  const m = await mastery(user._id, all.map(b => b.key), today);
  for (const b of all) Object.assign(b, { mastered: m.get(b.key)?.mastered || 0, seen: m.get(b.key)?.seen || 0, due: m.get(b.key)?.due || 0 });
  res.json({ success: true, data: { level, course: Boolean(student), levels: LEVELS, name: student?.name || '', plan, books: all, stats: statsView(await statsOf(user._id), today), games: GAMES } });
}));

/** Words for one game: ?book=&units=1,2&n=12&need=any|single|synonym|speak */
router.get('/words', guard(async (req, res, { user }) => {
  const book = String(req.query.book || '');
  if (!packOf(book)) throw new APIError('Kitob topilmadi', 404);
  const units = String(req.query.units || '').split(',').filter(Boolean);
  const need = NEEDS[req.query.need] ? req.query.need : 'any';
  const n = Math.max(4, Math.min(40, Number(req.query.n) || 12));
  let pool = wordsOf(book, units).filter(NEEDS[need]);
  if (need === 'synonym' && pool.length < 4) pool = await madeSynonyms(book, units);   // a book without synonyms: the AI's, kept per unit
  if (pool.length < 4) pool = wordsOf(book).filter(NEEDS[need]);   // a unit too small for this game: the whole book
  if (pool.length < 4) throw new APIError('Bu kitobda bu o‘yin uchun so‘z yetarli emas', 400, 'too_few');
  const today = dayOf();
  const mem = await WordMemory.find({ user: user._id, key: { $in: pool.map(w => w.id) } }).select('key box due').lean();
  const words = pickWords(pool, new Map(mem.map(r => [r.key, r])), n, today);
  // Wrong options come from the same units (a whole unit, so options are never too easy to guess).
  const others = need === 'synonym' ? pool : wordsOf(book, [...new Set(words.map(w => w.unit))]);
  const distractors = (others.length >= 8 ? others : wordsOf(book)).map(w => ({ id: w.id, word: w.word, say: w.say, uz: w.uz, synonym: w.synonym }));
  res.json({ success: true, data: { book, words, distractors: distractors.slice(0, 400) } });
}));

/** Words of a book that has no synonyms, with the AI's synonym (or short definition): the chosen units, else the first three. */
async function madeSynonyms(book, units) {
  const pack = packOf(book);
  const list = (units.length ? units : pack.units.slice(0, 3).map(u => String(u.id))).slice(0, 3);
  const out = [];
  for (const u of list) {
    const items = await unitExamples(book, u).catch(() => []);
    for (const it of items) {
      const w = wordById(`${book}|${u}|${it.i}`);
      if (w && it.synonym) out.push({ ...wordsOf(book, [u])[it.i], synonym: it.synonym });
    }
  }
  return out;
}

/** Example sentences (the "Gapda ishlat" game): ?book=&units= → words of those units that have a sentence. */
router.get('/examples', guard(async (req, res, { user }) => {
  const book = String(req.query.book || '');
  const pack = packOf(book);
  if (!pack) throw new APIError('Kitob topilmadi', 404);
  let units = String(req.query.units || '').split(',').filter(Boolean).slice(0, 3);
  if (!units.length) units = [String(pack.units[0].id)];
  const out = [];
  for (const u of units) {
    const items = await unitExamples(book, u);
    for (const it of items) { const w = wordById(`${book}|${u}|${it.i}`); if (w && it.sentence) out.push({ ...w, sentence: it.sentence }); }
  }
  if (out.length < 4) throw new APIError('Gaplar tayyorlanmadi — keyinroq urinib ko‘ring', 503, 'no_examples');
  const today = dayOf();
  const mem = await WordMemory.find({ user: user._id, key: { $in: out.map(w => w.id) } }).select('key box due').lean();
  const words = pickWords(out, new Map(mem.map(r => [r.key, r])), Math.min(10, out.length), today);
  res.json({ success: true, data: { book, words, distractors: wordsOf(book, units).map(w => ({ id: w.id, word: w.word, say: w.say, uz: w.uz })) } });
}));

/** The day's word of a book (the same for everyone that day). */
router.get('/daily', guard(async (req, res, { user, level }) => {
  const book = packOf(req.query.book) ? String(req.query.book) : planBooks(level)[0]?.key || VOCAB_PACKS[0].key;
  const today = dayOf();
  const w = dailyWord(book, today);
  if (!w) throw new APIError('Bu kitobda kunlik so‘z yo‘q', 404);
  const stats = await statsOf(user._id);
  res.json({ success: true, data: { day: today, book, id: w.id, word: w.word.toLowerCase(), uz: w.uz, unitTitle: w.unitTitle, played: plain(stats.daily)[today] || null } });
}));

/** One word read aloud by the American AI voice (mp3, made once and kept). 204: no voice service — the page uses the browser's en-US voice. */
// Signed in is enough here (authenticate runs before the router): no database look-up per word.
router.get('/audio/:id', async (req, res, next) => {
  try {
    const w = wordById(req.params.id);
    if (!w) throw new APIError('So‘z topilmadi', 404);
    let mp3 = null;
    try { mp3 = await sentenceAudio(w.say); } catch (error) { console.warn('[word-games] voice failed:', error.message); }
    if (!mp3) return res.status(204).end();
    res.set({ 'Content-Type': 'audio/mpeg', 'Cache-Control': 'private, max-age=2592000' }).send(mp3);
  } catch (error) { next(error); }
});

/**
 * A finished game: { game, book, answers: [{ id, correct }], score } → the words' boxes move, wrong words go to
 * Xatolarim, XP and the streak grow, the game's best score is kept.
 */
router.post('/result', guard(async (req, res, { user }) => {
  const game = String(req.body?.game || '');
  if (!GAMES.includes(game)) throw new APIError('Noma’lum o‘yin', 400);
  const today = dayOf();
  const seen = new Map();
  for (const a of (Array.isArray(req.body?.answers) ? req.body.answers : []).slice(0, 80)) {
    const w = wordById(a?.id);
    if (!w) continue;
    seen.set(w.id, { w, correct: (seen.get(w.id)?.correct ?? true) && Boolean(a.correct) });
  }
  const answers = [...seen.values()];
  const mem = await WordMemory.find({ user: user._id, key: { $in: answers.map(a => a.w.id) } }).lean();
  const byKey = new Map(mem.map(r => [r.key, r]));
  let mastered = 0;
  for (const { w, correct } of answers) {
    const before = byKey.get(w.id);
    const nb = nextBox(before, correct, today);
    if (nb.box >= MASTERED_BOX && (before?.box ?? 0) < MASTERED_BOX) mastered += 1;
    await WordMemory.updateOne({ user: user._id, key: w.id }, { $set: { pack: w.pack, box: nb.box, due: nb.due, lastAt: new Date() }, $inc: correct ? { right: 1 } : { wrong: 1 } }, { upsert: true });
    if (!correct) recordAnswer({ userId: String(user._id), packKey: w.pack, packTitle: packOf(w.pack)?.title || '', unitId: w.unit, word: w.word, uz: w.uz, correct: false, review: false });
  }
  const stats = await statsOf(user._id);
  const xp = xpFor(answers.map(a => ({ correct: a.correct })));
  const st = nextStreak(stats, today);
  const score = Math.max(0, Math.round(Number(req.body?.score) || 0));
  const best = plain(stats.best);
  const newBest = score > (best[game] || 0);
  const set = { xp: (stats.xp || 0) + xp, ...st, bestStreak: Math.max(stats.bestStreak || 0, st.streak), games: (stats.games || 0) + 1, [`best.${game}`]: Math.max(best[game] || 0, score) };
  if (game === 'daily') set[`daily.${today}`] = String(req.body?.daily || (answers[0]?.correct ? 'won' : 'lost')).slice(0, 20);
  await WordGameStats.updateOne({ user: user._id }, { $set: set }, { upsert: true });
  const before = levelOf(stats.xp || 0).level;
  const after = await statsOf(user._id);
  res.json({ success: true, data: { xp, right: answers.filter(a => a.correct).length, total: answers.length, mastered, newBest, levelUp: levelOf(after.xp).level > before, stats: statsView(after, today) } });
}));

export default router;
