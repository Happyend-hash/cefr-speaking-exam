import mongoose from 'mongoose';
import CourseSetting from '../models/CourseSetting.js';

/**
 * The teacher's own homework per lesson (Jamshid, 2026-12-19: "Let me assign the homeworks for student for each
 * level of study plan. there should be a window where I assign all the homework make it easy and simple").
 *
 * The plan sets every lesson's homework by itself (StudyPlan.js: lessons on plan days 0, 2, 4 of each week).
 * In the Admin panel's "Assign homework" window the teacher picks a lesson and ticks what it should have; only
 * what differs from the plan is kept here, per level (CourseSetting.planAssign):
 *
 *   { A2: { live: false, items: { vocab: { 'essential-2:5': 3 }, grammar: { 4: 2 }, reading: {}, video: {},
 *           typing: {}, lesley: {} }, notes: { 7: { writing: 'Translate & Write, page 12' } }, by, at } }
 *
 * An item's number is the lesson it is set for; 0 = taken off (not set for any lesson). Items not listed keep
 * the plan's lesson. `notes` are the book homework of a lesson the students read on their task list.
 * `live`: false = only the teacher's test profile follows the changes (his rule: new things on the test
 * account first); true = every student of the level.
 */

export const ASSIGN_SECTIONS = ['vocab', 'grammar', 'reading', 'video', 'typing', 'lesley'];
export const NOTE_KEYS = ['writing', 'listenwrite', 'speaking'];
export const MAX_LESSON = 300;

let cache = { at: 0, all: {} };
const TTL = 30_000;

/** Every level's assignments (cached half a minute; the last known copy when the database is away). */
export async function loadAssign() {
  if (mongoose.connection.readyState !== 1) return cache.all;
  if (Date.now() - cache.at < TTL) return cache.all;
  const doc = await CourseSetting.findOne({ key: 'course' }).select('planAssign').lean().catch(() => null);
  cache = { at: Date.now(), all: doc?.planAssign || {} };
  return cache.all;
}
export const setAssignCache = all => { cache = { at: Date.now(), all: all || {} }; };

/** A level's record in a clean shape. */
export function levelAssign(all, level) {
  const raw = all?.[level] || {};
  const items = {};
  for (const sec of ASSIGN_SECTIONS) {
    items[sec] = {};
    for (const [k, v] of Object.entries(raw.items?.[sec] || {})) {
      const n = Number(v);
      if (Number.isInteger(n) && n >= 0 && n <= MAX_LESSON) items[sec][String(k)] = n;
    }
  }
  const notes = {};
  for (const [k, v] of Object.entries(raw.notes || {})) {
    const entry = {};
    for (const key of NOTE_KEYS) if (typeof v?.[key] === 'string' && v[key].trim()) entry[key] = v[key].trim();
    if (Object.keys(entry).length) notes[String(k)] = entry;
  }
  return { live: Boolean(raw.live), items, notes, by: raw.by || '', at: raw.at || null };
}

/** True when the level has any change at all (items or notes). */
export const hasAssign = a => Boolean(a) && (Object.values(a.items || {}).some(m => Object.keys(m).length) || Object.keys(a.notes || {}).length > 0);

/**
 * `ov(section, key)`: the lesson the teacher set for an item (0 = taken off), or undefined where the plan's
 * own lesson stands. Works with no assignments (always undefined).
 */
export function overrides(a) {
  return (section, key) => {
    const v = a?.items?.[section]?.[String(key)];
    return Number.isInteger(v) ? v : undefined;
  };
}

export default { ASSIGN_SECTIONS, NOTE_KEYS, MAX_LESSON, loadAssign, setAssignCache, levelAssign, hasAssign, overrides };
