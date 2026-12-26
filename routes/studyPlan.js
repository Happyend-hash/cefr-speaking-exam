import { courseSnapshot } from '../services/CourseCache.js';
import express from 'express';
import multer from 'multer';
import CourseStudent, { LEVELS } from '../models/CourseStudent.js';
import AudioStorageService, { MAX_AUDIO_BYTES } from '../services/AudioStorageService.js';
import TranscriptionService from '../services/TranscriptionService.js';
import { bankFor, bankStates, scoreAnswer, SPEAKING_PASS_PCT, speakingPass, DAILY_ANSWER_LIMIT } from '../services/SpeakingBank.js';
import { linkedCourseStudent } from '../services/CourseHomework.js';
import { holidayView } from '../services/HolidayHomework.js';
import { racesForStudent } from '../services/HolidayRace.js';
import { setsFor } from '../services/HolidaySets.js';
import { planOveralls, isPilot, courseSpaceOn, courseWeek, isTestProfile, progress, withAssignLocks, planClock, planPauses, storiesOf, readingItems, markStory, storyBookOf, levelStart, videosOf, videoItems, markVideo, videoSource } from '../services/StudyPlan.js';
import { dayOf, dashboard, leaderboard, monthOf, vocabSummary, unitsPerLevel, booksPerLevel } from '../services/ParentPortal.js';
import { READING_PASS, LISTENING_PASS } from '../content/studyPlan.js';
import { APIError } from '../middleware/errorHandler.js';
import { grammarUnitsOf, grammarItems, markGrammar, videoUrl } from '../services/GrammarUnits.js';
import { kinoPartsOf, kinoItems, markLine, markPart, lineHint, lineWords, kinoDoneIds, KINO_PASS } from '../services/Kino.js';
import { GRAMMAR_PASS } from '../content/studyPlan.js';
import { dictationLessonsOf, dictationLessonView } from '../services/Dictation.js';
import mongoose from 'mongoose';
import { usesLesley, lesleyMocksFor, mockStates, mockScore, passes, passMark, publicMock, scoringItem, attemptsOf, mockName, questionExtras, MOCK_PASS, MOCK_MAX, MOCK_PASS_PCT, ATTEMPT_HOURS } from '../services/LesleyMocks.js';

/**
 * The student's study-plan dashboard ("Mening rejam", 2026-12-01).
 * GET /api/plan/me → { pilot: false } for everyone not in the pilot.
 */
const router = express.Router();

/**
 * The test profile's level switch (2026-12-08): GET → { level, real, levels }; POST { level } → look at
 * that level (the real level, or '', goes back). Only for the teacher's linked test profile.
 */
const LEVEL_LIST = LEVELS;   // every group, the teacher's own too (live list)
async function testProfileOf(req) {
  const student = await linkedCourseStudent(req.user.id);
  if (!student || !(await isTestProfile(student))) throw new APIError('Faqat test profil uchun', 403);
  return student;
}
router.get('/test-level', async (req, res, next) => {
  try {
    const s = await testProfileOf(req);
    res.json({ success: true, data: { level: s.level, real: s.$locals.realLevel || s.level, levels: LEVEL_LIST } });
  } catch (error) { next(error); }
});
router.post('/test-level', async (req, res, next) => {
  try {
    const s = await testProfileOf(req);
    const real = s.$locals.realLevel || s.level;
    const want = String(req.body?.level || '');
    if (want && !LEVEL_LIST.includes(want)) throw new APIError('Bunday daraja yo‘q', 400);
    const testLevel = !want || want === real ? '' : want;
    await CourseStudent.updateOne({ _id: s._id }, { $set: { testLevel } });
    res.json({ success: true, data: { level: testLevel || real, real, levels: LEVEL_LIST } });
  } catch (error) { next(error); }
});

/**
 * Holiday homework (2026-12-26): the sets the student follows now, each item with whether it is done.
 * GET /api/plan/holiday → { sets: [...] } ([] when there is none, or the account is not a course student).
 */
router.get('/holiday', async (req, res, next) => {
  try {
    const student = await linkedCourseStudent(req.user.id);
    if (!student) return res.json({ success: true, data: { sets: [] } });
    res.json({ success: true, data: { sets: await holidayView(student, { userId: req.user.id }) } });
  } catch (error) { next(error); }
});

/**
 * The holiday homework race (2026-12-26): GET /api/plan/holiday/race → { races: [...] }, one per set whose race the
 * teacher turned on (always for his test profile). Short names and animals only; the student's own row has `me`.
 */
router.get('/holiday/race', async (req, res, next) => {
  try {
    const student = await linkedCourseStudent(req.user.id);
    if (!student) return res.json({ success: true, data: { races: [], pending: 0 } });
    const sets = await setsFor(student, { isTest: isTestProfile });
    res.json({ success: true, data: await racesForStudent(student, sets) });
  } catch (error) { next(error); }
});

