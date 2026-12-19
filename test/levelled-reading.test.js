/** Levelled reading (2026-12-19): the Kurs reading passages, by level, in the site's Reading section. */
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { LR_LEVELS, lrBookOf, lrPassages, lrFolder, lrPublic, lrAnswers, lrMark } from '../services/LevelledReading.js';
import { storiesOf } from '../services/StudyPlan.js';
import { STUDY_PLAN } from '../content/studyPlan.js';

test('the folder holds A1, A2 and B1, each with every reading its Kurs plan sets', () => {
  assert.deepEqual(LR_LEVELS, ['A1', 'A2', 'B1']);
  for (const level of LR_LEVELS) {
    assert.equal(lrBookOf(level), STUDY_PLAN[level].reading.stories);
    assert.deepEqual(lrPassages(level).map(x => x.n), storiesOf(level).map(x => x.n), level);
    assert.equal(lrPassages(level).length, 36, level);
  }
  assert.equal(lrBookOf('B2'), null);
});

test('a passage goes out without its answers', () => {
  const st = lrPassages('A2')[0];
  const out = lrPublic('A2', st);
  assert.equal(out.lr, 'A2');
  assert.equal(out.questions.length, 10);
  assert.ok(out.gloss && out.text.length);
  for (const q of out.questions) assert.equal(q.answer, undefined);
  assert.ok(!JSON.stringify(out.questions).includes('"answer"'));
});

test('marking: all right is 100%, and the best try per passage shows in the folder', () => {
  const st = lrPassages('B1')[2];
  const right = st.questions.map(q => (q.type === 'gap' ? String(q.answer).split('|')[0] : q.answer));
  assert.equal(lrMark(st, right).percent, 100);
  assert.equal(lrMark(st, []).percent, 0);
  assert.equal(lrAnswers(st).length, 10);
  const folder = lrFolder([{ level: 'B1', n: st.n, percent: 60 }, { level: 'B1', n: st.n, percent: 90 }, { level: 'A1', n: st.n, percent: 100 }]);
  const b1 = folder.find(l => l.level === 'B1');
  assert.equal(b1.items.find(x => x.n === st.n).best, 90);
  assert.equal(b1.done, 1);
  assert.equal(folder.find(l => l.level === 'A2').done, 0);
});

test('the site has the Levelled reading page, its API and the Reading folder card', () => {
  const app = readFileSync(new URL('../public/app.js', import.meta.url), 'utf8');
  for (const s of ['lr: lrScreen', "api('/reading/levelled')", '/reading/levelled/${encodeURIComponent(st.lr)}', 'lrFolderCard()']) assert.ok(app.includes(s), s);
  const server = readFileSync(new URL('../server.js', import.meta.url), 'utf8');
  assert.ok(server.includes("app.use('/api/reading', authenticate, requireVerifiedEmail, levelledReadingRoutes)"));
});
