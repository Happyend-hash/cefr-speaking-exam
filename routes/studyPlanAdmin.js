import express from 'express';
import mongoose from 'mongoose';
import CourseStudent, { LEVELS } from '../models/CourseStudent.js';
import User from '../models/User.js';
import { authorize } from '../middleware/auth.js';
import { APIError } from '../middleware/errorHandler.js';
import { STUDY_PLAN, SECTIONS } from '../content/studyPlan.js';
import { bankFor } from '../services/SpeakingBank.js';
import { isPilot, progress, summaryRow, planBooks, forgetTestProfiles, storiesOf, videosOf } from '../services/StudyPlan.js';
import { dayOf } from '../services/ParentPortal.js';

/**
 * The teacher's side of the study plan (2026-12-01), mounted at
 * /api/admin/study-plan: the group table per level, marking homework by
 * hand, "O'tdi" for a unit, the pilot switch and a student's plan start.
 */
const router = express.Router();
router.use(authorize('admin'));

const isId = id => mongoose.Types.ObjectId.isValid(id);
async function load(id) {
  if (!isId(id)) throw new APIError('Invalid id', 400);
  const s = await CourseStudent.findById(id);
  if (!s || s.removedAt) throw new APIError('Student not found', 404);
  return s;
}
const cleanDay = v => (/^\d{4}-\d{2}-\d{2}$/.test(String(v || '')) ? String(v) : dayOf());
const SECTION_KEYS = SECTIONS.map(s => s.key);

/** Website account ids by email, for the students' Xatolarim. */
async function accountIds(students) {
  const emails = students.map(s => s.accountEmail).filter(Boolean);
  const users = emails.length ? await User.find({ email: { $in: emails } }).select('email').lean() : [];
  return new Map(users.map(u => [u.email, String(u._id)]));
}

async function table(level) {
  const list = await CourseStudent.find({ level, active: true, removedAt: null }).select('-photo.data').sort({ name: 1 });
  const ids = await accountIds(list);
  const rows = [];
  for (const s of list) {
    const pilot = await isPilot(s);
    const p = pilot ? await progress(s, { userId: ids.get(s.accountEmail) || null }) : null;
    rows.push({ id: String(s._id), name: s.name, pilot, auto: pilot && !s.studyPlan, account: s.accountEmail || '', planStart: s.planStart || null, ...(p ? summaryRow(p) : {}) });
  }
  const plan = STUDY_PLAN[level] || {};
  return {
    level, levels: LEVELS.filter(l => STUDY_PLAN[l]), sections: SECTIONS,
    books: planBooks(level).map(b => ({ key: b.key, title: b.title, units: b.units.length })),
    marks: Object.fromEntries(SECTION_KEYS.filter(k => plan[k]?.marks).map(k => [k, plan[k].marks])),
    students: rows
  };
}

router.get('/', async (req, res, next) => {
  try {
    const level = STUDY_PLAN[req.query.level] ? req.query.level : 'A2';
    res.json({ success: true, data: await table(level) });
  } catch (error) { next(error); }
});

/** One student's full plan, as they see it. */
router.get('/:id', async (req, res, next) => {
  try {
    const s = await load(req.params.id);
    const ids = await accountIds([s]);
    const speakingTries = (s.planTests || []).filter(t => t.level === s.level && t.section === 'speaking')
      .sort((a, b) => new Date(b.createdAt || 0) - new Date(a.createdAt || 0)).slice(0, 40)
      .map(t => ({ key: t.key, part: t.part, item: t.item, band: t.band, max: t.max, date: t.date, transcript: t.transcript, feedback: t.feedback, audioKey: t.audioKey || null }));
    res.json({ success: true, data: { id: String(s._id), pilot: await isPilot(s), ...(await progress(s, { userId: ids.get(s.accountEmail) || null })), passed: s.planPassed || [], speakingTries } });
  } catch (error) { next(error); }
});

/** Pilot on/off for one student. */
router.post('/:id/pilot', async (req, res, next) => {
  try {
    const s = await load(req.params.id);
    s.studyPlan = Boolean(req.body?.on);
    await s.save();
    forgetTestProfiles();
    res.json({ success: true, data: await table(s.level) });
  } catch (error) { next(error); }
});

/** The day the student's level plan started (null = the start of their current level). */
router.post('/:id/start', async (req, res, next) => {
  try {
    const s = await load(req.params.id);
    const v = req.body?.date;
    if (v && !/^\d{4}-\d{2}-\d{2}$/.test(String(v))) throw new APIError('Use a date like 2026-12-01', 400);
    s.planStart = v ? String(v) : null;
    await s.save();
    res.json({ success: true, data: await table(s.level) });
  } catch (error) { next(error); }
});

