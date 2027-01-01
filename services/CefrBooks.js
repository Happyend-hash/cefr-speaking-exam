/**
 * CEFR books analysis (Jamshid, 2026-12-19): Reading › CEFR books analysis holds the readings (Part 4 and
 * Part 5; all five parts in Multilevel Master 3, 2027-01-01) of the CEFR (Multilevel) exam books he gives us (content/cefrBooks, built by
 * tools/cefr-books/build.py). His words: "during the testing phase students should highlight the sentence
 * that they find the answer and when they finish the site gives another colored highlight of the answers so
 * that student can check whether they get the answer from the correct spot", with an explanation for every
 * answer once they check. So a student sends an answer and a sentence (its number in the text) for each
 * question; the mark says whether each answer is right and whether the sentence is the right spot.
 * The answers, spots and explanations leave the server only in the reply to a check.
 */
import { CEFR_BOOKS } from '../content/cefrBooks/index.js';
import { markStory } from './StudyPlan.js';

const TF = { T: 'TRUE', F: 'FALSE', NG: 'NOT GIVEN' };

/** The books a student can see: books marked test-only only for the test profile and admins. */
export const cbBooks = (canTest = false, books = CEFR_BOOKS) => books.filter(b => canTest || !b.testOnly);

export const cbFind = (key, id, canTest = false, books = CEFR_BOOKS) => {
  const book = cbBooks(canTest, books).find(b => b.key === key);
  const item = book?.items.find(i => i.id === id) || null;
  return item ? { book, item } : null;
};

/** Best result per reading of one book, from attempts ([{ book, item, percent, spotPercent }]). */
function bestOf(attempts, key) {
  const best = new Map();
  for (const a of attempts) {
    if (a.book !== key) continue;
    const b = best.get(a.item);
    if (!b || a.percent > b.percent || (a.percent === b.percent && (a.spotPercent ?? 0) > (b.spotPercent ?? 0))) best.set(a.item, { percent: a.percent, spot: a.spotPercent ?? null });
  }
  return best;
}

/** The folder: each book with its tests, and each test with its Part 4 and Part 5 and the student's best. */
export function cbFolder(attempts = [], canTest = false, books = CEFR_BOOKS) {
  return cbBooks(canTest, books).map(b => {
    const best = bestOf(attempts, b.key);
    const tests = [];
    for (const it of b.items) {
      let t = tests.find(x => x.test === it.test);
      if (!t) tests.push(t = { test: it.test, parts: [] });
      const bs = best.get(it.id) || null;
      t.parts.push({ id: it.id, part: it.part, title: it.title, from: it.from, to: it.from + it.questions.length - 1, count: it.questions.length, best: bs ? bs.percent : null, spot: bs ? bs.spot : null });
    }
    const items = tests.flatMap(t => t.parts);
    return { key: b.key, title: b.title, sub: b.sub || '', sample: Boolean(b.testOnly), count: items.length, done: items.filter(x => x.best !== null).length, tests };
  });
}

/** The reading after this one in its book (the next part, then the next test), or null. */
export function cbNext(book, id) {
  const i = book.items.findIndex(x => x.id === id);
  return i >= 0 ? book.items[i + 1]?.id || null : null;
}

/** One reading for the page: the text in sentences, its words' meanings and the questions; no answers. */
export function cbPublic(book, item, best = null, attempts = 0) {
  return {
    book: book.key, bookTitle: book.title, id: item.id, test: item.test, part: item.part, title: item.title, from: item.from,
    text: item.text, heads: item.heads || null, gloss: item.gloss, length: item.length, groups: item.groups, best, attempts, next: cbNext(book, item.id),
    // Options stay in the book's order (A, B, C, D), because the explanations name them by letter.
    questions: item.questions.map((q, i) => (q.type === 'mc' ? { i, type: 'mc', q: q.q, options: q.options.map((text, id) => ({ id, text })) } : q.type === 'match' ? { i, type: 'match', q: q.q } : q.type === 'tfng' && q.ni ? { i, type: 'tfng', q: q.q, ni: true } : { i, type: q.type, q: q.q }))
  };
}

/** The list (statements A–J, headings A–H) a match question chooses from. */
const listOf = (item, i) => item.groups.find(g => i >= g.from && i <= g.to)?.list || [];
const matchText = x => (x ? `${x.k}) ${x.text}` : '');

const keyText = (q, item, i) => (q.type === 'match' ? matchText(listOf(item, i)[q.answer]) : q.type === 'mc' ? `${'ABCDEFG'[q.answer]}) ${q.options[q.answer]}` : q.type === 'tfng' ? (q.ni && q.answer === 'NG' ? 'NO INFORMATION' : TF[q.answer]) : String(q.answer).split('|')[0]);

/**
 * Marks one try. answers: per question (mc and match: option index; tfng: T | F | NG; gap: text). spots: per question the
 * number of the sentence the student marked (null if none). A question whose answer is NOT GIVEN has no spot,
 * so it does not count in the spot score.
 */
export function cbMark(item, answers = [], spots = []) {
  const mark = markStory(item, answers);
  const max = item.text.reduce((n, p) => n + p.length, 0);
  const review = item.questions.map((q, i) => {
    const s = Number.isInteger(spots[i]) && spots[i] >= 0 && spots[i] < max ? spots[i] : null;
    const has = q.spot.length > 0;
    return { correct: mark.correct[i], key: keyText(q, item, i), spot: q.spot, yours: s, spotOk: has ? s !== null && q.spot.includes(s) : null, why: q.why };
  });
  // The spot score counts only the questions the student marked a sentence for (marking is optional).
  const withSpot = review.filter(r => r.spotOk !== null && r.yours !== null);
  const spotRight = withSpot.filter(r => r.spotOk).length;
  return { ...mark, spotRight, spotTotal: withSpot.length, spotPercent: withSpot.length ? Math.round((spotRight / withSpot.length) * 100) : null, review };
}

export default { cbBooks, cbFind, cbFolder, cbNext, cbPublic, cbMark };
