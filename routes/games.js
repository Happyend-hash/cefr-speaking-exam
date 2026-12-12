import express from 'express';
import User from '../models/User.js';
import ExamResult from '../models/ExamResult.js';
import { errorHunt, duelHub, taboo, vocabRace } from '../services/GameRooms.js';
import { award, gameLeaderboard, todayPoints, DAILY_CAP } from '../services/Games.js';
import { fallbackName } from '../services/Leaderboard.js';
import { badgeOf, BADGE_FIELDS } from '../services/Premium.js';
import { APIError } from '../middleware/errorHandler.js';
import { linkedCourseStudent, homeworkView, homeworkPlan } from '../services/CourseHomework.js';
import { mistakeSummary, mistakeList, reviewWords } from '../services/VocabMistakes.js';
import { takeRun } from '../services/VocabRuns.js';

/**
 * Games: Error Hunter, Word Duel and Taboo, and the games ranking.
 * Every score is worked out on the server.
 */

const router = express.Router();
const isStaff = u => u?.role === 'admin' || u?.role === 'teacher';

async function player(userId) {
  const user = await User.findById(userId).select(`firstName lastName nickname access ${BADGE_FIELDS}`);
  if (!user) throw new APIError('User not found', 404);
  if (user.access?.blocked && !isStaff(user)) throw new APIError('Your teacher has paused your access.', 403, 'blocked');
  const latest = await ExamResult.findOne({ student: userId, status: 'completed', overallLevel: { $exists: true } })
    .sort({ completedAt: -1 }).select('overallLevel').lean();
  return {
    id: String(user._id),
    name: user.nickname || fallbackName(user),
    level: /^(B1|B2|C1)$/.test(latest?.overallLevel || '') ? latest.overallLevel : null,
    ...badgeOf(user)
  };
}

const reply = (res, out) => {
  if (out?.error) throw new APIError(out.error, 409);
  if (out?.ok === false) throw new APIError(out.reason || 'Not possible now', 409);
  res.json({ success: true, data: out || {} });
};
const handle = fn => async (req, res, next) => { try { await fn(req, res); } catch (e) { next(e); } };

/**
 * The student's own vocabulary test after a server restart (2026-12-11): it was only in the old
 * process's memory, so the next answer came back "poyga topilmadi" and the result was lost. Now
 * it is kept in the database (services/VocabRuns.js) and brought back here, paused at the word
 * it stopped at. True when a test was brought back.
 */
async function bringBackRun(userId) {
  if (vocabRace.roomOfUser(userId)) return false;
  try {
    const snap = await takeRun(userId);
    return Boolean(snap && vocabRace.restore(snap));
  } catch (error) {
    console.error('Vocabulary test: could not bring it back:', error.message);
    return false;
  }
}

// ------------------------------------------------------------- overview

router.get('/leaderboard', handle(async (req, res) => {
  res.json({ success: true, data: await gameLeaderboard(req.user.id, req.query.period === 'all' ? 'all' : 'week') });
}));

router.get('/today', handle(async (req, res) => {
  res.json({ success: true, data: { today: await todayPoints(req.user.id), caps: DAILY_CAP } });
}));

// --------------------------------------------------------- error hunter

router.post('/eh/start', handle(async (req, res) => {
  await player(req.user.id);
  res.json({ success: true, data: errorHunt.start(req.user.id) });
}));

const afterAnswer = async (req, out) => {
  if (!out?.done) return out;
  const summary = errorHunt.take(req.user.id, req.body?.roundId);
  if (summary) {
    out.counted = await award(req.user.id, 'error-hunter', summary.points, { correct: summary.correct, total: summary.total });
  }
  return out;
};

router.post('/eh/tap', handle(async (req, res) => {
  const b = req.body || {};
  reply(res, await afterAnswer(req, errorHunt.tap(req.user.id, b.roundId, b.index, b.word)));
}));
router.post('/eh/fix', handle(async (req, res) => {
  const b = req.body || {};
  reply(res, await afterAnswer(req, errorHunt.fix(req.user.id, b.roundId, b.index, b.choice)));
}));
router.post('/eh/timeout', handle(async (req, res) => {
  const b = req.body || {};
  reply(res, await afterAnswer(req, errorHunt.timeout(req.user.id, b.roundId, b.index)));
}));

// ----------------------------------------------------------- word duel

router.get('/duel/stream', handle(async (req, res) => {
  const me = await player(req.user.id);
  res.writeHead(200, {
    'Content-Type': 'text/event-stream; charset=utf-8',
    'Cache-Control': 'no-cache, no-transform',
    Connection: 'keep-alive',
    'X-Accel-Buffering': 'no'
  });
  res.flushHeaders?.();
  duelHub.connect(me, res);
  const heartbeat = setInterval(() => res.write(': ping\n\n'), 15000);
  req.on('close', () => { clearInterval(heartbeat); duelHub.disconnect(me.id, res); });
}));

router.post('/duel/find', handle(async (req, res) => reply(res, duelHub.find(req.user.id))));
router.delete('/duel/find', handle(async (req, res) => { duelHub.cancel(req.user.id); reply(res, { ok: true }); }));
router.post('/duel/answer', handle(async (req, res) =>
  reply(res, duelHub.answer(req.user.id, req.body?.i, req.body?.choice))));
router.post('/duel/leave', handle(async (req, res) => { duelHub.leave(req.user.id); reply(res, { ok: true }); }));

// --------------------------------------------------------------- taboo

router.post('/taboo/start', handle(async (req, res) => reply(res, taboo.start(req.user.id))));
router.post('/taboo/skip', handle(async (req, res) => reply(res, taboo.skip(req.user.id))));
router.post('/taboo/buzz', handle(async (req, res) => reply(res, taboo.buzz(req.user.id))));
router.post('/taboo/stop', handle(async (req, res) => reply(res, taboo.stop(req.user.id))));