/**
 * Marks for one homework, for several students at once:
 * { section, label, date, marks: [{ id, percent, note }] }. An empty percent skips that student.
 */
router.post('/marks', async (req, res, next) => {
  try {
    const { section, date, marks } = req.body || {};
    if (!SECTION_KEYS.includes(section)) throw new APIError('Unknown section', 400);
    if (!Array.isArray(marks) || !marks.length) throw new APIError('No marks', 400);
    let level = null;
    let saved = 0;
    for (const m of marks.slice(0, 80)) {
      if (m?.percent === '' || m?.percent === null || m?.percent === undefined) continue;
      const pct = Number(m.percent);
      if (!Number.isFinite(pct) || pct < 0 || pct > 100) throw new APIError('Each mark must be 0–100', 400);
      const s = await load(m.id);
      level = s.level;
      const label = String(req.body.label || STUDY_PLAN[s.level]?.[section]?.marks || '').slice(0, 80);
      s.planMarks.push({ level: s.level, section, label, date: cleanDay(date), percent: Math.round(pct), note: String(m.note || '').slice(0, 200), by: req.user.email || '' });
      await s.save();
      saved += 1;
    }
    res.json({ success: true, data: { saved, ...(level ? await table(level) : {}) } });
  } catch (error) { next(error); }
});

router.delete('/:id/marks/:mid', async (req, res, next) => {
  try {
    const s = await load(req.params.id);
    s.planMarks = (s.planMarks || []).filter(m => String(m._id) !== req.params.mid);
    await s.save();
    res.json({ success: true, data: { ok: true } });
  } catch (error) { next(error); }
});

/** "O'tdi deb belgilash": a vocabulary unit counts as passed. { book, unit, note } */
router.post('/:id/passed', async (req, res, next) => {
  try {
    const s = await load(req.params.id);
    const unit = Number(req.body?.unit);
    if (req.body?.section === 'speaking') {
      const key = String(req.body?.key || '');
      const item = (await bankFor(s.level)).flatMap(t => t.items).find(it => it.key === key);
      if (!item) throw new APIError('Choose a speaking question of this level', 400);
      s.planPassed = (s.planPassed || []).filter(p => !(p.level === s.level && p.section === 'speaking' && p.book === key));
      s.planPassed.push({ level: s.level, section: 'speaking', book: key, unit: item.seq, note: String(req.body?.note || '').slice(0, 200), by: req.user.email || '' });
      await s.save();
      return res.json({ success: true, data: { ok: true } });
    }
    if (req.body?.section === 'listening') {
      if (!videosOf(s.level).some(x => x.n === unit)) throw new APIError('Choose a video of this level', 400);
      s.planPassed = (s.planPassed || []).filter(p => !(p.level === s.level && p.section === 'listening' && p.unit === unit));
      s.planPassed.push({ level: s.level, section: 'listening', unit, note: String(req.body?.note || '').slice(0, 200), by: req.user.email || '' });
      await s.save();
      return res.json({ success: true, data: { ok: true } });
    }
    if (req.body?.section === 'reading') {
      const story = storiesOf(s.level).find(x => x.n === unit);
      if (!story) throw new APIError('Choose a story of this level', 400);
      s.planPassed = (s.planPassed || []).filter(p => !(p.level === s.level && p.section === 'reading' && p.unit === unit));
      s.planPassed.push({ level: s.level, section: 'reading', unit, note: String(req.body?.note || '').slice(0, 200), by: req.user.email || '' });
      await s.save();
      return res.json({ success: true, data: { ok: true } });
    }
    const book = String(req.body?.book || '');
    const b = planBooks(s.level).find(x => x.key === book);
    if (!b || !Number.isInteger(unit) || unit < 1 || unit > b.units.length) throw new APIError('Choose a unit of this level’s books', 400);
    s.planPassed = (s.planPassed || []).filter(p => !(p.level === s.level && p.section === 'vocab' && p.book === book && p.unit === unit));
    s.planPassed.push({ level: s.level, section: 'vocab', book, unit, note: String(req.body?.note || '').slice(0, 200), by: req.user.email || '' });
    await s.save();
    res.json({ success: true, data: { ok: true } });
  } catch (error) { next(error); }
});

router.delete('/:id/passed/:pid', async (req, res, next) => {
  try {
    const s = await load(req.params.id);
    s.planPassed = (s.planPassed || []).filter(p => String(p._id) !== req.params.pid);
    await s.save();
    res.json({ success: true, data: { ok: true } });
  } catch (error) { next(error); }
});

export default router;