router.get('/me', async (req, res, next) => {
  try {
    const student = await linkedCourseStudent(req.user.id);
    if (!student || !(await isPilot(student))) return res.json({ success: true, data: { pilot: false } });
    res.json({ success: true, data: await progress(student, { userId: req.user.id }) });
  } catch (error) { next(error); }
});

/**
 * The course student's own dashboard ("Kurs", 2026-12-06): the same picture
 * the parents' page shows of the child — homework results, attendance,
 * payment, vocabulary units, the level's monthly ranking (names, levels and
 * percents only) — plus their study plan when they are in the pilot.
 * GET /api/plan/course → { enabled: false } for everyone else.
 */
router.get('/course', async (req, res, next) => {
  try {
    const student = await linkedCourseStudent(req.user.id);
    if (!student || !(await courseSpaceOn(student))) return res.json({ success: true, data: { enabled: false } });
    // The group from the list kept in memory (2026-12-23): reading everyone for each student's page was slow.
    const sameLevel = (await courseSnapshot()).list.filter(s => s.active === true && s.level === student.level);
    const board = leaderboard(sameLevel, student.level, monthOf(), await planOveralls(sameLevel));
    const me = String(student._id);
    const { id, ...view } = dashboard(student);
    const plan = (await isPilot(student)) ? await progress(student, { userId: req.user.id }) : null;
    res.json({
      success: true,
      data: {
        enabled: true,
        ...view,
        vocab: vocabSummary(student, (await unitsPerLevel())[student.level], student.level, (await booksPerLevel())[student.level]),
        leaderboard: { ...board, rows: board.rows.map(({ id: rowId, ...r }) => ({ ...r, self: rowId === me })) },
        plan,
        // This calendar week, day by day (2026-12-18, Kurs design C); a fault here never costs the page.
        week: plan ? await courseWeek(student, plan).catch(error => { console.warn('Kurs week unavailable:', error.message); return null; }) : null,
        // The teacher's holiday homework (2026-12-26); a fault here never costs the page.
        holiday: await holidayView(student, { userId: req.user.id, plan }).catch(error => { console.warn('Holiday homework unavailable:', error.message); return []; })
      }
    });
  } catch (error) { next(error); }
});

/** The pilot student and one of their level's stories, if it is theirs to read now. */
async function storyFor(req) {
  const student = await linkedCourseStudent(req.user.id);
  if (!student || !(await isPilot(student))) throw new APIError('Bu bo‘lim hali siz uchun ochilmagan', 403);
  const stories = storiesOf(student.level);
  const n = Number(req.params.n);
  const story = stories.find(x => x.n === n);
  if (!story) throw new APIError('Hikoya topilmadi', 404);
  const item = (await withAssignLocks(student, 'reading', readingItems(student, stories))).find(x => x.n === n);
  if (item.state === 'locked') throw new APIError(`Avval oldingi hikoyani ${READING_PASS}% bilan topshiring`, 400);
  return { student, story, item };
}

const shuffle = list => { const a = [...list]; for (let i = a.length - 1; i > 0; i -= 1) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };

/**
 * Reading (2026-12-02): a story, its words and its test. The answers stay on
 * the server; a multiple-choice option is sent with its original index as id,
 * in a shuffled order.
 */
router.get('/story/:n', async (req, res, next) => {
  try {
    const { story, item } = await storyFor(req);
    res.json({
      success: true,
      data: {
        n: story.n, title: story.title, week: story.week, text: story.text, words: story.words,
        // IELTS-style passages (2026-12-13): topic, highlighted topic words, a meaning for every word, the idea bank.
        topic: story.topic || '', marks: story.marks || [], gloss: story.gloss || null, ideas: story.ideas || [], length: story.length || null, gapWords: story.gapWords || 1,
        best: item.best, attempts: item.attempts.length, passed: item.passed, pass: READING_PASS,
        questions: story.questions.map((q, i) => (q.type === 'mc'
          ? { i, type: 'mc', q: q.q, options: shuffle(q.options.map((text, id) => ({ id, text }))) }
          : q.type === 'tfng' ? { i, type: 'tfng', q: q.q } : { i, type: 'gap', q: q.q }))
      }
    });
  } catch (error) { next(error); }
});

