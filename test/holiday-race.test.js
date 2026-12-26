/**
 * The holiday homework race (Jamshid, 2026-12-26: "animal character for each student and they compete each other to
 * finish the homework first. so each homework part should be counted differently. but there should be overal
 * progress as well"): animals that stay, short names, counts per part and overall, places, "+N bugun", champions.
 */
import test from 'node:test';
import assert from 'node:assert/strict';
import { recordUnitResult } from '../services/CourseVocab.js';
import { planBooks, progress } from '../services/StudyPlan.js';
import { assignAnimals, raceNames, buildRace, baselineOf, doneByPart, ANIMALS, RACE_PARTS } from '../services/HolidayRace.js';

const set = (extra = {}) => ({
  _id: 'h1', level: 'A2', title: 'Ta’til vazifasi', from: '2026-12-23', deadline: '2027-01-01',
  items: [
    { section: 'vocab', key: 'b:1' }, { section: 'vocab', key: 'b:2' }, { section: 'vocab', key: 'b:3' },
    { section: 'grammar', key: '4' }, { section: 'grammar', key: '5' }, { section: 'lesley', key: '1' }
  ], ...extra
});

test('every student keeps their animal; new ones get one nobody has', () => {
  const a = assignAnimals([], ['s1', 's2', 's3']);
  assert.deepEqual([...a.animals.values()], ANIMALS.slice(0, 3));
  assert.equal(a.added.length, 3);
  const b = assignAnimals([{ student: 's2', animal: '🐼' }], ['s1', 's2']);
  assert.equal(b.animals.get('s2'), '🐼', 'kept');
  assert.equal(b.animals.get('s1'), ANIMALS[0]);
  assert.deepEqual(b.added, [{ student: 's1', animal: ANIMALS[0] }]);
  const many = assignAnimals([], Array.from({ length: ANIMALS.length + 3 }, (_, i) => `s${i}`));
  assert.equal(new Set([...many.animals.values()]).size, ANIMALS.length, 'all used before any repeats');
});

test('names: the nickname, else the first name; an initial when two share it; never the full name', () => {
  assert.deepEqual(raceNames([
    { name: 'Aziza Rahimova' }, { name: 'Aziza Saidova' }, { name: 'Jasur Aliyev', nickname: 'Jas007' }, { name: 'Malika Karimova' }, { name: 'Malika' }
  ]), ['Aziza R.', 'Aziza S.', 'Jas007', 'Malika K.', 'Malika']);
  assert.deepEqual(raceNames([{ name: 'Ali Valiyev' }, { name: 'Ali Vohidov' }]), ['Ali V.', 'Ali V. 2']);
});

test('each part counted on its own, overall together; ties share the place; +N from yesterday', () => {
  const rows = [
    { id: 'a', name: 'Aziza', animal: '🦊', done: { vocab: 3, grammar: 1 } },
    { id: 'b', name: 'Bekzod', animal: '🐯', done: { vocab: 1, grammar: 2, lesley: 1 } },
    { id: 'c', name: 'Dilnoza', animal: '🐰', done: { vocab: 9 } },
    { id: 'd', name: 'Otabek', animal: '🐸', done: {} }
  ];
  const r = buildRace(set(), rows, { today: '2026-12-26', baseline: { a: 2, b: 4, c: 1 }, me: 'b' });
  assert.deepEqual(r.parts.map(p => [p.key, p.total]), [['vocab', 3], ['grammar', 2], ['lesley', 1]], 'only the parts in the set, in order');
  assert.equal(r.total, 6);
  assert.deepEqual(r.racers.map(x => [x.name, x.done, x.place]), [['Aziza', 4, 1], ['Bekzod', 4, 1], ['Dilnoza', 3, 3], ['Otabek', 0, 4]]);
  const az = r.racers[0];
  assert.deepEqual(az.parts, [3, 1, 0]);
  assert.equal(az.pct, 67);
  assert.equal(az.today, 2);
  assert.equal(r.racers[1].today, 0, 'never below 0');
  assert.equal(r.racers[1].me, true);
  assert.equal(r.racers[0].me, undefined);
  assert.equal(r.racers[2].parts[0], 3, 'a part never above its total');
  assert.equal(r.racers[3].today, null, 'no row yesterday: no +N');
  assert.equal(r.racers[0].id, undefined, 'no ids for the students');
  assert.deepEqual(r.champs.map(c => [c.key, c.best, c.names]), [['vocab', 3, ['Aziza', 'Dilnoza']], ['grammar', 2, ['Bekzod']], ['lesley', 1, ['Bekzod']]]);
  assert.equal(r.date, '26-dekabr');
  assert.equal(r.dayNo, 4);
  assert.equal(r.daysLeft, 6);
  assert.equal(buildRace(set(), rows, { withIds: true, today: '2026-12-26' }).racers[0].id, 'a');
});

test('yesterday’s counts are the last row before today', () => {
  const days = [{ day: '2026-12-24', counts: { a: 1 } }, { day: '2026-12-25', counts: { a: 3 } }, { day: '2026-12-26', counts: { a: 5 } }];
  assert.deepEqual(baselineOf(days, '2026-12-26'), { a: 3 });
  assert.equal(baselineOf([{ day: '2026-12-26', counts: {} }], '2026-12-26'), null);
  assert.equal(baselineOf([], '2026-12-26'), null);
});

test('done per part comes from the student’s own plan results', async () => {
  const book = planBooks('A2')[0].key;
  const st = { name: 'Test', level: 'A2', vocab: [], vocabTests: [], planMarks: [], planPassed: [], planTests: [], periods: [{ from: '2026-11', to: null, level: 'A2' }], planStart: '2026-11-02' };
  recordUnitResult(st, { unit: 1, percent: 72, date: '2026-12-26', via: 'online', book, firstBook: book });
  const s = set({ items: [{ section: 'vocab', key: `${book}:1` }, { section: 'vocab', key: `${book}:2` }, { section: 'reading', key: '9' }] });
  const p = await progress(st, { now: Date.parse('2026-12-27T04:00:00Z'), bank: [], lesleyMocks: [], typingRows: [], pauses: [], assign: null, holiday: [s] });
  assert.deepEqual(doneByPart(s, p), { vocab: 1 });
});

test('every part has a name, an icon and a colour', () => {
  for (const p of RACE_PARTS) assert.ok(p.name && p.icon && /^#[0-9a-f]{6}$/.test(p.color), p.key);
});
