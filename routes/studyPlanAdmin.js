import express from 'express';
import os from 'os';
import multer from 'multer';
import mongoose from 'mongoose';
import GrammarUnit from '../models/GrammarUnit.js';
import KinoPart from '../models/KinoPart.js';
import DictationLesson from '../models/DictationLesson.js';
import { cleanLines, cleanQuestions as cleanKinoQuestions, cleanScript, forgetKino } from '../services/Kino.js';
import { storeVideo, deleteVideo, isVideoFile, videoUrl, cleanGrammar, nextGrammarNumber, forgetGrammarUnits, MAX_GRAMMAR_VIDEO_BYTES } from '../services/GrammarUnits.js';
import CourseStudent, { LEVELS } from '../models/CourseStudent.js';
import { courseSnapshot } from '../services/CourseCache.js';
import User from '../models/User.js';
import CourseSetting from '../models/CourseSetting.js';
import { authorize } from '../middleware/auth.js';
import { APIError } from '../middleware/errorHandler.js';
import { LIVE_LEVELS, STUDY_PLAN, SECTIONS } from '../content/studyPlan.js';
import { bankFor, BANK } from '../services/SpeakingBank.js';
import { usesLesley, lesleyMocksFor, teacherKey, mockName } from '../services/LesleyMocks.js';
import { loadAssign, levelAssign, overrides, setAssignCache, ASSIGN_SECTIONS, NOTE_KEYS, MAX_LESSON } from '../services/PlanAssign.js';
import PlanContent from '../models/PlanContent.js';
import { grammarDrafts } from '../content/grammarDrafts.js';
import { typingLevel } from '../services/Typing.js';
import { findSentences, scriptSentenceList, cutAll, recut, findAgain, cleanSegments, storeFile, deleteFile, audioUrl, forgetDictation, AUDIO_EXTS, MAX_DICTATION_AUDIO_BYTES } from '../services/Dictation.js';
import { loadPlanContent, contentRecords, nextNumber } from '../services/PlanContent.js';
import { previousPlanBooks, lessonDay, lessonFor, vocabLessons, storyDay, typingDueDay, mockDueDay, lessonOfItem, planClock, lessonsBy, forgetPlanOveralls, planRows, liveLevel, isPilot, progress, summaryRow, planBooks, planPauses, openPause, setPauseCache, planSummaries, weekSchedule, levelStart, forgetTestProfiles, storiesOf, videosOf, storyBookOf, videoBookOf, baseStories, baseVideos, videoSource } from '../services/StudyPlan.js';
import { dayOf, bookView } from '../services/ParentPortal.js';
import { grammarUnitsOf } from '../services/GrammarUnits.js';
import { kinoPartsOf } from '../services/Kino.js';
import HolidayHomework from '../models/HolidayHomework.js';
import { forgetSets, tashkentDay } from '../services/HolidaySets.js';
import { setView } from '../services/HolidayHomework.js';
import { remindSet, studentsOf, remindersOn, slotFor, REMIND_HOURS, QUIET_FROM } from '../services/HolidayReminders.js';
import { PushSubscription } from '../models/PushSubscription.js';
import { raceForAdmin, setAnimal, forgetRaces, ANIMALS } from '../services/HolidayRace.js';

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
  const s = await CourseStudent.findById(id).select('-photo.data');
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

/**
 * The teacher's own % can go into every section but vocabulary (2026-12-14): where the level has
 * no website homework yet (e.g. A1 Writing) it is the only result. section → default homework name.
 */
const markLabels = level => Object.fromEntries(SECTIONS.filter(x => x.key !== 'vocab')
  .map(x => [x.key, STUDY_PLAN[level]?.[x.key]?.marks || `${x.name} homework`]));

/** Vocabulary results of books that are not in the level's plan: shown apart, not counted (2026-12-14). */
function otherVocabBooks(s) {
  const inPlan = new Set(planBooks(s.level).map(b => b.key));
  const byBook = new Map();
  for (const r of s.vocab || []) {
    const key = r.book || '';
    if (inPlan.has(key)) continue;
    if (!byBook.has(key)) byBook.set(key, []);
    byBook.get(key).push(r);
  }
  const order = (a, b) => (a.date < b.date ? -1 : a.date > b.date ? 1 : new Date(a.createdAt || 0) - new Date(b.createdAt || 0));
  return [...byBook].map(([key, list]) => {
    const latest = new Map();
    for (const r of list.slice().sort(order)) latest.set(r.unit, r);
    const units = [...latest.values()].sort((a, b) => a.unit - b.unit).map(r => ({ unit: r.unit, percent: r.percent, date: r.date, via: r.via }));
    const levels = [...new Set(list.map(r => r.level))];
    return {
      key, levels, units,
      title: key ? (bookView(key)?.title || key) : 'Results without a book',
      average: units.length ? Math.round(units.reduce((a, u) => a + u.percent, 0) / units.length) : null
    };
  }).sort((a, b) => a.title.localeCompare(b.title));
}

/** The last day the student did homework on the website (plan tests, vocabulary units, speaking mocks), or null. */
export function lastActive(s) {
  const days = [
    ...(s.planTests || []).map(t => t.date),
    ...(s.vocab || []).filter(r => r.via === 'online').map(r => r.date),
    ...(s.speakingMocks || []).map(m => (m.startedAt ? new Date(m.startedAt).toISOString().slice(0, 10) : null))
  ].filter(Boolean).sort();
  return days.length ? days[days.length - 1] : null;
}

/** The students of some groups who are studying now, from the list kept in memory (2026-12-23) — read only. */
const activeIn = async levels => (await courseSnapshot()).list.filter(s => s.active === true && levels.includes(s.level));

async function table(level, { fresh = false } = {}) {
  const [{ users }, list] = await Promise.all([courseSnapshot(), activeIn([level])]);
  const ids = new Map(users.map(u => [u.email, String(u._id)]));
  const byId = await planRows(list, ids, { fresh });
  const rows = list.map(s => {
    const row = byId.get(String(s._id)), pilot = Boolean(row), live = liveLevel(s);
    return { id: String(s._id), name: s.name, pilot, live, auto: pilot && !s.studyPlan && !live, account: s.accountEmail || '', planStart: s.planStart || null, start: pilot ? levelStart(s) : null, lastActive: lastActive(s), ...(row || {}) };
  });
  const plan = STUDY_PLAN[level] || {};
  const pauses = await planPauses();
  const now = openPause(pauses, level);
  return {
    level, levels: LEVELS.filter(l => STUDY_PLAN[l]), sections: SECTIONS, live: LIVE_LEVELS[level] || null,
    paused: now ? { from: now.from } : null,
    pausedLevels: [...new Set(pauses.filter(p => !p.to).map(p => p.level))],
    pauses: pauses.filter(p => p.level === level).slice(-6),
    books: planBooks(level).map(b => ({ key: b.key, title: b.title, units: b.units.length })),
    marks: markLabels(level),
    students: rows,
    // some rows are from more than a minute ago: the panel asks again with ?fresh=1
    stale: Boolean(byId.stale)
  };
}

router.get('/', async (req, res, next) => {
  try {
    const level = STUDY_PLAN[req.query.level] ? req.query.level : 'A2';
    res.json({ success: true, data: await table(level, { fresh: req.query.fresh === '1' }) });
  } catch (error) { next(error); }
});

/**
 * Every plan group at a glance (2026-12-17, the redesigned Study plan): status, students on the plan, their
 * average and how many are behind, plus names for the search box.
 */
router.get('/groups', async (req, res, next) => {
  try {
    const pauses = await planPauses();
    const levels = LEVELS.filter(l => STUDY_PLAN[l]);
    const all = await activeIn(levels);
    const sums = await planSummaries(all);
    const groups = levels.map(level => {
      const list = all.filter(s => s.level === level);
      const onPlan = list.filter(s => sums.has(String(s._id)));
      // The group's average of each student's latest homework % (2026-12-22), not of the all-homework overall.
      const pcts = onPlan.map(s => sums.get(String(s._id)).latest).filter(v => v !== null && v !== undefined);
      const paused = openPause(pauses, level);
      return {
        level, live: LIVE_LEVELS[level] || null, paused: paused ? { from: paused.from } : null,
        students: list.length, onPlan: onPlan.length,
        average: pcts.length ? Math.round(pcts.reduce((a, b) => a + b, 0) / pcts.length) : null,
        behind: paused ? 0 : onPlan.filter(s => sums.get(String(s._id)).onPlan === false).length,
        names: list.map(s => ({ id: String(s._id), name: s.name }))
      };
    });
    res.json({ success: true, data: { groups } });
  } catch (error) { next(error); }
});

