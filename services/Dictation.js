import fs from 'fs';
import fsp from 'fs/promises';
import os from 'os';
import path from 'path';
import crypto from 'crypto';
import { execFile } from 'child_process';
import mongoose from 'mongoose';
import DictationLesson from '../models/DictationLesson.js';

/**
 * "Listen and Write" audio (Jamshid, 2026-12-13): "I will give you the full audio files for each
 * lesson, you should separate the sentences and give students to listen and write on the book."
 * The dictation itself is in the book he printed; the site only plays each sentence on its own,
 * as many times as the student wants, at 0.75×–1.5×.
 *
 * Upload: the lesson's audio → ffmpeg finds the pauses (silencedetect, with a threshold taken from
 * the recording's own loudness) → each stretch of speech becomes its own MP3 clip. The teacher can
 * move a sentence's start/end, join two sentences, split one, or cut the whole lesson again with a
 * longer or shorter pause.
 *
 * Files: on the Railway volume (`<volume>/dictation/<key>.<ext>`), or a GridFS bucket without one.
 * Students get the clips through signed links (an <audio> tag cannot send the sign-in token).
 */

const { GridFSBucket } = mongoose.mongo;
const { ObjectId } = mongoose.Types;
const fail = (message, statusCode = 400) => Object.assign(new Error(message), { statusCode });
const isKey = k => /^[a-f0-9]{24}$/.test(String(k || ''));

export const MAX_DICTATION_AUDIO_BYTES = 300 * 1024 * 1024;
export const AUDIO_EXTS = ['mp3', 'm4a', 'wav', 'ogg', 'aac', 'flac', 'opus', 'webm', 'mp4'];
const LINK_TTL_MS = 6 * 3600 * 1000;
const MIN_SENTENCE = 0.35;      // shorter sounds (a click, a breath) are not sentences
const LEAD = 0.12, TAIL = 0.25; // a little room before and after the voice

// ------------------------------------------------------------- ffmpeg

const run = (cmd, args, { timeout = 10 * 60 * 1000 } = {}) => new Promise((resolve, reject) => {
  execFile(cmd, args, { timeout, maxBuffer: 64 * 1024 * 1024 }, (error, stdout, stderr) => {
    if (error) return reject(Object.assign(new Error(String(stderr || '').split('\n').filter(Boolean).slice(-2).join(' ') || error.message), { stderr }));
    resolve({ stdout: String(stdout), stderr: String(stderr) });
  });
});

/** Length in seconds, or 0 when the file is no audio ffmpeg can read. */
export async function audioDuration(file) {
  try {
    const { stdout } = await run('ffprobe', ['-v', 'error', '-select_streams', 'a:0', '-show_entries', 'format=duration', '-of', 'csv=p=0', file], { timeout: 60_000 });
    const d = parseFloat(stdout);
    return Number.isFinite(d) && d > 0 ? d : 0;
  } catch { return 0; }
}

/** The silences ffmpeg hears: [{ start, end }] in seconds. */
export function parseSilences(stderr, duration) {
  const out = [];
  let open = null;
  for (const line of String(stderr).split('\n')) {
    const s = /silence_start: (-?[\d.]+)/.exec(line);
    if (s) { open = Math.max(0, parseFloat(s[1])); continue; }
    const e = /silence_end: ([\d.]+)/.exec(line);
    if (e && open !== null) { out.push({ start: open, end: parseFloat(e[1]) }); open = null; }
  }
  if (open !== null) out.push({ start: open, end: duration });
  return out;
}

/** Stretches of speech between the silences, with a little room around each; tiny ones dropped. */
export function speechBetween(silences, duration) {
  const r = x => Math.round(x * 100) / 100;
  const raw = [];
  let from = 0;
  for (const s of silences) {
    if (s.start - from >= MIN_SENTENCE) raw.push({ start: from, end: s.start });
    from = Math.max(from, s.end);
  }
  if (duration - from >= MIN_SENTENCE) raw.push({ start: from, end: duration });
  return raw.map((seg, i) => {
    const before = i ? (raw[i - 1].end + seg.start) / 2 : 0;
    const after = i < raw.length - 1 ? (seg.end + raw[i + 1].start) / 2 : duration;
    return { start: r(Math.max(before, seg.start - LEAD)), end: r(Math.min(after, seg.end + TAIL)) };
  });
}

/** Where the sentences are in a lesson's audio: pauses of at least `minPause` seconds split them. */
export async function findSentences(file, { minPause = 0.7 } = {}) {
  const duration = await audioDuration(file);
  if (!duration) throw fail('This file is not an audio file the site can read');
  const vol = await run('ffmpeg', ['-hide_banner', '-nostats', '-i', file, '-vn', '-af', 'volumedetect', '-f', 'null', '-']);
  const mean = parseFloat((/mean_volume: (-?[\d.]+) dB/.exec(vol.stderr) || [])[1]);
  // Speech sits around the mean; a pause is well under it. Clamped so very quiet or loud files still split.
  const noise = Math.round(Math.min(-28, Math.max(-55, (Number.isFinite(mean) ? mean : -25) - 16)));
  const pause = Math.min(5, Math.max(0.3, Number(minPause) || 0.7));
  const sil = await run('ffmpeg', ['-hide_banner', '-nostats', '-i', file, '-vn', '-af', `silencedetect=noise=${noise}dB:d=${pause}`, '-f', 'null', '-']);
  return { duration: Math.round(duration * 100) / 100, noise, sentences: speechBetween(parseSilences(sil.stderr, duration), duration) };
}

