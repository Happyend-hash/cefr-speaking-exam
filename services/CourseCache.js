import CourseStudent from '../models/CourseStudent.js';
import User from '../models/User.js';
import { onCourseChange } from './CourseChanges.js';
import { mistakesForUsers } from './VocabMistakes.js';
import { syncCourseSpeaking } from './CourseSpeaking.js';

/**
 * The course students, kept in the server's memory (2026-12-23).
 *
 * The log showed where the admin list's two minutes went: 41 s to read the 85 students from the database and
 * 79 s to read their website mistakes and speaking attempts — again for every open and every save. Now:
 *
 *  - the students are read once after a restart; after that only the ones that were written to
 *    (services/CourseChanges.js) are read again, before the next answer, so a save shows at once;
 *  - what comes from the website accounts (mistakes, pictures, speaking attempts) is read in the background
 *    and at most every two minutes; the first list after a restart may come without it (`pending`).
 *
 * The documents here are for reading only: long texts are left out (SLIM), so never call save() on them.
 */

// Everything but the photo's bytes and the long texts of the speaking answers.
export const SLIM = ['photo.data', 'speakingMocks.answers.transcript', 'speakingMocks.answers.feedback', 'speakingMocks.answers.tip',
  'planTests.transcript', 'planTests.feedback', 'planTests.tip'].map(p => `-${p}`).join(' ');

export const SIDE_FRESH_MS = 2 * 60_000;
export const SIDE_OLD_MS = 15 * 60_000;
const RELOAD_MS = 60 * 60_000;   // a full read once an hour, in case something was changed past the site

const db = {
  all: () => CourseStudent.find({ removedAt: null }).select(SLIM),
  some: ids => CourseStudent.find({ _id: { $in: ids }, removedAt: null }).select(SLIM),
  archived: () => CourseStudent.countDocuments({ removedAt: { $ne: null } }),
  users: emails => User.find({ email: { $in: emails } }).select('email picture pictureBlocked').lean(),
  mistakes: mistakesForUsers,
  speaking: syncCourseSpeaking
};

export function createCourseCache(src = db, { now = Date.now, log = console } = {}) {
  let docs = null, archived = 0, readAt = 0, everything = false;
  const dirty = new Set();
  const users = new Map();       // email → account, or null when there is none
  let mistakes = new Map();      // account id → its words to learn
  const synced = new Set();      // "<student>:<account>" whose speaking attempts were all read once
  let syncedAt = 0, sideAt = 0, side = null, chain = Promise.resolve();
  let during = null;             // students written while the hourly read runs

  const change = ids => {
    if (!ids) { everything = true; return; }
    ids.forEach(id => { dirty.add(String(id)); during?.add(String(id)); });
  };
  const emailsOf = () => [...new Set([...docs.values()].map(s => s.accountEmail).filter(Boolean))];

  async function readUsers(emails) {
    if (!emails.length) return [];
    const found = await src.users(emails);
    const by = new Map(found.map(u => [u.email, u]));
    emails.forEach(e => users.set(e, by.get(e) || null));
    return found;
  }

  async function read() {
    if (!docs || everything) {
      everything = false; dirty.clear();   // a write from here on is read again next time
      try {
        const [list, gone] = await Promise.all([src.all(), src.archived()]);
        docs = new Map(list.map(s => [String(s._id), s]));
        archived = gone; readAt = now();
      } catch (error) { everything = true; throw error; }
    } else if (dirty.size) {
      const ids = [...dirty]; dirty.clear();
      try {
        const [list, gone] = await Promise.all([src.some(ids), src.archived()]);
        ids.forEach(id => docs.delete(id));   // removed from the course, or put back just below
        list.forEach(s => docs.set(String(s._id), s));
        archived = gone;
      } catch (error) { ids.forEach(id => dirty.add(id)); throw error; }
    }
    // A Gmail just linked: its account now, the rest of what it brings with the next side read.
    const fresh = emailsOf().filter(e => !users.has(e));
    if (fresh.length && (await readUsers(fresh)).length) sideAt = 0;
  }

  /** The hourly full read, behind the scenes: the list in memory keeps answering meanwhile. */
  async function readAgain() {
    if (during) return;
    during = new Set(); readAt = now();
    try {
      const list = await src.all();
      docs = new Map(list.map(s => [String(s._id), s]));
      during.forEach(id => dirty.add(id));
    } catch (error) { log.error('Course list:', error.message); } finally { during = null; }
  }

  /** Mistakes, pictures and speaking attempts of the linked accounts; one run at a time. */
  function readSide() {
    side ||= (async () => {
      const t = now();
      const found = await readUsers(emailsOf());
      const idOf = new Map(found.map(u => [u.email, u._id]));
      mistakes = await src.mistakes(found.map(u => String(u._id)));
      const linked = [...docs.values()].filter(s => idOf.has(s.accountEmail));
      const key = s => `${s._id}:${idOf.get(s.accountEmail)}`;
      const first = linked.filter(s => !synced.has(key(s))), rest = linked.filter(s => synced.has(key(s)));
      // Every attempt once; after that only the ones that changed since (with a margin for slow writes).
      if (first.length) { await src.speaking(first, idOf); first.forEach(s => synced.add(key(s))); }
      if (rest.length) await src.speaking(rest, idOf, { since: new Date(syncedAt - 2 * 60_000) });
      syncedAt = t; sideAt = now();
    })().catch(error => log.error('Course accounts:', error.message)).finally(() => { side = null; });
    return side;
  }

  /** { list (by name), users, mistakes, archived, pending } — read only. */
  async function snapshot() {
    chain = chain.catch(() => null).then(read);
    await chain;
    if (now() - readAt > RELOAD_MS) readAgain();
    const age = now() - sideAt;
    if (age > SIDE_FRESH_MS) readSide();
    return {
      list: [...docs.values()].sort((a, b) => (a.name < b.name ? -1 : a.name > b.name ? 1 : 0)),
      users: [...users.values()].filter(Boolean), mistakes, archived,
      pending: age > SIDE_OLD_MS
    };
  }

  return { change, snapshot, readSide };
}

const cache = createCourseCache();
onCourseChange(cache.change);
export const courseSnapshot = () => cache.snapshot();

/** After a restart: read everything in the background, so the teacher's first open is quick too. */
export async function warmCourseCache() {
  const t = Date.now();
  const { list } = await cache.snapshot();
  const t1 = Date.now();
  await cache.readSide();
  console.log(`✓ Course list in memory: ${list.length} students in ${t1 - t} ms, their accounts in ${Date.now() - t1} ms`);
  return list;
}
