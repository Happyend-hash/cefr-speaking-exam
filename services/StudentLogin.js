import crypto from 'crypto';
import mongoose from 'mongoose';
import CourseStudent from '../models/CourseStudent.js';

/**
 * Course students sign in with their Gmail and a 6-digit code from the
 * teacher (Jamshid, 2026-12-04): "They enter their gmail address and the 6
 * digit password and I should be able to see their gmail and password on my
 * side. They should not change their password. Only course students."
 *
 *  - Each course student has their own code (`loginCode`), shown in the
 *    Admin panel next to the parent code; "New sign-in code" replaces it.
 *  - The code works only with the Gmail linked to that student, only while
 *    they are an active course student.
 *  - Their old ways (own password, Google) keep working; they cannot change
 *    or reset the password.
 *  - 5 wrong 6-digit tries for one Gmail lock code sign-in for 15 minutes,
 *    so a code cannot be guessed (on top of the /api/auth rate limit).
 */

export const CODE_RE = /^\d{6}$/;
export const LOCK_AFTER = 5;
export const LOCK_MS = 15 * 60 * 1000;

export const newLoginCode = (avoid = []) => {
  let code;
  do { code = String(crypto.randomInt(0, 1000000)).padStart(6, '0'); } while (avoid.includes(code));
  return code;
};

const normEmail = v => String(v ?? '').trim().toLowerCase();

/** The active course student linked to this Gmail (with their code), or null. */
export async function courseStudentFor(email) {
  const address = normEmail(email);
  if (!address) return null;
  return lookup.find(address);
}

/** How a course student is found (tests replace it; no database connected = no course students). */
export const lookup = {
  find: async address => (mongoose.connection.readyState === 1
    ? CourseStudent.findOne({ accountEmail: address, removedAt: null, active: true }).select('name accountEmail loginCode parentCode')
    : null)
};

/** Is this address a course student's account? (They keep the teacher's code; no password changes.) */
export async function isCourseAccount(email) {
  return Boolean(await courseStudentFor(email));
}

/** Give every course student without a code one (on start-up and when the teacher opens the list). */
export async function ensureLoginCodes() {
  const missing = { $or: [{ loginCode: { $exists: false } }, { loginCode: null }, { loginCode: '' }] };
  const list = await CourseStudent.find(missing).select('parentCode').lean();
  for (const s of list) {
    await CourseStudent.updateOne({ _id: s._id, ...missing }, { $set: { loginCode: newLoginCode([s.parentCode]) } });
  }
  return list.length;
}

export function codesMatch(a, b) {
  const x = Buffer.from(String(a ?? ''));
  const y = Buffer.from(String(b ?? ''));
  return x.length === y.length && crypto.timingSafeEqual(x, y);
}

// ---------------------------------------------------------------- wrong-code lock (per Gmail, in memory)

const fails = new Map();

export function codeLocked(email, now = Date.now()) {
  const f = fails.get(normEmail(email));
  if (!f) return false;
  if (now - f.first > LOCK_MS) { fails.delete(normEmail(email)); return false; }
  return f.count >= LOCK_AFTER;
}

export function noteWrongCode(email, now = Date.now()) {
  const key = normEmail(email);
  const f = fails.get(key);
  if (!f || now - f.first > LOCK_MS) fails.set(key, { count: 1, first: now });
  else f.count += 1;
  if (fails.size > 5000) fails.delete(fails.keys().next().value);
}

export const clearWrongCodes = email => fails.delete(normEmail(email));

export default { CODE_RE, newLoginCode, courseStudentFor, isCourseAccount, ensureLoginCodes, codesMatch, codeLocked, noteWrongCode, clearWrongCodes };