/** { answers: [...] } → the mark. The right answers are shown only once the story is passed. */
router.post('/story/:n', async (req, res, next) => {
  try {
    const { student, story } = await storyFor(req);
    const answers = Array.isArray(req.body?.answers) ? req.body.answers.slice(0, story.questions.length) : [];
    const mark = markStory(story, answers);
    student.planTests.push({ level: student.level, section: 'reading', item: story.n, percent: mark.percent, right: mark.right, total: mark.total, date: dayOf(), key: storyBookOf(student.level) || '' });
    await student.save();
    const item = readingItems(student, storiesOf(student.level)).find(x => x.n === story.n);
    res.json({
      success: true,
      data: {
        ...mark, passed: item.passed, best: item.best, pass: READING_PASS,
        answers: item.passed ? story.questions.map(q => (q.type === 'mc' ? q.options[q.answer] : q.type === 'tfng' ? { T: 'TRUE', F: 'FALSE', NG: 'NOT GIVEN' }[q.answer] : String(q.answer).split('|')[0])) : null
      }
    });
  } catch (error) { next(error); }
});

// ------------------------------------------------------------ listening: short videos

/** The pilot student and one of their level's videos, if it is theirs to watch now. */
async function videoFor(req) {
  const student = await linkedCourseStudent(req.user.id);
  if (!student || !(await isPilot(student))) throw new APIError('Bu bo‘lim hali siz uchun ochilmagan', 403);
  const videos = videosOf(student.level);
  const n = Number(req.params.n);
  const video = videos.find(x => x.n === n);
  if (!video) throw new APIError('Video topilmadi', 404);
  const item = (await withAssignLocks(student, 'video', videoItems(student, videos))).find(x => x.n === n);
  if (item.state === 'locked') throw new APIError('Avval oldingi videoning testini 4 / 5 bilan topshiring', 400);
  return { student, video, item };
}

/** Listening (2026-12-03): a YouTube video and its 5 questions; the answers stay on the server. */
router.get('/video/:n', async (req, res, next) => {
  try {
    const { student, video, item } = await videoFor(req);
    res.json({
      success: true,
      data: {
        n: video.n, title: video.title, week: video.week, youtube: video.youtube, ...videoSource(student.level),
        best: item.best, attempts: item.attempts.length, passed: item.passed, pass: LISTENING_PASS,
        questions: video.questions.map((q, i) => ({ i, q: q.q, options: shuffle(q.options.map((text, id) => ({ id, text }))) }))
      }
    });
  } catch (error) { next(error); }
});

/** { answers: [...] } → the mark. The right answers are shown only once the video is passed. */
router.post('/video/:n', async (req, res, next) => {
  try {
    const { student, video } = await videoFor(req);
    const answers = Array.isArray(req.body?.answers) ? req.body.answers.slice(0, video.questions.length) : [];
    const mark = markVideo(video, answers);
    student.planTests.push({ level: student.level, section: 'listening', item: video.n, percent: mark.percent, right: mark.right, total: mark.total, date: dayOf() });
    await student.save();
    const item = videoItems(student, videosOf(student.level)).find(x => x.n === video.n);
    res.json({
      success: true,
      data: { ...mark, passed: item.passed, best: item.best, pass: LISTENING_PASS, answers: item.passed ? video.questions.map(q => q.options[q.answer]) : null }
    });
  } catch (error) { next(error); }
});

// ------------------------------------------------------------ Listen and Write audio (2026-12-13)

/** A Listen and Write lesson: its sentences as separate audio clips. Students write in the printed book; nothing is checked here. */
router.get('/dictation/:n', async (req, res, next) => {
  try {
    const student = await linkedCourseStudent(req.user.id);
    if (!student || !(await courseSpaceOn(student))) throw new APIError('Bu bo‘lim hali siz uchun ochilmagan', 403);
    const lesson = (await dictationLessonsOf(student.level)).find(l => l.n === Number(req.params.n));
    if (!lesson) throw new APIError('Bu dars topilmadi', 404);
    res.json({ success: true, data: { level: student.level, ...dictationLessonView(lesson) } });
  } catch (error) { next(error); }
});

// ------------------------------------------------------------ grammar video units

/**
 * Grammar (2026-12-06): the teacher's uploaded video lessons, each with 5
 * questions; 4 of 5 opens the next unit. Only where the Kurs space is on
 * (the test profile for now).
 */
async function grammarFor(req) {
  const student = await linkedCourseStudent(req.user.id);
  if (!student || !(await courseSpaceOn(student))) throw new APIError('Bu bo‘lim hali siz uchun ochilmagan', 403);
  const n = Number(req.params.n);
  const units = await grammarUnitsOf(student.level);
  const unit = units.find(u => u.n === n);
  if (!unit) throw new APIError('Bu dars topilmadi', 404);
  const item = (await withAssignLocks(student, 'grammar', grammarItems(student, units))).find(x => x.n === n);
  if (item.state === 'locked') throw new APIError('Avval oldingi darsning testini 4 / 5 bilan topshiring', 400);
  return { student, unit, item, units };
}

