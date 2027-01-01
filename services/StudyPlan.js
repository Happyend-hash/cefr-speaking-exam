import mongoose from 'mongoose';
import User from '../models/User.js';
import CourseSetting from '../models/CourseSetting.js';
import VocabMistake from '../models/VocabMistake.js';
import { LIVE_LEVELS, STUDY_PLAN, SECTIONS, PLAN_MONTH_DAYS, VOCAB_PER_LESSON, VOCAB_PASS, VOCAB_GATE, READING_PASS, LISTENING_PASS, GRAMMAR_PASS } from '../content/studyPlan.js';
import { grammarUnitsOf, grammarItems } from './GrammarUnits.js';
import { kinoPartsOf, kinoItems, KINO_PASS } from './Kino.js';
import { VIDEOS_B1 } from '../content/videos/videosB1.js';
import { VIDEOS_B2 } from '../content/videos/videosB2.js';
import { VIDEOS_A2 } from '../content/videos/videosA2.js';
import { VIDEOS_A1 } from '../content/videos/videosA1.js';
import { STORIES_A1 } from '../content/stories/storiesA1.js';
import { STORIES_A2 } from '../content/stories/storiesA2.js';
import { STORIES_B1 } from '../content/stories/storiesB1.js';
import { READING_A1 } from '../content/stories/readingA1.js';
import { READING_A2 } from '../content/stories/readingA2.js';
import { READING_B1 } from '../content/stories/readingB1.js';
import { READING_B2 } from '../content/stories/readingB2.js';
import { bookView, dayOf } from './ParentPortal.js';
import { currentUnitPercent } from './CourseVocab.js';
import { bankFor, bankStates, SPEAKING_PASS_PCT, speakingPass } from './SpeakingBank.js';
import { usesLesley, lesleyMocksFor, mockStates, mockPct, mocksDue, passes as mockPasses, passMark, mockName, MOCK_PASS, MOCK_MAX } from './LesleyMocks.js';
import { mergeContent } from './PlanContent.js';
import TypingProgress from '../models/TypingProgress.js';
import { typingLevel, sentenceCounts, runPct } from './Typing.js';
import { dictationLessonsOf, dictationList } from './Dictation.js';
import { loadAssign, levelAssign, hasAssign, overrides } from './PlanAssign.js';
import { setsFor as holidaySetsFor, openKeys as holidayOpenKeys, holidayUnlock } from './HolidaySets.js';

/**
 * The A1→B2 study plan dashboard (Jamshid, 2026-12-01; STUDY-PLAN.md).
 *
 * Works out, for one course student, where they are in their level's plan:
 * each section's % ("score on what's due so far": everything due by today,
 * not done = 0), on plan or behind, the overall % (the plain average of the
 * sections that have something to count) and today's tasks.
 *
 * Pilot first: only students with `studyPlan` on, and the teacher's test
 * profile, use it (STUDY_PLAN_ALL=1 turns it on for everyone).
 */

const DAY = 86400000;
const toDay = ms => new Date(ms).toISOString().slice(0, 10);
const daysBetween = (a, b) => Math.round((Date.parse(`${b}T00:00:00Z`) - Date.parse(`${a}T00:00:00Z`)) / DAY);
const avg = list => (list.length ? Math.round(list.reduce((a, b) => a + b, 0) / list.length) : null);

// ------------------------------------------------------------ who uses it

let testEmails = { at: 0, set: new Set() };
/** The emails of the accounts teachers use as their test profile (cached a minute). */
async function testProfileEmails() {
  if (Date.now() - testEmails.at < 60_000) return testEmails.set;
  const admins = await User.find({ 'testAccount.user': { $exists: true } }).select('testAccount').lean();
  const ids = admins.map(a => a.testAccount?.user).filter(Boolean);
  const users = ids.length ? await User.find({ _id: { $in: ids } }).select('email').lean() : [];
  testEmails = { at: Date.now(), set: new Set(users.map(u => String(u.email || '').toLowerCase())) };
  return testEmails.set;
}
export const forgetTestProfiles = () => { testEmails = { at: 0, set: new Set() }; };

/** Is this website account (by email) the teacher's linked test profile? */
export async function isTestEmail(email) {
  return Boolean(email) && (await testProfileEmails()).has(String(email).toLowerCase());
}

/** Is this course student the teacher's linked test profile? */
export async function isTestProfile(student) {
  return Boolean(student?.accountEmail) && (await testProfileEmails()).has(String(student.accountEmail).toLowerCase());
}

/**
 * Any level for the test profile (Jamshid, 2026-12-08: "let my test account be in any level so that I can
 * check each level"): the student site sees `testLevel` as the level. Only in memory — `level` is marked
 * unmodified, so a save() of the student never writes it; the real level and the teacher's lists stay as
 * they are. The real level is kept in `$locals.realLevel`.
 */
export async function applyTestLevel(student) {
  if (!student?.testLevel || student.testLevel === student.level || !(await isTestProfile(student))) return student;
  return showLevel(student, student.testLevel);
}

/** Show `level` as the student's level, in memory only (never saved). */
export function showLevel(student, level) {
  student.$locals.realLevel = student.$locals.realLevel || student.level;
  student.level = level;
  student.unmarkModified('level');
  return student;
}

/**
 * The course students' own space ("Kurs", 2026-12-06, COURSE-DASHBOARD.md):
 * Jamshid's test profile only until he rolls it out (COURSE_SPACE_ALL=1).
 * Narrower than the study-plan pilot on purpose: pilot students keep today's site.
 */
/** Is the student's (real) level one where the plan is live for everyone (LIVE_LEVELS)? */
export const liveLevel = student => Boolean(student && LIVE_LEVELS[student.$locals?.realLevel || student.level]);

export async function courseSpaceOn(student) {
  if (!student) return false;
  if (process.env.COURSE_SPACE_ALL === '1' || liveLevel(student)) return true;
  return Boolean(student.accountEmail) && (await testProfileEmails()).has(student.accountEmail);
}

export async function isPilot(student) {
  if (!student) return false;
  if (process.env.STUDY_PLAN_ALL === '1' || student.studyPlan || liveLevel(student)) return true;
  return Boolean(student.accountEmail) && (await testProfileEmails()).has(student.accountEmail);
}

// ------------------------------------------------------------ the plan

export const planOf = level => STUDY_PLAN[level] || null;

/** The level's vocabulary books, in order (one a month). */
export function planBooks(level) {
  return (planOf(level)?.vocab || []).map(k => bookView(k)).filter(Boolean);
}

/** The first day of the student's current level: the teacher's date, or the start of the run of periods at this level. */
export function levelStart(student) {
  if (student.planStart) return student.planStart;
  const periods = [...(student.periods || [])].sort((a, b) => a.from.localeCompare(b.from));
  let from = null;
  for (const p of periods) {
    if (p.level === student.level) { if (!from) from = p.from; } else from = null;
  }
  const own = from ? `${from}-01` : dayOf(student.createdAt || Date.now());
  // A live level counts from its go-live day for students who were already in it (2026-12-14).
  const live = LIVE_LEVELS[student.level];
  return live && own < live ? live : own;
}

// ------------------------------------------------------------ pausing a group's homework (2026-12-17)
//
// Jamshid: "because of national holidays give a chance to stop the homework process … if I hold a group's
// homework the system should not say 'orqada'. Once I click the on-off button it should resume."
// A pause is { level, from, to } (Tashkent days; `to` = the day it was turned back on, null while paused).
// Paused days don't count on the plan's clock: nothing new becomes due, and it carries on where it stopped.

let pauseCache = { at: 0, list: [] };
const PAUSE_TTL = 30_000;
export async function planPauses() {
  if (mongoose.connection.readyState !== 1) return pauseCache.list;
  if (Date.now() - pauseCache.at < PAUSE_TTL) return pauseCache.list;
  const doc = await CourseSetting.findOne({ key: 'course' }).select('planPauses').lean().catch(() => null);
  pauseCache = { at: Date.now(), list: (doc?.planPauses || []).map(p => ({ level: p.level, from: p.from, to: p.to || null })) };
  return pauseCache.list;
}
export const setPauseCache = list => { pauseCache = { at: Date.now(), list }; forgetPlanOveralls(); };
/** The group's pause going on now, or null. */
export const openPause = (pauses, level) => pauses.find(p => p.level === level && !p.to) || null;
/** Days in (start, today] that were paused for this group. */
export function pausedDays(pauses, level, start, today) {
  let n = 0;
  for (const p of pauses.filter(x => x.level === level)) {
    const from = p.from > start ? p.from : addDay(start, 1);
    const last = p.to ? addDay(p.to, -1) : today;
    const until = last < today ? last : today;
    if (from <= until) n += daysBetween(from, until) + 1;
  }
  return n;
}
/** The plan's day (0 = the first) and the date that day stands for, with paused days left out. */
export function planClock(student, today, pauses = []) {
  const start = levelStart(student);
  const raw = Math.max(0, daysBetween(start, today));
  const day = Math.max(0, raw - pausedDays(pauses, student.level, start, today));
  return { start, day, planToday: addDay(start, day), paused: openPause(pauses, student.level) };
}
const addDay = (d, n) => new Date(Date.parse(`${d}T00:00:00Z`) + n * DAY).toISOString().slice(0, 10);

// ------------------------------------------------------------ lessons (2026-12-18)
//
// Jamshid: each lesson the students come with a fixed homework (vocabulary 2 units, grammar 1 unit, reading
// 1 passage, listening's three tasks, writing, speaking), and his main Study plan view shows only the result
// of the homework set for the latest lesson; work done ahead never counts there. The group meets three times
// a week, on plan days 0, 2 and 4 of each plan week (the rhythm the videos, passages and Eshit va yoz already
// keep). Lesson 1 is plan day 0.

/** The plan day of lesson `k` (1 = the first). */
export const lessonDay = k => Math.floor((k - 1) / 3) * 7 + 2 * ((k - 1) % 3);
/** How many lessons have been held by plan day `day` (lesson days up to and including it). */
export const lessonsBy = day => (day < 0 ? 0 : Math.floor(day / 7) * 3 + Math.min(3, Math.floor((day % 7) / 2) + 1));
/** The lesson a homework due on plan day `day` is checked at: that day's lesson, or the next one. */
export const lessonFor = day => lessonsBy(Math.max(0, day) - 1) + 1;