/** What becomes due in a group over the next seven plan days ("This week's homework"). */
/** The group's start: its go-live day, else the most common start among its plan students (null: nobody yet). */
async function groupStart(level) {
  if (LIVE_LEVELS[level]) return LIVE_LEVELS[level];
  const list = await activeIn([level]);
  const starts = [];
  for (const s of list) if (await isPilot(s)) starts.push(levelStart(s));
  const count = new Map();
  for (const d of starts) count.set(d, (count.get(d) || 0) + 1);
  return [...count.entries()].sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))[0]?.[0] || null;
}

router.get('/week', async (req, res, next) => {
  try {
    const level = STUDY_PLAN[req.query.level] ? req.query.level : null;
    if (!level) throw new APIError('Unknown group', 400);
    const start = await groupStart(level);
    res.json({ success: true, data: start ? await weekSchedule(level, { start }) : { level, start: null, days: [] } });
  } catch (error) { next(error); }
});

// ------------------------------------------------------------ assign homework (2026-12-19)
//
// Jamshid: "Let me assign the homeworks for student for each level of study plan. there should be a window where
// I assign all the homework make it easy and simple to assign". One window per group: pick a lesson, tick what it
// should have (the plan's homework is ticked already), Assign. Only what differs from the plan is kept
// (services/PlanAssign.js); the test profile follows it at once, every student once the group's switch is on.

const addDays = (d, n) => new Date(Date.parse(`${d}T00:00:00Z`) + n * 864e5).toISOString().slice(0, 10);
const ASSIGN_NAMES = { vocab: 'Vocabulary', grammar: 'Grammar', reading: 'Reading', video: 'Short video', typing: 'Eshit va yoz', lesley: 'Speaking with Lesley' };

/** Every homework item of a level, section by section, each with the plan's lesson and the lesson it is set for now. */
export async function assignItems(level, start, a) {
  const ov = overrides(a);
  const plan = STUDY_PLAN[level];
  const levelDays = (plan.months || 3) * 30;
  const item = (section, key, label, title, def) => ({ key: String(key), label, title: title || '', def, lesson: lessonOfItem(ov, section, key, def), moved: ov(section, key) !== undefined });
  const out = [];
  const books = planBooks(level);
  const defs = vocabLessons(level, books, start);
  let i = 0;
  const groups = books.map(b => ({ title: b.title, items: b.units.map(u => item('vocab', `${b.key}:${u.n}`, `Unit ${u.n}`, u.title, defs[i++])) }));
  if (groups.length) out.push({ key: 'vocab', name: ASSIGN_NAMES.vocab, groups });
  const grammar = await grammarUnitsOf(level).catch(() => []);
  if (grammar.length) out.push({ key: 'grammar', name: ASSIGN_NAMES.grammar, groups: [{ title: '', items: grammar.map((g, k) => item('grammar', g.n, `Unit ${g.n}`, g.title, k + 1)) }] });
  const stories = storiesOf(level);
  if (stories.length) out.push({ key: 'reading', name: ASSIGN_NAMES.reading, groups: [{ title: '', items: stories.map(st => item('reading', st.n, `Passage ${st.n}`, st.title, lessonFor(storyDay(st, stories)))) }] });
  const videos = videosOf(level);
  if (videos.length) out.push({ key: 'video', name: ASSIGN_NAMES.video, groups: [{ title: '', items: videos.map(v => item('video', v.n, `Video ${v.n}`, v.title, lessonFor(storyDay(v, videos)))) }] });
  const typing = typingLevel(level)?.lessons || [];
  if (typing.length) out.push({ key: 'typing', name: ASSIGN_NAMES.typing, groups: [{ title: '', items: typing.map(l => item('typing', l.n, `Lesson ${l.n}`, l.title, lessonFor(typingDueDay(l.n).day))) }] });
  if (usesLesley(level)) {
    const mocks = await lesleyMocksFor(level).catch(() => []);
    if (mocks.length) out.push({ key: 'lesley', name: ASSIGN_NAMES.lesley, groups: [{ title: '', items: mocks.map(m => item('lesley', m.n, `Mock ${m.n}`, mockName(m), lessonFor(mockDueDay(m.n, mocks.length, levelDays)))) }] });
  }
  return out;
}

export async function assignView(level) {
  const a = levelAssign(await loadAssign(), level);
  const start = await groupStart(level);
  const today = dayOf();
  const clock = start ? planClock({ level, planStart: start }, today, await planPauses()) : null;
  const held = clock ? lessonsBy(clock.day) : 0;
  const sections = await assignItems(level, start || today, a);
  const all = sections.flatMap(sec => sec.groups.flatMap(g => g.items));
  const last = Math.min(MAX_LESSON, Math.max(held + 1, ...all.map(x => x.def), ...all.map(x => x.lesson)));
  const lessons = Array.from({ length: last }, (_, k) => {
    const n = k + 1;
    return { n, date: clock && !clock.paused ? addDays(today, lessonDay(n) - clock.day) : null, note: a.notes[String(n)] || null };
  });
  const plan = STUDY_PLAN[level] || {};
  return {
    level, live: a.live, groupLive: LIVE_LEVELS[level] || null, start, held, next: held + 1,
    paused: clock?.paused ? { from: clock.paused.from } : null,
    lessons, sections,
    noteLabels: { writing: plan.writing?.marks || 'Writing', listenwrite: plan.listening?.marks || 'Listen and Write', speaking: plan.speaking?.marks || 'Speaking' },
    changed: all.filter(x => x.moved).length, by: a.by, at: a.at
  };
}

/** Save one change to a level's record (in the course settings) and forget the cached copies. */
async function saveAssign(level, change, by) {
  const doc = await CourseSetting.findOneAndUpdate({ key: 'course' }, { $setOnInsert: { key: 'course' } }, { upsert: true, new: true });
  const all = { ...(doc.planAssign || {}) };
  const rec = levelAssign(all, level);
  change(rec);
  all[level] = { live: rec.live, items: rec.items, notes: rec.notes, by: by || '', at: new Date() };
  doc.planAssign = all;
  doc.markModified('planAssign');
  await doc.save();
  setAssignCache(doc.planAssign);
  forgetPlanOveralls();
}

/**
 * One lesson assigned, on a level's record (levelAssign shape): ticked items are set for `lesson` (no record where
 * that is the plan's own lesson), items that were set for it and are not ticked any more are taken off (0).
 * `body`: { items: { section: [keys] }, notes: { writing, listenwrite, speaking } }; a section left out stays.
 */
export function applyAssign(rec, sections, lesson, body = {}) {
  for (const sec of ASSIGN_SECTIONS) {
    const picked = body?.items?.[sec];
    if (!Array.isArray(picked)) continue;
    const want = new Set(picked.map(String));
    const list = (sections.find(x => x.key === sec)?.groups || []).flatMap(g => g.items);
    const m = rec.items[sec];
    for (const it of list) {
      if (want.has(it.key)) { if (it.def === lesson) delete m[it.key]; else m[it.key] = lesson; }
      else if (it.lesson === lesson) m[it.key] = 0;
    }
  }
  if (body?.notes && typeof body.notes === 'object') {
    const entry = {};
    for (const key of NOTE_KEYS) {
      const text = String(body.notes[key] ?? '').replace(/\s+/g, ' ').trim().slice(0, 300);
      if (text) entry[key] = text;
    }
    if (Object.keys(entry).length) rec.notes[String(lesson)] = entry; else delete rec.notes[String(lesson)];
  }
  return rec;
}

