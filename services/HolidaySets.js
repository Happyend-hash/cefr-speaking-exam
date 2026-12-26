import mongoose from 'mongoose';
import HolidayHomework from '../models/HolidayHomework.js';

/**
 * The teacher's holiday homework sets (2026-12-26), kept in memory for half a minute: the study plan asks on every
 * page (to open the items in a running set), so the database is read once in a while, not each time.
 *
 * No study-plan imports here (StudyPlan.js imports this file); who the student is comes in as arguments.
 */

const TTL = 30_000;
/** Days after the deadline the set still shows (as "muddat tugadi") and its items stay open. */
export const GRACE_DAYS = 3;
let cache = { at: 0, list: [] };

const addDays = (d, n) => new Date(Date.parse(`${d}T00:00:00Z`) + n * 864e5).toISOString().slice(0, 10);
export const tashkentDay = (now = Date.now()) => new Date(now + 5 * 3600_000).toISOString().slice(0, 10);

/** Every set not removed whose days are not long over (cached; the last known copy while the database is away). */
export async function loadSets() {
  if (mongoose.connection.readyState !== 1) return cache.list;
  if (Date.now() - cache.at < TTL) return cache.list;
  const since = addDays(tashkentDay(), -30);
  const list = await HolidayHomework.find({ removedAt: null, deadline: { $gte: since } }).select('-sentSlots -raceDays -racers -raceSnap').sort({ from: 1 }).lean().catch(() => null);
  if (list) cache = { at: Date.now(), list };
  return cache.list;
}
export const forgetSets = () => { cache = { at: 0, list: [] }; };
export const setSetsCache = list => { cache = { at: Date.now(), list: list || [] }; };

/** Is the set on screen today: from its first day until GRACE_DAYS after the deadline. */
export const showing = (set, today) => set.from <= today && addDays(set.deadline, GRACE_DAYS) >= today;
/** Is the set running today (reminders go): from its first day to the deadline. */
export const running = (set, today) => set.from <= today && set.deadline >= today;

/**
 * The sets this student follows today: their group's, live ones for everyone and the rest for the teacher's test
 * profile only. `isTest()` is asked only when a set that is not live is there (it reads the database).
 */
export async function setsFor(student, { now = Date.now(), isTest = async () => false, sets = null } = {}) {
  if (!student?.level) return [];
  const today = tashkentDay(now);
  const mine = (sets ?? await loadSets()).filter(s => s.level === student.level && showing(s, today));
  if (!mine.length) return [];
  if (mine.every(s => s.live)) return mine;
  const test = await isTest(student);
  return mine.filter(s => s.live || test);
}

/** "section:key" of every website item in these sets: they are open for the student whatever came before them. */
export function openKeys(sets) {
  const out = new Set();
  for (const s of sets || []) for (const it of s.items || []) out.add(`${it.section}:${it.key}`);
  return out;
}

/** `items` ([{ n, state }]) with the holiday items that were locked opened. */
export function holidayUnlock(items, section, open) {
  if (!open?.size) return items;
  return items.map(x => (x.state === 'locked' && open.has(`${section}:${x.n}`) ? { ...x, state: 'open' } : x));
}

export default { loadSets, forgetSets, setSetsCache, setsFor, openKeys, holidayUnlock, showing, running, tashkentDay, GRACE_DAYS };
