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
      assert.ok([1, 2, 3, 4, 5].includes(it.part), `${b.key} ${it.id}`);
      assert.ok(it.questions.length > 0);
      for (const q of it.questions) {
        assert.ok(q.why && q.why.length > 10, `${b.key} ${it.id}: explanation`);
        assert.ok(q.spot.every(s => Number.isInteger(s) && s >= 0 && s < n), `${b.key} ${it.id}: spot inside the text`);
        if (!(q.type === 'tfng' && q.answer === 'NG')) assert.ok(q.spot.length > 0, `${b.key} ${it.id}: ${q.q} has a spot`);
      }
      const lists = it.groups.flatMap(g => g.list || []).map(x => x.text);
      const words = [...it.text.flat(), ...(it.heads || []), ...lists].join(' ').match(/[\p{L}]+(?:['’][\p{L}]+)?/gu).map(w => w.toLowerCase().replace(/’/g, "'"));
      for (const w of words) assert.ok(it.gloss[w], `${b.key} ${it.id}: no meaning for "${w}"`);
    }
  }
});

test('the Achiever C1 book: 10 tests, each with Part 4 (21-29) and Part 5 (30-35), only for the test profile', () => {
  const b = CEFR_BOOKS.find(x => x.key === 'achiever-c1');
  assert.equal(b.title, 'Multilevel MOCK Achiever C1 first edition');
  assert.equal(b.testOnly, true);
  assert.equal(cbFind('achiever-c1', '1-4', false), null);
  assert.deepEqual(cbFolder([], false).map(x => x.key), ['multilevel-master-3']);
  assert.equal(b.items.length, 20);
  for (let t = 1; t <= 10; t += 1) {
    const p4 = b.items.find(i => i.id === `${t}-4`), p5 = b.items.find(i => i.id === `${t}-5`);
    assert.equal(p4.from, 21); assert.equal(p4.questions.length, 9);
    assert.equal(p5.from, 30); assert.equal(p5.questions.length, 6);
    assert.ok(p4.questions.slice(4).every(q => q.type === 'tfng' && q.ni), `Test ${t}: 25-29 True / False / No Information`);
    assert.ok(p5.groups[0].summary && p5.questions.slice(0, 4).every(q => q.type === 'gap'), `Test ${t}: 30-33 summary`);
  }
});

test('Multilevel Master 3: 10 tests of five parts (1-35), open to every student', () => {
  const b = CEFR_BOOKS.find(x => x.key === 'multilevel-master-3');
  assert.equal(b.title, 'Multilevel Master 3');
  assert.ok(!b.testOnly);
  assert.equal(b.items.length, 50);
  const want = { 1: [1, 6], 2: [7, 8], 3: [15, 6], 4: [21, 9], 5: [30, 6] };
  for (let t = 1; t <= 10; t += 1) {
    for (const [p, [from, n]] of Object.entries(want)) {
      const it = b.items.find(i => i.id === `${t}-${p}`);
      assert.equal(it.from, from, it.id); assert.equal(it.questions.length, n, it.id);
    }
    // Part 1: every gap is in the passage once, and its answer is a word of the passage
    const p1 = b.items.find(i => i.id === `${t}-1`);
    const text = p1.text.flat().join(' ');
    for (let k = 1; k <= 6; k += 1) assert.equal(text.split(`(${k}) ______`).length, 2, `Test ${t} gap ${k}`);
    // Parts 2 and 3: two letters are left over, none is used twice; one paragraph for each question
    for (const [p, letters] of [[2, 10], [3, 8]]) {
      const it = b.items.find(i => i.id === `${t}-${p}`);
      assert.equal(it.groups[0].list.length, letters);
      assert.equal(it.text.length, it.questions.length, it.id);
      assert.equal(new Set(it.questions.map(q => q.answer)).size, it.questions.length, it.id);
      assert.ok(it.questions.every(q => q.type === 'match' && q.answer >= 0 && q.answer < letters));
    }
    assert.equal(b.items.find(i => i.id === `${t}-2`).heads.length, 8);
  }
  assert.ok(cbFind('multilevel-master-3', '1-1', false));
  const route = readFileSync(new URL('../routes/cefrBooks.js', import.meta.url), 'utf8');
  assert.ok(route.includes("process.env.CEFR_BOOKS_ALL !== '0'"));
});

