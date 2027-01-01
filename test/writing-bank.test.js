/**
 * The writing mock bank and the random pick (2026-12-20): twelve mocks, and a
 * student meets every one before any comes round a second time.
 */
import test from 'node:test';
import assert from 'node:assert/strict';

import { WRITING_TESTS, pickWritingTest, writingTest, writingTestsFor } from '../content/writingTests.js';
import { WRITING_BANK } from '../content/writingBank.js';
import { WRITING_BANK_MASTER3 } from '../content/writingBankMaster3.js';

test('the bank holds the teacher’s eleven mocks, after Writing Mock 1', () => {
  assert.equal(WRITING_BANK.length, 11);
  assert.equal(WRITING_TESTS.length, 12);
  assert.equal(new Set(WRITING_TESTS.map(t => t.id)).size, 12, 'ids are unique');
  assert.equal(writingTest('writing-12').title, 'Writing Mock 12');
  assert.match(writingTest('writing-02').stimulus.text, /children's play area/);
});

test('every bank mock has the exam shape and word targets', () => {
  for (const t of WRITING_BANK) {
    assert.ok(t.stimulus.intro && t.stimulus.text, t.id);
    assert.deepEqual([t.parts.part11.minWords, t.parts.part12.minWords, t.parts.part2.minWords], [50, 120, 180], t.id);
    for (const key of ['part11', 'part12', 'part2']) {
      assert.ok(t.parts[key].task.length > 40, `${t.id} ${key} task`);
      assert.doesNotMatch(t.parts[key].task, /Write (about )?\d+.*words\.\s*$/, `${t.id} ${key}: word guide kept apart`);
    }
  }
});

test('no mock comes twice until every mock has been written', () => {
  const used = {};
  let seed = 7;
  const random = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };
  for (let round = 0; round < 3; round++) {
    const seen = new Set();
    for (let i = 0; i < WRITING_TESTS.length; i++) {
      const t = pickWritingTest(used, random);
      assert.ok(!seen.has(t.id), `round ${round}: ${t.id} dealt twice`);
      seen.add(t.id);
      used[t.id] = (used[t.id] || 0) + 1;
    }
    assert.equal(seen.size, WRITING_TESTS.length);
  }
});

test('the pick only draws from the least-written mocks', () => {
  const used = Object.fromEntries(WRITING_TESTS.map(t => [t.id, 1]));
  used['writing-05'] = 0;
  for (let i = 0; i < 20; i++) assert.equal(pickWritingTest(used).id, 'writing-05');
  assert.equal(pickWritingTest({}, () => 0.9999999).id, WRITING_TESTS[11].id);
});

test('the ten Multilevel Master 3 mocks are only for the test profile', () => {
  assert.equal(WRITING_BANK_MASTER3.length, 10);
  assert.equal(writingTestsFor(false).length, 12);
  assert.equal(writingTestsFor(true).length, 22);
  assert.equal(new Set(writingTestsFor(true).map(t => t.id)).size, 22);
  assert.equal(writingTest('mm3-01', false), null, 'a student cannot open one by its id');
  assert.equal(writingTest('mm3-01').book, 'Multilevel Master 3');
  for (const t of WRITING_BANK_MASTER3) {
    assert.ok(t.stimulus.intro && t.stimulus.text, t.id);
    assert.deepEqual([t.parts.part11.minWords, t.parts.part12.minWords, t.parts.part2.minWords], [50, 120, 180], t.id);
  }
  // the random pick of a student never gives one; the test profile's can
  const used = Object.fromEntries(WRITING_TESTS.map(t => [t.id, 1]));
  for (let i = 0; i < 40; i++) assert.ok(!pickWritingTest(used).id.startsWith('mm3-'));
  assert.ok(pickWritingTest(used, Math.random, writingTestsFor(true)).id.startsWith('mm3-'));
});