/** Back to the plan: one lesson (its own homework comes back, items moved into it go home), or every lesson (null). */
export function resetAssign(rec, sections, lesson = null) {
  if (lesson === null) {
    for (const sec of ASSIGN_SECTIONS) rec.items[sec] = {};
    rec.notes = {};
    return rec;
  }
  for (const sec of sections) {
    const m = rec.items[sec.key];
    for (const it of sec.groups.flatMap(g => g.items)) if (it.def === lesson || m[it.key] === lesson) delete m[it.key];
  }
  delete rec.notes[String(lesson)];
  return rec;
}

const assignLevel = v => {
  const level = String(v || '');
  if (!STUDY_PLAN[level]) throw new APIError('Unknown group', 400);
  return level;
};
const assignLesson = v => {
  const n = Number(v);
  if (!Number.isInteger(n) || n < 1 || n > MAX_LESSON) throw new APIError(`Pick a lesson from 1 to ${MAX_LESSON}`, 400);
  return n;
};

router.get('/assign', async (req, res, next) => {
  try { res.json({ success: true, data: await assignView(assignLevel(req.query.level)) }); } catch (error) { next(error); }
});

/**
 * Assign one lesson's homework: { level, lesson, items: { vocab: ['essential-2:5', …], grammar: [4], reading: [7],
 * video: [7], typing: [7], lesley: [3] }, notes: { writing, listenwrite, speaking } }. A section left out of `items`
 * stays as it is. Ticked items are set for this lesson; items that were set for it and are no longer ticked are
 * taken off (they wait, not set, until they are ticked for a lesson again).
 */
router.post('/assign', async (req, res, next) => {
  try {
    const level = assignLevel(req.body?.level);
    const lesson = assignLesson(req.body?.lesson);
    const a = levelAssign(await loadAssign(), level);
    const sections = await assignItems(level, (await groupStart(level)) || dayOf(), a);
    await saveAssign(level, rec => applyAssign(rec, sections, lesson, req.body), req.user?.email);
    res.json({ success: true, data: await assignView(level) });
  } catch (error) { next(error); }
});

/** Back to the plan: { level, lesson } for one lesson (its own homework comes back, moved items go home), { level } for all. */
router.post('/assign/reset', async (req, res, next) => {
  try {
    const level = assignLevel(req.body?.level);
    const lesson = req.body?.lesson === undefined || req.body?.lesson === null || req.body?.lesson === 'all' ? null : assignLesson(req.body.lesson);
    const a = levelAssign(await loadAssign(), level);
    const sections = await assignItems(level, (await groupStart(level)) || dayOf(), a);
    await saveAssign(level, rec => resetAssign(rec, sections, lesson), req.user?.email);
    res.json({ success: true, data: await assignView(level) });
  } catch (error) { next(error); }
});

/** Who follows the group's assigned homework: { level, on: true } every student, false only the test profile. */
router.post('/assign/live', async (req, res, next) => {
  try {
    const level = assignLevel(req.body?.level);
    const on = req.body?.on === true || req.body?.on === 'true';
    await saveAssign(level, rec => { rec.live = on; }, req.user?.email);
    res.json({ success: true, data: await assignView(level) });
  } catch (error) { next(error); }
});

// ------------------------------------------------------------ holiday homework (2026-12-26)
//
// Jamshid: "allow me set homework for my students during the holiday. Let me put deadline and the set of homework
// for this deadline. And undone homework should go to those students as reminder to their phone … So I set homework
// for certain period and they do." A set = a group, first day, deadline, the website items (the same list as Assign
// homework) and book homework as text. Its items open for the students; reminders go to phones
// (services/HolidayReminders.js). Only the test profile sees a set until its "every student" switch is on.

const isDay = v => /^\d{4}-\d{2}-\d{2}$/.test(String(v || '')) && !Number.isNaN(Date.parse(`${v}T00:00:00Z`));
const HOLIDAY_LABEL = {
  vocab: (it, g) => `${g.title} · ${it.label}`,
  grammar: it => `Grammar ${it.label}`,
  reading: it => it.label,
  video: it => it.label,
  typing: it => `Eshit va yoz ${it.label}`,
  lesley: it => `Lesley ${it.label}`
};

/** The level's items to pick from (every item, by section), as the window lists them. */
async function holidayCatalog(level) {
  const a = levelAssign(await loadAssign(), level);
  const sections = await assignItems(level, (await groupStart(level)) || dayOf(), a);
  // The vocabulary books of the levels below (2026-12-26, Jamshid: "For groups above A1 level, vocabulary books below
  // level should be seen so that I can give them as homework in tatil homework section"): every unit, after the group's own.
  const lower = previousPlanBooks(level).flatMap(({ level: l, books }) => books.map(b => ({
    title: `${b.title} (${l})`, book: b.title, items: b.units.map(u => ({ key: `${b.key}:${u.n}`, label: `Unit ${u.n}`, title: u.title || '' }))
  })));
  if (lower.length) {
    let vocab = sections.find(sec => sec.key === 'vocab');
    if (!vocab) { vocab = { key: 'vocab', name: ASSIGN_NAMES.vocab, groups: [] }; sections.unshift(vocab); }
    vocab.groups = [...vocab.groups, ...lower];
  }
  return sections.map(sec => ({ key: sec.key, name: sec.name, groups: sec.groups.map(g => ({ title: g.title, items: g.items.map(it => ({ key: it.key, label: it.label, title: it.title, name: HOLIDAY_LABEL[sec.key](it, g.book ? { title: g.book } : g) })) })) }));
}

function holidayRow(set) {
  return {
    id: String(set._id), level: set.level, title: set.title, from: set.from, deadline: set.deadline, live: Boolean(set.live), remind: set.remind !== false,
    items: (set.items || []).map(it => ({ section: it.section, key: it.key, label: it.label, title: it.title || '' })), tasks: set.tasks || [],
    sent: (set.sentSlots || []).slice(-6), next: nextRound(set), by: set.createdBy || '', updatedAt: set.updatedAt, raceLive: Boolean(set.raceLive)
  };
}

/** When the next reminder round goes, as "2026-12-27 18:00" (Tashkent), or '' once the set is over. */
function nextRound(set) {
  if (set.remind === false) return '';
  const now = Date.now();
  for (let k = 0; k < 24 * 40; k += 1) {
    const t = now + k * 3600_000;
    const day = tashkentDay(t);
    if (day > set.deadline) return '';
    const slot = slotFor(set, t);
    if (slot) return slot.replace('@', ' ') + ':00';
  }
  return '';
}

async function holidayList(level) {
  const sets = await HolidayHomework.find({ level, removedAt: null }).sort({ from: -1, createdAt: -1 }).limit(30).lean();
  return {
    level, today: tashkentDay(), sets: sets.map(holidayRow), catalog: await holidayCatalog(level),
    rules: { daily: REMIND_HOURS.daily, lastDays: REMIND_HOURS.lastDays, quietFrom: QUIET_FROM }
  };
}

async function holidaySet(id) {
  if (!isId(id)) throw new APIError('Invalid id', 400);
  const set = await HolidayHomework.findOne({ _id: id, removedAt: null });
  if (!set) throw new APIError('Holiday homework not found', 404);
  return set;
}

const holidayChanged = () => { forgetSets(); forgetPlanOveralls(); forgetRaces(); };

router.get('/holiday', async (req, res, next) => {
  try { res.json({ success: true, data: await holidayList(assignLevel(req.query.level)) }); } catch (error) { next(error); }
});

/**
 * Make or change a set: { id?, level, title, from, deadline, items: { vocab: ['essential-2:5'], grammar: ['4'], … },
 * tasks: ['Translate & Write, 1–20'] }. Items not in the level's list are left out.
 */
