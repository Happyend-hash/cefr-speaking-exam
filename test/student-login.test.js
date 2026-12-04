/**
 * Course students sign in with their Gmail and the teacher's 6-digit code
 * (2026-12-04, services/StudentLogin.js); everyone else as before.
 */
import { test } from 'node:test';
import assert from 'node:assert/strict';
import mongoose from 'mongoose';
import User from '../models/User.js';
import AuthService from '../services/AuthService.js';
import { lookup, newLoginCode, codeLocked, noteWrongCode, clearWrongCodes, LOCK_AFTER, LOCK_MS } from '../services/StudentLogin.js';

process.env.JWT_SECRET = process.env.JWT_SECRET || 'test-secret-for-student-login';

const EMAIL = 'ali.valiyev@gmail.com';
const student = { name: 'Ali Valiyev', accountEmail: EMAIL, loginCode: '204817', parentCode: '555111' };

function account(overrides = {}) {
  const doc = new User({ email: EMAIL, firstName: 'Ali', lastName: 'V', role: 'student', status: 'active', isEmailVerified: true, loginHistory: [], ...overrides });
  doc._id = doc._id || new mongoose.Types.ObjectId();
  doc.comparePassword = async p => p === 'old-password-123';
  doc.save = async function () { return this; };
  return doc;
}
function useAccount(doc) {
  User.findOne = query => {
    const result = doc && query.email === doc.email ? doc : null;
    return { select: async () => result, then: (ok, fail) => Promise.resolve(result).then(ok, fail) };
  };
}
const useStudents = list => { lookup.find = async address => list.find(s => s.accountEmail === address) || null; };

test('a course student signs in with Gmail + their code (any letter case, spaces trimmed)', async () => {
  useStudents([student]); useAccount(account()); clearWrongCodes(EMAIL);
  const out = await AuthService.login('  Ali.Valiyev@Gmail.com ', ' 204817 ');
  assert.ok(out.accessToken);
  assert.equal(out.user.email, EMAIL);
});

test('their old password still works (code plus old ways)', async () => {
  useStudents([student]); useAccount(account()); clearWrongCodes(EMAIL);
  assert.ok((await AuthService.login(EMAIL, 'old-password-123')).accessToken);
});

test('a wrong code fails, and 5 wrong codes lock code sign-in for that Gmail', async () => {
  useStudents([student]); useAccount(account()); clearWrongCodes(EMAIL);
  for (let i = 0; i < LOCK_AFTER; i++) await assert.rejects(AuthService.login(EMAIL, '000000'), /Invalid email or password/);
  await assert.rejects(AuthService.login(EMAIL, '204817'), /Too many wrong codes/);
  clearWrongCodes(EMAIL);
  assert.ok((await AuthService.login(EMAIL, '204817')).accessToken);
});

test('the lock wears off after 15 minutes', () => {
  const t = 1_000_000;
  clearWrongCodes('x@gmail.com');
  for (let i = 0; i < LOCK_AFTER; i++) noteWrongCode('x@gmail.com', t);
  assert.equal(codeLocked('x@gmail.com', t + 1000), true);
  assert.equal(codeLocked('x@gmail.com', t + LOCK_MS + 1), false);
});

test('a code does nothing for someone who is not a course student (signs in as before)', async () => {
  useStudents([]); useAccount(account({ email: 'other@gmail.com' }));
  await assert.rejects(AuthService.login('other@gmail.com', '204817'), /Invalid email or password/);
});

test('a course student with no account yet gets one, verified, on first sign-in with the code', async () => {
  useStudents([student]); useAccount(null); clearWrongCodes(EMAIL);
  const saved = [];
  const origSave = User.prototype.save;
  User.prototype.save = async function () { saved.push(this); return this; };
  try {
    const out = await AuthService.login(EMAIL, '204817');
    assert.ok(out.accessToken);
    assert.equal(saved[0].email, EMAIL);
    assert.equal(saved[0].firstName, 'Ali');
    assert.equal(saved[0].lastName, 'Valiyev');
    assert.equal(saved[0].isEmailVerified, true);
  } finally { User.prototype.save = origSave; }
});

test('course students cannot reset the password (same answer, nothing sent)', async () => {
  useStudents([student]); const doc = account(); useAccount(doc);
  const out = await AuthService.requestPasswordReset(EMAIL);
  assert.match(out.message, /If an account exists/);
  assert.equal(doc.passwordResetToken, undefined);
});

test('new codes are 6 digits and never the parent code', () => {
  for (let i = 0; i < 200; i++) {
    const c = newLoginCode(['555111']);
    assert.match(c, /^\d{6}$/);
    assert.notEqual(c, '555111');
  }
});
