import mongoose from 'mongoose';
import { VOCAB_PACKS } from '../content/vocabPacks.js';
import { toLatinUz } from '../utils/uzLatin.js';
import AIEvaluationService, { firstJsonObject, DEFAULT_ANSWER_MODEL } from './AIEvaluationService.js';
import { WordExample } from '../models/WordGame.js';

/**
 * Word games (2026-12-14). One engine for every vocabulary book: a game asks for words of a book's
 * units, plays them, and sends back which were right. The engine keeps each word's Leitner box
 * (0 new … 5 known) and the day it should come back, so words a student is forgetting come first.
 */

export const BOX_DAYS = [0, 1, 3, 7, 14, 30];   // a word in box b comes back after BOX_DAYS[b] days
export const MASTERED_BOX = 4;                  // box 4+ = "o'zlashtirildi" (in the collection)

const DAY = 864e5;
export const dayOf = (t = Date.now()) => new Date(new Date(t).getTime() + 5 * 3600e3).toISOString().slice(0, 10);   // Tashkent day
export const addDays = (day, n) => new Date(Date.parse(`${day}T00:00:00Z`) + n * DAY).toISOString().slice(0, 10);

export const packOf = key => VOCAB_PACKS.find(p => p.key === key) || null;

/** What the voice reads and what a student types: "get in(to)" → "get in", "on/off duty" → "on duty". */
export function speakable(word) {
  return String(word || '')
    .replace(/\([^)]*\)/g, ' ')
    .replace(/\b(\w+)(\/[\w-]+)+/g, '$1')
    .replace(/\betc\.?/gi, ' ')
    .replace(/e-\s+mail/gi, 'e-mail')
    .replace(/\s+/g, ' ')
    .trim();
}

/** One word with letters only (3–10): for the letter games (balloon, scramble, word search, crossword, daily word). */
export const isSingle = word => /^[a-z]{3,10}$/i.test(String(word || '').trim());

/** The words of a book's units (all units when none are given). */
export function wordsOf(packKey, unitIds = []) {
  const pack = packOf(packKey);
  if (!pack) return [];
  const want = new Set((unitIds || []).map(String));
  const units = want.size ? pack.units.filter(u => want.has(String(u.id))) : pack.units;
  return units.flatMap(u => u.words.map((w, i) => ({
    id: `${pack.key}|${u.id}|${i}`, pack: pack.key, unit: String(u.id), unitTitle: u.title, i,
    word: w.word, say: speakable(w.word), uz: toLatinUz(w.uz || ''), pos: w.pos || '', synonym: w.synonym || ''
  })));
}

/** A word by its id ("pack|unit|index"), or null. */
export function wordById(id) {
  const [packKey, unit, i] = String(id || '').split('|');
  const pack = packOf(packKey);
  const u = pack?.units.find(x => String(x.id) === unit);
  const w = u?.words[Number(i)];
  return w ? { id: `${packKey}|${unit}|${Number(i)}`, pack: packKey, unit, i: Number(i), word: w.word, say: speakable(w.word), uz: toLatinUz(w.uz || ''), synonym: w.synonym || '', unitTitle: u.title } : null;
}

/** What a game needs from its words. */
export const NEEDS = {
  any: () => true,
  single: w => isSingle(w.word),
  synonym: w => Boolean(w.synonym) && w.synonym.toLowerCase() !== w.word.toLowerCase(),
  speak: w => w.say.length >= 2 && w.say.split(' ').length <= 4
};

/** The next state of a word after one answer (Leitner). */
export function nextBox(entry, correct, today) {
  const box = entry?.box ?? 0;
  const nb = correct ? Math.min(5, box + 1) : 1;
  return { box: nb, due: addDays(today, correct ? BOX_DAYS[nb] : 0) };
}