router.post('/holiday', async (req, res, next) => {
  try {
    const b = req.body || {};
    const level = assignLevel(b.level);
    const from = String(b.from || '');
    const deadline = String(b.deadline || '');
    if (!isDay(from) || !isDay(deadline)) throw new APIError('Pick the first day and the deadline', 400);
    if (deadline < from) throw new APIError('The deadline is before the first day', 400);
    if (deadline < tashkentDay()) throw new APIError('The deadline has already passed', 400);
    const catalog = await holidayCatalog(level);
    const items = [];
    for (const sec of catalog) {
      const want = new Set((Array.isArray(b.items?.[sec.key]) ? b.items[sec.key] : []).map(String));
      for (const g of sec.groups) for (const it of g.items) if (want.has(it.key)) items.push({ section: sec.key, key: it.key, label: it.name, title: it.title || '' });
    }
    const tasks = (Array.isArray(b.tasks) ? b.tasks : String(b.tasks || '').split('\n'))
      .map(t => String(t).replace(/\s+/g, ' ').trim().slice(0, 200)).filter(Boolean).slice(0, 20);
    if (!items.length && !tasks.length) throw new APIError('Tick some homework or write a book task', 400);
    const title = String(b.title || '').replace(/\s+/g, ' ').trim().slice(0, 80) || 'Ta’til vazifasi';
    let set;
    if (b.id) {
      set = await holidaySet(b.id);
      if (set.level !== level) throw new APIError('This set belongs to another group', 400);
      Object.assign(set, { title, from, deadline, items, tasks });
      await set.save();
    } else {
      set = await HolidayHomework.create({ level, title, from, deadline, items, tasks, live: false, remind: true, createdBy: req.user?.email || '' });
    }
    holidayChanged();
    res.json({ success: true, data: { ...(await holidayList(level)), saved: String(set._id) } });
  } catch (error) { next(error); }
});

/** { on }: every student of the group (true) or only the test profile (false). */
router.post('/holiday/:id/live', async (req, res, next) => {
  try {
    const set = await holidaySet(req.params.id);
    set.live = req.body?.on === true || req.body?.on === 'true';
    await set.save();
    holidayChanged();
    res.json({ success: true, data: await holidayList(set.level) });
  } catch (error) { next(error); }
});

/** { on }: phone reminders for the set on or off. */
router.post('/holiday/:id/remind', async (req, res, next) => {
  try {
    const set = await holidaySet(req.params.id);
    set.remind = req.body?.on === true || req.body?.on === 'true';
    await set.save();
    holidayChanged();
    res.json({ success: true, data: await holidayList(set.level) });
  } catch (error) { next(error); }
});

router.delete('/holiday/:id', async (req, res, next) => {
  try {
    const set = await holidaySet(req.params.id);
    set.removedAt = new Date();
    await set.save();
    holidayChanged();
    res.json({ success: true, data: await holidayList(set.level) });
  } catch (error) { next(error); }
});

/** Each student of the set: done / total, what is not done, phone and reminder switch. */
router.get('/holiday/:id/students', async (req, res, next) => {
  try {
    const set = (await holidaySet(req.params.id)).toObject();
    const students = await studentsOf(set);
    const users = await User.find({ email: { $in: students.map(s => s.accountEmail) } }).select('email preferences').lean();
    const byEmail = new Map(users.map(u => [String(u.email).toLowerCase(), u]));
    const phones = new Set((await PushSubscription.distinct('user', { user: { $in: users.map(u => u._id) } })).map(String));
    const rows = await mapRows(students, async s => {
      const u = byEmail.get(String(s.accountEmail).toLowerCase());
      const p = await progress(s, { userId: u?._id || null });
      const v = setView(set, p);
      return { id: String(s._id), name: s.name, done: v.done, total: v.total, undone: v.items.filter(x => !x.done).map(x => x.label), phone: u ? phones.has(String(u._id)) : false, reminders: u ? remindersOn(u) : null, account: Boolean(u) };
    });
    rows.sort((a, b) => (a.done / Math.max(1, a.total)) - (b.done / Math.max(1, b.total)) || a.name.localeCompare(b.name));
    res.json({ success: true, data: { id: String(set._id), live: Boolean(set.live), students: rows } });
  } catch (error) { next(error); }
});

/**
 * The homework race of a set (2026-12-26): GET → the race (each student's animal, per-part and overall counts,
 * "+N bugun"), drawn in the browser as a picture and a short video (public/race.js). `?fresh=1` reads it again now.
 */
router.get('/holiday/:id/race', async (req, res, next) => {
  try {
    await holidaySet(req.params.id);
    const race = await raceForAdmin(req.params.id, { fresh: req.query.fresh === '1' });
    res.json({ success: true, data: { race, animals: ANIMALS } });
  } catch (error) { next(error); }
});

/** { on }: the students of the group see the race on their Ta'til vazifasi screen (off = only the test profile). */
router.post('/holiday/:id/race/live', async (req, res, next) => {
  try {
    const set = await holidaySet(req.params.id);
    set.raceLive = req.body?.on === true || req.body?.on === 'true';
    await set.save();
    holidayChanged();
    forgetRaces(set._id);
    res.json({ success: true, data: await holidayList(set.level) });
  } catch (error) { next(error); }
});

/** { student, animal }: another animal for a student (the one who had it gets theirs). */
router.post('/holiday/:id/race/animal', async (req, res, next) => {
  try {
    await holidaySet(req.params.id);
    const animal = String(req.body?.animal || '');
    if (!ANIMALS.includes(animal)) throw new APIError('Pick one of the animals', 400);
    if (!isId(req.body?.student)) throw new APIError('Invalid student', 400);
    await setAnimal(req.params.id, String(req.body.student), animal);
    res.json({ success: true, data: { race: await raceForAdmin(req.params.id, { fresh: true }), animals: ANIMALS } });
  } catch (error) { next(error); }
});

/** The teacher's check: the reminder goes to his test profile's phone now, whatever the hour. */
router.post('/holiday/:id/test', async (req, res, next) => {
  try {
    const set = (await holidaySet(req.params.id)).toObject();
    const r = await remindSet(set, { onlyTest: true, force: true });
    res.json({ success: true, data: r });
  } catch (error) { next(error); }
});

/** A few students at a time (each one's plan is worked out). */
async function mapRows(list, fn, limit = 4) {
  const out = new Array(list.length);
  let next = 0;
  const worker = async () => { while (next < list.length) { const i = next++; out[i] = await fn(list[i]).catch(error => ({ name: list[i].name, error: error.message, done: 0, total: 0, undone: [] })); } };
  await Promise.all(Array.from({ length: Math.min(limit, list.length) }, worker));
  return out;
}

/**
 * Pause or resume a group's homework (2026-12-17, holidays): { level, on: false } pauses from today,
 * { level, on: true } turns it back on. Paused days don't count on the plan's clock and nobody is "orqada".
 */
router.post('/pause', async (req, res, next) => {
  try {
    const level = String(req.body?.level || '');
    if (!STUDY_PLAN[level]) throw new APIError('Unknown group', 400);
    const today = dayOf();
    const doc = await CourseSetting.findOneAndUpdate({ key: 'course' }, { $setOnInsert: { key: 'course' } }, { upsert: true, new: true });
    const list = doc.planPauses || [];
    const open = list.find(p => p.level === level && !p.to);
    if (req.body?.on === false || req.body?.on === 'false') {
      if (!open) list.push({ level, from: today, to: null, by: req.user?.email || '' });
    } else if (open) {
      // Turned back on the same day it was paused: no day was lost, so the pause is dropped.
      if (open.from === today) list.splice(list.indexOf(open), 1); else open.to = today;
    }
    doc.planPauses = list.slice(-200);
    doc.markModified('planPauses');
    await doc.save();
    setPauseCache(doc.planPauses.map(p => ({ level: p.level, from: p.from, to: p.to || null })));
    res.json({ success: true, data: await table(level) });
  } catch (error) { next(error); }
});

// ------------------------------------------------------------ the plan's homework list (2026-12-04)
//
// Everything a level's plan gives, so the teacher can check it all landed;
// stories and videos can be removed (hidden — results kept, Restore brings
// them back) and new ones added. Only pilot students see the plan.

const levelOf = v => (STUDY_PLAN[v] ? v : null);
const SECTION_OF = { reading: { bookOf: storyBookOf, base: baseStories, list: storiesOf, name: 'story' }, listening: { bookOf: videoBookOf, base: baseVideos, list: videosOf, name: 'video' } };
const sectionOf = v => {
  if (!SECTION_OF[v]) throw new APIError('Choose reading or listening', 400);
  return SECTION_OF[v];
};
const str = (v, max) => String(v ?? '').replace(/\s+/g, ' ').trim().slice(0, max);

