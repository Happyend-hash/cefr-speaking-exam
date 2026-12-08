import mongoose from 'mongoose';
import KinoPart from '../models/KinoPart.js';
import { PASS } from '../content/studyPlan.js';

/**
 * Kino (2026-12-06): the level's film in parts. A student watches a part,
 * writes its key lines from the sound and answers the plot questions; the
 * mark is right words + right answers over all of them, and 80% opens the
 * next part. Videos live in the same store as the grammar videos
 * (services/GrammarUnits.js: volume or GridFS, signed links).
 *
 * Only where the Kurs space is on (the test profile for now).
 */

export const KINO_PASS = PASS;
const fail = (message, statusCode = 400) => Object.assign(new Error(message), { statusCode });

// ------------------------------------------------------------- words

/** A word as it is compared: lower case, curly quotes straightened, no punctuation around it. */
export const kinoWord = w => String(w ?? '').toLowerCase().replace(/[‘’`ʻʼ]/g, "'").replace(/^[^a-z0-9']+|[^a-z0-9']+$/g, '');
export const lineWords = text => String(text || '').split(/\s+/).map(kinoWord).filter(Boolean);

/** First-letter hint: "She bought three bananas." → "S b t b". */
export const lineHint = text => String(text || '').split(/\s+/).filter(w => kinoWord(w)).map(w => w.replace(/^[^A-Za-z0-9]+/, '')[0] || '').join(' ');

/** Word by word against the line: [true, false, …], one per word of the line. */
export function markLine(target, typed) {
  const want = lineWords(target);
  const got = lineWords(typed);
  return want.map((w, i) => got[i] === w);
}

/**
 * The whole part: `lines[i]` what was typed for line i, `shown` the lines whose
 * answer the student opened (they count as 0), `answers[q]` the chosen option.
 */
export function markPart(part, { lines = [], shown = [], answers = [], done = new Set() } = {}) {
  const hidden = new Set((shown || []).map(Number));
  // A line written correctly before (done for good) counts in full; one whose answer was opened counts 0.
  const perLine = part.lines.map((l, i) => (l.id && done.has(l.id) ? lineWords(l.text).map(() => true)
    : hidden.has(i) ? lineWords(l.text).map(() => false) : markLine(l.text, lines[i])));
  const words = perLine.flat();
  const qs = part.questions.map((q, i) => Number(answers[i]) === q.answer);
  const right = words.filter(Boolean).length + qs.filter(Boolean).length;
  const total = words.length + qs.length;
  return { right, total, percent: total ? Math.round((right / total) * 100) : 0, perLine, questions: qs, words: { right: words.filter(Boolean).length, total: words.length } };
}

// ------------------------------------------------------------- the parts

let cache = { at: 0, list: [] };
export const forgetKino = () => { cache = { at: 0, list: [] }; };
async function allParts() {
  if (mongoose.connection.readyState !== 1) return [];
  if (Date.now() - cache.at < 30_000) return cache.list;
  const list = await KinoPart.find().sort({ level: 1, n: 1 }).lean();
  cache = { at: Date.now(), list };
  return list;
}

/** Parts students can take at a level: not removed, with a video (uploaded, or a stretch of a YouTube film) and at least one line. */
export async function kinoPartsOf(level) {
  return (await allParts()).filter(p => p.level === level && !p.removed && (p.video?.key || (p.youtube && p.end > p.start)) && p.lines.length);
}

/** Each part with the student's attempts and state: passed / open / locked, in order. */
export function kinoItems(student, parts) {
  let prevPassed = true;
  return parts.map(p => {
    const attempts = (student.planTests || []).filter(t => t.level === student.level && t.section === 'kino' && t.item === p.n).map(t => t.percent);
    const best = attempts.length ? Math.max(...attempts) : null;
    const teacher = (student.planPassed || []).some(x => x.level === student.level && x.section === 'kino' && x.unit === p.n);
    const passed = teacher || (best !== null && best >= KINO_PASS);
    const state = passed ? 'passed' : prevPassed ? 'open' : 'locked';
    prevPassed = passed;
    return { n: p.n, title: p.title || `${p.n}-qism`, attempts, best, teacher, passed, state };
  });
}

// ------------------------------------------------------------- admin input

const num = v => (Number.isFinite(Number(v)) ? Math.round(Number(v) * 100) / 100 : NaN);

const lineId = () => Math.random().toString(36).slice(2, 10).padEnd(8, '0');

/**
 * The ids of the lines this student has written correctly at a level (done for good). By id only, not by
 * part number: a sentence stays done when the film is cut into parts again (2026-12-08). `n` is kept for callers.
 */
export const kinoDoneIds = (student, level, n) => new Set((student.kinoDone || []).filter(d => d.level === level).map(d => d.id));

export function cleanLines(lines) {
  if (typeof lines === 'string') { try { lines = JSON.parse(lines); } catch { throw fail('The lines could not be read'); } }
  if (!Array.isArray(lines)) throw fail('Lines must be a list');
  return lines.map((l, i) => {
    const start = num(l?.start), end = num(l?.end);
    const text = String(l?.text || '').replace(/\s+/g, ' ').trim().slice(0, 240);
    if (!text) throw fail(`Line ${i + 1}: no words`);
    if (!(start >= 0) || !(end > start)) throw fail(`Line ${i + 1}: the end time must be after the start time`);
    const id = /^[a-z0-9]{6,16}$/.test(String(l?.id || '')) ? String(l.id) : lineId();
    return { id, start, end, text };
  });
}

export function cleanQuestions(questions) {
  if (typeof questions === 'string') { try { questions = JSON.parse(questions); } catch { throw fail('The questions could not be read'); } }
  if (!Array.isArray(questions)) throw fail('Questions must be a list');
  if (questions.length > 6) throw fail('At most 6 questions a part');
  return questions.map((q, i) => {
    const text = String(q?.q || '').trim().slice(0, 300);
    const options = (Array.isArray(q?.options) ? q.options : []).map(o => String(o || '').trim().slice(0, 160)).filter(Boolean);
    const answer = Number(q?.answer);
    if (!text) throw fail(`Question ${i + 1}: write the question`);
    if (options.length < 2 || options.length > 4) throw fail(`Question ${i + 1}: give 2–4 options`);
    if (!Number.isInteger(answer) || answer < 0 || answer >= options.length) throw fail(`Question ${i + 1}: mark the right option`);
    return { q: text, options, answer };
  });
}

/** A YouTube link or id → the 11-character id; '' when there is none; an error when it is not one. */
export function youtubeIdOf(v) {
  const s = String(v || '').trim();
  if (!s) return '';
  const m = s.match(/(?:youtu\.be\/|v=|\/embed\/|\/shorts\/|\/live\/)([A-Za-z0-9_-]{11})/) || s.match(/^([A-Za-z0-9_-]{11})$/);
  if (!m) throw fail('That is not a YouTube link');
  return m[1];
}

/** A script file for a whole film: { youtube?, parts: [{ n, title, start?, end?, lines, questions }] } → clean parts. */
export function cleanScript(body) {
  let parts = body?.parts;
  if (typeof parts === 'string') { try { parts = JSON.parse(parts); } catch { throw fail('The script file could not be read'); } }
  if (!Array.isArray(parts) || !parts.length) throw fail('The script has no parts');
  if (parts.length > 200) throw fail('At most 200 parts');
  const seen = new Set();
  return parts.map((p, i) => {
    const n = Number(p?.n);
    if (!Number.isInteger(n) || n < 1 || n > 200) throw fail(`Part ${i + 1}: a number from 1 to 200`);
    if (seen.has(n)) throw fail(`Part ${n} is in the script twice`);
    seen.add(n);
    try {
      const youtube = youtubeIdOf(p?.youtube || body?.youtube);
      const start = num(p?.start ?? 0), end = num(p?.end ?? 0);
      if (youtube && !(start >= 0 && end > start)) throw fail('a YouTube part needs a start and an end time');
      const lines = cleanLines(p?.lines || []);
      if (youtube && lines.some(l => l.start < start - 1 || l.end > end + 1)) throw fail('every line must be inside the part (times are times in the film)');
      return { n, title: String(p?.title || '').replace(/\s+/g, ' ').trim().slice(0, 120), youtube, start: youtube ? start : 0, end: youtube ? end : 0, lines, questions: cleanQuestions(p?.questions || []) };
    } catch (e) { throw fail(`Part ${n}: ${e.message}`); }
  });
}

/** "B1-kino-07.mp4", "part 7.mp4", "07.mp4" → 7; null when the name has no number. */
export function partNumberOf(name) {
  const nums = String(name || '').replace(/\.[a-z0-9]+$/i, '').match(/\d+/g);
  if (!nums) return null;
  const n = Number(nums[nums.length - 1]);
  return n >= 1 && n <= 200 ? n : null;
}

export default { youtubeIdOf, kinoWord, lineWords, lineHint, markLine, markPart, kinoPartsOf, kinoItems, cleanLines, cleanQuestions, cleanScript, partNumberOf, forgetKino, KINO_PASS };
