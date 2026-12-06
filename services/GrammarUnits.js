import fs from 'fs';
import fsp from 'fs/promises';
import path from 'path';
import crypto from 'crypto';
import mongoose from 'mongoose';
import GrammarUnit from '../models/GrammarUnit.js';
import { GRAMMAR_PASS } from '../content/studyPlan.js';

/**
 * Grammar video lessons (2026-12-06), made in the Admin panel: per level, a
 * numbered list of units, each a video the teacher uploads plus a
 * 5-question test. Students (the test profile for now, see courseSpaceOn)
 * watch the video through a signed link — a <video> tag cannot send the
 * sign-in token — and pass with 4 of 5; the next unit then opens.
 *
 * Files: on the Railway volume (`<volume>/grammar/<key>.mp4`), or a GridFS
 * bucket when there is no volume (a local run).
 */

const { GridFSBucket } = mongoose.mongo;
const { ObjectId } = mongoose.Types;
const fail = (message, statusCode = 400) => Object.assign(new Error(message), { statusCode });
const isKey = k => /^[a-f0-9]{24}$/.test(String(k || ''));

export const MAX_GRAMMAR_VIDEO_BYTES = 600 * 1024 * 1024;
export const GRAMMAR_QUESTIONS = 5;
const LINK_TTL_MS = 6 * 3600 * 1000;

// ------------------------------------------------------------- storage

export function grammarDir() {
  if (process.env.GRAMMAR_DIR) return process.env.GRAMMAR_DIR;
  if (process.env.RAILWAY_VOLUME_MOUNT_PATH) return path.join(process.env.RAILWAY_VOLUME_MOUNT_PATH, 'grammar');
  return null;
}
const bucket = () => new GridFSBucket(mongoose.connection.db, { bucketName: 'grammar' });
const diskPath = key => (grammarDir() && isKey(key) ? path.join(grammarDir(), `${key}.mp4`) : null);

/** Is this file an MP4 / MOV video, by its first bytes? */
export async function isVideoFile(file) {
  const fh = await fsp.open(file, 'r');
  try {
    const buf = Buffer.alloc(12);
    await fh.read(buf, 0, 12, 0);
    return buf.subarray(4, 8).toString('latin1') === 'ftyp';
  } finally { await fh.close(); }
}

/** Keep an uploaded temp file; returns its key. The temp file is gone afterwards. */
export async function storeVideo(tmpFile) {
  const key = new ObjectId().toString();
  const file = diskPath(key);
  try {
    if (file) {
      await fsp.mkdir(path.dirname(file), { recursive: true });
      const part = `${file}.part-${process.pid}`;
      await fsp.copyFile(tmpFile, part);        // the temp dir may be another disk, so copy, then rename
      await fsp.rename(part, file);
    } else {
      await new Promise((resolve, reject) => {
        fs.createReadStream(tmpFile).on('error', reject)
          .pipe(bucket().openUploadStream(`grammar-${key}.mp4`, { id: new ObjectId(key), contentType: 'video/mp4' }))
          .on('error', reject).on('finish', resolve);
      });
    }
  } finally { await fsp.unlink(tmpFile).catch(() => {}); }
  return key;
}

export async function deleteVideo(key) {
  if (!isKey(key)) return;
  try {
    const file = diskPath(key);
    if (file && fs.existsSync(file)) await fsp.unlink(file);
    else await bucket().delete(new ObjectId(key));
  } catch { /* already gone */ }
}

// ------------------------------------------------------------- signed links

const secret = () => `${process.env.JWT_SECRET || 'dev'}:grammar-video`;

export function signVideo(key, now = Date.now()) {
  const body = `${key}.${(now + LINK_TTL_MS).toString(36)}`;
  const mac = crypto.createHmac('sha256', secret()).update(body).digest('base64url').slice(0, 32);
  return `${Buffer.from(body).toString('base64url')}.${mac}`;
}

export function readVideoLink(token, now = Date.now()) {
  const [enc, mac] = String(token || '').split('.');
  if (!enc || !mac) return null;
  let body;
  try { body = Buffer.from(enc, 'base64url').toString(); } catch { return null; }
  const want = crypto.createHmac('sha256', secret()).update(body).digest('base64url').slice(0, 32);
  if (want.length !== mac.length || !crypto.timingSafeEqual(Buffer.from(want), Buffer.from(mac))) return null;
  const [key, exp] = body.split('.');
  if (!isKey(key) || parseInt(exp, 36) < now) return null;
  return key;
}

export const videoUrl = key => (isKey(key) ? `/api/grammar-video/${signVideo(key)}` : null);

