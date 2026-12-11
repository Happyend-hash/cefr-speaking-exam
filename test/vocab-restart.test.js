/**
 * Students' vocabulary tests "crashed" while they were submitting them (2026-12-11): the test
 * lived only in the server's memory, so every restart of the server (each update of the site)
 * lost the tests in progress. Now a solo test is kept in a store as it runs and a restarted
 * server brings it back; the old server stops its clocks when it shuts down.
 */
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'fs';
import { VocabRaceHub, NEXT_MS, QUESTION_MS } from '../services/VocabRaceHub.js';

function stream() {
  const events = [];
  return {
    events,
    write(frame) {
      events.push({ event: frame.match(/^event: (.+)$/m)[1], data: JSON.parse(frame.match(/^data: (.+)$/m)[1]) });
    },
    last(name) { return [...events].reverse().find(e => e.event === name)?.data; }
  };
}

function clock() {
  let now = 1_000_000;
  const timers = [];
  return {
    now: () => now,
    setTimer: (fn, ms) => { const t = { at: now + ms, fn, done: false }; timers.push(t); return t; },
    clearTimer: t => { if (t) t.done = true; },
    advance(ms) {
      const until = now + ms;
      for (;;) {
        const next = timers.filter(t => !t.done && t.at <= until).sort((a, b) => a.at - b.at)[0];
        if (!next) break;
        now = next.at; next.done = true; next.fn();
      }
      now = until;
    }
  };
}

/** The database, in memory: one run per student, as models/VocabRun.js keeps it. */
function memoryStore() {
  const runs = new Map();
  return {
    runs,
    start(snap) { runs.set(snap.userId, JSON.parse(JSON.stringify(snap))); },
    progress(userId, code, progress) {
      const r = runs.get(userId);
      if (r && r.code === code) r.progress = JSON.parse(JSON.stringify(progress));
    },
    end(userId, code) { if (runs.get(userId)?.code === code) runs.delete(userId); }
  };
}

const PACK = {
  key: 'bk', title: 'Book', units: [
    { id: 'u1', title: 'Unit 1', words: [
      { word: 'apple', uz: 'olma' }, { word: 'bread', uz: 'non' }, { word: 'cheese', uz: 'pishloq' },
      { word: 'dates', uz: 'xurmo' }, { word: 'eggs', uz: 'tuxum' }, { word: 'flour', uz: 'un' }
    ] }
  ]
};
const settle = () => new Promise(r => setImmediate(r));

test('a homework test goes on after the server restarts, and every answer counts', async () => {
  const c = clock();
  const store = memoryStore();
  const savedOld = [];
  const old = new VocabRaceHub({ packs: [PACK], random: () => 0, now: c.now, setTimer: c.setTimer, clearTimer: c.clearTimer, store, onHomework: async h => savedOld.push(h) });
  const out = old.solo('kid', 'bk', ['u1'], 'track', { homework: { kind: 'unit', unit: 1, label: 'Unit 1', courseStudentId: 'cs1' } });
  assert.equal(out.ok, true);
  assert.ok(store.runs.get('kid'), 'the test is in the store from the start');
  const q = old.rooms.get(out.code).players.get('kid').qs;

  // Three words answered right, then the server restarts.
  for (let i = 0; i < 3; i += 1) { assert.equal(old.answer('kid', i, q[i].answer).ok, true); c.advance(NEXT_MS); }
  assert.equal(store.runs.get('kid').progress.cursor, 3);
  old.freeze();
  c.advance(10 * 60_000);
  assert.equal(old.rooms.get(out.code).players.get('kid').results.length, 3, 'the old server marks nothing wrong once it stops');
  assert.equal(old.answer('kid', 3, q[3].answer).ok, false, 'the old server takes no more answers');

  // The new server: nothing in memory, the test comes back from the store.
  const savedNew = [];
  const fresh = new VocabRaceHub({ packs: [PACK], random: () => 0, now: c.now, setTimer: c.setTimer, clearTimer: c.clearTimer, store, onHomework: async h => savedNew.push(h) });
  assert.equal(fresh.answer('kid', 3, q[3].answer).reason, 'poyga topilmadi', 'without bringing it back, the test is gone (the bug)');
  const room = fresh.restore(store.runs.get('kid'));
  assert.ok(room, 'brought back');
  const player = room.players.get('kid');
  assert.equal(player.paused, true, 'it waits for the student');
  assert.equal(player.cursor, 3, 'at the word it stopped at');

  // The student's phone reconnects: the waiting word is asked, and they finish.
  const s = stream();
  fresh.connect({ id: 'kid' }, s);
  assert.equal(s.last('question')?.i, 3);
  while (!player.finished) { assert.equal(fresh.answer('kid', player.cursor, q[player.cursor].answer).ok, true); c.advance(NEXT_MS); }
  await settle();
  assert.equal(savedOld.length, 0, 'nothing saved by the old server');
  assert.equal(savedNew.length, 1);
  assert.equal(savedNew[0].homework.percent, 100, 'the answers given before the restart count too');
  assert.equal(savedNew[0].homework.correct, 6);
  assert.equal(s.last('homework-saved')?.ok, true);
  assert.equal(store.runs.has('kid'), false, 'a finished test is not kept');
});