/** One sentence as a small MP3 (mono, 80 kb/s, a short fade so it never clicks). Returns the temp file. */
export async function cutClip(src, start, end) {
  const d = Math.max(0.1, end - start);
  const out = path.join(os.tmpdir(), `dict-clip-${Date.now()}-${Math.random().toString(36).slice(2)}.mp3`);
  await run('ffmpeg', ['-hide_banner', '-loglevel', 'error', '-y', '-ss', String(Math.max(0, start)), '-t', String(d), '-i', src,
    '-vn', '-ac', '1', '-ar', '44100', '-b:a', '80k', '-af', `afade=t=in:d=0.02,afade=t=out:st=${Math.max(0, d - 0.05).toFixed(2)}:d=0.05`, out]);
  return out;
}

// ------------------------------------------------------------- storage

export function dictationDir() {
  if (process.env.DICTATION_DIR) return process.env.DICTATION_DIR;
  if (process.env.RAILWAY_VOLUME_MOUNT_PATH) return path.join(process.env.RAILWAY_VOLUME_MOUNT_PATH, 'dictation');
  return null;
}
const bucket = () => new GridFSBucket(mongoose.connection.db, { bucketName: 'dictation' });
const diskPath = (key, ext = 'mp3') => (dictationDir() && isKey(key) ? path.join(dictationDir(), `${key}.${ext}`) : null);

/** Keep a temp file; returns its key. The temp file is gone afterwards. */
export async function storeFile(tmpFile, ext = 'mp3') {
  const key = new ObjectId().toString();
  const file = diskPath(key, ext);
  try {
    if (file) {
      await fsp.mkdir(path.dirname(file), { recursive: true });
      const part = `${file}.part-${process.pid}`;
      await fsp.copyFile(tmpFile, part);
      await fsp.rename(part, file);
    } else {
      await new Promise((resolve, reject) => {
        fs.createReadStream(tmpFile).on('error', reject)
          .pipe(bucket().openUploadStream(`dictation-${key}.${ext}`, { id: new ObjectId(key), contentType: ext === 'mp3' ? 'audio/mpeg' : `audio/${ext}` }))
          .on('error', reject).on('finish', resolve);
      });
    }
  } finally { await fsp.unlink(tmpFile).catch(() => {}); }
  return key;
}

export async function deleteFile(key, ext = 'mp3') {
  if (!isKey(key)) return;
  try {
    const file = diskPath(key, ext);
    if (file && fs.existsSync(file)) await fsp.unlink(file);
    else if (mongoose.connection.readyState === 1) await bucket().delete(new ObjectId(key));
  } catch { /* already gone */ }
}

/** A stored file as a local path (the GridFS copy is written to a temp file; `done()` removes it). */
async function localCopy(key, ext) {
  const file = diskPath(key, ext);
  if (file && fs.existsSync(file)) return { file, done: async () => {} };
  const tmp = path.join(os.tmpdir(), `dict-src-${key}.${ext}`);
  await new Promise((resolve, reject) => {
    bucket().openDownloadStream(new ObjectId(key)).on('error', reject)
      .pipe(fs.createWriteStream(tmp)).on('error', reject).on('finish', resolve);
  });
  return { file: tmp, done: () => fsp.unlink(tmp).catch(() => {}) };
}

/** Cut the given stretches of a source file into stored clips: [{ start, end, key }]. */
export async function cutAll(srcFile, segments) {
  const out = [];
  try {
    for (const s of segments) {
      const clip = await cutClip(srcFile, s.start, s.end);
      out.push({ start: s.start, end: s.end, key: await storeFile(clip, 'mp3') });
    }
  } catch (error) {
    await Promise.all(out.map(s => deleteFile(s.key)));
    throw error;
  }
  return out;
}

/**
 * New sentence times for a lesson: clips whose times did not change are kept, the rest are cut
 * again from the lesson's audio; clips no longer used are deleted. Returns the new sentence list.
 */
export async function recut(lesson, segments) {
  const old = new Map((lesson.sentences || []).map(s => [`${s.start}|${s.end}`, s.key]));
  const need = segments.filter(s => !old.has(`${s.start}|${s.end}`));
  let fresh = [];
  if (need.length) {
    const src = await localCopy(lesson.source.key, lesson.source.ext);
    try { fresh = await cutAll(src.file, need); } finally { await src.done(); }
  }
  const byTime = new Map(fresh.map(s => [`${s.start}|${s.end}`, s.key]));
  const list = segments.map(s => ({ start: s.start, end: s.end, key: old.get(`${s.start}|${s.end}`) || byTime.get(`${s.start}|${s.end}`) }));
  const used = new Set(list.map(s => s.key));
  return { list, unused: (lesson.sentences || []).map(s => s.key).filter(k => !used.has(k)) };
}

