/** Kino (2026-12-06): the level's film in parts — write the lines from the sound, answer, 80% opens the next part. */
import test from 'node:test';
import assert from 'node:assert/strict';
import { markLine, markPart, lineHint, kinoItems, cleanScript, cleanLines, partNumberOf, kinoDoneIds } from '../services/Kino.js';

const part = n => ({ n, title: `Part ${n}`, lines: [{ start: 1, end: 3, text: 'Where are you going, Tom?' }, { start: 4, end: 6, text: "I'm going to the river." }], questions: [{ q: 'Where is Tom going?', options: ['River', 'School'], answer: 0 }] });

test('lines are marked word by word; case, punctuation and curly quotes do not matter', () => {
  assert.deepEqual(markLine('Where are you going, Tom?', 'where are u going tom'), [true, true, false, true, true]);
  assert.deepEqual(markLine("I'm going to the river.", 'I’m going to the river'), [true, true, true, true, true]);
  assert.equal(lineHint('Where are you going, Tom?'), 'W a y g T');
});

test('the part mark counts words and answers; an opened line counts 0', () => {
  const all = markPart(part(1), { lines: ['Where are you going Tom', "I'm going to the river"], answers: [0] });
  assert.equal(all.percent, 100);
  const shown = markPart(part(1), { lines: ['Where are you going Tom', ''], shown: [1], answers: [0] });
  assert.equal(shown.right, 6); assert.equal(shown.total, 11); assert.equal(shown.percent, 55);
});

test('80% opens the next part', () => {
  const s = { level: 'A1', planTests: [{ level: 'A1', section: 'kino', item: 1, percent: 82 }], planPassed: [] };
  assert.deepEqual(kinoItems(s, [part(1), part(2), part(3)]).map(x => x.state), ['passed', 'open', 'locked']);
});

test('script files are checked part by part; video names give the part number', () => {
  const ok = cleanScript({ parts: [{ n: 1, title: ' The river ', lines: [{ start: 0, end: 2.5, text: 'Hi!' }], questions: [] }] });
  assert.equal(ok[0].title, 'The river');
  assert.throws(() => cleanScript({ parts: [{ n: 1, lines: [{ start: 3, end: 2, text: 'x' }] }] }), /Part 1: Line 1/);
  assert.throws(() => cleanScript({ parts: [{ n: 2, lines: [] }, { n: 2, lines: [] }] }), /twice/);
  assert.equal(partNumberOf('B1-kino-07.mp4'), 7);
  assert.equal(partNumberOf('part 36.mov'), 36);
  assert.equal(partNumberOf('film.mp4'), null);
});

test('a part can be a stretch of a YouTube film; its lines must lie inside it', async () => {
  const { youtubeIdOf } = await import('../services/Kino.js');
  assert.equal(youtubeIdOf('https://www.youtube.com/watch?v=8CDcFMyhDSo&t=5s'), '8CDcFMyhDSo');
  assert.equal(youtubeIdOf('https://youtu.be/8CDcFMyhDSo'), '8CDcFMyhDSo');
  assert.throws(() => youtubeIdOf('not a link'), /YouTube/);
  const [p] = cleanScript({ youtube: '8CDcFMyhDSo', parts: [{ n: 1, start: 10, end: 60, lines: [{ start: 15, end: 18, text: 'Hello there.' }] }] });
  assert.deepEqual([p.youtube, p.start, p.end], ['8CDcFMyhDSo', 10, 60]);
  assert.throws(() => cleanScript({ youtube: '8CDcFMyhDSo', parts: [{ n: 1, start: 10, end: 60, lines: [{ start: 80, end: 82, text: 'Late.' }] }] }), /inside the part/);
  assert.throws(() => cleanScript({ youtube: '8CDcFMyhDSo', parts: [{ n: 1, lines: [] }] }), /start and an end/);
});

test('lines keep their ids (so edits keep what students finished); a line without one gets one', () => {
  const [a, b] = cleanLines([{ id: 'abc12345', start: 1, end: 2, text: 'Hi.' }, { id: 'bad id!', start: 3, end: 4, text: 'Bye.' }]);
  assert.equal(a.id, 'abc12345');
  assert.match(b.id, /^[a-z0-9]{8}$/);
});

test('a sentence written correctly before counts in full, even when it is not typed again', () => {
  const p = part(1);
  p.lines = p.lines.map((l, i) => ({ ...l, id: `line000${i}` }));
  // By id at the level, whatever part it was in (the film can be cut into parts again); not other levels.
  const student = { kinoDone: [{ level: 'B1', n: 3, id: 'line0001' }, { level: 'A2', n: 1, id: 'line0000' }] };
  const done = kinoDoneIds(student, 'B1', 1);
  assert.deepEqual([...done], ['line0001']);
  const r = markPart(p, { lines: ['Where are you going Tom', ''], answers: [0], done });
  assert.equal(r.percent, 100);
  const shownButDone = markPart(p, { lines: ['Where are you going Tom', ''], shown: [1], answers: [0], done });
  assert.equal(shownButDone.percent, 100);
});