test('the old server stops its clocks: a word on screen at the restart is not marked wrong', () => {
  const c = clock();
  const store = memoryStore();
  const old = new VocabRaceHub({ packs: [PACK], random: () => 0, now: c.now, setTimer: c.setTimer, clearTimer: c.clearTimer, store });
  const out = old.solo('kid', 'bk', ['u1'], 'track');
  old.freeze();
  c.advance(QUESTION_MS * 5);
  const player = old.rooms.get(out.code).players.get('kid');
  assert.equal(player.results.length, 0);
  assert.equal(store.runs.get('kid').progress.cursor, 0, 'the new server asks the first word again');
});

test('a test whose last word was answered just before the restart is finished and saved', async () => {
  const c = clock();
  const store = memoryStore();
  const saved = [];
  const old = new VocabRaceHub({ packs: [PACK], random: () => 0, now: c.now, setTimer: c.setTimer, clearTimer: c.clearTimer, store });
  const out = old.solo('kid', 'bk', ['u1'], 'track', { homework: { kind: 'unit', unit: 1, label: 'Unit 1', courseStudentId: 'cs1' } });
  const q = old.rooms.get(out.code).players.get('kid').qs;
  for (let i = 0; i < q.length - 1; i += 1) { old.answer('kid', i, q[i].answer); c.advance(NEXT_MS); }
  old.answer('kid', q.length - 1, 0);     // the last word, then the restart before the result is saved
  old.freeze();
  c.advance(NEXT_MS);
  const fresh = new VocabRaceHub({ packs: [PACK], random: () => 0, now: c.now, setTimer: c.setTimer, clearTimer: c.clearTimer, store, onHomework: async h => saved.push(h) });
  const room = fresh.restore(store.runs.get('kid'));
  assert.equal(room.players.get('kid').finished, true);
  await settle();
  assert.equal(saved.length, 1);
  assert.equal(saved[0].homework.total, q.length);
});

test('leaving a test or starting another one clears it from the store', () => {
  const c = clock();
  const store = memoryStore();
  const hub = new VocabRaceHub({ packs: [PACK], random: () => 0, now: c.now, setTimer: c.setTimer, clearTimer: c.clearTimer, store });
  const first = hub.solo('kid', 'bk', ['u1'], 'track');
  const second = hub.solo('kid', 'bk', ['u1'], 'track');
  assert.equal(store.runs.get('kid').code, second.code, 'the new test replaces the old one');
  assert.notEqual(first.code, second.code);
  hub.leave('kid');
  assert.equal(store.runs.has('kid'), false);
});

test('a class race (teacher room) is not kept: only solo tests are', () => {
  const c = clock();
  const store = memoryStore();
  const hub = new VocabRaceHub({ packs: [PACK], random: () => 0, now: c.now, setTimer: c.setTimer, clearTimer: c.clearTimer, store });
  const room = hub.create('teacher', 'bk', ['u1']);
  hub.join('a', room.code);
  hub.start('teacher');
  hub.answer('a', 0, 0);
  assert.equal(store.runs.size, 0);
});

test('the server stops cleanly on SIGTERM and hands the tests over', () => {
  const src = fs.readFileSync(new URL('../server.js', import.meta.url), 'utf8');
  assert.match(src, /process\.on\('SIGTERM'/);
  assert.match(src, /vocabRace\.freeze\(\)/);
  const routes = fs.readFileSync(new URL('../routes/games.js', import.meta.url), 'utf8');
  for (const path of ['/vocabrace/answer', '/vocabrace/resume', '/vocabrace/away', '/vocabrace/leave']) {
    const line = routes.split('\n').findIndex(l => l.includes(`'${path}'`));
    assert.ok(routes.split('\n').slice(line, line + 4).join('\n').includes('bringBackRun'), `${path} brings a test back after a restart`);
  }
});
