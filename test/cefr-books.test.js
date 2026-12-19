/** CEFR books analysis (2026-12-19): Part 4 and Part 5 readings with answer spots and explanations. */
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { CEFR_BOOKS } from '../content/cefrBooks/index.js';
import { cbBooks, cbFind, cbFolder, cbPublic, cbMark, cbNext } from '../services/CefrBooks.js';

const right = item => item.questions.map(q => (q.type === 'gap' ? String(q.answer).split('|')[0] : q.answer));
const rightSpots = item => item.questions.map(q => (q.spot.length ? q.spot[0] : null));

test('every book reading: sentences, Uzbek meanings for every word, and a spot and explanation for every answer', () => {
  assert.ok(CEFR_BOOKS.length >= 1);
  for (const b of CEFR_BOOKS) {
    for (const it of b.items) {
      const n = it.text.flat().length;
      assert.ok([4, 5].includes(it.part), `${b.key} ${it.id}`);
      assert.ok(it.questions.length > 0);
      for (const q of it.questions) {
        assert.ok(q.why && q.why.length > 10, `${b.key} ${it.id}: explanation`);
        assert.ok(q.spot.every(s => Number.isInteger(s) && s >= 0 && s < n), `${b.key} ${it.id}: spot inside the text`);
        if (!(q.type === 'tfng' && q.answer === 'NG')) assert.ok(q.spot.length > 0, `${b.key} ${it.id}: ${q.q} has a spot`);
      }
      const words = it.text.flat().join(' ').match(/[\p{L}]+(?:['’][\p{L}]+)?/gu).map(w => w.toLowerCase().replace(/’/g, "'"));
      for (const w of words) assert.ok(it.gloss[w], `${b.key} ${it.id}: no meaning for "${w}"`);
    }
  }
});

test('the sample book is only for the test profile', () => {
  assert.ok(cbBooks(true).some(b => b.key === 'sample'));
  assert.ok(!cbBooks(false).some(b => b.key === 'sample'));
  assert.equal(cbFind('sample', '1-4', false), null);
  assert.ok(cbFind('sample', '1-4', true));
});

test('a reading goes out without answers, spots or explanations, with options in the book order', () => {
  const { book, item } = cbFind('sample', '1-4', true);
  const out = cbPublic(book, item);
  const json = JSON.stringify(out.questions);
  for (const k of ['"answer"', '"spot"', '"why"']) assert.ok(!json.includes(k), k);
  assert.deepEqual(out.questions[0].options.map(o => o.id), [0, 1, 2, 3]);
  assert.equal(out.next, '1-5');
  assert.equal(cbNext(book, '1-5'), null);
  assert.equal(out.from, 21);
});

test('marking: answers and spots are scored apart; NOT GIVEN has no spot', () => {
  const { item } = cbFind('sample', '1-4', true);
  const all = cbMark(item, right(item), rightSpots(item));
  assert.equal(all.percent, 100);
  assert.equal(all.spotPercent, 100);
  const ng = item.questions.findIndex(q => q.type === 'tfng' && q.answer === 'NG');
  assert.ok(ng >= 0);
  assert.equal(all.review[ng].spotOk, null);
  assert.equal(all.spotTotal, item.questions.length - 1);
  // right answers, every spot wrong (sentence 0 is the right spot for none of them)
  const off = cbMark(item, right(item), item.questions.map(() => 0));
  assert.equal(off.percent, 100);
  assert.equal(off.spotRight, 0);
  assert.ok(off.review.every(r => r.why && (r.spotOk === null || r.spotOk === false)));
  // a two-sentence spot: either sentence counts
  const two = item.questions.findIndex(q => q.spot.length > 1);
  if (two >= 0) {
    const spots = rightSpots(item); spots[two] = item.questions[two].spot[1];
    assert.equal(cbMark(item, right(item), spots).review[two].spotOk, true);
  }
  // spots outside the text are ignored
  assert.equal(cbMark(item, [], [999]).review[0].yours, null);
  assert.equal(cbMark(item, [], []).percent, 0);
});

test('the folder lists books › tests › Part 4 and Part 5 with the best results', () => {
  const f = cbFolder([{ book: 'sample', item: '1-4', percent: 60, spotPercent: 50 }, { book: 'sample', item: '1-4', percent: 90, spotPercent: 70 }], true);
  const s = f.find(b => b.key === 'sample');
  assert.equal(s.sample, true);
  assert.deepEqual(s.tests[0].parts.map(p => p.part), [4, 5]);
  assert.equal(s.tests[0].parts[0].best, 90);
  assert.equal(s.tests[0].parts[0].spot, 70);
  assert.equal(s.tests[0].parts[0].to, 29);
  assert.equal(s.done, 1);
});

test('the site has the CEFR books analysis pages and their API', () => {
  const app = readFileSync(new URL('../public/app.js', import.meta.url), 'utf8');
  for (const s of ["cb: cbScreen", "'cb-read': cbReadScreen", "api('/reading/cefr-books')", 'data-cb-mark', 'cbFolderBtn()', "case 'cb-read'"]) assert.ok(app.includes(s), s);
  const server = readFileSync(new URL('../server.js', import.meta.url), 'utf8');
  assert.ok(server.includes("app.use('/api/reading/cefr-books', authenticate, requireVerifiedEmail, cefrBooksRoutes)"));
  const i18n = readFileSync(new URL('../public/i18n.js', import.meta.url), 'utf8');
  assert.ok(i18n.includes("['CEFR books analysis'"));
});