test('matching questions: no answer goes out, an empty answer is wrong, the key names the statement', () => {
  const { book, item } = cbFind('multilevel-master-3', '1-2', true);
  const out = cbPublic(book, item);
  assert.ok(!JSON.stringify(out.questions).includes('answer'));
  assert.equal(out.groups[0].list[0].k, 'A');
  assert.equal(cbMark(item, right(item), []).percent, 100);
  assert.equal(cbMark(item, item.questions.map(() => null), []).percent, 0);
  assert.match(cbMark(item, right(item), []).review[0].key, /^J\) You want to put different bright flowers/);
});

test('a test-only book shows only to the test profile', () => {
  const books = [{ key: 'demo', title: 'Demo', testOnly: true, items: [{ id: '1-4', test: 1, part: 4, questions: [] }] }];
  assert.equal(cbBooks(false, books).length, 0);
  assert.equal(cbBooks(true, books).length, 1);
  assert.equal(cbFind('demo', '1-4', false, books), null);
  assert.ok(cbFind('demo', '1-4', true, books));
});

test('a reading goes out without answers, spots or explanations, with options in the book order', () => {
  const { book, item } = cbFind('achiever-c1', '1-4', true);
  const out = cbPublic(book, item);
  const json = JSON.stringify(out.questions);
  for (const k of ['"answer"', '"spot"', '"why"']) assert.ok(!json.includes(k), k);
  assert.deepEqual(out.questions[0].options.map(o => o.id), [0, 1, 2, 3]);
  assert.equal(out.next, '1-5');
  assert.equal(cbNext(book, '1-5'), '2-4');
  assert.equal(cbNext(book, '10-5'), null);
  assert.equal(out.questions[4].ni, true);
  assert.equal(out.from, 21);
});

test('marking: answers and spots are scored apart; NOT GIVEN has no spot', () => {
  const { item } = cbFind('achiever-c1', '1-4', true);
  const all = cbMark(item, right(item), rightSpots(item));
  assert.equal(all.percent, 100);
  assert.equal(all.spotPercent, 100);
  const ng = item.questions.findIndex(q => q.type === 'tfng' && q.answer === 'NG');
  assert.ok(ng >= 0);
  assert.equal(all.review[ng].spotOk, null);
  assert.equal(all.spotTotal, item.questions.filter(q => q.spot.length).length);
  assert.equal(all.review[ng].key, 'NO INFORMATION');
  // right answers, every spot wrong (a sentence that is the right spot for none of them)
  const n = item.text.flat().length;
  const none = [...Array(n).keys()].find(k => !item.questions.some(q => q.spot.includes(k)));
  const off = cbMark(item, right(item), item.questions.map(() => none));
  assert.equal(off.percent, 100);
  assert.equal(off.spotRight, 0);
  assert.ok(off.review.every(r => r.why && (r.spotOk === null || r.spotOk === false)));
  // a two-sentence spot: either sentence counts
  const two = item.questions.findIndex(q => q.spot.length > 1);
  if (two >= 0) {
    const spots = rightSpots(item); spots[two] = item.questions[two].spot[1];
    assert.equal(cbMark(item, right(item), spots).review[two].spotOk, true);
  }
  // marking is optional: answers alone are marked, and the spot score counts only marked questions
  const bare = cbMark(item, right(item), []);
  assert.equal(bare.percent, 100);
  assert.equal(bare.spotTotal, 0);
  assert.equal(bare.spotPercent, null);
  assert.ok(bare.review.every(r => r.why && r.yours === null));
  const one = rightSpots(item).map((sp, i) => (i === 0 ? sp : null));
  assert.equal(cbMark(item, right(item), one).spotTotal, 1);
  assert.equal(cbMark(item, right(item), one).spotPercent, 100);
  // spots outside the text are ignored
  assert.equal(cbMark(item, [], [999]).review[0].yours, null);
  assert.equal(cbMark(item, [], []).percent, 0);
});

test('the folder lists books › tests › Part 4 and Part 5 with the best results', () => {
  const f = cbFolder([{ book: 'achiever-c1', item: '1-4', percent: 60, spotPercent: 50 }, { book: 'achiever-c1', item: '1-4', percent: 90, spotPercent: 70 }], true);
  const s = f.find(b => b.key === 'achiever-c1');
  assert.equal(s.sample, true);
  assert.equal(s.tests.length, 10);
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
