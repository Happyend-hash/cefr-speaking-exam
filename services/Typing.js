import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

/**
 * "Eshit va yoz" (Listen & Type, 2026-12-08, Jamshid): students pick a level; each level has
 * 36 lessons of 20 sentences. A sentence is read aloud, the first letters show as hints and the
 * student types each word in its own blank; then the sentence is shown word by word with its
 * pronunciation, word type and sentence part. Finishing all lessons of a level reaches it.
 * Content: content/typing/<LEVEL>.json, made from hand-written sources by typing/build.py.
 * Each student plays only their own level (Jamshid, 2026-12-11: "A1 level should only get A1, and
 * A2 for A2"); the teacher sees every level.
 */

export const TYPING_LEVELS = ['A1', 'A2', 'B1', 'B2', 'C1'];
const DIR = path.join(path.dirname(fileURLToPath(import.meta.url)), '..', 'content', 'typing');
const cache = new Map();

/** A level's lessons, or null when it has no content yet. */
export function typingLevel(level) {
  if (!TYPING_LEVELS.includes(level)) return null;
  if (!cache.has(level)) {
    const file = path.join(DIR, `${level}.json`);
    cache.set(level, fs.existsSync(file) ? JSON.parse(fs.readFileSync(file, 'utf8')) : null);
  }
  return cache.get(level);
}

/** A word as it is compared: lower case, no punctuation, no apostrophes (dont = don't). */
export const typingWord = w => String(w ?? '').toLowerCase().normalize('NFKD').replace(/[̀-ͯ]/g, '')
  .replace(/[^a-z0-9\s-]/g, '').replace(/-/g, '').trim();

/** Each typed word right or not, against the sentence's words. */
export function markTyped(sentence, typed = []) {
  return sentence.words.map((w, i) => typingWord(typed[i]) === typingWord(w.w) && typingWord(w.w) !== '');
}

/** Points for a sentence: 100 when right at the first check; the combo adds 20 for each sentence in a row after the first. */
export function sentencePoints({ firstTry, combo }) {
  if (!firstTry) return 0;
  return 100 + Math.max(0, combo - 1) * 20;
}

/**
 * The lesson result (2026-12-21, Jamshid): "if a student finds 15 sentences right out of 20 that means 75%".
 * A sentence counts unless the student revealed the whole sentence ("Javobni ko'rish"). Checking a sentence
 * any number of times, and up to WORD_REVEALS word reveals in the whole lesson, do not lower the result.
 */
export const WORD_REVEALS = 10;
export const sentenceCounts = r => Boolean(r) && !r.shown;
export function lessonResult(runs = [], total = runs.length) {
  const right = runs.filter(sentenceCounts).length;
  const words = runs.reduce((n, r) => n + Math.max(0, Math.round(Number(r?.words) || 0)), 0);
  return { right, total, pct: total ? Math.round((right / total) * 100) : 0, words, shown: runs.filter(r => r?.shown).length };
}
/** A saved run's percent: the new `pct`, or for a run saved before 2026-12-21 its sentences right at the first check. */
export const runPct = r => (Number.isFinite(r?.pct) ? r.pct : r?.total ? Math.round(((r.firstTry || 0) / r.total) * 100) : 0);

/** Lessons of a level with the student's progress; a lesson opens when the one before it is done. */
export function lessonList(level, rows = []) {
  const data = typingLevel(level);
  if (!data) return [];
  const by = new Map(rows.filter(r => r.level === level).map(r => [r.lesson, r]));
  let prevDone = true;
  return data.lessons.map(l => {
    const r = by.get(l.n);
    const done = Boolean(r?.doneAt);
    const item = { n: l.n, title: l.title, en: l.en, sentences: l.sentences.length, done, best: r?.best || 0, pct: done ? runPct(r) : null, open: done || prevDone, saved: (r?.draft || []).length };
    prevDone = done;
    return item;
  });
}

/**
 * The levels a student may play: only their own level (none when it is unknown or has no game,
 * e.g. C2). Staff (the teacher) see every level, to check the content.
 */
export function levelsFor({ staff = false, level = '' } = {}) {
  if (staff) return [...TYPING_LEVELS];
  return TYPING_LEVELS.includes(level) ? [level] : [];
}

/** The given levels: how many lessons are done, and the highest level the student has finished. */
export function levelSummary(rows = [], shown = TYPING_LEVELS) {
  const levels = TYPING_LEVELS.filter(l => shown.includes(l)).map(level => {
    const data = typingLevel(level);
    const total = data ? data.lessons.length : 0;
    const done = rows.filter(r => r.level === level && r.doneAt).length;
    const score = rows.filter(r => r.level === level).reduce((a, r) => a + (r.best || 0), 0);
    return { level, ready: Boolean(data), total, done, score, finished: total > 0 && done >= total };
  });
  const reached = [...levels].reverse().find(l => l.finished)?.level || null;
  return { levels, reached };
}

export default { TYPING_LEVELS, WORD_REVEALS, levelsFor, typingLevel, typingWord, markTyped, sentencePoints, sentenceCounts, lessonResult, runPct, lessonList, levelSummary };