/** The YouTube id from a link or the id itself. */
export function youtubeId(v) {
  const s = String(v || '').trim();
  return (s.match(/(?:[?&]v=|youtu\.be\/|\/embed\/|\/shorts\/|\/live\/)([\w-]{11})(?![\w-])/) || s.match(/^([\w-]{11})$/))?.[1] || null;
}

/** Questions from the Admin form: multiple choice (2–4 options) or, for stories, a typed gap answer. */
export function cleanQuestions(list, { min, max, gaps = false }) {
  if (!Array.isArray(list)) throw new APIError('Add the questions', 400);
  const out = list.map((q, i) => {
    const text = str(q?.q, 300);
    if (!text) throw new APIError(`Question ${i + 1}: write the question`, 400);
    if (gaps && q?.type === 'gap') {
      const answer = str(q.answer, 80);
      if (!answer) throw new APIError(`Question ${i + 1}: write the answer for the gap`, 400);
      return { type: 'gap', q: text, answer };
    }
    const options = (Array.isArray(q?.options) ? q.options : []).map(o => str(o, 160)).filter(Boolean);
    if (options.length < 2 || options.length > 4) throw new APIError(`Question ${i + 1}: give 2–4 options`, 400);
    if (new Set(options.map(o => o.toLowerCase())).size !== options.length) throw new APIError(`Question ${i + 1}: two options are the same`, 400);
    const answer = Number(q?.answer);
    if (!Number.isInteger(answer) || answer < 0 || answer >= options.length) throw new APIError(`Question ${i + 1}: choose the right option`, 400);
    return gaps ? { type: 'mc', q: text, options, answer } : { q: text, options, answer };
  });
  if (out.length < min || out.length > max) throw new APIError(min === max ? `A ${gaps ? 'story' : 'video'} needs exactly ${min} questions` : `Give ${min}–${max} questions`, 400);
  return out;
}

/** A new video or story from the Admin form, checked. */
export function cleanItem(section, body, existing = []) {
  const title = str(body?.title, 120);
  if (!title) throw new APIError('Write a title', 400);
  if (section === 'listening') {
    const youtube = youtubeId(body?.youtube);
    if (!youtube) throw new APIError('Paste a YouTube link (or its 11-character id)', 400);
    if (existing.some(x => x.youtube === youtube)) throw new APIError('This video is already in this level’s plan', 400);
    return { title, youtube, questions: cleanQuestions(body?.questions, { min: 5, max: 5 }) };
  }
  const text = String(body?.text ?? '').split(/\n\s*\n/).map(p => p.replace(/\s+/g, ' ').trim()).filter(Boolean);
  if (!text.length) throw new APIError('Write the story text', 400);
  if (text.length > 30 || text.join(' ').length > 12000) throw new APIError('The story is too long (30 paragraphs, 12,000 characters at most)', 400);
  const words = String(body?.words ?? '').split('\n').map(l => l.trim()).filter(Boolean).slice(0, 40).map(l => {
    const [en, ...rest] = l.split(/\s+[-–—=:]\s+/);
    return { en: str(en, 60), uz: str(rest.join(' - '), 120) };
  }).filter(w => w.en && w.uz);
  return { title, grammar: str(body?.grammar, 120), text, words, questions: cleanQuestions(body?.questions, { min: 5, max: 10, gaps: true }) };
}

/** How many online attempts each story / video of the level has (all students). */
async function triesBy(level) {
  const rows = await CourseStudent.aggregate([
    { $match: { 'planTests.0': { $exists: true } } },
    { $unwind: '$planTests' },
    { $match: { 'planTests.level': level, 'planTests.section': { $in: ['reading', 'listening', 'grammar', 'kino'] } } },
    { $group: { _id: { s: '$planTests.section', n: '$planTests.item' }, tries: { $sum: 1 }, students: { $addToSet: '$_id' } } }
  ]);
  return new Map(rows.map(r => [`${r._id.s}:${r._id.n}`, { tries: r.tries, students: r.students.length }]));
}

const grammarRow = tries => u => ({
  id: String(u._id), n: u.n, title: u.title, removed: u.removed, questions: u.questions.length,
  video: u.video?.key ? { name: u.video.name, size: u.video.size, url: videoUrl(u.video.key) } : null,
  ...(tries.get(`grammar:${u.n}`) || { tries: 0, students: 0 })
});

const kinoRow = tries => p => ({
  id: String(p._id), n: p.n, title: p.title, removed: p.removed, lines: p.lines.length, questions: p.questions.length,
  youtube: p.youtube || '', start: p.start || 0, end: p.end || 0,
  video: p.video?.key ? { name: p.video.name, size: p.video.size, url: videoUrl(p.video.key) } : null,
  ...(tries.get(`kino:${p.n}`) || { tries: 0, students: 0 })
});

async function contentOf(level) {
  const plan = STUDY_PLAN[level];
  const tries = await triesBy(level);
  const items = section => {
    const S = SECTION_OF[section];
    const book = S.bookOf(level);
    const base = S.base(book);
    const records = contentRecords(section, book);
    const shown = S.list(level).map(x => ({
      n: x.n, week: x.week, title: x.title, youtube: x.youtube || null, questions: (x.questions || []).length,
      added: Boolean(x.added), ...(tries.get(`${section}:${x.n}`) || { tries: 0, students: 0 })
    }));
    const removed = records.filter(r => r.removed).map(r => {
      const item = r.added ? r.data : base.find(x => x.n === r.n);
      return { n: r.n, title: item?.title || `#${r.n}`, youtube: item?.youtube || null, added: r.added, ...(tries.get(`${section}:${r.n}`) || { tries: 0, students: 0 }) };
    });
    return { book, written: base.length, added: records.filter(r => r.added && !r.removed).length, items: shown, removed };
  };
  const bank = await bankFor(level);
  const grammarUnits = await GrammarUnit.find({ level }).sort({ n: 1 }).lean();
  const kinoParts = await KinoPart.find({ level }).sort({ n: 1 }).lean();
  const dictation = await DictationLesson.find({ level }).sort({ n: 1 }).select('n title sentences.start sentences.end source.duration source.name removed').lean();
  return {
    level, levels: LEVELS.filter(l => STUDY_PLAN[l]),
    vocab: planBooks(level).map(b => ({ key: b.key, title: b.title, units: b.units.length, words: b.units.reduce((a, u) => a + (u.words || 0), 0), list: b.units.map(u => ({ n: u.n, title: u.title, words: u.words || 0 })) })),
    reading: { ...items('reading'), marks: plan.reading?.marks || '' },
    listening: { ...items('listening'), marks: plan.listening?.marks || '', source: videoSource(level).source,
      typing: (data => (data ? { lessons: data.lessons.length, sentences: data.lessons.reduce((a, l) => a + l.sentences.length, 0) } : null))(typingLevel(level)),
      dictation: dictation.map(l => ({ id: String(l._id), n: l.n, title: l.title, sentences: l.sentences.length, seconds: Math.round(l.source?.duration || 0), file: l.source?.name || '', removed: l.removed })) },
    speaking: {
      marks: plan.speaking?.marks || '',
      tracks: (BANK[level] || []).map(cfg => {
        const t = bank.find(x => x.part === cfg.part);
        return { part: cfg.part, name: t?.name || `Part ${cfg.part}`, planned: cfg.count, ready: t ? t.items.length : 0, items: (t?.items || []).map(it => ({ seq: it.seq, lesson: it.lesson, mock: it.mockTitle, text: it.text })) };
      })
    },
    grammar: { marks: plan.grammar?.marks || '', coming: plan.grammar?.coming || '', units: grammarUnits.map(grammarRow(tries)) },
    writing: { marks: plan.writing?.marks || '' },
    kino: { parts: kinoParts.map(kinoRow(tries)) }
  };
}

router.get('/content', async (req, res, next) => {
  try {
    const level = levelOf(req.query.level) || 'A2';
    res.json({ success: true, data: await contentOf(level) });
  } catch (error) { next(error); }
});