/**
 * How many units of each book are due by plan day `day`: 2 a lesson where the level has a per-lesson count
 * (VOCAB_PER_LESSON), book after book; else one book per PLAN_MONTH_DAYS days.
 */
export function vocabDueAt(level, books, start, day) {
  const per = VOCAB_PER_LESSON[level];
  if (!per) return unitsDue(books, start, addDay(start, Math.max(0, day)));
  let left = per * lessonsBy(day);
  return books.map(b => { const n = Math.min(b.units.length, left); left -= n; return n; });
}

/** The lesson each vocabulary unit is set for, in plan order (one number per unit of every book). */
export function vocabLessons(level, books, start) {
  const per = VOCAB_PER_LESSON[level];
  const total = books.reduce((a, b) => a + b.units.length, 0);
  if (per) return Array.from({ length: total }, (_, i) => Math.ceil((i + 1) / per));
  const out = [];
  const last = books.length * PLAN_MONTH_DAYS + 1;
  for (let d = 0; d <= last && out.length < total; d += 1) {
    const due = vocabDueAt(level, books, start, d).reduce((a, b) => a + b, 0);
    while (out.length < due) out.push(lessonFor(d));
  }
  while (out.length < total) out.push(lessonFor(last));
  return out;
}

/** vocabDueAt for one group, remembered day by day (the week views ask for the same days many times). */
function memoDue(level, books, start) {
  const memo = new Map();
  return d => {
    if (d < 0) return books.map(() => 0);
    if (!memo.has(d)) memo.set(d, vocabDueAt(level, books, start, d));
    return memo.get(d);
  };
}
/** "3–4" for a run of unit numbers, "3, 7" for others. */
export const unitRange = list => (list.length > 1 && list.every((n, i) => i === 0 || n === list[i - 1] + 1) ? `${list[0]}–${list[list.length - 1]}` : list.join(', '));

/** The plan day a story or video is due on: days 0, 2 and 4 of its week (see storyDue). */
export function storyDay(story, stories) {
  const sameWeek = stories.filter(x => x.week === story.week).map(x => x.n);
  return (story.week - 1) * 7 + 2 * Math.max(0, sameWeek.indexOf(story.n));
}

/** The plan day Lesley's mock number `n` (1 = the first) becomes due (see LesleyMocks.mocksDue). */
export const mockDueDay = (n, total, levelDays) => (n <= 1 ? 0 : Math.ceil(((n - 1) * Math.max(1, levelDays)) / Math.max(1, total)));

/**
 * The homework of the latest lesson that set any, out of `items` ([{ lesson, … }]): { lesson, items }, or
 * null when nothing has been set by lesson `upTo` yet.
 */
export function latestSet(items, upTo) {
  const set = items.filter(x => x.lesson >= 1 && x.lesson <= upTo);
  if (!set.length) return null;
  const at = Math.max(...set.map(x => x.lesson));
  return { lesson: at, items: set.filter(x => x.lesson === at) };
}

// ------------------------------------------------------------ the teacher's own lessons (2026-12-19)
//
// Jamshid: "Let me assign the homeworks for student for each level of study plan … make it easy and simple to
// assign". The Admin panel's "Assign homework" window moves an item to another lesson or takes it off
// (services/PlanAssign.js); everything below follows it. An item the teacher set for lesson k is due once lesson
// k is held, like the plan's own items; an item taken off (0) is never due. Items he did not touch keep the plan.

/** The teacher's assignments this student follows: the level's, where they are live or this is the test profile. */
export async function assignFor(student, all = null) {
  const a = levelAssign(all ?? await loadAssign(), student.level);
  if (!hasAssign(a)) return null;
  if (a.live || await isTestProfile(student)) return a;
  return null;
}

/** Is an item due by plan day `d`? The teacher's lesson where he set one, else the plan's own rule `planDue(d)`. */
export const dueBy = (ov, section, key, planDue) => d => {
  const o = ov(section, key);
  return o === undefined ? planDue(d) : o > 0 && lessonsBy(d) >= o;
};

/** The lesson an item is set for: the teacher's (0 = taken off), else the plan's `planLesson`. */
export const lessonOfItem = (ov, section, key, planLesson) => {
  const o = ov(section, key);
  return o === undefined ? planLesson : o;
};

/**
 * Items the teacher set open by themselves (2026-12-19): one set for the next lesson or earlier is open even when
 * the one before it is not passed yet, and one he took off no longer holds the next back. Only in a section he
 * changed; elsewhere "pass it to open the next" stays as it was. `L`: lessons held so far.
 */
export function assignLocks(items, ov, section, L, passedOf = x => x.passed) {
  if (!items.some(x => ov(section, x.n) !== undefined)) return items;
  // `before`: the item just before passed (the plan's own rule, never made stricter); `prev`: the same, skipping taken-off items.
  let prev = true, before = true;
  return items.map(x => {
    const o = ov(section, x.n);
    const passed = Boolean(passedOf(x));
    const soon = o !== undefined && o > 0 && o <= L + 1;
    const state = passed ? 'passed' : before || prev || soon ? 'open' : 'locked';
    before = passed;
    if (o !== 0) prev = passed;
    return state === x.state ? x : { ...x, state };
  });
}

/** For the student's pages (2026-12-19): `items` with the locks the teacher's assignments give (see assignLocks). */
export async function withAssignLocks(student, section, items, passedOf = x => x.passed, { now = Date.now() } = {}) {
  const a = await assignFor(student);
  let out = items;
  if (a) {
    const { day } = planClock(student, dayOf(now), await planPauses());
    out = assignLocks(items, overrides(a), section, lessonsBy(day), passedOf);
  }
  // Holiday homework (2026-12-26): what the teacher set for the holiday is open, whatever comes before it.
  return holidayUnlock(out, section, await holidayOpenFor(student, now));
}

/** "section:key" of the items in the holiday homework this student follows now (services/HolidaySets.js). */
export async function holidayOpenFor(student, now = Date.now()) {
  try { return holidayOpenKeys(await holidaySetsFor(student, { now, isTest: isTestProfile })); } catch { return new Set(); }
}

/** The book homework the teacher wrote for lessons `list` (numbers), as tasks the student reads (no button). */
function noteTasks(a, list) {
  const out = [];
  const names = { writing: 'Writing', listenwrite: 'Listen and Write', speaking: 'Speaking' };
  for (const k of list) {
    const n = a?.notes?.[String(k)];
    if (!n) continue;
    for (const key of ['writing', 'listenwrite', 'speaking']) {
      if (n[key]) out.push({ section: key === 'listenwrite' ? 'listening' : key, title: n[key], sub: `${k}-dars uchun uyga vazifa · ${names[key]} (kitobdan)`, action: null, cta: '', info: true });
    }
  }
  return out;
}

/** How many units of each book are due by `today` (one book per PLAN_MONTH_DAYS days). */
export function unitsDue(books, start, today) {
  const day = Math.max(0, daysBetween(start, today));
  return books.map((b, i) => {
    const into = day - i * PLAN_MONTH_DAYS;
    if (into < 0) return 0;
    if (into >= PLAN_MONTH_DAYS) return b.units.length;
    return Math.min(b.units.length, Math.ceil((b.units.length * (into + 1)) / PLAN_MONTH_DAYS));
  });
}

// ------------------------------------------------------------ vocabulary

/** Online attempts at one unit of one book (the student's own submissions), oldest first. */
function attemptsOf(student, book, unit) {
  return (student.vocab || [])
    .filter(r => r.book === book && r.unit === unit && r.source === 'unit' && r.via === 'online')   // any level: results go up with the student
    .sort((a, b) => (a.date < b.date ? -1 : a.date > b.date ? 1 : new Date(a.createdAt || 0) - new Date(b.createdAt || 0)))
    .map(r => r.percent);
}

const passedByTeacher = (student, book, unit) => (student.planPassed || [])
  .find(p => p.level === student.level && p.section === 'vocab' && p.book === book && p.unit === unit) || null;

/** Open Xatolarim words per "packKey|unitId" for one account. */
export async function openMistakesByUnit(userId) {
  if (!userId) return new Map();
  const rows = await VocabMistake.aggregate([
    { $match: { user: new mongoose.Types.ObjectId(String(userId)), learntAt: null } },
    { $group: { _id: { p: '$packKey', u: '$unitId' }, n: { $sum: 1 } } }
  ]);
  return new Map(rows.map(r => [`${r._id.p}|${r._id.u}`, r.n]));
}

/**
 * Every unit of the level's books with its state, in plan order:
 *  passed   — 85%+ (or the teacher marked it)
 *  learn    — under 85%: learn its missed words in Xatolarim first
 *  retake   — under 85%, words learnt: one more attempt is open
 *  stuck    — two attempts, still under 85%: only the teacher can pass it
 *  open     — not taken, the one before it passed: take it
 *  locked   — waiting for the unit before it
 */
export function vocabUnits(student, books, mistakes = new Map(), gate = VOCAB_GATE) {
  if (!gate) return openUnits(student, books);
  const out = [];
  let prevPassed = true;
  for (const b of books) {
    const units = [];
    for (const u of b.units) {
      const attempts = attemptsOf(student, b.key, u.n);
      const current = currentUnitPercent(student, { unit: u.n, book: b.key, firstBook: books[0]?.key });
      const teacher = passedByTeacher(student, b.key, u.n);
      const passed = Boolean(teacher) || (current !== null && current >= VOCAB_PASS);
      const open = mistakes.get(`${b.key}|${u.id}`) || 0;
      let state;
      if (passed) state = 'passed';
      else if (attempts.length >= 2) state = 'stuck';
      else if (attempts.length === 1) state = open > 0 ? 'learn' : 'retake';
      else if (current !== null) state = 'stuck';       // a teacher-typed result under 85%
      else state = prevPassed ? 'open' : 'locked';
      units.push({ n: u.n, id: u.id, title: u.title, words: u.words, attempts, current, passed, teacher: Boolean(teacher), state, openMistakes: open });
      prevPassed = passed;
    }
    out.push({ key: b.key, title: b.title, units });
  }
  return out;
}

