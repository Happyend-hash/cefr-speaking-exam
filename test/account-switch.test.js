/**
 * Siblings on one phone and one Gmail (2026-12-15): the second child is
 * linked on a "+" alias of the Gmail, signs in with the plain Gmail and
 * their own code, and the phone switches between the saved accounts.
 */
import { test } from 'node:test';
import assert from 'node:assert/strict';
import mongoose from 'mongoose';
import jwt from 'jsonwebtoken';
import User from '../models/User.js';
import AuthService from '../services/AuthService.js';
import { lookup, baseEmail, siblingAlias, codeCandidates, clearWrongCodes, codeLocked, LOCK_AFTER } from '../services/StudentLogin.js';

process.env.JWT_SECRET = process.env.JWT_SECRET || 'test-secret-for-account-switch';

const GMAIL = 'karimovs@gmail.com';
const ALIAS = 'karimovs+aziza@gmail.com';
const ali = { name: 'Ali Karimov', accountEmail: GMAIL, loginCode: '204817' };
const aziza = { name: 'Aziza Karimova', accountEmail: ALIAS, loginCode: '731950' };

const accounts = new Map();
function account(email, first) {
  const doc = new User({ email, firstName: first, lastName: 'K', role: 'student', status: 'active', isEmailVerified: true, loginHistory: [] });
  doc.comparePassword = async () => false;
  doc.save = async function () { return this; };
  accounts.set(email, doc);
  return doc;
}
User.findOne = query => {
  const result = accounts.get(query.email) || null;
  return { select: async () => result, then: (ok, fail) => Promise.resolve(result).then(ok, fail) };
};
lookup.find = async address => [ali, aziza].find(s => s.accountEmail === address) || null;
lookup.siblings = async base => [ali, aziza].filter(s => s.accountEmail !== base && baseEmail(s.accountEmail) === base);
account(GMAIL, 'Ali');
account(ALIAS, 'Aziza');

test('the plain Gmail of an alias', () => {
  assert.equal(baseEmail('Karimovs+Aziza@Gmail.com '), GMAIL);
  assert.equal(baseEmail(GMAIL), GMAIL);
});

test('an alias for a sibling from their first name, the next free one when taken', async () => {
  assert.equal(await siblingAlias(GMAIL, 'Aziza Karimova'), ALIAS);
  assert.equal(await siblingAlias(GMAIL, 'Oʻgʻiloy Karimova'), 'karimovs+ogiloy@gmail.com');
  assert.equal(await siblingAlias(GMAIL, 'Aziza', async a => a === ALIAS), 'karimovs+aziza2@gmail.com');
  assert.equal(await siblingAlias(ALIAS, 'Bobur'), 'karimovs+bobur@gmail.com');
  assert.equal(await siblingAlias(GMAIL, ''), 'karimovs+bola@gmail.com');
});

test('the website accepts a "+" address (it is still one Gmail inbox)', () => {
  const u = new User({ email: ALIAS, firstName: 'A', lastName: 'K', password: 'x'.repeat(12) });
  assert.equal(u.validateSync()?.errors?.email, undefined);
});

test('the Gmail’s own child first, then the siblings', async () => {
  assert.deepEqual((await codeCandidates(GMAIL)).map(s => s.name), ['Ali Karimov', 'Aziza Karimova']);
});

test('plain Gmail + the sibling’s code opens the sibling’s own account', async () => {
  clearWrongCodes(GMAIL);
  const out = await AuthService.login(GMAIL, '731950');
  assert.equal(out.user.email, ALIAS);
  assert.equal(out.user.firstName, 'Aziza');
  assert.ok(out.refreshToken);
});

test('plain Gmail + the first child’s code still opens the first child', async () => {
  clearWrongCodes(GMAIL);
  assert.equal((await AuthService.login(GMAIL, '204817')).user.email, GMAIL);
});

test('the alias itself + its code works too', async () => {
  clearWrongCodes(GMAIL);
  assert.equal((await AuthService.login(ALIAS, '731950')).user.email, ALIAS);
});

test('wrong codes on a shared Gmail count once for the whole family', async () => {
  clearWrongCodes(GMAIL);
  for (let i = 0; i < LOCK_AFTER; i++) await assert.rejects(AuthService.login(i % 2 ? ALIAS : GMAIL, '000000'), /Invalid email or password/);
  assert.equal(codeLocked(GMAIL), true);
  await assert.rejects(AuthService.login(GMAIL, '731950'), /Too many wrong codes/);
  clearWrongCodes(GMAIL);
});

test('switching back: the refresh token gives a fresh session and a new refresh token', async () => {
  const doc = accounts.get(ALIAS);
  User.findById = async () => doc;
  const refresh = AuthService.generateRefreshToken(doc);
  const out = await AuthService.refreshAccessToken(refresh);
  assert.equal(jwt.decode(out.accessToken).email, ALIAS);
  assert.ok(out.refreshToken);
  assert.equal(out.user.email, ALIAS);
});

test('a suspended account cannot be switched to', async () => {
  const doc = account('k2@gmail.com', 'S');
  doc.status = 'suspended';
  User.findById = async () => doc;
  await assert.rejects(AuthService.refreshAccessToken(AuthService.generateRefreshToken(doc)), err => err.statusCode === 403);
});

test('a bad refresh token asks for the code again', async () => {
  await assert.rejects(AuthService.refreshAccessToken('nope'), err => err.statusCode === 401);
});