/** One story or video with its questions and answers, to look through. */
router.get('/content/:section/:n', async (req, res, next) => {
  try {
    const level = levelOf(req.query.level);
    if (!level) throw new APIError('Choose a level', 400);
    const S = sectionOf(req.params.section);
    const n = Number(req.params.n);
    const book = S.bookOf(level);
    const rec = contentRecords(req.params.section, book).find(r => r.n === n);
    const item = S.list(level).find(x => x.n === n) || (rec?.added ? { ...rec.data, n } : S.base(book).find(x => x.n === n));
    if (!item) throw new APIError(`No such ${S.name}`, 404);
    res.json({ success: true, data: { ...item, removed: Boolean(rec?.removed) } });
  } catch (error) { next(error); }
});

/** Add a story or video at the end of the level's list. */
router.post('/content/:section', async (req, res, next) => {
  try {
    const level = levelOf(req.body?.level);
    if (!level) throw new APIError('Choose a level', 400);
    const S = sectionOf(req.params.section);
    const book = S.bookOf(level);
    await loadPlanContent();
    const all = [...S.base(book), ...contentRecords(req.params.section, book).filter(r => r.added).map(r => r.data || {})];
    const data = cleanItem(req.params.section, req.body?.item, all);
    const n = nextNumber(req.params.section, book, S.base(book));
    await PlanContent.create({ section: req.params.section, book, n, added: true, data, by: req.user.email || '' });
    await loadPlanContent();
    res.json({ success: true, data: await contentOf(level) });
  } catch (error) { next(error); }
});

/** Remove one from the plan: hidden, results kept. */
router.delete('/content/:section/:n', async (req, res, next) => {
  try {
    const level = levelOf(req.query.level);
    if (!level) throw new APIError('Choose a level', 400);
    const S = sectionOf(req.params.section);
    const n = Number(req.params.n);
    if (!S.list(level).some(x => x.n === n)) throw new APIError(`This ${S.name} is not in the plan`, 404);
    await PlanContent.updateOne({ section: req.params.section, book: S.bookOf(level), n }, { $set: { removed: true, by: req.user.email || '' } }, { upsert: true });
    await loadPlanContent();
    res.json({ success: true, data: await contentOf(level) });
  } catch (error) { next(error); }
});

/** Put a removed one back (with its results). */
router.post('/content/:section/:n/restore', async (req, res, next) => {
  try {
    const level = levelOf(req.body?.level);
    if (!level) throw new APIError('Choose a level', 400);
    const S = sectionOf(req.params.section);
    const n = Number(req.params.n);
    const where = { section: req.params.section, book: S.bookOf(level), n };
    const rec = await PlanContent.findOne(where);
    if (!rec || !rec.removed) throw new APIError(`This ${S.name} is not removed`, 404);
    if (rec.added) { rec.removed = false; await rec.save(); } else await PlanContent.deleteOne(where);
    await loadPlanContent();
    res.json({ success: true, data: await contentOf(level) });
  } catch (error) { next(error); }
});

// ------------------------------------------------------------ Listen and Write audio (2026-12-13)
// The lesson's audio from Jamshid's printed Listen and Write book, cut into its sentences
// (services/Dictation.js). Students only listen here; they write in the book.

const dictUpload = multer({
  storage: multer.diskStorage({ destination: os.tmpdir(), filename: (req, file, cb) => cb(null, `dict-up-${Date.now()}-${Math.random().toString(36).slice(2)}`) }),
  limits: { fileSize: MAX_DICTATION_AUDIO_BYTES, files: 1 }
});
const extOf = name => { const e = String(name || '').toLowerCase().split('.').pop(); return AUDIO_EXTS.includes(e) ? e : null; };
const dictationLesson = async id => {
  if (!isId(id)) throw new APIError('Invalid id', 400);
  const l = await DictationLesson.findById(id);
  if (!l) throw new APIError('Lesson not found', 404);
  return l;
};
const dictationView = l => ({
  id: String(l._id), level: l.level, n: l.n, title: l.title, removed: l.removed, minPause: l.minPause,
  script: l.script ? scriptSentenceList(l.script) : [],
  source: { name: l.source.name, size: l.source.size, duration: l.source.duration },
  sentences: l.sentences.map(s => ({ start: s.start, end: s.end, url: audioUrl(s.key) }))
});
const pauseOf = v => Math.min(5, Math.max(0.3, Number(v) || 0.7));

/** multipart: level, audio, optional n and title, optional minPause → a new lesson with its sentences cut. */
router.post('/dictation', (req, res, next) => dictUpload.single('audio')(req, res, async error => {
  const tmp = req.file?.path;
  try {
    if (error?.code === 'LIMIT_FILE_SIZE') throw new APIError(`The audio is too big: at most ${Math.round(MAX_DICTATION_AUDIO_BYTES / 1048576)} MB`, 413);
    if (error) throw new APIError(error.message, 400);
    const level = levelOf(req.body?.level);
    if (!level) throw new APIError('Choose a level', 400);
    if (!req.file) throw new APIError('Choose the lesson’s audio file', 400);
    const ext = extOf(req.file.originalname);
    if (!ext) throw new APIError(`Choose an audio file (${AUDIO_EXTS.join(', ')})`, 400);
    let n = Number(req.body?.n) || null;
    if (n !== null && (!Number.isInteger(n) || n < 1 || n > 999)) throw new APIError('The lesson number must be 1–999', 400);
    if (n && await DictationLesson.exists({ level, n })) throw new APIError(`${level} lesson ${n} already exists`, 409);
    if (!n) n = ((await DictationLesson.findOne({ level }).sort({ n: -1 }).select('n').lean())?.n || 0) + 1;
    const minPause = pauseOf(req.body?.minPause);
    const script = String(req.body?.script || '').slice(0, 30000);
    let found;
    try { found = await findSentences(tmp, { minPause, script, expect: Number(req.body?.expect) || null }); } catch (e) { throw new APIError(e.message || 'The audio could not be read', 400); }
    if (!found.sentences.length) throw new APIError('No sentences were found in this audio (is it silent?)', 400);
    const sentences = await cutAll(tmp, found.sentences);
    const title = String(req.body?.title || '').replace(/\s+/g, ' ').trim().slice(0, 120) || `Lesson ${n}`;
    const size = req.file.size;
    const sourceKey = await storeFile(tmp, ext);
    try {
      await DictationLesson.create({ level, n, title, minPause, script, sentences, by: req.user?.email || '',
        source: { key: sourceKey, ext, name: String(req.file.originalname || '').slice(0, 120), size, duration: found.duration } });
    } catch (e) { await Promise.all([deleteFile(sourceKey, ext), ...sentences.map(s => deleteFile(s.key))]); throw e; }
    forgetDictation();
    res.status(201).json({ success: true, data: { content: await contentOf(level), n, sentences: sentences.length, expected: found.expect } });
  } catch (e) {
    if (tmp) (await import('fs/promises')).unlink(tmp).catch(() => {});
    next(e);
  }
}));

router.get('/dictation/:id', async (req, res, next) => {
  try { res.json({ success: true, data: dictationView(await dictationLesson(req.params.id)) }); } catch (error) { next(error); }
});

/** { title?, sentences?: [{ start, end }] } → the title, and sentences whose times changed are cut again. */
router.put('/dictation/:id', async (req, res, next) => {
  try {
    const l = await dictationLesson(req.params.id);
    if (req.body?.title !== undefined) {
      const title = String(req.body.title || '').replace(/\s+/g, ' ').trim().slice(0, 120);
      if (!title) throw new APIError('Write the lesson title', 400);
      l.title = title;
    }
    let unused = [];
    if (req.body?.sentences !== undefined) {
      let segs;
      try { segs = cleanSegments(req.body.sentences, l.source.duration); } catch (e) { throw new APIError(e.message, 400); }
      const r = await recut(l, segs);
      l.sentences = r.list; unused = r.unused;
    }
    await l.save();
    await Promise.all(unused.map(k => deleteFile(k)));
    forgetDictation();
    res.json({ success: true, data: dictationView(l) });
  } catch (error) { next(error); }
});