router.get('/grammar/:n', async (req, res, next) => {
  try {
    const { unit, item } = await grammarFor(req);
    res.json({
      success: true,
      data: {
        n: unit.n, title: unit.title, video: videoUrl(unit.video.key),
        best: item.best, attempts: item.attempts.length, passed: item.passed, pass: GRAMMAR_PASS,
        questions: unit.questions.map((q, i) => ({ i, q: q.q, options: shuffle(q.options.map((text, id) => ({ id, text }))) }))
      }
    });
  } catch (error) { next(error); }
});

router.post('/grammar/:n', async (req, res, next) => {
  try {
    const { student, unit, units } = await grammarFor(req);
    const answers = Array.isArray(req.body?.answers) ? req.body.answers.slice(0, unit.questions.length) : [];
    const mark = markGrammar(unit, answers);
    student.planTests.push({ level: student.level, section: 'grammar', item: unit.n, percent: mark.percent, right: mark.right, total: mark.total, date: dayOf() });
    await student.save();
    const item = grammarItems(student, units).find(x => x.n === unit.n);
    res.json({
      success: true,
      data: { ...mark, passed: item.passed, best: item.best, pass: GRAMMAR_PASS, answers: item.passed ? unit.questions.map(q => q.options[q.answer]) : null }
    });
  } catch (error) { next(error); }
});

// ------------------------------------------------------------ Kino: the level's film in parts

/**
 * Kino (2026-12-06): a part of the level's film — watch it, write its key
 * lines from the sound, answer the plot questions; 80% opens the next part.
 * The lines' words never leave the server until the part is passed (or the
 * student opens one line's answer, which then counts as 0).
 */
async function kinoFor(req) {
  const student = await linkedCourseStudent(req.user.id);
  if (!student || !(await courseSpaceOn(student))) throw new APIError('Bu bo‘lim hali siz uchun ochilmagan', 403);
  const n = Number(req.params.n);
  const parts = await kinoPartsOf(student.level);
  const idx = parts.findIndex(p => p.n === n);
  if (idx < 0) throw new APIError('Bu qism topilmadi', 404);
  const item = kinoItems(student, parts)[idx];
  if (item.state === 'locked') throw new APIError('Avval oldingi qismni 80% bilan topshiring', 400);
  return { student, part: parts[idx], next: parts[idx + 1] || null, item, parts };
}

router.get('/kino/:n', async (req, res, next) => {
  try {
    const { student, part, next: nxt, item } = await kinoFor(req);
    const done = kinoDoneIds(student, student.level, part.n);
    res.json({
      success: true,
      data: {
        n: part.n, title: part.title || `${part.n}-qism`,
        ...(part.video?.key ? { video: videoUrl(part.video.key) } : { youtube: part.youtube, start: part.start, end: part.end }),
        best: item.best, attempts: item.attempts.length, passed: item.passed, pass: KINO_PASS,
        // A line written correctly before is done for good: its words come with it, to show as subtitles.
        lines: part.lines.map((l, i) => ({ i, id: l.id || '', start: l.start, end: l.end, hint: lineHint(l.text), words: lineWords(l.text).length, ...(l.id && done.has(l.id) ? { done: true, text: l.text } : {}) })),
        questions: part.questions.map((q, i) => ({ i, q: q.q, options: shuffle(q.options.map((text, id) => ({ id, text }))) })),
        next: nxt ? { n: nxt.n, title: nxt.title || `${nxt.n}-qism` } : null
      }
    });
  } catch (error) { next(error); }
});

/** One line, checked as the student goes: { text } → which words are right; { show: true } → the words (the line then counts 0). */
router.post('/kino/:n/line/:i', async (req, res, next) => {
  try {
    const { student, part } = await kinoFor(req);
    const line = part.lines[Number(req.params.i)];
    if (!line) throw new APIError('Bu satr topilmadi', 404);
    if (req.body?.show) return res.json({ success: true, data: { text: line.text } });
    const correct = markLine(line.text, String(req.body?.text || '').slice(0, 400));
    const done = correct.every(Boolean);
    // Written correctly once = done for good (kept by the line's id, so editing the film's lines keeps it).
    if (done && line.id && !kinoDoneIds(student, student.level, part.n).has(line.id)) {
      student.kinoDone.push({ level: student.level, n: part.n, id: line.id });
      await student.save();
    }
    res.json({ success: true, data: { correct, done, ...(done ? { text: line.text } : {}) } });
  } catch (error) { next(error); }
});