// ----------------------------------------------------------- word sprint
//
// A teacher creates a room from one or more vocabulary units; students join
// with the room code and race through every word in those units at their own
// pace once the teacher starts it.

router.get('/vocabrace/packs', handle(async (req, res) => {
  res.json({
    success: true,
    data: vocabRace.packs.map(p => ({
      key: p.key, title: p.title,
      units: p.units.map(u => ({ id: u.id, title: u.title, words: u.words.length }))
    }))
  });
}));

router.get('/vocabrace/stream', handle(async (req, res) => {
  const me = await player(req.user.id);
  res.writeHead(200, {
    'Content-Type': 'text/event-stream; charset=utf-8',
    'Cache-Control': 'no-cache, no-transform',
    Connection: 'keep-alive',
    'X-Accel-Buffering': 'no'
  });
  res.flushHeaders?.();
  await bringBackRun(req.user.id);
  vocabRace.connect(me, res);
  const heartbeat = setInterval(() => res.write(': ping\n\n'), 15000);
  req.on('close', () => { clearInterval(heartbeat); vocabRace.disconnect(me.id, res); });
}));

router.post('/vocabrace/create', handle(async (req, res) => {
  if (!isStaff(req.user)) throw new APIError('Xona faqat o’qituvchilar uchun', 403);
  reply(res, vocabRace.create(req.user.id, req.body?.packKey, req.body?.unitIds, req.body?.style));
}));
router.post('/vocabrace/solo', handle(async (req, res) => {
  await player(req.user.id);
  reply(res, vocabRace.solo(req.user.id, req.body?.packKey, req.body?.unitIds, req.body?.style));
}));
/**
 * "Uyga vazifani topshirish": only for accounts the teacher linked to a course
 * student. GET answers { linked: false } for everyone else (no option shown).
 */
router.get('/vocabrace/homework', handle(async (req, res) => {
  const student = await linkedCourseStudent(req.user.id);
  res.json({ success: true, data: student ? { linked: true, ...(await homeworkView(student, req.user.id)) } : { linked: false } });
}));
router.post('/vocabrace/homework/start', handle(async (req, res) => {
  await player(req.user.id);
  const student = await linkedCourseStudent(req.user.id);
  if (!student) throw new APIError('Bu bo‘lim faqat ustoz ro‘yxatiga qo‘shgan o‘quvchilar uchun', 403);
  const unit = req.body?.unit === 'general' ? 'general' : Number(req.body?.unit);
  let plan;
  try { plan = await homeworkPlan(student, unit, req.body?.book ? String(req.body.book) : null, req.user.id); } catch (error) { throw new APIError(error.message, 400); }
  const out = vocabRace.solo(req.user.id, plan.packKey, plan.unitIds, req.body?.style, { homework: plan.homework, perUnit: plan.perUnit });
  reply(res, out.ok ? { ...out, homework: { kind: plan.homework.kind, label: plan.homework.label, ...(plan.homework.retake ? { retake: true, before: plan.homework.before } : {}) } } : out);
}));
/**
 * "Xatolarim" (2026-10-28): every word the student got wrong, per book, until
 * they learn it by answering it right twice in a row in the revision test
 * (2026-10-30: no O'rgandim button; learning a word raises the homework
 * results it was missed in).
 */
router.get('/vocabrace/mistakes', handle(async (req, res) => {
  res.json({ success: true, data: await mistakeSummary(req.user.id) });
}));
router.get('/vocabrace/mistakes/:pack', handle(async (req, res) => {
  res.json({ success: true, data: await mistakeList(req.user.id, String(req.params.pack)) });
}));
router.post('/vocabrace/mistakes/review', handle(async (req, res) => {
  await player(req.user.id);
  const packKey = String(req.body?.packKey || '');
  const words = await reviewWords(req.user.id, packKey);
  if (!words.length) throw new APIError('Bu kitobda takrorlash uchun so‘z qolmadi', 400);
  const out = vocabRace.solo(req.user.id, packKey, [], req.body?.style, { review: words });
  reply(res, out.ok ? { ...out, review: true } : out);
}));
// A solo test waits while the student is away (2026-11-06): the app says so
// when it goes to the background, and asks where it is when it comes back.
router.post('/vocabrace/away', handle(async (req, res) => { await bringBackRun(req.user.id); reply(res, vocabRace.away(req.user.id)); }));
router.post('/vocabrace/resume', handle(async (req, res) => { await bringBackRun(req.user.id); reply(res, vocabRace.resume(req.user.id)); }));
router.post('/vocabrace/style', handle(async (req, res) => reply(res, vocabRace.setStyle(req.user.id, req.body?.style))));
router.post('/vocabrace/join', handle(async (req, res) => {
  await player(req.user.id);
  reply(res, vocabRace.join(req.user.id, req.body?.code));
}));
router.post('/vocabrace/start', handle(async (req, res) => reply(res, vocabRace.start(req.user.id))));
router.post('/vocabrace/answer', handle(async (req, res) => {
  // Brought back after a restart: the word on the student's screen is asked again, so this answer counts.
  if (await bringBackRun(req.user.id)) vocabRace.resume(req.user.id);
  reply(res, vocabRace.answer(req.user.id, req.body?.i, req.body?.choice));
}));
router.post('/vocabrace/end', handle(async (req, res) => reply(res, vocabRace.end(req.user.id))));
router.post('/vocabrace/leave', handle(async (req, res) => { await bringBackRun(req.user.id); vocabRace.leave(req.user.id); reply(res, { ok: true }); }));

export default router;