/**
 * { minPause } or { sentences: N } or { script: true } → find the sentences again in the lesson's
 * audio (all hand changes are replaced): at every pause that long, into N pieces, or by the script.
 */
router.post('/dictation/:id/resplit', async (req, res, next) => {
  try {
    const l = await dictationLesson(req.params.id);
    const minPause = pauseOf(req.body?.minPause ?? l.minPause);
    const expect = Number(req.body?.sentences) || null;
    if (expect !== null && (!Number.isInteger(expect) || expect < 1 || expect > 200)) throw new APIError('The number of sentences must be 1–200', 400);
    const found = await findAgain(l, { minPause, expect, script: req.body?.script && l.script ? l.script : '' });
    if (!found.sentences.length) throw new APIError('No sentences were found with that pause', 400);
    const r = await recut(l, found.sentences);
    l.sentences = r.list; l.minPause = minPause;
    await l.save();
    await Promise.all(r.unused.map(k => deleteFile(k)));
    forgetDictation();
    res.json({ success: true, data: dictationView(l) });
  } catch (error) { next(error); }
});

router.delete('/dictation/:id', async (req, res, next) => {
  try {
    const l = await dictationLesson(req.params.id);
    l.removed = true; await l.save(); forgetDictation();
    res.json({ success: true, data: await contentOf(l.level) });
  } catch (error) { next(error); }
});
router.post('/dictation/:id/restore', async (req, res, next) => {
  try {
    const l = await dictationLesson(req.params.id);
    l.removed = false; await l.save(); forgetDictation();
    res.json({ success: true, data: await contentOf(l.level) });
  } catch (error) { next(error); }
});

// ------------------------------------------------------------ grammar video units (2026-12-06)

const grammarUpload = multer({
  storage: multer.diskStorage({ destination: os.tmpdir(), filename: (req, file, cb) => cb(null, `grammar-up-${Date.now()}-${Math.random().toString(36).slice(2)}`) }),
  limits: { fileSize: MAX_GRAMMAR_VIDEO_BYTES, files: 1 }
});
const withVideo = handler => (req, res, next) => grammarUpload.single('video')(req, res, async error => {
  try {
    if (error?.code === 'LIMIT_FILE_SIZE') throw new APIError(`The video is too big: at most ${Math.round(MAX_GRAMMAR_VIDEO_BYTES / 1048576)} MB`, 413);
    if (error) throw new APIError(error.message, 400);
    if (req.file && !(await isVideoFile(req.file.path))) throw new APIError('Choose an MP4 video', 400);
    await handler(req, res);
  } catch (e) {
    if (req.file?.path) (await import('fs/promises')).unlink(req.file.path).catch(() => {});
    next(e.statusCode && !(e instanceof APIError) ? new APIError(e.message, e.statusCode) : e);
  }
});
const grammarUnit = async id => {
  if (!isId(id)) throw new APIError('Invalid id', 400);
  const u = await GrammarUnit.findById(id);
  if (!u) throw new APIError('Grammar unit not found', 404);
  return u;
};
const fileInfo = f => ({ name: String(f.originalname || 'video.mp4').slice(0, 120), size: f.size, type: 'video/mp4' });

/** Titles + tests ready for the admin "Bulk upload videos" button: unit n ↔ a video file named "n_…". */
router.get('/grammar-drafts', (req, res) => {
  const level = levelOf(req.query.level);
  res.json({ success: true, data: level ? grammarDrafts(level) : [] });
});

/** One unit with its questions and answers, for the panel and the edit form. */
router.get('/grammar/:id', async (req, res, next) => {
  try {
    const u = await grammarUnit(req.params.id);
    res.json({ success: true, data: { id: String(u._id), level: u.level, n: u.n, title: u.title, removed: u.removed, questions: u.questions, video: u.video?.key ? { name: u.video.name, size: u.video.size, url: videoUrl(u.video.key) } : null } });
  } catch (error) { next(error); }
});

/** multipart: level, title, questions (JSON), video (MP4) → a new unit at the end of the level's list. */
router.post('/grammar', withVideo(async (req, res) => {
  const level = levelOf(req.body?.level);
  if (!level) throw new APIError('Choose a level', 400);
  const fields = cleanGrammar(req.body);
  // The video can come later (2026-12-08): a unit without one stays hidden from students until Edit adds it.
  const n = await nextGrammarNumber(level);
  const key = req.file ? await storeVideo(req.file.path) : '';
  try {
    await GrammarUnit.create({ level, n, ...fields, video: key ? { key, ...fileInfo(req.file) } : undefined, by: req.user?.email || '' });
  } catch (e) { if (key) await deleteVideo(key); throw e; }
  forgetGrammarUnits();
  res.status(201).json({ success: true, data: await contentOf(level) });
}));

/** multipart: title, questions, and optionally a new video (the old file is deleted). */
router.put('/grammar/:id', withVideo(async (req, res) => {
  const u = await grammarUnit(req.params.id);
  Object.assign(u, cleanGrammar(req.body));
  let old = null;
  if (req.file) { old = u.video?.key; u.video = { key: await storeVideo(req.file.path), ...fileInfo(req.file) }; }
  await u.save();
  if (old) await deleteVideo(old);
  forgetGrammarUnits();
  res.json({ success: true, data: await contentOf(u.level) });
}));

/** Hide a unit (results and video kept); restore brings it back. */
router.delete('/grammar/:id', async (req, res, next) => {
  try {
    const u = await grammarUnit(req.params.id);
    u.removed = true; await u.save(); forgetGrammarUnits();
    res.json({ success: true, data: await contentOf(u.level) });
  } catch (error) { next(error); }
});
router.post('/grammar/:id/restore', async (req, res, next) => {
  try {
    const u = await grammarUnit(req.params.id);
    u.removed = false; await u.save(); forgetGrammarUnits();
    res.json({ success: true, data: await contentOf(u.level) });
  } catch (error) { next(error); }
});

// ------------------------------------------------------------ Kino: the level's film in parts (2026-12-06)

const kinoPart = async id => {
  if (!isId(id)) throw new APIError('Invalid id', 400);
  const p = await KinoPart.findById(id);
  if (!p) throw new APIError('Film part not found', 404);
  return p;
};

/** One part with its lines and questions, for the panel. */
router.get('/kino/:id', async (req, res, next) => {
  try {
    const p = await kinoPart(req.params.id);
    res.json({ success: true, data: { id: String(p._id), level: p.level, n: p.n, title: p.title, removed: p.removed, youtube: p.youtube || '', start: p.start || 0, end: p.end || 0, lines: p.lines, questions: p.questions, video: p.video?.key ? { name: p.video.name, size: p.video.size, url: videoUrl(p.video.key) } : null } });
  } catch (error) { next(error); }
});

/** The film's script for a level: { level, parts: [{ n, title, lines, questions }] } — creates or updates the parts' text, keeps their videos. */
router.post('/kino-script', async (req, res, next) => {
  try {
    const level = levelOf(req.body?.level);
    if (!level) throw new APIError('Choose a level', 400);
    const parts = cleanScript(req.body);
    for (const p of parts) {
      await KinoPart.updateOne({ level, n: p.n }, { $set: { title: p.title, youtube: p.youtube, start: p.start, end: p.end, lines: p.lines, questions: p.questions, by: req.user?.email || '' } }, { upsert: true });
    }
    forgetKino();
    res.json({ success: true, data: await contentOf(level) });
  } catch (error) { next(error.statusCode && !(error instanceof APIError) ? new APIError(error.message, error.statusCode) : error); }
});