/** The whole part: { lines: [...], shown: [i…], answers: [...] } → the mark; the teaser of the next part once passed. */
router.post('/kino/:n', async (req, res, next) => {
  try {
    const { student, part, next: nxt, parts } = await kinoFor(req);
    const body = req.body || {};
    const mark = markPart(part, {
      done: kinoDoneIds(student, student.level, part.n),
      lines: Array.isArray(body.lines) ? body.lines.slice(0, part.lines.length).map(t => String(t || '').slice(0, 400)) : [],
      shown: Array.isArray(body.shown) ? body.shown : [],
      answers: Array.isArray(body.answers) ? body.answers.slice(0, part.questions.length) : []
    });
    student.planTests.push({ level: student.level, section: 'kino', item: part.n, percent: mark.percent, right: mark.right, total: mark.total, date: dayOf() });
    await student.save();
    const item = kinoItems(student, parts).find(x => x.n === part.n);
    res.json({
      success: true,
      data: {
        ...mark, passed: item.passed, best: item.best, pass: KINO_PASS,
        lines: item.passed ? part.lines.map(l => l.text) : null,
        answers: item.passed ? part.questions.map(q => q.options[q.answer]) : null,
        teaser: item.passed && nxt ? { n: nxt.n, title: nxt.title || `${nxt.n}-qism`, ...(nxt.video?.key ? { video: videoUrl(nxt.video.key) } : { youtube: nxt.youtube, start: nxt.start, end: Math.min(nxt.end, nxt.start + 6) }) } : null
      }
    });
  } catch (error) { next(error); }
});

// ------------------------------------------------------------ speaking bank

const audioUpload = multer({ storage: multer.memoryStorage(), limits: { fileSize: MAX_AUDIO_BYTES, files: 1 } });
const DAY_MS = 86400000;

/** The pilot student, their level's speaking tracks with states, and the plan day (0 = first). */
async function speakingFor(req) {
  const student = await linkedCourseStudent(req.user.id);
  if (!student || !(await isPilot(student))) throw new APIError('Bu bo‘lim hali siz uchun ochilmagan', 403);
  const today = dayOf();
  // The plan's clock: a group's paused days (holidays) don't count.
  const { day } = planClock(student, today, await planPauses());
  const tracks = bankStates(student, await bankFor(student.level), day);
  const usedToday = (student.planTests || []).filter(t => t.section === 'speaking' && t.date === today).length;
  return { student, tracks, day, today, usedToday };
}

const lastTry = (student, key) => (student.planTests || [])
  .filter(t => t.level === student.level && t.section === 'speaking' && t.key === key)
  .sort((a, b) => new Date(b.createdAt || 0) - new Date(a.createdAt || 0))[0] || null;

/**
 * Speaking practice (2026-12-02): the level's tracks and their questions. A
 * question's text is sent only once it is open or passed, so the next days'
 * questions stay unseen until their day.
 */
router.get('/speaking', async (req, res, next) => {
  try {
    const { student, tracks, day, usedToday } = await speakingFor(req);
    res.json({
      success: true,
      data: {
        level: student.level, day: day + 1, pass: SPEAKING_PASS_PCT, usedToday, limit: DAILY_ANSWER_LIMIT,
        tracks: tracks.map(t => ({
          part: t.part, name: t.name, max: t.max,
          items: t.items.map(it => {
            const seen = it.state === 'open' || it.state === 'passed';
            const last = seen ? lastTry(student, it.key) : null;
            return {
              key: it.key, seq: it.seq, lesson: it.lesson, mockTitle: it.mockTitle, state: it.state,
              best: it.best, attempts: it.attempts, teacher: it.teacher,
              ...(seen ? {
                text: it.text, topic: it.topic, pros: it.pros, cons: it.cons, prepTime: it.prepTime, answerTime: it.answerTime,
                images: it.images.map(k => `/api/exam/images/${k}`),
                last: last ? { band: last.band, max: last.max, feedback: last.feedback, tip: last.tip, transcript: last.transcript, date: last.date } : null
              } : {})
            };
          })
        }))
      }
    });
  } catch (error) { next(error); }
});

