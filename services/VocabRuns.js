import crypto from 'crypto';
import mongoose from 'mongoose';
import VocabRun from '../models/VocabRun.js';

/**
 * Keeps a student's own vocabulary test in the database while it runs, so a server restart
 * (an update of the site, Railway restarting it) no longer loses it (2026-12-11; see
 * models/VocabRun.js). Used by the quiz engine (services/VocabRaceHub.js, `store`) and by
 * routes/games.js, which brings a test back when a student's request finds none in memory.
 */

/** This server process. Only the owner of a test writes its progress or saves its result. */
export const INSTANCE_ID = crypto.randomUUID();

const DAY_MS = 24 * 60 * 60 * 1000;
// A test older than this is not brought back (a paused test gives up after 30 minutes anyway).
const RESTORE_WITHIN_MS = 2 * 60 * 60 * 1000;

const ready = () => mongoose.connection.readyState === 1;
const later = () => new Date(Date.now() + DAY_MS);

export const vocabRunStore = {
  /** A new test: replaces the student's previous one. */
  async start(snapshot) {
    if (!ready()) return;
    await VocabRun.replaceOne(
      { user: snapshot.userId },
      { ...snapshot, user: snapshot.userId, owner: INSTANCE_ID, expiresAt: later() },
      { upsert: true }
    );
  },

  /** After every word: how far the student got. Only while this process still runs the test. */
  async progress(userId, code, progress) {
    if (!ready()) return;
    await VocabRun.updateOne({ user: userId, code, owner: INSTANCE_ID }, { $set: { progress, expiresAt: later() } });
  },

  /** The test is over (finished, left or given up): nothing to bring back. */
  async end(userId, code) {
    if (!ready()) return;
    await VocabRun.deleteOne({ user: userId, code, owner: INSTANCE_ID });
  }
};

/**
 * A test of this student that another server process was running, now taken over by this
 * one (so the old process can no longer write to it). Null when there is none to bring back.
 */
export async function takeRun(userId) {
  if (!ready()) return null;
  const doc = await VocabRun.findOneAndUpdate(
    { user: String(userId), updatedAt: { $gte: new Date(Date.now() - RESTORE_WITHIN_MS) } },
    { $set: { owner: INSTANCE_ID, expiresAt: later() } },
    { new: true }
  ).lean();
  if (!doc) return null;
  return {
    userId: doc.user, code: doc.code, packKey: doc.packKey, packTitle: doc.packTitle, unitIds: doc.unitIds || [],
    style: doc.style, homework: doc.homework || null, review: Boolean(doc.review), words: doc.words || 0,
    qs: doc.qs || [], progress: doc.progress || {}, startedAt: doc.startedAt || 0
  };
}

/**
 * May this process save the homework result of this test? No when another process has taken
 * the test over (it saves the result itself when the student finishes there).
 */
export async function ownsRun(userId, code) {
  if (!ready()) return true;
  const doc = await VocabRun.findOne({ user: String(userId), code }).select('owner').lean();
  return !doc || doc.owner === INSTANCE_ID;
}

export default { vocabRunStore, takeRun, ownsRun, INSTANCE_ID };