/** multipart: one part's video (MP4) and/or title, lines, questions (JSON). Creates the part when it is new. */
router.put('/kino/:level/:n', withVideo(async (req, res) => {
  const level = levelOf(req.params.level);
  const n = Number(req.params.n);
  if (!level) throw new APIError('Choose a level', 400);
  if (!Number.isInteger(n) || n < 1 || n > 200) throw new APIError('A part number from 1 to 200', 400);
  const p = (await KinoPart.findOne({ level, n })) || new KinoPart({ level, n });
  if (req.body?.title !== undefined) p.title = String(req.body.title || '').replace(/\s+/g, ' ').trim().slice(0, 120);
  if (p.youtube && (req.body?.start !== undefined || req.body?.end !== undefined)) {
    const start = Number(req.body.start ?? p.start), end = Number(req.body.end ?? p.end);
    if (!(start >= 0) || !(end > start)) throw new APIError('The part must end after it starts', 400);
    p.start = Math.round(start * 100) / 100; p.end = Math.round(end * 100) / 100;
  }
  if (req.body?.lines !== undefined) {
    try { p.lines = cleanLines(req.body.lines).sort((a, b) => a.start - b.start); } catch (e) { throw new APIError(e.message, 400); }
    // A YouTube part: the lines are times in the film and must lie inside the part.
    const outside = p.youtube ? p.lines.findIndex(l => l.start < p.start - 1 || l.end > p.end + 1) : -1;
    if (outside >= 0) throw new APIError(`Line ${outside + 1} is outside the part (${Math.floor(p.start / 60)}:${String(Math.floor(p.start % 60)).padStart(2, '0')}–${Math.floor(p.end / 60)}:${String(Math.floor(p.end % 60)).padStart(2, '0')})`, 400);
  }
  if (req.body?.questions !== undefined) p.questions = cleanKinoQuestions(req.body.questions);
  let old = null;
  if (req.file) { old = p.video?.key; p.video = { key: await storeVideo(req.file.path), ...fileInfo(req.file) }; }
  p.by = req.user?.email || '';
  await p.save();
  if (old) await deleteVideo(old);
  forgetKino();
  res.json({ success: true, data: await contentOf(level) });
}));

router.delete('/kino/:id', async (req, res, next) => {
  try {
    const p = await kinoPart(req.params.id);
    p.removed = true; await p.save(); forgetKino();
    res.json({ success: true, data: await contentOf(p.level) });
  } catch (error) { next(error); }
});
router.post('/kino/:id/restore', async (req, res, next) => {
  try {
    const p = await kinoPart(req.params.id);
    p.removed = false; await p.save(); forgetKino();
    res.json({ success: true, data: await contentOf(p.level) });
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
    // Lesley's mocks (2026-12-11): finished attempts, newest first, with each answer.
    const lesleyMocks = (s.speakingMocks || []).filter(a => a.level === s.level && a.finishedAt)
      .sort((a, b) => new Date(b.finishedAt) - new Date(a.finishedAt)).slice(0, 40)
      .map(a => ({ part: a.part || '1.1', mock: a.mock, title: a.title, by: a.by, score: a.score, passed: a.passed, date: a.date,
        answers: (a.answers || []).slice().sort((x, y) => x.i - y.i).map(x => ({ i: x.i, band: x.band, max: x.max, transcript: x.transcript, feedback: x.feedback, audioKey: x.audioKey || null })) }));
    res.json({ success: true, data: { id: String(s._id), pilot: await isPilot(s), ...(await progress(s, { userId: ids.get(s.accountEmail) || null })), passed: s.planPassed || [], speakingTries, lesleyMocks, markLabels: markLabels(s.level), otherBooks: otherVocabBooks(s) } });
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

/** The plan lesson the student is at today (2026-12-18): the latest lesson held by their plan's day. */
export async function currentLesson(s) {
  const { day } = planClock(s, dayOf(), await planPauses());
  return lessonsBy(day);
}

/**
 * Marks for one homework, for several students at once:
 * { section, label, date, lesson?, marks: [{ id, percent, note }] }. An empty percent skips that student.
 * `lesson` (2026-12-18, the boxes in the main Study plan view): a lesson number, or "current" for each student's
 * lesson today. The mark is that lesson's homework: it replaces the mark already given for that lesson, and with
 * `clear: true` an empty percent takes it away. `quiet: true` answers without the group's table.
 */
router.post('/marks', async (req, res, next) => {
  try {
    const { section, date, marks } = req.body || {};
    if (!SECTION_KEYS.includes(section)) throw new APIError('Unknown section', 400);
    if (!Array.isArray(marks) || !marks.length) throw new APIError('No marks', 400);
    const lessonArg = req.body.lesson;
    if (lessonArg !== undefined && lessonArg !== null && lessonArg !== '' && lessonArg !== 'current' && !(Number.isInteger(Number(lessonArg)) && Number(lessonArg) >= 1)) throw new APIError('Unknown lesson', 400);
    const byLesson = lessonArg !== undefined && lessonArg !== null && lessonArg !== '';
    let level = null;
    let saved = 0;
    let removed = 0;
    for (const m of marks.slice(0, 80)) {
      const empty = m?.percent === '' || m?.percent === null || m?.percent === undefined;
      if (empty && !(byLesson && req.body.clear)) continue;
      const pct = Number(m.percent);
      if (!empty && (!Number.isFinite(pct) || pct < 0 || pct > 100)) throw new APIError('Each mark must be 0–100', 400);
      const s = await load(m.id);
      level = s.level;
      const lesson = byLesson ? (lessonArg === 'current' ? await currentLesson(s) : Number(lessonArg)) : undefined;
      if (byLesson) {
        const before = (s.planMarks || []).length;
        s.planMarks = (s.planMarks || []).filter(x => !(x.level === s.level && x.section === section && x.lesson === lesson));
        removed += before - s.planMarks.length;
      }
      if (!empty) {
        const label = String(req.body.label || STUDY_PLAN[s.level]?.[section]?.marks || '').slice(0, 80);
        s.planMarks.push({ level: s.level, section, label: byLesson ? `${label}${label ? ' · ' : ''}lesson ${lesson}`.slice(0, 80) : label, date: cleanDay(date), percent: Math.round(pct), note: String(m.note || '').slice(0, 200), ...(byLesson ? { lesson } : {}), by: req.user.email || '' });
        saved += 1;
      }
      await s.save();
    }
    forgetPlanOveralls();
    res.json({ success: true, data: { saved, removed, ...(level && !req.body.quiet ? await table(level) : {}) } });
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
    if (req.body?.section === 'speaking' && req.body?.mock !== undefined) {
      // One of Lesley's mocks counts as passed (2026-12-11); mock = its place in the level's list.
      const n = Number(req.body.mock);
      const m = usesLesley(s.level) ? (await lesleyMocksFor(s.level)).find(x => x.n === n) : null;
      if (!m) throw new APIError('Choose one of Lesley\'s mocks of this level', 400);
      s.planPassed = (s.planPassed || []).filter(p => !(p.level === s.level && p.section === 'speaking' && p.book === teacherKey(m)));
      s.planPassed.push({ level: s.level, section: 'speaking', book: teacherKey(m), unit: n, note: String(req.body?.note || '').slice(0, 200), by: req.user.email || '' });
      await s.save();
      return res.json({ success: true, data: { ok: true } });
    }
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
    if (req.body?.section === 'grammar' || req.body?.section === 'kino') {
      // A grammar video lesson or a Kino part counts as passed (2026-12-14).
      const section = req.body.section;
      const list = section === 'grammar' ? await grammarUnitsOf(s.level) : await kinoPartsOf(s.level);
      if (!list.some(x => x.n === unit)) throw new APIError(section === 'grammar' ? 'Choose a grammar lesson of this level' : 'Choose a Kino part of this level', 400);
      s.planPassed = (s.planPassed || []).filter(p => !(p.level === s.level && p.section === section && p.unit === unit));
      s.planPassed.push({ level: s.level, section, unit, note: String(req.body?.note || '').slice(0, 200), by: req.user.email || '' });
      await s.save();
      return res.json({ success: true, data: { ok: true } });
    }
    if (req.body?.section === 'reading') {
      const story = storiesOf(s.level).find(x => x.n === unit);
      if (!story) throw new APIError('Choose a story of this level', 400);
      const rbook = storyBookOf(s.level) || '';
      s.planPassed = (s.planPassed || []).filter(p => !(p.level === s.level && p.section === 'reading' && p.unit === unit && (p.book || '') === rbook));
      s.planPassed.push({ level: s.level, section: 'reading', book: rbook, unit, note: String(req.body?.note || '').slice(0, 200), by: req.user.email || '' });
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