/** One recorded answer (field "audio", plus "seconds") → stored, transcribed, scored at once. */
router.post('/speaking/:key', audioUpload.single('audio'), async (req, res, next) => {
  try {
    const { student, tracks, today, usedToday } = await speakingFor(req);
    const item = tracks.flatMap(t => t.items).find(it => it.key === String(req.params.key));
    if (!item) throw new APIError('Savol topilmadi', 404);
    if (item.state === 'passed') throw new APIError('Bu savol allaqachon o‘tilgan', 400);
    if (item.state === 'locked') throw new APIError(`Avval oldingi savolni ${SPEAKING_PASS_PCT}% bilan o‘ting`, 400);
    if (item.state === 'later') throw new APIError('Bu savol keyingi kunlarda ochiladi', 400);
    if (usedToday >= DAILY_ANSWER_LIMIT) throw new APIError(`Bugungi limit tugadi (${DAILY_ANSWER_LIMIT} ta javob). Ertaga davom eting.`, 429);
    if (!req.file?.buffer?.length) throw new APIError('Ovoz yozilmadi — mikrofonni tekshirib, qayta urinib ko‘ring', 400);

    const contentType = (req.file.mimetype || 'audio/webm').split(';')[0].trim();
    const ext = contentType.includes('mp4') ? 'mp4' : contentType.includes('ogg') ? 'ogg' : 'webm';
    let audioKey = null;
    try {
      ({ audioKey } = await AudioStorageService.store(req.file.buffer, {
        filename: `plan-speaking-${student._id}-${item.key.replace(':', '-')}.${ext}`,
        contentType, studentId: req.user.id, resultId: `plan-${student._id}`, taskNumber: item.seq
      }));
    } catch (error) { console.warn('Plan speaking audio not stored:', error.message); }

    const { text } = await TranscriptionService.transcribe(req.file.buffer, { filename: `answer.${ext}`, contentType });
    const seconds = Number(req.body?.seconds) > 0 ? Math.min(600, Number(req.body.seconds)) : null;
    const mark = await scoreAnswer(item, { transcript: text, seconds });

    // Only the newest recording of a question is kept.
    const previous = lastTry(student, item.key);
    await CourseStudent.updateOne({ _id: student._id }, {
      $push: {
        planTests: {
          level: student.level, section: 'speaking', item: item.seq, key: item.key, part: item.part,
          band: mark.band, max: item.max, percent: Math.round((mark.band / item.max) * 100), right: mark.band, total: item.max,
          transcript: String(text || '').slice(0, 4000), feedback: mark.feedback, tip: mark.tip, audioKey, seconds, date: today
        }
      }
    });
    if (previous?.audioKey && audioKey) {
      AudioStorageService.delete(previous.audioKey).catch(() => {});
      CourseStudent.updateOne({ _id: student._id, 'planTests._id': previous._id }, { $set: { 'planTests.$.audioKey': null } }).catch(() => {});
    }

    const best = Math.max(mark.band, item.best ?? 0);
    res.json({
      success: true,
      data: { band: mark.band, max: item.max, percent: Math.round((mark.band / item.max) * 100), passed: best >= speakingPass(item.max), best, feedback: mark.feedback, tip: mark.tip, transcript: text || '', pass: SPEAKING_PASS_PCT, need: speakingPass(item.max) }
    });
  } catch (error) { next(error); }
});

// ------------------------------------------------------- Lesley's mocks (A2, B1, B2)

/**
 * Speaking homework with Lesley (2026-12-11, services/LesleyMocks.js): the
 * level's mocks in order (A2: Part 1.1 ×20; B1: Part 1.2, then Part 2 ×10;
 * B2: the rest of Part 2, then Part 3 ×10), answers recorded and scored here,
 * 60% of the part's maximum (3 of 5) opens the next mock. :n is the mock's
 * place in the level's list.
 * Lesley (AI Ustoz, homework mode) calls these through the browser; the page
 * calls the same ones when a student records without her.
 */
async function lesleyFor(req) {
  const student = await linkedCourseStudent(req.user.id);
  if (!student || !(await isPilot(student))) throw new APIError('Bu bo‘lim hali siz uchun ochilmagan', 403);
  if (!usesLesley(student.level)) throw new APIError('Lesley bilan speaking vazifasi bu daraja uchun hali yo‘q', 400);
  const mocks = await withAssignLocks(student, 'lesley', mockStates(student, await lesleyMocksFor(student.level)));
  return { student, mocks, today: dayOf() };
}

/** Lesley's answers (and the bank's) recorded today: one daily limit for both. */
const answersToday = (student, today) =>
  (student.planTests || []).filter(t => t.section === 'speaking' && t.date === today).length
  + (student.speakingMocks || []).reduce((n, a) => n + (a.answers || []).filter(x => dayOf(x.at) === today).length, 0);

function mockOf(mocks, value) {
  const n = Number(String(value ?? '').match(/\d+/)?.[0]);
  const m = mocks.find(x => x.n === n);
  if (!m) throw new APIError(mocks.length ? `Mock ${value} yo‘q. Mocklar: 1–${mocks.length}` : 'Mocklar hali tayyor emas', 404, 'no_mock');
  return m;
}

