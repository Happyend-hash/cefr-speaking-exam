/**
 * Listening from A1 to B2 (Jamshid, 2026-12-13): short videos, Listen and Write (teacher %) and
 * Eshit va yoz. Eshit va yoz is paced 3 lessons a week and counts in the Kurs space only.
 */
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { progress, typingItems, typingDueDay } from '../services/StudyPlan.js';
import { STUDY_PLAN } from '../content/studyPlan.js';

const done = (level, lesson, firstTry, total = 20) => ({ level, lesson, firstTry, total, doneAt: new Date('2026-12-01'), plays: 1 });

test('every level A1–B2: short videos, Listen and Write, and Eshit va yoz lessons', () => {
  for (const level of ['A1', 'A2', 'B1', 'B2']) {
    assert.ok(STUDY_PLAN[level].listening.videos, `${level} videos`);
    assert.match(STUDY_PLAN[level].listening.marks, /Listen and Write/, `${level} Listen and Write`);
    assert.equal(typingItems(level).length, 36, `${level} Eshit va yoz`);
  }
});

test('Eshit va yoz lessons: 3 a week, % of sentences right at the first check, in order', () => {
  assert.deepEqual([1, 2, 3, 4, 36].map(n => typingDueDay(n)), [{ week: 1, day: 0 }, { week: 1, day: 2 }, { week: 1, day: 4 }, { week: 2, day: 7 }, { week: 12, day: 81 }]);
  const items = typingItems('B1', [done('B1', 1, 17), done('A2', 2, 20)]);
  assert.equal(items[0].pct, 85);
  assert.equal(items[0].state, 'passed');
  assert.equal(items[1].state, 'open', 'another level’s run does not count');
  assert.equal(items[2].state, 'locked');
});

test('Listening = videos due + Eshit va yoz due + the teacher’s marks, only with the Kurs space on (B2: not live)', async () => {
  const st = { name: 'T', level: 'B2', accountEmail: '', vocab: [], vocabTests: [], planPassed: [], planStart: '2026-12-01',
    planMarks: [{ level: 'B2', section: 'listening', date: '2026-12-01', percent: 70 }],
    planTests: [{ level: 'B2', section: 'listening', item: 1, percent: 100, date: '2026-12-01' }] };
  const now = Date.parse('2026-12-03T09:00:00Z');   // day 2: videos 1–2 and lessons 1–2 due
  const typingRows = [done('B2', 1, 16)];             // lesson 1: 80%, lesson 2 not played = 0
  const off = await progress(st, { now, bank: [], lesleyMocks: [], typingRows });
  assert.equal(off.listening.typing, null, 'not in the Kurs space: no Eshit va yoz');
  assert.equal(off.sections.find(s => s.key === 'listening').pct, 60);
  process.env.COURSE_SPACE_ALL = '1';
  try {
    const p = await progress(st, { now, bank: [], lesleyMocks: [], typingRows });
    const l = p.sections.find(s => s.key === 'listening');
    assert.equal(l.pct, Math.round((50 + 40 + 70) / 3));
    assert.match(l.now, /Eshit va yoz · 1 \/ 36 dars/);
    assert.equal(p.listening.typing.due, 2);
    assert.equal(p.listening.typing.done, 1);
    const task = p.today.find(t => t.action?.type === 'typing');
    assert.deepEqual(task.action, { type: 'typing', level: 'B2', n: 2 });
  } finally { delete process.env.COURSE_SPACE_ALL; }
});

test('the student page and the teacher panel show Eshit va yoz in Listening', () => {
  const app = fs.readFileSync(new URL('../public/app.js', import.meta.url), 'utf8');
  assert.match(app, /function planTyping\(p\)/);
  assert.match(app, /(t\.action|\ba)\.type === 'typing'/);
  const admin = fs.readFileSync(new URL('../public/admin.js', import.meta.url), 'utf8');
  assert.match(admin, /kind: 'typing'/);
  const route = fs.readFileSync(new URL('../routes/typing.js', import.meta.url), 'utf8');
  assert.match(route, /courseSpaceOn/);
});