/**
 * The plan's vocabulary books of the levels before `level` (Jamshid, 2026-12-15: "it should show all the
 * previous level books as well so that sometimes they can practice"): an A2 student sees A1's books too,
 * a B1 student A1's and A2's. Shown for practice and kept with their results; never counted in the %.
 * [{ level, books }], oldest level first; a book that is also in this level's plan is left out.
 */
const PLAN_LEVEL_ORDER = ['A1', 'A2', 'B1', 'B2'];
export function previousPlanBooks(level) {
  const i = PLAN_LEVEL_ORDER.indexOf(level);
  const own = new Set(planBooks(level).map(b => b.key));
  return PLAN_LEVEL_ORDER.slice(0, Math.max(0, i))
    .map(l => ({ level: l, books: planBooks(l).filter(b => !own.has(b.key)) }))
    .filter(x => x.books.length);
}

/** Those books with the student's results: every unit open, a result from any level counts. */
export function previousVocab(student) {
  return previousPlanBooks(student.level).flatMap(({ level, books }) => books.map(b => ({
    key: b.key, title: b.title, level,
    units: b.units.map(u => {
      const attempts = attemptsOf(student, b.key, u.n);
      const current = currentUnitPercent(student, { level, unit: u.n, book: b.key, firstBook: books[0].key });
      const teacher = (student.planPassed || []).some(p => p.section === 'vocab' && p.book === b.key && p.unit === u.n);
      const state = teacher || (current !== null && current >= VOCAB_PASS) ? 'passed' : current !== null ? 'done' : 'open';
      return { n: u.n, id: u.id, title: u.title, words: u.words, attempts, current, passed: state !== 'open', teacher, state, openMistakes: 0 };
    })
  })));
}

/**
 * Without the gate (VOCAB_GATE false): every unit is open; a unit with any
 * result is submitted ("done", or "passed" at 85%+), and counts as done for
 * the plan's pace. One submission per unit, as for every student.
 */
function openUnits(student, books) {
  return books.map(b => ({
    key: b.key, title: b.title,
    units: b.units.map(u => {
      const attempts = attemptsOf(student, b.key, u.n);
      const current = currentUnitPercent(student, { unit: u.n, book: b.key, firstBook: books[0]?.key });
      const teacher = Boolean(passedByTeacher(student, b.key, u.n));
      const state = teacher || (current !== null && current >= VOCAB_PASS) ? 'passed' : current !== null ? 'done' : 'open';
      return { n: u.n, id: u.id, title: u.title, words: u.words, attempts, current, passed: state !== 'open', teacher, state, openMistakes: 0 };
    })
  }));
}

/** Can this student start this unit now? { ok, reason } (the online homework calls it). */
export function vocabGate(student, books, bookKey, unitN, mistakes = new Map(), gate = VOCAB_GATE) {
  const all = vocabUnits(student, books, mistakes, gate);
  const u = all.find(b => b.key === bookKey)?.units.find(x => x.n === unitN);
  if (!u) return { ok: false, reason: 'Bu unit rejangizda yo‘q' };
  const why = {
    passed: `Bu unit o‘tilgan (${u.current ?? VOCAB_PASS}%)`,
    done: `Bu unit topshirilgan (${u.current}%). Har bir unit bir marta topshiriladi — natijani umumiy test orqali oshirishingiz mumkin.`,
    stuck: 'Bu unitga ikki marta urinib ko‘rdingiz — ustozingizga ayting',
    learn: `Avval Xatolarimdagi ${u.openMistakes} ta so‘zni o‘rganing, keyin qayta topshirasiz`,
    locked: `Avval oldingi unitni ${VOCAB_PASS}% bilan topshiring`
  };
  return why[u.state] ? { ok: false, reason: why[u.state], unit: u } : { ok: true, unit: u };
}

// ------------------------------------------------------------ reading

const STORY_BOOKS = { A1: STORIES_A1, A2: STORIES_A2, B1: STORIES_B1, 'A1-ielts': READING_A1, 'A2-ielts': READING_A2, 'B1-ielts': READING_B1, 'B2-ielts': READING_B2 };
/**
 * Reading books that replaced a level's stories (Jamshid, 2026-12-13: IELTS Passage 1 style passages):
 * every student starts them fresh — results saved for the old stories (planTests without `key`) do not
 * count for them. New results carry the book's name in `key` (planPassed: `book`).
 */
const FRESH_BOOKS = new Set(['A1-ielts', 'A2-ielts', 'B1-ielts', 'B2-ielts']);
const ofReadingBook = (row, book, field = 'key') => (row[field] ? row[field] === book : !FRESH_BOOKS.has(book));
/** Which book of stories / videos a level uses: the plan's, or the level itself (for items added in the Admin panel). */
export const storyBookOf = level => (planOf(level) ? planOf(level).reading?.stories || level : null);
export const videoBookOf = level => (planOf(level) ? planOf(level).listening?.videos || level : null);
export const baseStories = book => STORY_BOOKS[book] || [];
export const baseVideos = book => VIDEO_BOOKS[book] || [];
/** The level's reading stories (empty when there are none), with the teacher's changes from the Admin panel. */
export const storiesOf = level => (storyBookOf(level) ? mergeContent('reading', storyBookOf(level), baseStories(storyBookOf(level))) : []);

/** Is story `story` due by day `day` (0 = the first day)? Three a week: days 0, 2 and 4 of its week. */
export function storyDue(story, stories, day) {
  const sameWeek = stories.filter(x => x.week === story.week).map(x => x.n);
  const k = Math.max(0, sameWeek.indexOf(story.n));
  return day >= (story.week - 1) * 7 + 2 * k;
}

/** Each story with its attempts and state: passed / open (take or retake it) / locked. */
export function readingItems(student, stories, book = storyBookOf(student.level)) {
  let prevPassed = true;
  return stories.map(st => {
    const attempts = (student.planTests || [])
      .filter(t => t.level === student.level && t.section === 'reading' && t.item === st.n && ofReadingBook(t, book))
      .map(t => t.percent);
    const best = attempts.length ? Math.max(...attempts) : null;
    const teacher = (student.planPassed || []).some(p => p.level === student.level && p.section === 'reading' && p.unit === st.n && ofReadingBook(p, book, 'book'));
    const passed = teacher || (best !== null && best >= READING_PASS);
    const state = passed ? 'passed' : prevPassed ? 'open' : 'locked';
    prevPassed = passed;
    return { n: st.n, title: st.title, week: st.week, ...(st.topic ? { topic: st.topic } : {}), attempts, best, teacher, passed, state };
  });
}