function attemptOf(student, m, id) {
  const a = (student.speakingMocks || []).find(x => String(x._id) === String(id || ''));
  if (!a || !attemptsOf(student, m).some(x => String(x._id) === String(a._id))) throw new APIError('Bu urinish topilmadi — mockni qaytadan boshlang', 404, 'no_attempt');
  if (a.finishedAt) throw new APIError('Bu urinish allaqachon yakunlangan — mockni qaytadan boshlang', 400, 'finished');
  if (Date.now() - new Date(a.startedAt).getTime() > ATTEMPT_HOURS * 3600e3) throw new APIError('Urinish vaqti tugadi — mockni qaytadan boshlang', 400, 'expired');
  return a;
}

router.get('/lesley', async (req, res, next) => {
  try {
    const { student, mocks, today } = await lesleyFor(req);
    const next = mocks.find(m => m.state === 'open') || null;
    res.json({
      success: true,
      data: {
        level: student.level, pass: MOCK_PASS, max: MOCK_MAX, passPct: MOCK_PASS_PCT,
        parts: [...new Set(mocks.map(m => m.part))].map(part => {
          const list = mocks.filter(m => m.part === part);
          return { part, total: list.length, passed: list.filter(m => m.passed).length, max: list[0].max, pass: passMark(list[0].max) };
        }),
        usedToday: answersToday(student, today), limit: DAILY_ANSWER_LIMIT,
        next: next ? next.n : null, passed: mocks.filter(m => m.passed).length,
        mocks: mocks.map(publicMock)
      }
    });
  } catch (error) { next(error); }
});

/**
 * A mock's questions before starting (2026-12-17, Jamshid: "the questions should be shown when they click the
 * mock along with the part 1.2 pictures so that they prepare a little and then start"). No attempt is made.
 */
router.get('/lesley/:n/questions', async (req, res, next) => {
  try {
    const { mocks } = await lesleyFor(req);
    const m = mockOf(mocks, req.params.n);
    if (m.state === 'locked') throw new APIError(`${mockName(m)} hali yopiq`, 403, 'locked');
    res.json({
      success: true,
      data: {
        n: m.n, part: m.part, mock: m.mock, name: mockName(m), title: m.title, max: m.max, pass: passMark(m.max),
        questions: m.questions.map(q => ({ i: q.i, text: q.text, prepTime: q.prepTime, answerTime: q.answerTime, ...questionExtras(m, q) }))
      }
    });
  } catch (error) { next(error); }
});

/** Start one mock: { by: 'lesley' | 'page' } → the attempt and its questions. A locked mock answers 403. */
router.post('/lesley/:n/start', async (req, res, next) => {
  try {
    const { student, mocks } = await lesleyFor(req);
    const m = mockOf(mocks, req.params.n);
    if (m.state === 'locked') {
      const first = mocks.find(x => x.n < m.n && !x.passed) || mocks[0];
      throw new APIError(`${mockName(m)} hali yopiq: avval ${mockName(first)} ni kamida ${passMark(first.max)}/${first.max} bilan topshiring`, 403, 'locked');
    }
    const id = new mongoose.Types.ObjectId();
    await CourseStudent.updateOne({ _id: student._id }, {
      $push: { speakingMocks: { _id: id, level: student.level, part: m.part, mock: m.mock, title: m.title, by: req.body?.by === 'page' ? 'page' : 'lesley', startedAt: new Date(), answers: [] } }
    });
    res.json({
      success: true,
      data: {
        attempt: String(id), n: m.n, part: m.part, mock: m.mock, name: mockName(m), title: m.title, max: m.max, pass: passMark(m.max),
        alreadyPassed: m.passed, best: m.best,
        questions: m.questions.map(q => ({ i: q.i, text: q.text, prepTime: q.prepTime, answerTime: q.answerTime, ...questionExtras(m, q) }))
      }
    });
  } catch (error) { next(error); }
});

/**
 * One recorded answer: field "audio", plus "attempt", "question" (1, 2, 3…),
 * "seconds" and "said" (the live transcript, used only if the server cannot
 * transcribe). Stored, transcribed and scored at once; answering the same
 * question again in the attempt replaces it.
 */
