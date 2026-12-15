/**
 * Listening short videos in the study plan (2026-12-03): B1 has BBC
 * "6 Minute English" videos, 3 a week, 5 questions each, 4 of 5 to pass.
 */
import test from 'node:test';
import assert from 'node:assert/strict';
import { VIDEOS_B1 } from '../content/videos/videosB1.js';
import { VIDEOS_B2 } from '../content/videos/videosB2.js';
import { VIDEOS_A2 } from '../content/videos/videosA2.js';
import { VIDEOS_A1 } from '../content/videos/videosA1.js';
import { videosOf, videoItems, markVideo, progress, recentActivity } from '../services/StudyPlan.js';

for (const [level, VIDEOS] of [['A1', VIDEOS_A1], ['A2', VIDEOS_A2], ['B1', VIDEOS_B1], ['B2', VIDEOS_B2]]) test(`every ${level} video has a YouTube id, a week and 5 questions with a valid answer`, () => {
  assert.equal(VIDEOS.length, 36);
  const ids = new Set();
  VIDEOS.forEach((v, i) => {
    assert.equal(v.n, i + 1);
    assert.match(v.youtube, /^[\w-]{11}$/);
    assert.equal(v.week, Math.ceil(v.n / 3));
    assert.equal(v.questions.length, 5, v.title);
    for (const q of v.questions) assert.ok(Number.isInteger(q.answer) && q.answer >= 0 && q.answer < q.options.length, q.q);
    ids.add(v.youtube);
  });
  assert.equal(ids.size, VIDEOS.length, 'no video twice');
  assert.deepEqual(videosOf(level), VIDEOS);
});

test('no video is used at two levels', () => {
  const all = [...VIDEOS_A1, ...VIDEOS_A2, ...VIDEOS_B1, ...VIDEOS_B2].map(v => v.youtube);
  assert.equal(new Set(all).size, all.length);
});

test('4 of 5 passes and opens the next video; the teacher can pass one', () => {
  const v = VIDEOS_B1[0];
  const right = v.questions.map(q => q.answer);
  assert.equal(markVideo(v, right).percent, 100);
  const four = [...right]; four[0] = (four[0] + 1) % v.questions[0].options.length;
  assert.equal(markVideo(v, four).percent, 80);
  const st = { level: 'B1', planTests: [], planPassed: [] };
  let items = videoItems(st, VIDEOS_B1);
  assert.deepEqual(items.slice(0, 2).map(x => x.state), ['open', 'locked']);
  st.planTests.push({ level: 'B1', section: 'listening', item: 1, percent: 60 });
  assert.equal(videoItems(st, VIDEOS_B1)[1].state, 'locked', '3 of 5 is not enough');
  st.planTests.push({ level: 'B1', section: 'listening', item: 1, percent: 80 });
  items = videoItems(st, VIDEOS_B1);
  assert.equal(items[0].best, 80);
  assert.equal(items[1].state, 'open');
  st.planPassed.push({ level: 'B1', section: 'listening', unit: 2 });
  assert.equal(videoItems(st, VIDEOS_B1)[2].state, 'open');
});

test('the listening section counts the videos due (3 a week) with the teacher’s marks', async () => {
  const st = { name: 'T', level: 'B2', vocab: [], vocabTests: [], planPassed: [], planStart: '2026-12-01',
    planMarks: [{ level: 'B2', section: 'listening', date: '2026-12-01', percent: 70 }],
    planTests: [{ level: 'B2', section: 'listening', item: 1, percent: 100, date: '2026-12-01' }] };
  const p = await progress(st, { now: Date.parse('2026-12-03T09:00:00Z'), bank: [] });   // day 2: videos 1 and 2 due
  const l = p.sections.find(s => s.key === 'listening');
  assert.equal(l.pct, Math.round((50 + 70) / 2));
  assert.equal(l.state, 'on');
  assert.deepEqual(l.coming, []);
  assert.match(l.now, new RegExp(`1 / ${VIDEOS_B2.length} video`));
  const task = p.today.find(t => t.section === 'listening' && !t.done);
  assert.deepEqual(task.action, { type: 'video', n: 2 });
  assert.equal(p.listening.videos.length, VIDEOS_B2.length);
  assert.match(recentActivity(st, { now: Date.parse('2026-12-03T09:00:00Z') }).find(a => a.section === 'listening').title, new RegExp(`Video 1: ${VIDEOS_B2[0].title.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}`));
});