/** Typed gap answers: no case, spaces or final punctuation; curly quotes count as straight ones. */
export const normAnswer = v => String(v ?? '').toLowerCase().replace(/[‘’`ʻʼ]/g, "'").replace(/\s+/g, ' ').trim().replace(/^["'“”]+|["'“”.,!?;:]+$/g, '').trim();

/** Mark a story test. `answers[i]`: the option's original index (multiple choice) or the typed text (gap). */
export function markStory(story, answers = []) {
  // tfng: 'T' | 'F' | 'NG'; gap: any of the answers split by | (e.g. "ten|10").
  const correct = story.questions.map((q, i) => (q.type === 'mc' || q.type === 'match'
    ? answers[i] !== null && answers[i] !== undefined && answers[i] !== '' && Number(answers[i]) === q.answer
    : q.type === 'tfng'
      ? String(answers[i] ?? '').toUpperCase() === q.answer
      : normAnswer(answers[i]) !== '' && String(q.answer).split('|').some(a => normAnswer(answers[i]) === normAnswer(a))));
  const right = correct.filter(Boolean).length;
  return { right, total: story.questions.length, percent: Math.round((right / story.questions.length) * 100), correct };
}

// ------------------------------------------------------------ listening: short videos

const VIDEO_BOOKS = { A1: VIDEOS_A1, A2: VIDEOS_A2, B1: VIDEOS_B1, B2: VIDEOS_B2 };
/** The level's short videos (empty when there are none), with the teacher's changes from the Admin panel. */
export const videosOf = level => (videoBookOf(level) ? mergeContent('listening', videoBookOf(level), baseVideos(videoBookOf(level))) : []);
const VIDEO_SOURCES = {
  A1: { source: 'English for Beginner' },
  A2: { source: 'Teen Drama English', note: 'Savollar videodagi birinchi hikoya haqida — undan keyingi hikoyalar bonus.' },
  B1: { source: 'BBC Learning English · 6 Minute English' },
  B2: { source: 'BBC Learning English · 6 Minute English' }
};
/** Where the level's videos come from, for the video page: { source, note? }. */
export const videoSource = level => VIDEO_SOURCES[planOf(level)?.listening?.videos] || { source: '' };

/** Each video with its attempts and state: passed / open / locked — like the stories. */
export function videoItems(student, videos) {
  let prevPassed = true;
  return videos.map(v => {
    const attempts = (student.planTests || [])
      .filter(t => t.level === student.level && t.section === 'listening' && t.item === v.n)
      .map(t => t.percent);
    const best = attempts.length ? Math.max(...attempts) : null;
    const teacher = (student.planPassed || []).some(p => p.level === student.level && p.section === 'listening' && p.unit === v.n);
    const passed = teacher || (best !== null && best >= LISTENING_PASS);
    const state = passed ? 'passed' : prevPassed ? 'open' : 'locked';
    prevPassed = passed;
    return { n: v.n, title: v.title, week: v.week, attempts, best, teacher, passed, state };
  });
}

/** Mark a video test: `answers[i]` is the chosen option's original index. */
export function markVideo(video, answers = []) {
  const correct = video.questions.map((q, i) => Number(answers[i]) === q.answer);
  const right = correct.filter(Boolean).length;
  return { right, total: video.questions.length, percent: Math.round((right / video.questions.length) * 100), correct };
}

// ------------------------------------------------------------ the dashboard

const marksOf = (student, section) => (student.planMarks || [])
  .filter(m => m.level === student.level && m.section === section)
  .sort((a, b) => (a.date < b.date ? 1 : a.date > b.date ? -1 : new Date(b.createdAt || 0) - new Date(a.createdAt || 0)));

/** A speaking question's % (best band of max); a question the teacher passed counts at least as a pass. */
const speakingPct = it => {
  const pct = it.best === null ? 0 : Math.round((it.best / it.max) * 100);
  return it.teacher ? Math.max(pct, SPEAKING_PASS_PCT) : pct;
};

/** The speaking bank's tracks for the level, or none when the mocks cannot be read. */
async function speakingTracks(level, bank) {
  if (bank) return bank;
  try { return await bankFor(level); } catch (error) { console.warn('Speaking bank unavailable:', error.message); return []; }
}

/** Lesley's mocks for the level (A2, B1, B2), or none when the mocks cannot be read. */
async function lesleyList(level, list) {
  if (!usesLesley(level)) return [];
  try { return await lesleyMocksFor(level, list); } catch (error) { console.warn('Lesley mocks unavailable:', error.message); return []; }
}

// ------------------------------------------------ Eshit va yoz in Listening (2026-12-13)
// Jamshid: "For listening from A1 to B2 level there will be 1. short videos 2. Listen and write and also
// 3. eshit va yoz". The level's 36 lessons are paced like the videos (3 a week: days 0, 2 and 4 of the
// lesson's week). A lesson's % = sentences right at the first check, without a hint or the answer, in
// its best run; a due lesson not played = 0. Only where the Kurs space is on (test profile for now).

/** The week and day a lesson is due: 3 a week. */
export function typingDueDay(n) {
  const week = Math.ceil(n / 3);
  return { week, day: (week - 1) * 7 + 2 * ((n - 1) % 3) };
}

/** The level's lessons with the student's best run, in order; a lesson opens when the one before it is done. */
export function typingItems(level, rows = []) {
  const data = typingLevel(level);
  if (!data) return [];
  const by = new Map(rows.filter(r => r.level === level).map(r => [r.lesson, r]));
  let prevDone = true;
  return data.lessons.map(l => {
    const r = by.get(l.n);
    const done = Boolean(r?.doneAt);
    const total = r?.total || l.sentences.length;
    // A lesson's % (2026-12-21): sentences done without revealing the answer / all — 15 of 20 is 75%.
    // A lesson left half-way counts what is done so far (2026-12-17).
    const draft = r?.draft || [];
    const draftPct = draft.length ? Math.round((draft.filter(sentenceCounts).length / Math.max(1, l.sentences.length)) * 100) : null;
    const pct = done ? Math.max(runPct({ ...r, total }), draftPct ?? 0) : draftPct;
    const item = { n: l.n, title: l.title, en: l.en || '', week: typingDueDay(l.n).week, done, pct, plays: r?.plays || 0, saved: draft.length, total: l.sentences.length, state: done ? 'passed' : prevDone ? 'open' : 'locked' };
    prevDone = done;
    return item;
  });
}

/** The student's Eshit va yoz runs: by the signed-in account, else by the course student's linked email. */
async function typingRowsFor(userId, student) {
  try {
    let id = userId;
    if (!id && student?.accountEmail) id = (await User.findOne({ email: String(student.accountEmail).toLowerCase() }).select('_id').lean())?._id;
    return id ? await TypingProgress.find({ user: id }).select('level lesson firstTry pct total doneAt plays draft').lean() : [];
  } catch (error) { console.warn('Eshit va yoz progress unavailable:', error.message); return []; }
}

export async function progress(student, { userId = null, now = Date.now(), bank = null, lesleyMocks = null, typingRows = null, pauses = null, assign = undefined, holiday = undefined } = {}) {
  const level = student.level;
  const plan = planOf(level);
  const today = dayOf(now);
  const { start, day, planToday, paused } = planClock(student, today, pauses ?? await planPauses());
  const months = plan?.months || 3;
  const base = { pilot: true, name: student.name, level, start, day: day + 1, month: Math.min(months, Math.floor(day / PLAN_MONTH_DAYS) + 1), months, paused: paused ? { from: paused.from } : null };
  if (!plan) return { ...base, sections: [], overall: null, onPlan: null, today: [], vocab: { books: [] } };

  const books = planBooks(level);
  // The teacher's own lessons (2026-12-19): `ov` gives the lesson he set for an item, if any; a caller (the tests) may hand them in.
  const asg = assign !== undefined ? assign : await assignFor(student);
  const ov = overrides(asg);
  // The teacher's holiday homework (2026-12-26): its items are open; a caller (the tests) may hand in the sets.
  const hOpen = holiday !== undefined ? holidayOpenKeys(holiday || []) : await holidayOpenFor(student, now);
  const held = lessonsBy(day);
  const mistakes = await openMistakesByUnit(userId);
  const vocab = vocabUnits(student, books, mistakes);
  const planDue = vocabDueAt(level, books, start, day);
  const unitDue = (b, i, u) => dueBy(ov, 'vocab', `${b.key}:${u.n}`, () => b.units.indexOf(u) < planDue[i])(day);
  const due = vocab.map((b, i) => b.units.filter(u => unitDue(b, i, u)).length);

  // Vocabulary: every unit due so far, not done = 0.
  const dueUnits = vocab.flatMap((b, i) => b.units.filter(u => unitDue(b, i, u)));
  const vocabPct = dueUnits.length ? avg(dueUnits.map(u => (u.teacher ? Math.max(u.current ?? 0, VOCAB_PASS) : u.current ?? 0))) : null;
  const behindUnits = dueUnits.filter(u => !u.passed).length;
  const curIdx = Math.min(books.length - 1, Math.floor(day / PLAN_MONTH_DAYS));
  const curBook = vocab[curIdx];
  const vocabSection = {
    key: 'vocab', active: books.length > 0, pct: vocabPct,
    behind: behindUnits > 1 ? `${behindUnits} unit orqada` : '',
    now: curBook ? `${curBook.title} · ${curBook.units.filter(u => u.passed).length} / ${curBook.units.length} unit` : '',
    coming: plan.vocabComing ? [plan.vocabComing] : []
  };

  const markSection = key => {
    const cfg = plan[key] || {};
    const list = key === 'vocab' ? [] : marksOf(student, key);
    // A section without website homework still counts the teacher's own % (2026-12-14: "just give a chance of inputting percentage").
    return {
      key, active: Boolean(cfg.marks) || list.length > 0, pct: list.length ? avg(list.map(m => m.percent)) : null, behind: '',
      now: cfg.marks ? `${cfg.marks} · ${list.length} ta vazifa` : list.length ? `Ustoz bahosi · ${list.length} ta vazifa` : '',
      coming: cfg.coming ? [cfg.coming] : [],
      marks: list.slice(0, 30).map(m => ({ id: String(m._id), date: m.date, percent: m.percent, label: m.label, note: m.note }))
    };
  };

  // Reading stories (A1 for now): every story due so far, its best attempt, not done = 0.
  const stories = storiesOf(level);
  const reading = holidayUnlock(assignLocks(readingItems(student, stories), ov, 'reading', held), 'reading', hOpen);
  const storyDueOn = (n, d) => dueBy(ov, 'reading', n, x => storyDue(stories.find(st => st.n === n), stories, x))(d);
  let readingSection = markSection('reading');
  if (stories.length) {
    const dueStories = reading.filter(r => storyDueOn(r.n, day));
    const behindStories = dueStories.filter(r => !r.passed).length;
    const storyPct = dueStories.length ? avg(dueStories.map(r => (r.teacher ? Math.max(r.best ?? 0, READING_PASS) : r.best ?? 0))) : null;
    // A level that also has teacher marks for reading (B2: CEFR mock — Reading) averages both, like Listening.
    const both = [storyPct, readingSection.active ? readingSection.pct : null].filter(v => v !== null);
    readingSection = {
      ...readingSection, key: 'reading', active: true,
      pct: both.length ? avg(both) : null,
      behind: behindStories > 1 ? `${behindStories} hikoya orqada` : '',
      now: `Stories ${level} · ${reading.filter(r => r.passed).length} / ${reading.length} hikoya`,
      coming: []
    };
  }

  // Listening (2026-12-03): short videos due so far (best attempt, not done = 0), averaged with the teacher's Listen & Write marks.
  const videos = videosOf(level);
  const listening = holidayUnlock(assignLocks(videoItems(student, videos), ov, 'video', held), 'video', hOpen);
  const videoDueOn = (n, d) => dueBy(ov, 'video', n, x => storyDue(videos.find(v => v.n === n), videos, x))(d);
  let listeningSection = markSection('listening');
  if (videos.length) {
    const dueVideos = listening.filter(v => videoDueOn(v.n, day));
    const behindVideos = dueVideos.filter(v => !v.passed).length;
    const videoPct = dueVideos.length ? avg(dueVideos.map(v => (v.teacher ? Math.max(v.best ?? 0, LISTENING_PASS) : v.best ?? 0))) : null;
    const both = [videoPct, listeningSection.pct].filter(v => v !== null);
    listeningSection = {
      ...listeningSection, active: true, pct: both.length ? avg(both) : null,
      behind: behindVideos > 1 ? `${behindVideos} video orqada` : '',
      now: `Short video · ${listening.filter(v => v.passed).length} / ${listening.length} video`,
      coming: []
    };
  }

  // Listen and Write audio (2026-12-13): the book's lessons cut into sentences, only to listen (the writing is in the book,
  // marked by the teacher as before). Kurs space only.
  const dictation = (await courseSpaceOn(student)) ? dictationList(await dictationLessonsOf(level)) : [];

  // Eshit va yoz (2026-12-13): the third part of Listening, with the short videos and Listen & Write.
  const typing = (await courseSpaceOn(student)) ? holidayUnlock(assignLocks(typingItems(level, typingRows ?? await typingRowsFor(userId, student)), ov, 'typing', held, t => t.done), 'typing', hOpen) : [];
  const typingDueOn = (n, d) => dueBy(ov, 'typing', n, x => typingDueDay(n).day <= x)(d);
  if (typing.length) {
    const dueLessons = typing.filter(t => typingDueOn(t.n, day));
    const typingPct = dueLessons.length ? avg(dueLessons.map(t => t.pct ?? 0)) : null;
    const videoPart = videos.length ? (() => { const d = listening.filter(v => videoDueOn(v.n, day)); return d.length ? avg(d.map(v => (v.teacher ? Math.max(v.best ?? 0, LISTENING_PASS) : v.best ?? 0))) : null; })() : null;
    const marksPct = markSection('listening').pct;
    const parts = [videoPart, typingPct, marksPct].filter(v => v !== null);
    const behindLessons = dueLessons.filter(t => !t.done).length;
    listeningSection = {
      ...listeningSection, active: true, pct: parts.length ? avg(parts) : null,
      behind: [listeningSection.behind, behindLessons > 1 ? `${behindLessons} dars orqada (Eshit va yoz)` : ''].filter(Boolean).join(' · '),
      now: [videos.length ? listeningSection.now : '', `Eshit va yoz · ${typing.filter(t => t.done).length} / ${typing.length} dars`].filter(Boolean).join(' · '),
      coming: []
    };
  }

  // Speaking (2026-12-02): the question bank from the site's mocks, one mock's questions a day,
  // each scored at once; due so far, best band, not done = 0 — averaged with the teacher's marks, if any.
  const speaking = bankStates(student, await speakingTracks(level, bank), day);
  let speakingSection = markSection('speaking');
  if (speaking.length) {
    const dueItems = speaking.flatMap(t => t.items).filter(it => it.lesson - 1 <= day);
    const bankPct = dueItems.length ? avg(dueItems.map(speakingPct)) : null;
    const behindItems = dueItems.filter(it => !it.passed).length;
    const both = [bankPct, speakingSection.pct].filter(v => v !== null);
    speakingSection = {
      ...speakingSection, active: true, pct: both.length ? avg(both) : null,
      behind: behindItems > 3 ? `${behindItems} savol orqada` : '',
      now: speaking.map(t => `${t.name} · ${t.items.filter(it => it.passed).length} / ${t.items.length} savol`).join(' · '),
      coming: []
    };
  }

  // A2 speaking with Lesley (2026-12-11): 20 mocks spread over the level, best score of each due mock
  // as % (not done = 0), averaged with the teacher's marks; the next mock opens at 3 out of 5.
  // A caller that hands in its own bank (the tests) hands in Lesley's mocks too, or gets none.
  const lesley = holidayUnlock(assignLocks(mockStates(student, await lesleyList(level, lesleyMocks ?? (bank ? [] : null)), now), ov, 'lesley', held), 'lesley', hOpen);
  const mockDueOn = (m, d) => dueBy(ov, 'lesley', m.n, x => lesley.indexOf(m) < mocksDue(lesley.length, x, months * PLAN_MONTH_DAYS))(d);
  const lesleyDueList = lesley.filter(m => mockDueOn(m, day));
  const lesleyDue = lesleyDueList.length;
  if (lesley.length) {
    const due = lesleyDueList;
    const mocksPct = due.length ? avg(due.map(mockPct)) : null;
    const behindMocks = due.filter(m => !m.passed).length;
    const both = [mocksPct, speakingSection.pct].filter(v => v !== null);
    speakingSection = {
      ...speakingSection, active: true, pct: both.length ? avg(both) : null,
      behind: behindMocks > 1 ? `${behindMocks} mock orqada` : '',
      now: `Lesley bilan mocklar · ${lesley.filter(m => m.passed).length} / ${lesley.length}`,
      coming: []
    };
  }

  // Grammar (2026-12-06): the teacher's uploaded video units with their tests — only where the Kurs space is on (test profile).
  // One unit a lesson (2026-12-18, Jamshid: "har bir darsda bitta unitni bajarib kelishi kerak"): unit k is set for lesson k;
  // the units set so far count (best attempt, not done = 0), averaged with the teacher's marks.
  const grammarUnits = await grammarUnitsOf(level);
  const grammar = holidayUnlock(assignLocks((grammarUnits.length && (await courseSpaceOn(student)) ? grammarItems(student, grammarUnits) : []).map((g, i) => ({ ...g, lesson: lessonOfItem(ov, 'grammar', g.n, i + 1) })), ov, 'grammar', held), 'grammar', hOpen);
  const grammarPct = g => (g.teacher ? Math.max(g.best ?? 0, GRAMMAR_PASS) : g.best ?? 0);
  let grammarSection = markSection('grammar');
  if (grammar.length) {
    const dueGrammar = grammar.filter(g => g.lesson >= 1 && g.lesson <= held);
    const unitPct = dueGrammar.length ? avg(dueGrammar.map(grammarPct)) : null;
    const behindGrammar = dueGrammar.filter(g => !g.passed).length;
    const both = [unitPct, grammarSection.pct].filter(v => v !== null);
    grammarSection = { ...grammarSection, active: true, pct: both.length ? avg(both) : null, behind: behindGrammar > 1 ? `${behindGrammar} dars orqada` : '', now: `Video darslar · ${grammar.filter(g => g.passed).length} / ${grammar.length} dars`, coming: [] };
  }

  // Kino (2026-12-06): the level's film in parts — writing from the sound. Test profile only (Kurs space), like grammar.
  // It feeds the Writing section: parts tried so far (best attempt), averaged with the teacher's writing marks.
  const kinoParts = await kinoPartsOf(level);
  const kino = kinoParts.length && (await courseSpaceOn(student)) ? kinoItems(student, kinoParts) : [];
  let writingSection = markSection('writing');
  if (kino.length) {
    const tried = kino.filter(k => k.attempts.length || k.teacher);
    const kinoPct = tried.length ? avg(tried.map(k => (k.teacher ? Math.max(k.best ?? 0, KINO_PASS) : k.best ?? 0))) : null;
    const both = [kinoPct, writingSection.pct].filter(v => v !== null);
    writingSection = { ...writingSection, active: true, pct: both.length ? avg(both) : null, now: `Kino · ${kino.filter(k => k.passed).length} / ${kino.length} qism${writingSection.now ? ` · ${writingSection.now}` : ''}` };
  }

  const byKey = { vocab: vocabSection, grammar: grammarSection, listening: listeningSection, reading: readingSection, writing: writingSection, speaking: speakingSection };
  const sections = SECTIONS.map(s => {
    const x = byKey[s.key];
    // On plan / behind only where there is a pace to keep (vocabulary for now); marked sections show their average.
    const paced = s.key === 'vocab' || (s.key === 'grammar' && grammar.length > 0) || (s.key === 'reading' && stories.length > 0) || (s.key === 'speaking' && (speaking.length > 0 || lesley.length > 0)) || (s.key === 'listening' && (videos.length > 0 || typing.length > 0));
    // While the group's homework is paused, nobody is "orqada".
    const behind = paused ? '' : x.behind;
    return { ...s, ...x, behind, state: x.pct === null || !paced ? null : behind ? 'behind' : 'on' };
  });
  const counted = sections.filter(s => s.pct !== null);
  const overall = avg(counted.map(s => s.pct));
  const onPlan = counted.length ? !sections.some(s => s.state === 'behind') : null;

  // Today's tasks: the next vocabulary step, and what was already done today.
  const tasks = [];
  const allUnits = vocab.flatMap(b => b.units.map(u => ({ ...u, book: b.key, bookTitle: b.title })));
  const next = allUnits.find(u => !u.passed);
  const vocabMoved = Object.keys(asg?.items?.vocab || {}).length > 0;
  if ((VOCAB_PER_LESSON[level] || vocabMoved) && !VOCAB_GATE) {
    // 2 units a lesson (2026-12-18): the units set up to the next lesson that have no result yet, so the student sees
    // exactly which units to bring to class.
    const L = held;
    const setFor = vocabLessons(level, books, start);
    allUnits.map((u, i) => ({ ...u, lesson: lessonOfItem(ov, 'vocab', `${u.book}:${u.n}`, setFor[i]) }))
      .filter(u => u.lesson >= 1 && u.lesson <= L + 1 && u.current === null && !u.teacher).slice(0, 4)
      .forEach(u => tasks.push({ section: 'vocab', title: `${u.bookTitle} — Unit ${u.n}`, sub: `${u.words} ta so‘z · ${u.lesson <= L ? `${u.lesson}-dars uyga vazifasi (kechikdi)` : `${u.lesson}-dars uchun uyga vazifa`}`, action: { type: 'vocab-unit', book: u.book, unit: u.n }, cta: 'Topshirish' }));
  } else if (next) {
    const label = `${next.bookTitle} — Unit ${next.n}`;
    if (next.state === 'open') tasks.push({ section: 'vocab', title: label, sub: VOCAB_GATE ? `${next.words} ta so‘z · o‘tish uchun ${VOCAB_PASS}%` : `${next.words} ta so‘z`, action: { type: 'vocab-unit', book: next.book, unit: next.n }, cta: 'Topshirish' });
    if (next.state === 'retake') tasks.push({ section: 'vocab', title: `${label} (qayta)`, sub: `Oxirgi imkoniyat · o‘tish uchun ${VOCAB_PASS}%`, action: { type: 'vocab-unit', book: next.book, unit: next.n }, cta: 'Topshirish' });
    if (next.state === 'learn') tasks.push({ section: 'xatolarim', title: `Unit ${next.n} dagi ${next.openMistakes} ta so‘zni o‘rganish`, sub: 'Keyin unitni bir marta qayta topshirasiz', action: { type: 'xatolarim', book: next.book }, cta: 'Takrorlash' });
    if (next.state === 'stuck') tasks.push({ section: 'vocab', title: `${label}: ${next.current ?? 0}%`, sub: 'Ikki urinish tugadi — ustozingizga ayting', action: null, cta: '' });
  }
  const nextStory = reading.find(r => !r.passed && r.state === 'open' && storyDueOn(r.n, day + 1));
  if (nextStory) {
    tasks.push({ section: 'reading', title: `Hikoya ${nextStory.n}: “${nextStory.title}”`, sub: `10 ta savol · o‘tish uchun ${READING_PASS}%${nextStory.attempts.length ? ` · eng yaxshi natija ${nextStory.best}%` : ''}`, action: { type: 'story', n: nextStory.n }, cta: nextStory.attempts.length ? 'Qayta' : 'O‘qish' });
  }
  for (const t of (student.planTests || []).filter(t => t.level === level && t.section === 'reading' && t.date === today && t.percent >= READING_PASS && ofReadingBook(t, storyBookOf(level)))) {
    tasks.push({ section: 'reading', title: `Hikoya ${t.item}`, sub: `Bugun o‘tildi · ${t.percent}%`, action: null, cta: '', done: true });
  }
  const nextVideo = listening.find(v => !v.passed && v.state === 'open' && videoDueOn(v.n, day + 1));
  if (nextVideo) {
    tasks.push({ section: 'listening', title: `Video ${nextVideo.n}: “${nextVideo.title}”`, sub: `5 ta savol · o‘tish uchun 4 / 5${nextVideo.attempts.length ? ` · eng yaxshi natija ${nextVideo.best}%` : ''}`, action: { type: 'video', n: nextVideo.n }, cta: nextVideo.attempts.length ? 'Qayta' : 'Ko‘rish' });
  }
  for (const t of (student.planTests || []).filter(t => t.level === level && t.section === 'listening' && t.date === today && t.percent >= LISTENING_PASS)) {
    tasks.push({ section: 'listening', title: `Video ${t.item}`, sub: `Bugun o‘tildi · ${t.percent}%`, action: null, cta: '', done: true });
  }
  const nextLesson = typing.find(t => !t.done && t.state === 'open' && typingDueOn(t.n, day + 1));
  if (nextLesson) {
    tasks.push({ section: 'listening', title: `Eshit va yoz ${nextLesson.n}-dars: “${nextLesson.title}”`, sub: '20 ta gap · eshiting va yozing', action: { type: 'typing', level, n: nextLesson.n }, cta: nextLesson.plays ? 'Davom etish' : 'Boshlash' });
  }
  const nextKino = kino.find(k => !k.passed);
  if (nextKino?.state === 'open') {
    tasks.push({ section: 'writing', title: `Kino ${nextKino.n}-qism: “${nextKino.title}”`, sub: `Ko‘ring va yozing · o‘tish uchun ${KINO_PASS}%${nextKino.attempts.length ? ` · eng yaxshi natija ${nextKino.best}%` : ''}`, action: { type: 'kino', n: nextKino.n }, cta: nextKino.attempts.length ? 'Qayta' : 'Ko‘rish' });
  }
  const nextGrammar = grammar.find(g => !g.passed && g.lesson !== 0);
  if (nextGrammar?.state === 'open') {
    tasks.push({ section: 'grammar', title: `Grammar ${nextGrammar.n}: “${nextGrammar.title}”`, sub: `Video + 5 ta savol · o‘tish uchun 4 / 5${nextGrammar.attempts.length ? ` · eng yaxshi natija ${nextGrammar.best}%` : ''}`, action: { type: 'grammar', n: nextGrammar.n }, cta: nextGrammar.attempts.length ? 'Qayta' : 'Ko‘rish' });
  }
  for (const t of speaking) {
    const nextQ = t.items.find(it => !it.passed);
    if (nextQ?.state === 'open') {
      tasks.push({ section: 'speaking', title: `${t.name} — ${nextQ.seq}-savol`, sub: `${nextQ.mockTitle} · o‘tish uchun ${speakingPass(nextQ.max)}/${nextQ.max}${nextQ.attempts ? ` · eng yaxshi ${nextQ.best}/${nextQ.max}` : ''}`, action: { type: 'speaking', part: t.part }, cta: nextQ.attempts ? 'Qayta' : 'Javob berish' });
    }
    const passedToday = t.items.filter(it => it.passedOn === today).length;
    if (passedToday) tasks.push({ section: 'speaking', title: `${t.name}: ${passedToday} ta savol`, sub: 'Bugun o‘tildi', action: null, cta: '', done: true });
  }
  const nextMock = lesley.find(m => m.state === 'open' && !m.passed && ov('lesley', m.n) !== 0);
  if (nextMock) {
    tasks.push({ section: 'speaking', title: `Lesley bilan ${mockName(nextMock)}`, sub: `${nextMock.questions.length} ta savol · o‘tish uchun ${passMark(nextMock.max)}/${nextMock.max}${nextMock.attempts ? ` · eng yaxshi ${nextMock.best}/${nextMock.max}` : ''}`, action: { type: 'speaking', part: 'lesley' }, cta: nextMock.attempts ? 'Qayta' : 'Topshirish' });
  }
  const mocksToday = lesley.filter(m => m.passedOn === today).length;
  if (mocksToday) tasks.push({ section: 'speaking', title: `Lesley: ${mocksToday} ta mock`, sub: 'Bugun o‘tildi', action: null, cta: '', done: true });
  for (const r of (student.vocab || []).filter(r => r.level === level && r.via === 'online' && r.source === 'unit' && r.date === today)) {
    const b = vocab.find(x => x.key === r.book);
    tasks.push({ section: 'vocab', title: `${b?.title || ''} — Unit ${r.unit}`, sub: `Bugun topshirildi · ${r.percent}%`, action: null, cta: '', done: true });
  }

  // The book homework the teacher wrote for the coming lesson (and for today's, on a lesson day) — to read, no button.
  if (asg && !paused) tasks.push(...noteTasks(asg, lessonDay(held) === day ? [held, held + 1] : [held + 1]));

  const homework = lessonHomework(student, { day, today, paused, books, vocab, stories, reading, videos, listening, typing, grammar, lesley, levelDays: months * PLAN_MONTH_DAYS, start, ov });
  // Listening's three tasks on their own (2026-12-18), for the teacher's student view: the average of everything set so far.
  const dueVideoList = listening.filter(v => videoDueOn(v.n, day));
  const listeningParts = [
    ...(videos.length ? [{ key: 'video', name: 'Short videos', pct: dueVideoList.length ? avg(dueVideoList.map(v => (v.teacher ? Math.max(v.best ?? 0, LISTENING_PASS) : v.best ?? 0))) : null }] : []),
    { key: 'listenwrite', name: 'Listen and Write', pct: markSection('listening').pct },
    ...(typing.length ? [{ key: 'typing', name: 'Eshit va yoz', pct: (d => (d.length ? avg(d.map(t => t.pct ?? 0)) : null))(typing.filter(t => typingDueOn(t.n, day))) }] : [])
  ];

  return { ...base, overall, onPlan, sections, homework, listeningParts, today: paused ? [] : tasks, vocab: { books: vocab, due, current: curIdx, pass: VOCAB_PASS, gate: VOCAB_GATE, previous: previousVocab(student) }, reading: { stories: reading, pass: READING_PASS },
    listening: { videos: listening, pass: LISTENING_PASS, dictation,
      typing: typing.length ? { level, total: typing.length, done: typing.filter(t => t.done).length, due: typing.filter(t => typingDueOn(t.n, day)).length, lessons: typing } : null },
    grammar: { units: grammar, pass: GRAMMAR_PASS },
    kino: { parts: kino, pass: KINO_PASS },
    speaking: { pass: SPEAKING_PASS_PCT, tracks: speaking.map(t => ({ part: t.part, name: t.name, max: t.max, total: t.items.length, passed: t.items.filter(it => it.passed).length, due: t.items.filter(it => it.lesson - 1 <= day).length })),
      lesley: lesley.length ? { pass: MOCK_PASS, max: MOCK_MAX, total: lesley.length, passed: lesley.filter(m => m.passed).length, due: lesleyDue, next: nextMock?.n ?? null, nextName: nextMock ? mockName(nextMock) : null, parts: [...new Set(lesley.map(m => m.part))],
        list: lesley.map(m => ({ n: m.n, part: m.part, mock: m.mock, max: m.max, best: m.best, passed: m.passed, teacher: m.teacher, state: m.state })) } : null } };
}

/**
 * The homework set for the latest lesson, section by section (2026-12-18, the teacher's main Study plan view).
 * Each part is the latest lesson that set something for it (vocabulary units, a grammar unit, a video, an Eshit
 * va yoz lesson, a passage, Lesley's mocks): { lesson, label, pct, items: [{ label, pct, done }] }; not done = 0
 * and work done ahead of the plan is left out. Listen and Write, Writing and Speaking without website homework
 * (A1) are the teacher's own % for this lesson: { lesson, box: true, pct, id }.
 */
export function lessonHomework(student, { day, today, paused, books, vocab, stories, reading, videos, listening, typing, grammar, lesley, levelDays, start, ov = overrides(null) }) {
  const L = lessonsBy(day);
  const out = { lesson: L, date: paused ? null : addDay(today, lessonDay(L) - day), parts: {} };
  const part = (key, items, label) => {
    const got = latestSet(items, L);
    if (!got) return;
    out.parts[key] = { lesson: got.lesson, label: label(got.items), pct: avg(got.items.map(x => x.pct)), items: got.items.map(x => ({ label: x.label, pct: x.pct, done: x.done })) };
  };

  // Vocabulary: the lesson's units (2 at A1–B1), book by book.
  const lessons = vocabLessons(student.level, books, start);
  const units = vocab.flatMap(b => b.units.map(u => ({ ...u, bookKey: b.key, bookTitle: b.title }))).map((u, i) => ({
    lesson: lessonOfItem(ov, 'vocab', `${u.bookKey}:${u.n}`, lessons[i]), label: `${u.bookTitle} · Unit ${u.n}`, book: u.bookTitle, n: u.n,
    pct: u.teacher ? Math.max(u.current ?? 0, VOCAB_PASS) : u.current ?? 0, done: u.teacher || u.current !== null
  }));
  part('vocab', units, set => [...new Set(set.map(u => u.book))].map(b => `${b} · Unit ${unitRange(set.filter(u => u.book === b).map(u => u.n))}`).join(' + '));

  part('grammar', grammar.map(g => ({ lesson: g.lesson, label: `Unit ${g.n}: ${g.title}`, pct: g.teacher ? Math.max(g.best ?? 0, GRAMMAR_PASS) : g.best ?? 0, done: g.teacher || g.best !== null })), set => set.map(x => x.label).join(' + '));

  const storyLike = (rows, list, pass, name, section) => rows.map(r => {
    const item = list.find(x => x.n === r.n);
    return { lesson: lessonOfItem(ov, section, r.n, lessonFor(storyDay(item, list))), label: `${name} ${r.n}: ${r.title}`, pct: r.teacher ? Math.max(r.best ?? 0, pass) : r.best ?? 0, done: r.teacher || r.best !== null };
  });
  if (videos.length) part('video', storyLike(listening, videos, LISTENING_PASS, 'Video', 'video'), set => set.map(x => x.label).join(' + '));
  if (typing.length) part('typing', typing.map(t => ({ lesson: lessonOfItem(ov, 'typing', t.n, lessonFor(typingDueDay(t.n).day)), label: `Lesson ${t.n}: ${t.title}`, pct: t.pct ?? 0, done: t.done })), set => set.map(x => x.label).join(' + '));
  if (stories.length) part('reading', storyLike(reading, stories, READING_PASS, 'Passage', 'reading'), set => set.map(x => x.label).join(' + '));
  if (lesley.length) {
    part('speaking', lesley.map(m => ({ lesson: lessonOfItem(ov, 'lesley', m.n, lessonFor(mockDueDay(m.n, lesley.length, levelDays))), label: mockName(m), pct: mockPct(m), done: m.teacher || (m.best !== null && m.best !== undefined) })), set => set.map(x => x.label).join(' + '));
  }

  // The teacher's boxes: Listen and Write, Writing, and Speaking where the level has no website speaking (A1).
  const box = section => {
    const m = (student.planMarks || []).filter(x => x.level === student.level && x.section === section && x.lesson === L)
      .sort((a, b) => new Date(b.updatedAt || b.createdAt || 0) - new Date(a.updatedAt || a.createdAt || 0))[0];
    return { lesson: L, box: true, pct: m ? m.percent : null, id: m ? String(m._id) : null };
  };
  out.parts.listenwrite = box('listening');
  out.parts.writing = box('writing');
  if (!lesley.length) out.parts.speaking = box('speaking');

  const shown = Object.values(out.parts).map(x => x.pct).filter(v => v !== null && v !== undefined);
  out.pct = avg(shown);
  return out;
}

/** What the student did in the last `days` days: vocabulary attempts and marked homework, newest first. */
export function recentActivity(student, { now = Date.now(), days = 7 } = {}) {
  const from = dayOf(now - (days - 1) * DAY);
  const titles = new Map(planBooks(student.level).map(b => [b.key, b.title]));
  const name = Object.fromEntries(SECTIONS.map(x => [x.key, x.name]));
  const out = [];
  for (const r of student.vocab || []) {
    if (r.level !== student.level || r.date < from) continue;
    out.push({ date: r.date, section: 'vocab', title: `${name.vocab} · ${titles.get(r.book) || ''} Unit ${r.unit}`.replace(' ·  ', ' · '), percent: r.percent, passed: r.percent >= VOCAB_PASS, by: r.via === 'teacher' ? 'teacher' : 'online' });
  }
  for (const t of student.planTests || []) {
    if (t.level !== student.level || t.date < from) continue;
    if (t.section === 'speaking') {
      out.push({ date: t.date, section: 'speaking', title: `${name.speaking} · Part ${t.part} — ${t.item}-savol · ${t.band}/${t.max}`, percent: t.percent, passed: t.band >= speakingPass(t.max), by: 'online' });
      continue;
    }
    if (t.section === 'listening') {
      const video = videosOf(student.level).find(x => x.n === t.item);
      out.push({ date: t.date, section: 'listening', title: `${name.listening} · Video ${t.item}${video ? `: ${video.title}` : ''}`, percent: t.percent, passed: t.percent >= LISTENING_PASS, by: 'online' });
      continue;
    }
    const story = t.section === 'reading' ? storiesOf(student.level).find(x => x.n === t.item) : null;
    out.push({ date: t.date, section: t.section, title: `${name[t.section]} · ${story ? `Hikoya ${t.item}: ${story.title}` : `${t.item}`}`, percent: t.percent, passed: t.percent >= READING_PASS, by: 'online' });
  }
  for (const a of student.speakingMocks || []) {
    if (a.level !== student.level || !a.finishedAt || !a.date || a.date < from) continue;
    const max = a.answers?.[0]?.max || MOCK_MAX;
    out.push({ date: a.date, section: 'speaking', title: `${name.speaking} · Lesley · Part ${a.part || '1.1'} · Mock ${a.mock} · ${a.score}/${max}`, percent: Math.round(((a.score || 0) / max) * 100), passed: mockPasses(a.score, max), by: 'online' });
  }
  for (const m of student.planMarks || []) {
    if (m.level !== student.level || m.date < from) continue;
    out.push({ date: m.date, section: m.section, title: `${name[m.section]} · ${m.label || 'uyga vazifa'}`, percent: m.percent, missed: m.percent === 0, by: 'teacher', note: m.note || '' });
  }
  return out.sort((a, b) => (a.date < b.date ? 1 : a.date > b.date ? -1 : 0)).slice(0, 30);
}

/** The short form the teacher's table and the parents' page use. */
/**
 * The plan's overall % of every student on the plan (2026-12-14: the monthly ranking, the
 * parents' page and the teacher's list use it instead of the old daily homework average).
 * id → overall (null when nothing is due yet). Cached for two minutes per student version.
 */
const overallCache = new Map();
const rowCache = new Map();
export async function planOveralls(students) {
  const out = new Map();
  for (const [id, sum] of await planSummaries(students)) out.set(id, sum.overall);
  return out;
}

/**
 * Run `fn` over `items`, at most `limit` at a time (2026-12-22: the admin lists computed every student's plan
 * one after another — each with several trips to the database — and took 30 s to 2.5 min).
 */
export async function mapLimit(items, limit, fn) {
  const out = new Array(items.length);
  let next = 0;
  const worker = async () => { while (next < items.length) { const i = next++; out[i] = await fn(items[i], i); } };
  await Promise.all(Array.from({ length: Math.min(limit, items.length) }, worker));
  return out;
}

export const PLAN_FRESH_MS = 120_000;
export const PLAN_OLD_MS = 15 * 60_000;   // older than this, the list asks again once the new % is ready
const PLAN_PARALLEL = 8;
const refreshing = new Set();

async function computeSummary(s) {
  const id = String(s._id);
  const ver = `${new Date(s.updatedAt || 0).getTime()}:${s.level}`;
  try {
    const p = await progress(s, {});
    // latest (2026-12-22, Jamshid): the admin panel's general % is the latest lesson's homework only, not the
    // average of all homework; students, parents and the monthly ranking keep `overall`.
    const sum = { overall: p.overall, latest: p.homework?.pct ?? null, lesson: p.homework?.lesson ?? null, onPlan: p.onPlan, behind: p.sections.filter(x => x.state === 'behind').map(x => `${x.name}: ${x.behind}`).join(' · ') };
    overallCache.set(id, { ver, at: Date.now(), sum });
    return sum;
  } catch (error) { console.warn('Plan % unavailable for', s.name, error.message); return null; }
}

/**
 * Overall %, on plan, and what is behind, per pilot student.
 *
 * A student the teacher just changed (a new version) or never seen is worked out now — several at once. A
 * student unchanged since the last time is answered from memory at once; when that answer is older than two
 * minutes (the student's own homework may have moved it) it is worked out again in the background for next
 * time, so the teacher never waits for the whole group (2026-12-22).
 */
export async function planSummaries(students, { waitFor = Infinity } = {}) {
  const out = new Map();
  const todo = [], stale = [];
  let old = 0;
  for (const s of students || []) {
    if (!(await isPilot(s))) continue;
    const id = String(s._id);
    const ver = `${new Date(s.updatedAt || 0).getTime()}:${s.level}`;
    const hit = overallCache.get(id);
    if (hit && hit.ver === ver) {
      out.set(id, hit.sum);
      const age = Date.now() - hit.at;
      if (age >= PLAN_FRESH_MS) stale.push(s);
      if (age >= PLAN_OLD_MS) old += 1;
    } else {
      todo.push(s);
      if (hit && todo.length > waitFor) out.set(id, hit.sum);   // the % from before the change, until the new one is ready
    }
  }
  // More students to work out than `waitFor` (the first open after a restart): answer at once without them and
  // work them out in the background; `out.pending` tells the caller to ask again in a moment.
  if (todo.length > waitFor) {
    stale.push(...todo);
    old += todo.length;
  } else {
    await mapLimit(todo, PLAN_PARALLEL, async s => { const sum = await computeSummary(s); if (sum) out.set(String(s._id), sum); });
  }
  if (old && waitFor !== Infinity) out.pending = old;
  const later = stale.filter(s => !refreshing.has(String(s._id)));
  if (later.length) {
    later.forEach(s => refreshing.add(String(s._id)));
    mapLimit(later, PLAN_PARALLEL, computeSummary)
      .catch(() => null)
      .finally(() => later.forEach(s => refreshing.delete(String(s._id))));
  }
  return out;
}
export function forgetPlanOveralls() { overallCache.clear(); rowCache.clear(); }

/**
 * The Study plan table's row of each student (2026-12-23), kept in memory like the summaries above: worked out
 * again when the student changed; otherwise the kept row answers at once. Rows older than a minute are marked
 * (`rows.stale`) — the panel then asks once more with `fresh`, which works them out before answering.
 * `ids`: linked email → account id. Returns id → row (null for a student not on the plan).
 */
export const ROW_FRESH_MS = 60_000;
export async function planRows(students, ids, { fresh = false } = {}) {
  const out = new Map(), todo = [];
  for (const s of students) {
    const id = String(s._id);
    if (!(await isPilot(s))) { out.set(id, null); continue; }
    const userId = ids.get(s.accountEmail) || null;
    const ver = `${new Date(s.updatedAt || 0).getTime()}:${s.level}:${userId}:${dayOf()}`;
    const hit = rowCache.get(id);
    const isFresh = hit && Date.now() - hit.at < ROW_FRESH_MS;
    if (hit && hit.ver === ver && (isFresh || !fresh)) { out.set(id, hit.row); if (!isFresh) out.stale = true; }
    else todo.push({ s, id, userId, ver });
  }
  await mapLimit(todo, PLAN_PARALLEL, async ({ s, id, userId, ver }) => {
    const row = summaryRow(await progress(s, { userId }));
    rowCache.set(id, { ver, at: Date.now(), row });
    out.set(id, row);
  });
  return out;
}

/** Work out every active student's plan % in the background, so the first admin list after a restart is quick. */
export async function warmPlanSummaries(students) {
  const list = students.filter(s => s.active !== false);
  const t = Date.now();
  await planSummaries(list);
  console.log(`✓ Study plan % ready for ${list.length} students in ${Date.now() - t} ms`);
}

/**
 * A group's homework for the next seven plan days (2026-12-17, the admin's "This week's homework"): what
 * becomes due on each day — vocabulary units, reading passages, videos, Eshit va yoz lessons, speaking.
 * `start` is the group's plan start (its go-live day, or a student's start). While the group is paused the
 * days have no dates: nothing becomes due until it is turned back on.
 */
export async function weekSchedule(level, { start, today = dayOf(), pauses = null, days = 7, assign = undefined } = {}) {
  const plan = planOf(level);
  if (!plan || !start) return null;
  // The teacher's own lessons show here whether or not every student follows them yet (2026-12-19).
  const ov = overrides(assign !== undefined ? assign : levelAssign(await loadAssign(), level));
  const list = pauses ?? await planPauses();
  const { day, paused } = planClock({ level, planStart: start }, today, list);
  const books = planBooks(level);
  const stories = storiesOf(level);
  const videos = videosOf(level);
  const lessons = typingLevel(level)?.lessons || [];
  const tracks = await speakingTracks(level, null);
  const mocks = await lesleyList(level, null);
  const levelDays = (plan.months || 3) * PLAN_MONTH_DAYS;
  const dueAt = memoDue(level, books, start);
  const newOn = (fn, d) => fn(d) && !(d > 0 && fn(d - 1));
  const out = [];
  for (let k = 0; k < days; k += 1) {
    const d = day + k;
    const items = [];
    books.forEach((b, i) => {
      const set = b.units.filter((u, ui) => newOn(dueBy(ov, 'vocab', `${b.key}:${u.n}`, x => ui < dueAt(x)[i]), d)).map(u => u.n);
      if (set.length) items.push({ section: 'vocab', text: `${b.title} · unit ${unitRange(set)}` });
    });
    for (const st of stories) if (newOn(dueBy(ov, 'reading', st.n, x => storyDue(st, stories, x)), d)) items.push({ section: 'reading', text: `Passage ${st.n} · ${st.title}` });
    for (const v of videos) if (newOn(dueBy(ov, 'video', v.n, x => storyDue(v, videos, x)), d)) items.push({ section: 'listening', text: `Video ${v.n} · ${v.title}` });
    for (const l of lessons) if (newOn(dueBy(ov, 'typing', l.n, x => typingDueDay(l.n).day <= x), d)) items.push({ section: 'listening', text: `Eshit va yoz ${l.n} · ${l.title}` });
    for (const t of tracks) {
      const qs = (t.items || []).filter(it => it.lesson - 1 === d);
      if (qs.length) items.push({ section: 'speaking', text: `${t.name || `Part ${t.part}`}: ${qs.length} question${qs.length === 1 ? '' : 's'}` });
    }
    mocks.forEach((m, i) => {
      if (newOn(dueBy(ov, 'lesley', m.n, x => i < mocksDue(mocks.length, x, levelDays)), d)) items.push({ section: 'speaking', text: `Lesley · ${mockName(m)}` });
    });
    out.push({ day: d + 1, date: paused ? null : addDay(today, k), items });
  }
  return { level, start, paused: paused ? { from: paused.from } : null, days: out };
}

/**
 * The student's own week (2026-12-18, Kurs design C): Monday to Sunday of this calendar week, each day with the
 * plan work that becomes due on it and whether it is done now. `p` is the student's progress() result.
 * Items carry the same `action` as today's tasks, so a missed one can be done from the day it was due.
 */
export async function courseWeek(student, p, { now = Date.now(), pauses = null } = {}) {
  const level = student.level;
  const plan = planOf(level);
  if (!plan || !p) return null;
  const today = dayOf(now);
  const list = pauses ?? await planPauses();
  const { start, day, paused } = planClock(student, today, list);
  const ov = overrides(await assignFor(student));
  const books = planBooks(level);
  const stories = storiesOf(level);
  const videos = videosOf(level);
  const lessons = typingLevel(level)?.lessons || [];
  const tracks = await speakingTracks(level, null);
  const mocks = await lesleyList(level, null);
  const levelDays = (plan.months || 3) * PLAN_MONTH_DAYS;
  const dueAt = memoDue(level, books, start);
  const newOn = (fn, d) => fn(d) && !(d > 0 && fn(d - 1));
  const vb = p.vocab?.books || [];
  const rd = p.reading?.stories || [];
  const vd = p.listening?.videos || [];
  const ty = p.listening?.typing?.lessons || [];
  const gr = p.grammar?.units || [];
  const sp = p.speaking?.tracks || [];
  const ml = p.speaking?.lesley?.list || [];
  const weekday = (new Date(`${today}T00:00:00Z`).getUTCDay() + 6) % 7;   // 0 = Monday
  const days = [];
  for (let k = 0; k < 7; k += 1) {
    const off = k - weekday;
    const date = addDay(today, off);
    const d = day + off;
    const items = [];
    // Nothing is shown while the group is paused (2026-12-26, Jamshid: "Can I stop the homework part and student get only
    // tatil homework?" — the holiday homework is their only list then), nor before the plan starts.
    if (d >= 0 && !paused) {
      books.forEach((b, i) => {
        const units = vb.find(x => x.key === b.key)?.units || [];
        b.units.forEach((bu, ui) => {
          if (!newOn(dueBy(ov, 'vocab', `${b.key}:${bu.n}`, x => ui < dueAt(x)[i]), d)) return;
          const n = bu.n;
          const u = units.find(x => x.n === n);
          items.push({ section: 'vocab', title: `${b.title} — Unit ${n}`, done: Boolean(u && (u.teacher || u.current !== null)), action: { type: 'vocab-unit', book: b.key, unit: n } });
        });
      });
      for (const st of stories) {
        if (!newOn(dueBy(ov, 'reading', st.n, x => storyDue(st, stories, x)), d)) continue;
        const r = rd.find(x => x.n === st.n);
        items.push({ section: 'reading', title: `Hikoya ${st.n}: “${st.title}”`, done: Boolean(r?.passed), action: { type: 'story', n: st.n } });
      }
      for (const v of videos) {
        if (!newOn(dueBy(ov, 'video', v.n, x => storyDue(v, videos, x)), d)) continue;
        const r = vd.find(x => x.n === v.n);
        items.push({ section: 'listening', title: `Video ${v.n}: “${v.title}”`, done: Boolean(r?.passed), action: { type: 'video', n: v.n } });
      }
      for (const l of lessons) {
        if (!newOn(dueBy(ov, 'typing', l.n, x => typingDueDay(l.n).day <= x), d)) continue;
        items.push({ section: 'listening', title: `Eshit va yoz ${l.n}-dars: “${l.title}”`, done: Boolean(ty.find(x => x.n === l.n)?.done), action: { type: 'typing', level, n: l.n } });
      }
      for (const g of gr) {
        if (!g.lesson || lessonDay(g.lesson) !== d) continue;
        items.push({ section: 'grammar', title: `Grammar ${g.n}: “${g.title}”`, done: Boolean(g.passed || g.teacher), action: { type: 'grammar', n: g.n } });
      }
      for (const t of tracks) {
        const qs = (t.items || []).filter(it => it.lesson - 1 === d);
        if (!qs.length) continue;
        const upTo = (t.items || []).filter(it => it.lesson - 1 <= d).length;
        const done = (sp.find(x => x.part === t.part)?.passed ?? 0) >= upTo;
        items.push({ section: 'speaking', title: `${t.name || `Part ${t.part}`}: ${qs.length} ta savol`, done, action: { type: 'speaking', part: t.part } });
      }
      mocks.forEach((m, n) => {
        if (newOn(dueBy(ov, 'lesley', m.n, x => n < mocksDue(mocks.length, x, levelDays)), d)) items.push({ section: 'speaking', title: `Lesley bilan ${mockName(m)}`, done: Boolean(ml[n]?.passed), action: { type: 'speaking', part: 'lesley' } });
      });
    }
    days.push({ date, today: off === 0, past: off < 0, items });
  }
  return { from: days[0].date, to: days[6].date, today: weekday, paused: Boolean(paused), days };
}

export function summaryRow(p) {
  return {
    overall: p.overall, onPlan: p.onPlan, month: p.month, months: p.months, start: p.start,
    sections: p.sections.map(s => ({ key: s.key, name: s.name, color: s.color, active: s.active, pct: s.pct, state: s.state, behind: s.behind, now: s.now, coming: s.coming })),
    ...(p.homework ? { homework: p.homework } : {})
  };
}

export default { lessonDay, lessonsBy, lessonFor, vocabDueAt, vocabLessons, latestSet, lessonHomework, previousPlanBooks, previousVocab, typingItems, typingDueDay, videosOf, videoItems, markVideo, storiesOf, storyDue, readingItems, markStory, normAnswer, recentActivity, isPilot, planOf, planBooks, levelStart, unitsDue, vocabUnits, vocabGate, progress, summaryRow, openMistakesByUnit, forgetTestProfiles };
