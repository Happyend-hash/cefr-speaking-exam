/** The course list kept in memory (2026-12-23): one full read, then only the students that were written to. */
import test from 'node:test';
import assert from 'node:assert/strict';
import { createCourseCache, SLIM, SIDE_FRESH_MS } from '../services/CourseCache.js';
import { idsOfFilter } from '../services/CourseChanges.js';
import { mistakesFrom } from '../services/VocabMistakes.js';

const quiet = { error() {} };
function setup() {
  const rows = new Map([['1', { _id: '1', name: 'Zara', accountEmail: 'z@x.uz' }], ['2', { _id: '2', name: 'Ali' }]]);
  const calls = { all: 0, some: [], users: [], mistakes: 0, speaking: [] };
  const clock = { t: 10 * 3600e3 };
  const live = () => [...rows.values()].filter(r => !r.removedAt).map(r => ({ ...r }));
  const cache = createCourseCache({
    all: async () => { calls.all += 1; return live(); },
    some: async ids => { calls.some.push(ids); return live().filter(r => ids.includes(r._id)); },
    archived: async () => [...rows.values()].filter(r => r.removedAt).length,
    users: async emails => { calls.users.push(emails); return emails.filter(e => e !== 'none@x.uz').map(e => ({ _id: `u-${e}`, email: e })); },
    mistakes: async ids => { calls.mistakes += 1; return new Map(ids.map(i => [i, { open: 1 }])); },
    speaking: async (list, users, opts) => { calls.speaking.push([list.map(s => s._id), opts?.since || null]); }
  }, { now: () => clock.t, log: quiet });
  return { rows, calls, clock, cache };
}

test('after the first read, a change reads only that student', async () => {
  const { rows, calls, cache } = setup();
  assert.deepEqual((await cache.snapshot()).list.map(s => s.name), ['Ali', 'Zara']);
  await cache.snapshot();
  assert.equal(calls.all, 1);
  assert.deepEqual(calls.some, []);
  rows.set('2', { _id: '2', name: 'Bek' });
  cache.change(['2']);
  assert.deepEqual((await cache.snapshot()).list.map(s => s.name), ['Bek', 'Zara']);
  assert.deepEqual(calls.some, [['2']]);
});

test('added, archived and unknown changes are followed', async () => {
  const { rows, calls, cache } = setup();
  await cache.snapshot();
  rows.set('3', { _id: '3', name: 'Dona' }); cache.change(['3']);
  assert.equal((await cache.snapshot()).list.length, 3);
  rows.get('3').removedAt = new Date(); cache.change(['3']);
  const s = await cache.snapshot();
  assert.deepEqual([s.list.length, s.archived], [2, 1]);
  cache.change(null);
  await cache.snapshot();
  assert.equal(calls.all, 2);
});

test('a failed read is tried again, not forgotten', async () => {
  const { rows } = setup();
  let fail = true;
  const cache = createCourseCache({
    all: async () => [...rows.values()], archived: async () => 0, users: async () => [], mistakes: async () => new Map(), speaking: async () => {},
    some: async ids => { if (fail) throw new Error('no network'); return ids.map(i => ({ ...rows.get(i), name: 'New' })); }
  }, { log: quiet });
  await cache.snapshot();
  cache.change(['1']);
  await assert.rejects(cache.snapshot(), /no network/);
  fail = false;
  assert.ok((await cache.snapshot()).list.some(s => s.name === 'New'));
});

test('a write during a read is read again next time', async () => {
  const { rows } = setup();
  let name = 'old', cache;
  cache = createCourseCache({
    all: async () => [...rows.values()], archived: async () => 0, users: async () => [], mistakes: async () => new Map(), speaking: async () => {},
    some: async ids => { const seen = name; if (name === 'old') { name = 'new'; cache.change(ids); } return ids.map(i => ({ _id: i, name: seen })); }
  }, { log: quiet });
  await cache.snapshot();
  cache.change(['1']);
  await cache.snapshot();
  assert.ok((await cache.snapshot()).list.some(s => s.name === 'new'));
});

test('account data comes in the background: all speaking attempts once, then only newer ones', async () => {
  const { rows, calls, clock, cache } = setup();
  const first = await cache.snapshot();
  assert.equal(first.pending, true);
  await cache.readSide();
  const s = await cache.snapshot();
  assert.equal(s.pending, false);
  assert.equal(s.mistakes.get('u-z@x.uz').open, 1);
  assert.deepEqual(calls.speaking, [[['1'], null]]);
  clock.t += SIDE_FRESH_MS + 1;
  await cache.readSide();
  assert.ok(calls.speaking[1][1] instanceof Date);
  // a newly linked account: its account at once, all of its attempts next
  rows.get('2').accountEmail = 'b@x.uz'; cache.change(['2']);
  assert.ok((await cache.snapshot()).users.some(u => u.email === 'b@x.uz'));
  await cache.readSide();
  assert.ok(calls.speaking.some(([ids, since]) => ids.includes('2') && since === null));
});

test('the ids a write names, and what the list leaves out', () => {
  assert.deepEqual(idsOfFilter({ _id: 'a' }), ['a']);
  assert.deepEqual(idsOfFilter({ _id: { $in: ['a', 'b'] } }), ['a', 'b']);
  assert.equal(idsOfFilter({ level: 'A1' }), null);
  assert.equal(idsOfFilter({ _id: { $ne: 'a' } }), null);
  assert.match(SLIM, /-photo\.data/);
});

test('missed words per account: counts per book and the hardest', () => {
  const m = mistakesFrom(
    [{ _id: { user: 'u', pack: 'a' }, title: 'A', all: 5, open: 2 }, { _id: { user: 'u', pack: 'b' }, title: '', all: 4, open: 4 }],
    [{ _id: 'u', words: [{ word: 'cat', uz: 'mushuk', misses: 3, book: 'A' }] }]).get('u');
  assert.deepEqual([m.open, m.learnt, m.books.map(b => [b.title, b.open, b.learnt])], [6, 3, [['b', 4, 0], ['A', 2, 3]]]);
  assert.equal(m.hardest[0].word, 'cat');
});