router.post('/lesley/:n/answer', audioUpload.single('audio'), async (req, res, next) => {
  try {
    const { student, mocks, today } = await lesleyFor(req);
    const m = mockOf(mocks, req.params.n);
    const a = attemptOf(student, m, req.body?.attempt);
    const q = m.questions.find(x => x.i === Number(req.body?.question));
    if (!q) throw new APIError(`Bu mockda ${m.questions.length} ta savol bor`, 400, 'no_question');
    if (answersToday(student, today) >= DAILY_ANSWER_LIMIT) throw new APIError(`Bugungi limit tugadi (${DAILY_ANSWER_LIMIT} ta javob). Ertaga davom eting.`, 429, 'daily_limit');
    if (!req.file?.buffer?.length) throw new APIError('Ovoz yozilmadi — mikrofonni tekshirib, qayta urinib ko‘ring', 400, 'no_audio');

    const contentType = (req.file.mimetype || 'audio/webm').split(';')[0].trim();
    const ext = contentType.includes('wav') ? 'wav' : contentType.includes('mp4') ? 'mp4' : contentType.includes('ogg') ? 'ogg' : 'webm';
    let audioKey = null;
    try {
      ({ audioKey } = await AudioStorageService.store(req.file.buffer, {
        filename: `lesley-${student._id}-p${m.part}-m${m.mock}-q${q.i}.${ext}`,
        contentType, studentId: req.user.id, resultId: `lesley-${a._id}`, taskNumber: q.i
      }));
    } catch (error) { console.warn('Lesley answer audio not stored:', error.message); }

    const said = String(req.body?.said || '').slice(0, 2000);
    const { text } = await TranscriptionService.transcribe(req.file.buffer, { clientTranscript: said, filename: `answer.${ext}`, contentType });
    const seconds = Number(req.body?.seconds) > 0 ? Math.min(600, Number(req.body.seconds)) : null;
    const mark = await scoreAnswer(scoringItem(m, q), { transcript: text, seconds });

    const old = (a.answers || []).find(x => x.i === q.i);
    await CourseStudent.updateOne({ _id: student._id, 'speakingMocks._id': a._id }, { $pull: { 'speakingMocks.$.answers': { i: q.i } } });
    await CourseStudent.updateOne({ _id: student._id, 'speakingMocks._id': a._id }, {
      $push: {
        'speakingMocks.$.answers': {
          i: q.i, key: q.key, band: mark.band, max: m.max, transcript: String(text || '').slice(0, 4000),
          feedback: mark.feedback, tip: mark.tip, audioKey, seconds, at: new Date()
        }
      }
    });
    if (old?.audioKey) AudioStorageService.delete(old.audioKey).catch(() => {});

    const answered = new Set([...(a.answers || []).map(x => x.i), q.i]).size;
    res.json({
      success: true,
      data: {
        question: q.i, band: mark.band, max: m.max, feedback: mark.feedback, tip: mark.tip, transcript: text || '',
        answered, total: m.questions.length, left: m.questions.filter(x => x.i !== q.i && !(a.answers || []).some(y => y.i === x.i)).map(x => x.i)
      }
    });
  } catch (error) { next(error); }
});

/** Finish the attempt { attempt }: every question answered → the mock's score, pass or not, and the next mock. */
router.post('/lesley/:n/finish', async (req, res, next) => {
  try {
    const { student, mocks, today } = await lesleyFor(req);
    const m = mockOf(mocks, req.params.n);
    const a = attemptOf(student, m, req.body?.attempt);
    const missing = m.questions.filter(q => !(a.answers || []).some(x => x.i === q.i)).map(q => q.i);
    if (missing.length) throw new APIError(`Hali javob berilmagan savollar: ${missing.join(', ')}`, 400, 'unanswered');
    const answers = m.questions.map(q => a.answers.find(x => x.i === q.i));
    const score = mockScore(answers);
    const passed = passes(score, m.max);
    await CourseStudent.updateOne({ _id: student._id, 'speakingMocks._id': a._id }, {
      $set: { 'speakingMocks.$.finishedAt': new Date(), 'speakingMocks.$.score': score, 'speakingMocks.$.passed': passed, 'speakingMocks.$.date': today }
    });

    // Recordings: only this newest attempt of the mock keeps its audio; earlier attempts' recordings are deleted.
    const older = attemptsOf(student, m).filter(x => String(x._id) !== String(a._id)
      && (x.answers || []).some(y => y.audioKey));
    if (older.length) {
      older.flatMap(x => x.answers.map(y => y.audioKey).filter(Boolean)).forEach(k => AudioStorageService.delete(k).catch(() => {}));
      CourseStudent.updateOne({ _id: student._id }, { $set: { 'speakingMocks.$[att].answers.$[].audioKey': null } },
        { arrayFilters: [{ 'att._id': { $in: older.map(x => x._id) } }] }).catch(() => {});
    }

    const nextMock = mocks.find(x => x.n === m.n + 1) || null;
    const nowPassed = passed || m.passed;
    res.json({
      success: true,
      data: {
        n: m.n, part: m.part, mock: m.mock, name: mockName(m), score, max: m.max, pass: passMark(m.max), passed, best: Math.max(score, m.best ?? 0), wasPassed: m.passed,
        answers: answers.map(x => ({ i: x.i, band: x.band, feedback: x.feedback, tip: x.tip })),
        next: nextMock ? { n: nextMock.n, part: nextMock.part, mock: nextMock.mock, name: mockName(nextMock), open: nowPassed } : null, lastMock: !nextMock
      }
    });
  } catch (error) { next(error); }
});

export default router;
