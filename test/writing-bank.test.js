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
  assert.equal(WRITING_TESTS.length, 22);
  assert.equal(new Set(WRITING_TESTS.map(t => t.id)).size, 22, 'ids are unique');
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
  assert.equal(pickWritingTest({}, () => 0.9999999).id, WRITING_TESTS.at(-1).id);
});

test('the ten Multilevel Master 3 mocks are in every student’s random round', () => {
  assert.equal(WRITING_BANK_MASTER3.length, 10);
  assert.ok(WRITING_BANK_MASTER3.every(t => !t.testOnly && t.book === 'Multilevel Master 3'));
  assert.equal(writingTestsFor(false).length, 22);
  assert.equal(writingTestsFor(true).length, 22, 'none is listed twice');
  assert.ok(writingTest('mm3-01', false));
  for (const t of WRITING_BANK_MASTER3) {
    assert.ok(t.stimulus.intro && t.stimulus.text, t.id);
    assert.deepEqual([t.parts.part11.minWords, t.parts.part12.minWords, t.parts.part2.minWords], [50, 120, 180], t.id);
  }
  // a student who has written the twelve older mocks gets the new ones next
  const used = Object.fromEntries(WRITING_TESTS.filter(t => !t.book).map(t => [t.id, 1]));
  for (let i = 0; i < 40; i++) assert.ok(pickWritingTest(used).id.startsWith('mm3-'));
});
