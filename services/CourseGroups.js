import { courseChanged } from './CourseChanges.js';
import mongoose from 'mongoose';
import CourseGroup from '../models/CourseGroup.js';
import CourseStudent, { LEVELS, CEFR_LEVELS } from '../models/CourseStudent.js';
import CourseSetting from '../models/CourseSetting.js';
import { booksPerLevel } from './ParentPortal.js';

/**
 * The teacher's own groups (Jamshid, 2026-12-08: "there are now only A1–C1 groups, I want to add new groups").
 * They are kept in CourseGroup and pushed into the live LEVELS list, after the CEFR ones, in the order added;
 * then the course lists, payments, homework books and exports all show them like the others.
 */

const fail = (message, statusCode = 400) => Object.assign(new Error(message), { statusCode });

/** A group name: letters, digits, spaces, - and _ (no dots: names are keys in the settings), 1–20 characters. */
export function cleanGroupName(v) {
  const name = String(v ?? '').replace(/\s+/g, ' ').trim();
  if (!name) throw fail('Write the group’s name');
  if (name.length > 20) throw fail('At most 20 characters');
  if (!/^[\p{L}\p{N}][\p{L}\p{N} _-]*$/u.test(name)) throw fail('Use letters, numbers, spaces, - or _ only');
  return name;
}

const sync = names => {
  LEVELS.splice(CEFR_LEVELS.length, LEVELS.length, ...names.filter(n => !CEFR_LEVELS.includes(n)));
};

/** Load the teacher's groups into LEVELS (on start, and after a change). */
export async function loadGroups() {
  if (mongoose.connection.readyState !== 1) return LEVELS;
  const rows = await CourseGroup.find().sort({ createdAt: 1 }).lean();
  sync(rows.map(r => r.name));
  return LEVELS;
}

export const customGroups = () => LEVELS.slice(CEFR_LEVELS.length);

export async function addGroup(value, by = '') {
  const name = cleanGroupName(value);
  if (LEVELS.some(l => l.toLowerCase() === name.toLowerCase())) throw fail(`There is already a group called ${name}`);
  await CourseGroup.create({ name, by });
  await loadGroups();
  return name;
}

/** Remove a teacher's group — only when no student (now or in the past) is in it. */
export async function removeGroup(value) {
  const name = String(value || '');
  if (CEFR_LEVELS.includes(name)) throw fail('A1–C1 cannot be removed');
  if (!customGroups().includes(name)) throw fail('No such group', 404);
  const used = await CourseStudent.countDocuments({ $or: [{ level: name }, { 'periods.level': name }] });
  if (used) throw fail(`${name} has ${used} student${used === 1 ? '' : 's'} (now or before) — move them first`);
  await CourseGroup.deleteOne({ name });
  await loadGroups();
}

// Every `level` / `testLevel` field anywhere in a student's record (results, vocabulary, periods, plan tests…).
export function renameIn(value, from, to) {
  let changed = false;
  const walk = v => {
    if (Array.isArray(v)) { v.forEach(walk); return; }
    if (!v || typeof v !== 'object' || v instanceof Date || v._bsontype || Buffer.isBuffer(v)) return;
    for (const k of Object.keys(v)) {
      if ((k === 'level' || k === 'testLevel') && v[k] === from) { v[k] = to; changed = true; } else walk(v[k]);
    }
  };
  walk(value);
  return changed;
}

/**
 * Rename one of the teacher's groups (Jamshid, 2026-12-08: "let me change the name of the groups"): the group,
 * every student's records that name it (now and in the past), and its books / units in the course settings.
 * A1–C1 keep their names: the study plan, stories, videos, grammar units and Kino are made for them.
 */
export async function renameGroup(fromValue, toValue) {
  const from = String(fromValue || '');
  if (CEFR_LEVELS.includes(from)) throw fail('A1–C1 keep their names (the study plan and lessons are made for them)');
  if (!customGroups().includes(from)) throw fail('No such group', 404);
  const to = cleanGroupName(toValue);
  if (to === from) return to;
  if (LEVELS.some(l => l !== from && l.toLowerCase() === to.toLowerCase())) throw fail(`There is already a group called ${to}`);
  await CourseGroup.updateOne({ name: from }, { $set: { name: to } });
  const students = await CourseStudent.find({}).lean();
  let moved = 0;
  for (const doc of students) {
    if (!renameIn(doc, from, to)) continue;
    await CourseStudent.collection.replaceOne({ _id: doc._id }, doc);
    courseChanged([doc._id]);   // written past the model
    moved += 1;
  }
  const rename = {};
  const settings = await CourseSetting.findOne({ key: 'course' }).lean();
  for (const field of ['levelBooks', 'booksPerLevel', 'unitsPerLevel']) {
    if (settings?.[field] && Object.prototype.hasOwnProperty.call(settings[field], from)) rename[`${field}.${from}`] = `${field}.${to}`;
  }
  if (Object.keys(rename).length) await CourseSetting.updateOne({ key: 'course' }, { $rename: rename });
  await loadGroups();
  await booksPerLevel({ fresh: true });
  return { name: to, students: moved };
}

export default { loadGroups, addGroup, removeGroup, renameGroup, customGroups, cleanGroupName };