/** Stream a video by its signed link; the disk copy answers Range requests (seeking). */
export async function sendVideo(req, res) {
  const key = readVideoLink(req.params.token);
  if (!key) return res.status(410).type('text/plain').send('Bu havola eskirgan — sahifani yangilang.');
  res.set({ 'Cache-Control': 'private, max-age=3600', 'X-Content-Type-Options': 'nosniff' });
  const file = diskPath(key);
  if (file && fs.existsSync(file)) return res.sendFile(file, { headers: { 'Content-Type': 'video/mp4' } });
  try {
    const files = await bucket().find({ _id: new ObjectId(key) }).toArray();
    if (!files.length) return res.status(404).end();
    const size = files[0].length;
    const m = /^bytes=(\d*)-(\d*)$/.exec(req.headers.range || '');
    let start = 0, end = size - 1;
    if (m) {
      start = m[1] ? Number(m[1]) : Math.max(0, size - Number(m[2]));
      end = m[1] && m[2] ? Math.min(size - 1, Number(m[2])) : size - 1;
      if (start > end || start >= size) return res.status(416).set('Content-Range', `bytes */${size}`).end();
      res.status(206).set('Content-Range', `bytes ${start}-${end}/${size}`);
    }
    res.set({ 'Content-Type': 'video/mp4', 'Accept-Ranges': 'bytes', 'Content-Length': String(end - start + 1) });
    bucket().openDownloadStream(new ObjectId(key), { start, end: end + 1 })
      .on('error', () => { if (!res.headersSent) res.status(404).end(); else res.end(); })
      .pipe(res);
  } catch { if (!res.headersSent) res.status(404).end(); }
  return undefined;
}

// ------------------------------------------------------------- the units

/** The level's units, oldest number first. A small cache keeps the dashboards from asking the database every time. */
let cache = { at: 0, list: [] };
export const forgetGrammarUnits = () => { cache = { at: 0, list: [] }; };
async function allUnits() {
  if (mongoose.connection.readyState !== 1) return [];
  if (Date.now() - cache.at < 30_000) return cache.list;
  const list = await GrammarUnit.find().sort({ level: 1, n: 1 }).lean();
  cache = { at: Date.now(), list };
  return list;
}

/** Units students can take at a level: not removed, with a video and a full test. */
export async function grammarUnitsOf(level) {
  return (await allUnits()).filter(u => u.level === level && !u.removed && u.video?.key && u.questions.length === GRAMMAR_QUESTIONS);
}

/** Each unit with the student's attempts and state: passed / open / locked — like the videos. */
export function grammarItems(student, units) {
  let prevPassed = true;
  return units.map(u => {
    const attempts = (student.planTests || [])
      .filter(t => t.level === student.level && t.section === 'grammar' && t.item === u.n)
      .map(t => t.percent);
    const best = attempts.length ? Math.max(...attempts) : null;
    const teacher = (student.planPassed || []).some(p => p.level === student.level && p.section === 'grammar' && p.unit === u.n);
    const passed = teacher || (best !== null && best >= GRAMMAR_PASS);
    const state = passed ? 'passed' : prevPassed ? 'open' : 'locked';
    prevPassed = passed;
    return { n: u.n, title: u.title, attempts, best, teacher, passed, state };
  });
}

export function markGrammar(unit, answers = []) {
  const correct = unit.questions.map((q, i) => Number(answers[i]) === q.answer);
  const right = correct.filter(Boolean).length;
  return { right, total: unit.questions.length, percent: Math.round((right / unit.questions.length) * 100), correct };
}

/** Title and questions from the Admin form → clean fields, or an error naming what is missing. */
export function cleanGrammar(body = {}) {
  const title = String(body.title || '').replace(/\s+/g, ' ').trim().slice(0, 120);
  if (!title) throw fail('Write the unit title');
  let questions = body.questions;
  if (typeof questions === 'string') { try { questions = JSON.parse(questions); } catch { throw fail('The questions could not be read'); } }
  if (!Array.isArray(questions) || questions.length !== GRAMMAR_QUESTIONS) throw fail(`Write all ${GRAMMAR_QUESTIONS} questions`);
  questions = questions.map((q, i) => {
    const text = String(q?.q || '').trim().slice(0, 300);
    const options = (Array.isArray(q?.options) ? q.options : []).map(o => String(o || '').trim().slice(0, 160)).filter(Boolean);
    const answer = Number(q?.answer);
    if (!text) throw fail(`Question ${i + 1}: write the question`);
    if (options.length < 2 || options.length > 4) throw fail(`Question ${i + 1}: give 2–4 options`);
    if (!Number.isInteger(answer) || answer < 0 || answer >= options.length) throw fail(`Question ${i + 1}: tick the right option`);
    return { q: text, options, answer };
  });
  return { title, questions };
}

export async function nextGrammarNumber(level) {
  const last = await GrammarUnit.findOne({ level }).sort({ n: -1 }).select('n').lean();
  return (last?.n || 0) + 1;
}

export default { grammarDir, storeVideo, deleteVideo, signVideo, readVideoLink, videoUrl, sendVideo, grammarUnitsOf, grammarItems, markGrammar, cleanGrammar, nextGrammarNumber, forgetGrammarUnits, isVideoFile };
