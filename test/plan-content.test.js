/**
 * The plan's homework list in the Admin panel (2026-12-04): stories and
 * videos removed (hidden, results kept) or added on top of the written ones.
 */
import test from 'node:test';
import assert from 'node:assert/strict';
import { setPlanContent, mergeContent, nextNumber } from '../services/PlanContent.js';
import { storiesOf, videosOf, videoItems, progress } from '../services/StudyPlan.js';
import { VIDEOS_A2 } from '../content/videos/videosA2.js';
import { READING_A2 } from '../content/stories/readingA2.js';
import { youtubeId, cleanItem } from '../routes/studyPlanAdmin.js';

const q5 = Array.from({ length: 5 }, (_, i) => ({ q: `Q${i + 1}?`, options: ['yes', 'no', 'maybe'], answer: i % 3 }));
const newVideo = { title: 'New one', youtube: 'abcdefghijk', questions: q5 };

test('with no changes the written lists are used as they are', () => {
  setPlanContent([]);
  assert.equal(videosOf('A2'), VIDEOS_A2);
  assert.equal(storiesOf('A2'), READING_A2);   // A2 reading: the IELTS-style passages since 2026-12-13
});

test('removing hides the item and the weeks close up; adding goes at the end with a new number', () => {
  setPlanContent([
    { section: 'listening', book: 'A2', n: 2, removed: true },
    { section: 'listening', book: 'A2', n: 37, added: true, data: newVideo }
  ]);
  try {
    const v = videosOf('A2');
    assert.equal(v.length, 36);
    assert.deepEqual(v.slice(0, 3).map(x => [x.n, x.week]), [[1, 1], [3, 1], [4, 1]]);
    assert.deepEqual([v.at(-1).n, v.at(-1).week, v.at(-1).title, v.at(-1).added], [37, 12, 'New one', true]);
    assert.equal(VIDEOS_A2[2].week, 1, 'the written list is not changed');
    assert.equal(VIDEOS_A2[3].week, 2);
    assert.equal(nextNumber('listening', 'A2', VIDEOS_A2), 38);
  } finally { setPlanContent([]); }
});

test('a removed added item still holds its number, so results never move to another item', () => {
  setPlanContent([{ section: 'listening', book: 'A2', n: 37, added: true, removed: true, data: newVideo }]);
  try {
    assert.equal(videosOf('A2').length, 36);
    assert.equal(nextNumber('listening', 'A2', VIDEOS_A2), 38);
  } finally { setPlanContent([]); }
});

test('an added reading passage goes after the written list (B2: 36 passages, the 37th in week 13)', () => {
  const story = { title: 'S', text: ['x'], words: [], questions: [] };
  setPlanContent([{ section: 'reading', book: 'B2-ielts', n: 37, added: true, data: story }]);
  try {
    const S = storiesOf('B2');
    assert.equal(S.length, 37);
    assert.deepEqual([S[36].n, S[36].title], [37, 'S']);
  } finally { setPlanContent([]); }
});

test('a removed video does not count, and its results stay stored', async () => {
  setPlanContent([{ section: 'listening', book: 'A2', n: 1, removed: true }]);
  try {
    const st = { name: 'T', level: 'A2', vocab: [], vocabTests: [], planPassed: [], planMarks: [], planStart: '2026-12-01',
      planTests: [{ level: 'A2', section: 'listening', item: 1, percent: 40, date: '2026-12-01' }] };
    const items = videoItems(st, videosOf('A2'));
    assert.equal(items[0].n, 2);
    assert.equal(items[0].state, 'open', 'the next video is open: the removed one does not block it');
    const p = await progress(st, { now: Date.parse('2026-12-01T09:00:00Z'), bank: [] });
    assert.equal(p.listening.videos[0].n, 2);
    assert.equal(st.planTests.length, 1);
  } finally { setPlanContent([]); }
});

test('YouTube links of every common shape give the id', () => {
  assert.equal(youtubeId('https://www.youtube.com/watch?v=dsXnVoNc9Ao&t=30s'), 'dsXnVoNc9Ao');
  assert.equal(youtubeId('https://youtu.be/-I87IL6Ljsg?si=x'), '-I87IL6Ljsg');
  assert.equal(youtubeId('https://www.youtube.com/shorts/abcdefghijk'), 'abcdefghijk');
  assert.equal(youtubeId('abcdefghijk'), 'abcdefghijk');
  assert.equal(youtubeId('https://example.com/watch?v=short'), null);
});

test('a new video needs a title, a YouTube link and exactly 5 good questions', () => {
  assert.deepEqual(cleanItem('listening', { ...newVideo, youtube: 'https://youtu.be/abcdefghijk' }), { title: 'New one', youtube: 'abcdefghijk', questions: q5 });
  assert.throws(() => cleanItem('listening', { ...newVideo, title: ' ' }), /title/);
  assert.throws(() => cleanItem('listening', { ...newVideo, youtube: 'nope' }), /YouTube/);
  assert.throws(() => cleanItem('listening', { ...newVideo, questions: q5.slice(0, 4) }), /exactly 5/);
  assert.throws(() => cleanItem('listening', newVideo, [{ youtube: 'abcdefghijk' }]), /already/);
  const bad = q5.map((q, i) => (i === 2 ? { ...q, answer: 3 } : q));
  assert.throws(() => cleanItem('listening', { ...newVideo, questions: bad }), /Question 3: choose the right option/);
  const same = q5.map((q, i) => (i === 0 ? { ...q, options: ['Yes', 'yes'] } : q));
  assert.throws(() => cleanItem('listening', { ...newVideo, questions: same }), /same/);
});

test('a new story: paragraphs, words and 5–10 questions, multiple choice or gaps', () => {
  const qs = [...q5.map(q => ({ ...q, type: 'mc' })), { type: 'gap', q: 'He lives in ___.', answer: 'Tashkent' }];
  const s = cleanItem('reading', { title: 'Story', text: 'First   part.\n\nSecond part.\n \n', words: 'remote - chekka\nbad line\nbrave – jasur', questions: qs });
  assert.deepEqual(s.text, ['First part.', 'Second part.']);
  assert.deepEqual(s.words, [{ en: 'remote', uz: 'chekka' }, { en: 'brave', uz: 'jasur' }]);
  assert.equal(s.questions.length, 6);
  assert.deepEqual(s.questions[5], { type: 'gap', q: 'He lives in ___.', answer: 'Tashkent' });
  assert.equal(s.questions[0].type, 'mc');
  assert.throws(() => cleanItem('reading', { title: 'S', text: '', questions: qs }), /story text/);
  assert.throws(() => cleanItem('reading', { title: 'S', text: 'x', questions: qs.slice(0, 4) }), /5–10/);
});