const shuffle = (list, rnd = Math.random) => {
  const a = [...list];
  for (let i = a.length - 1; i > 0; i -= 1) { const j = Math.floor(rnd() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
  return a;
};

/**
 * n words for a game: due words first (lowest box first), then new words (in book order), then the rest.
 * memory: Map key → { box, due }.
 */
export function pickWords(pool, memory, n, today, rnd = Math.random) {
  const due = [], fresh = [], rest = [];
  for (const w of pool) {
    const m = memory.get(w.id);
    if (!m) fresh.push(w);
    else if (m.due && m.due <= today) due.push(w);
    else rest.push(w);
  }
  due.sort((a, b) => (memory.get(a.id).box - memory.get(b.id).box) || (rnd() - 0.5));
  const out = [...due.slice(0, n)];
  if (out.length < n) out.push(...fresh.slice(0, n - out.length));
  if (out.length < n) out.push(...shuffle(rest, rnd).slice(0, n - out.length));
  return shuffle(out, rnd).map(w => ({ ...w, box: memory.get(w.id)?.box ?? 0 }));
}

/** XP: 10 a right answer, 2 a try; a perfect game +20. */
export function xpFor(answers) {
  const right = answers.filter(a => a.correct).length;
  return right * 10 + (answers.length - right) * 2 + (answers.length >= 5 && right === answers.length ? 20 : 0);
}

/** Level from XP: level L needs 50·L·(L−1) XP (1: 0, 2: 100, 3: 300, 4: 600 …). */
export function levelOf(xp) {
  let L = 1;
  while (50 * (L + 1) * L <= xp) L += 1;
  return { level: L, from: 50 * L * (L - 1), to: 50 * (L + 1) * L };
}

/** The daily streak after playing on `today`. */
export function nextStreak(stats, today) {
  if (stats.lastDay === today) return { streak: stats.streak || 1, days: stats.days || 1, lastDay: today };
  const cont = stats.lastDay && addDays(stats.lastDay, 1) === today;
  return { streak: cont ? (stats.streak || 0) + 1 : 1, days: (stats.days || 0) + 1, lastDay: today };
}

/** The day's word: the same for everyone in a book on that day (one word, 4–7 letters). */
export function dailyWord(packKey, day) {
  const pool = wordsOf(packKey).filter(w => /^[a-z]{4,7}$/i.test(w.word));
  if (!pool.length) return null;
  let h = 0;
  for (const c of `${packKey}:${day}`) h = (h * 31 + c.charCodeAt(0)) >>> 0;
  return pool[h % pool.length];
}

// ---------------------------------------------------------------- example sentences

const EXAMPLE_MODEL = () => process.env.WORD_EXAMPLE_MODEL || DEFAULT_ANSWER_MODEL;

/** A sentence is kept only if it shows the word (or a form of it) marked as [[…]]. */
export function cleanExample(sentence, word) {
  const s = String(sentence || '').replace(/\s+/g, ' ').trim();
  const m = s.match(/\[\[([^\]]{1,40})\]\]/);
  if (!m || s.length > 160) return null;
  const head = speakable(word).toLowerCase().split(' ')[0].slice(0, 4);
  if (!m[1].toLowerCase().includes(head)) return null;
  return s;
}

/** A synonym (or short definition) is kept when it is short and is not the word itself. */
export function cleanSynonym(text, word) {
  const t = String(text || '').replace(/\s+/g, ' ').replace(/[.;]+$/, '').trim();
  if (!t || t.length > 40 || t.toLowerCase() === speakable(word).toLowerCase()) return '';
  return t;
}

/**
 * One simple example sentence for every word of a unit, made once by the AI and kept.
 * Returns [{ i, sentence, synonym }] (the word marked as [[…]]; either may be empty); words with neither are left out.
 */
// One AI request per unit at a time: with every student playing, the same unit is often asked
// for at once, and the sentences are made only once and kept.
const making = new Map();
export function unitExamples(packKey, unitId, opts = {}) {
  const key = `${packKey}|${unitId}`;
  if (opts.make) return makeUnitExamples(packKey, unitId, opts);
  if (!making.has(key)) making.set(key, makeUnitExamples(packKey, unitId, opts).finally(() => making.delete(key)));
  return making.get(key);
}
async function makeUnitExamples(packKey, unitId, { make = null } = {}) {
  const pack = packOf(packKey);
  const unit = pack?.units.find(u => String(u.id) === String(unitId));
  if (!unit) return [];
  const db = mongoose.connection.readyState === 1;
  const kept = db ? await WordExample.findOne({ pack: packKey, unit: String(unitId) }).lean().catch(() => null) : null;
  if (kept?.items?.length) return kept.items;
  const list = unit.words.map((w, i) => `${i}. ${w.word} (${w.pos || ''}) — ${toLatinUz(w.uz || '')}`).join('\n');
  const prompt = {
    user: `For each English word or phrase below (for an English learner in Uzbekistan, level A2–B1), write:
- "sentence": ONE short, natural, original example sentence (6–14 simple words, everyday topics) using the word with the meaning given. Put the word (or the form you used, e.g. "went" for "go") between [[ and ]].
- "synonym": one common English synonym with the same meaning; if there is none, a very short simple English definition (2–5 words). Never the word itself.

Words:
${list}

Reply with JSON only: {"items":[{"i":0,"sentence":"I [[beat]] my brother at chess yesterday.","synonym":"defeat"}, …]}`,
    model: EXAMPLE_MODEL(), maxTokens: 6000
  };
  const reply = make ? await make(prompt) : await AIEvaluationService.callClaudeAPI(prompt);
  let parsed = {};
  try { parsed = JSON.parse(firstJsonObject(reply) || '{}'); } catch { parsed = {}; }
  const items = (parsed.items || [])
    .map(x => ({ i: Number(x.i), sentence: cleanExample(x.sentence, unit.words[Number(x.i)]?.word), synonym: cleanSynonym(x.synonym, unit.words[Number(x.i)]?.word) }))
    .filter(x => Number.isInteger(x.i) && unit.words[x.i] && (x.sentence || x.synonym));
  if (items.length && db) await WordExample.updateOne({ pack: packKey, unit: String(unitId) }, { $set: { items } }, { upsert: true }).catch(() => {});
  return items;
}

export default { BOX_DAYS, MASTERED_BOX, speakable, isSingle, wordsOf, wordById, NEEDS, nextBox, pickWords, xpFor, levelOf, nextStreak, dailyWord, unitExamples, cleanExample, cleanSynonym, dayOf, addDays, packOf };