/** Find the sentences again in the stored lesson audio, with another pause length. */
export async function findAgain(lesson, minPause) {
  const src = await localCopy(lesson.source.key, lesson.source.ext);
  try { return await findSentences(src.file, { minPause }); } finally { await src.done(); }
}

/** Sentence times from the Admin editor → a clean, ordered list inside the audio, or an error. */
export function cleanSegments(list, duration) {
  if (!Array.isArray(list) || !list.length) throw fail('Keep at least one sentence');
  if (list.length > 200) throw fail('At most 200 sentences in a lesson');
  const r = x => Math.round(x * 100) / 100;
  const out = list.map((s, i) => {
    const start = r(Math.max(0, Number(s?.start)));
    const end = r(Math.min(duration || Infinity, Number(s?.end)));
    if (!Number.isFinite(start) || !Number.isFinite(end) || end - start < 0.2) throw fail(`Sentence ${i + 1}: the end must come at least 0.2 s after the start`);
    return { start, end };
  });
  out.forEach((s, i) => { if (i && s.start < out[i - 1].start) throw fail(`Sentence ${i + 1} starts before sentence ${i}: keep them in order`); });
  return out;
}

// ------------------------------------------------------------- signed links

const secret = () => `${process.env.JWT_SECRET || 'dev'}:dictation-audio`;

export function signAudio(key, now = Date.now()) {
  const body = `${key}.${(now + LINK_TTL_MS).toString(36)}`;
  const mac = crypto.createHmac('sha256', secret()).update(body).digest('base64url').slice(0, 32);
  return `${Buffer.from(body).toString('base64url')}.${mac}`;
}

export function readAudioLink(token, now = Date.now()) {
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

export const audioUrl = key => (isKey(key) ? `/api/dictation-audio/${signAudio(key)}` : null);

/** Play a sentence clip by its signed link. */
export async function sendAudio(req, res) {
  const key = readAudioLink(req.params.token);
  if (!key) return res.status(410).type('text/plain').send('Bu havola eskirgan — sahifani yangilang.');
  res.set({ 'Cache-Control': 'private, max-age=21600', 'X-Content-Type-Options': 'nosniff' });
  const file = diskPath(key, 'mp3');
  if (file && fs.existsSync(file)) return res.sendFile(file, { headers: { 'Content-Type': 'audio/mpeg' } });
  try {
    const files = await bucket().find({ _id: new ObjectId(key) }).toArray();
    if (!files.length) return res.status(404).end();
    res.set({ 'Content-Type': 'audio/mpeg', 'Content-Length': String(files[0].length) });
    bucket().openDownloadStream(new ObjectId(key))
      .on('error', () => { if (!res.headersSent) res.status(404).end(); else res.end(); })
      .pipe(res);
  } catch { if (!res.headersSent) res.status(404).end(); }
  return undefined;
}

// ------------------------------------------------------------- the lessons

let cache = { at: 0, list: [] };
export const forgetDictation = () => { cache = { at: 0, list: [] }; };
async function allLessons() {
  if (mongoose.connection.readyState !== 1) return [];
  if (Date.now() - cache.at < 30_000) return cache.list;
  const list = await DictationLesson.find().sort({ level: 1, n: 1 }).lean();
  cache = { at: Date.now(), list };
  return list;
}

/** Lessons students see at a level: not removed, with at least one sentence. */
export async function dictationLessonsOf(level) {
  return (await allLessons()).filter(l => l.level === level && !l.removed && l.sentences?.length);
}

/** The list the plan shows: no audio links (those come with the lesson itself). */
export const dictationList = lessons => lessons.map(l => ({ n: l.n, title: l.title, sentences: l.sentences.length }));

/** One lesson for the student: its sentences as signed audio links, in order. */
export const dictationLessonView = l => ({
  n: l.n, title: l.title,
  sentences: l.sentences.map((s, i) => ({ i: i + 1, url: audioUrl(s.key), seconds: Math.round((s.end - s.start) * 10) / 10 }))
});

/** "07_Lesson 7 - At school.mp3" → { n: 7, title: 'Lesson 7 - At school' }; no number → { n: null }. */
export function lessonFromFileName(name) {
  const base = String(name || '').replace(/\.[a-z0-9]{2,5}$/i, '').replace(/[_]+/g, ' ').replace(/\s+/g, ' ').trim();
  const m = /(\d+)/.exec(base);
  const title = base.replace(/^\d+\s*[-.)]?\s*/, '').trim();
  return { n: m ? Number(m[1]) : null, title: title || (m ? `Lesson ${Number(m[1])}` : base) };
}

export default { findSentences, cutAll, recut, findAgain, cleanSegments, storeFile, deleteFile, audioUrl, sendAudio, dictationLessonsOf, dictationList, dictationLessonView, lessonFromFileName, forgetDictation };
