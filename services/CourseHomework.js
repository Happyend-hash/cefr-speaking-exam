import CourseStudent from '../models/CourseStudent.js';
import User from '../models/User.js';
import { booksPerLevel, vocabSummary, dayOf } from './ParentPortal.js';
import { recordUnitResult, recordGeneralTest, raiseForLearntWord, currentUnitPercent, ofBook } from './CourseVocab.js';
import { isPilot, planBooks, vocabGate, vocabUnits, openMistakesByUnit, applyTestLevel, previousPlanBooks, previousVocab } from './StudyPlan.js';
import { VOCAB_GATE } from '../content/studyPlan.js';

/**
 * "Uyga vazifani topshirish" (Jamshid, 2026-10-23): a website account the
 * teacher has linked to a course student (by its Gmail, in the admin panel)
 * takes the vocabulary test of a unit of its level's book — or the general
 * test of all units — and the result goes straight into that course
 * student's vocabulary units, as if the teacher had typed it in. Accounts
 * that are not linked never see the option.
 */

/** Words per unit in the online general test (all units at once would be too long for big books). A book can set its own (`generalPerUnit`). */
export const GENERAL_WORDS_PER_UNIT = 10;

/**
 * One submission (Jamshid, 2026-12-01): students were retaking units by trial
 * and error to push their results up. Now:
 *  - a unit is submitted once; a unit that already has a result is closed
 *    (the teacher can delete a result in the panel to let them retake it);
 *  - the whole-book test can be taken once every GENERAL_EVERY_DAYS days and
 *    only raises units.
 * All units at once (Jamshid, 2026-12-07: "let students submit all vocabulary
 * units at once, without making them submit one by one"): the whole-book test
 * is open for everyone before the units are done too, as it was for the test
 * account since 2026-12-03 — it fills the units without a result and only
 * raises the others.
 */
export const GENERAL_EVERY_DAYS = 7;

const addDaysTo = (day, n) => new Date(Date.parse(`${day}T00:00:00Z`) + n * 86400000).toISOString().slice(0, 10);

/** Where a book stands: units without a result, and when the whole-book test is next open. */
export function bookStatus(student, book, firstBook, today = dayOf()) {
  const missing = book.units.filter(u => currentUnitPercent(student, { unit: u.n, book: book.key, firstBook }) === null).map(u => u.n);
  const lastOnline = (student.vocabTests || [])
    .filter(t => t.via === 'online' && ofBook(t, student.level, book.key, firstBook))
    .map(t => t.date).sort().pop() || null;
  const nextDay = lastOnline ? addDaysTo(lastOnline, GENERAL_EVERY_DAYS) : null;
  return {
    missing,
    // Once a week; open before all units are done too — it fills the empty units and only raises the others.
    generalOpen: !nextDay || today >= nextDay,
    generalNextDay: nextDay && today < nextDay ? nextDay : null
  };
}

const uzDate = day => day.split('-').reverse().join('.');

/**
 * Weekend resubmission (Jamshid, 2026-12-12: "open the vocabulary submission
 * for all units to let students resubmit… open during Saturday and Sunday,
 * but still during this time they can submit only once per week"): a unit that
 * already has a result can be submitted again on Saturday or Sunday, Tashkent
 * time, once that weekend. The new score becomes the unit's result even when
 * it is lower ("they might forget the words", Jamshid, 2026-12-12); the earlier
 * results stay in the history (vocab), and every resubmission is in vocabRetakes.
 * `week`: the Saturday of the weekend that is open now, or of the next one.
 */
export function retakeWindow(today = dayOf()) {
  const weekday = new Date(`${today}T00:00:00Z`).getUTCDay();   // 0 = Sunday, 6 = Saturday
  const open = weekday === 6 || weekday === 0;
  const saturday = weekday === 6 ? today : weekday === 0 ? addDaysTo(today, -1) : addDaysTo(today, 6 - weekday);
  return { open, week: saturday, from: saturday, to: addDaysTo(saturday, 1), next: open ? addDaysTo(saturday, 7) : saturday };
}

/** Has this unit been resubmitted in weekend `week`? */
export function retakeUsed(student, { unit, book = null, firstBook = null, week }) {
  return (student.vocabRetakes || []).some(r => r.unit === unit && r.week === week && ofBook(r, student.level, book, firstBook));
}

/**
 * Can this unit (its result: `current`) be resubmitted today? `state`:
 *  'open' (go ahead), 'used' (done this weekend), 'closed' (a weekday),
 *  'full' (100% already), 'none' (no result yet: an ordinary first submission).
 */
export function unitRetake(student, { unit, book = null, firstBook = null, current }, today = dayOf()) {
  if (current === null || current === undefined) return { state: 'none' };
  const w = retakeWindow(today);
  if (current >= 100) return { state: 'full', reason: `Bu unit topshirilgan (${current}%) — natijani bundan oshirib bo‘lmaydi` };
  if (!w.open) return { state: 'closed', next: w.next, reason: `Bu unit topshirilgan (${current}%). Natijani oshirish uchun uni shanba va yakshanba kunlari bir marta qayta topshirish mumkin — keyingisi ${uzDate(w.next)} (shanba) dan` };
  if (retakeUsed(student, { unit, book, firstBook, week: w.week })) return { state: 'used', next: w.next, reason: `Bu unitni shu hafta qayta topshirdingiz — keyingi imkoniyat ${uzDate(w.next)} (shanba) dan` };
  return { state: 'open', week: w.week };
}

/**
 * The books a student does homework from: the study plan's books for a pilot
 * student (2026-12-01), the level's books from the teacher's settings for
 * everyone else.
 */
async function booksFor(student) {
  // A group with no study plan (the teacher's own, e.g. SAT) uses the teacher's books even for a pilot student.
  if (await isPilot(student) && planBooks(student.level).length) return { pilot: true, list: planBooks(student.level) };
  return { pilot: false, list: (await booksPerLevel())[student.level] || [] };
}

/** The course student linked to a website account, or null. */
export async function linkedCourseStudent(userId) {
  const user = await User.findById(userId).select('email').lean();
  const email = String(user?.email || '').trim().toLowerCase();
  if (!email) return null;
  // The test profile may be looking at another level (applyTestLevel).
  return applyTestLevel(await CourseStudent.findOne({ accountEmail: email, removedAt: null, active: true }));
}

/**
 * What the student's "Uyga vazifa" screen shows: every book of their level
 * (several since 2026-10-24), each with its units and current results and
 * its own general test.
 */
export async function homeworkView(student, userId = null) {
  const { pilot, list } = await booksFor(student);
  const today = dayOf();
  const weekend = retakeWindow(today);
  const base = { name: student.name, level: student.level, pilot, gate: pilot && VOCAB_GATE, retake: { open: weekend.open, from: weekend.from, to: weekend.to, next: weekend.next, lastDay: weekend.open && today === weekend.to } };
  // Pilot (study plan): each unit's state — 85% to pass, Xatolarim, one retake.
  const states = pilot ? vocabUnits(student, list, await openMistakesByUnit(userId)) : null;
  if (!list.length) return { ...base, books: [], book: null, units: [], general: null, average: null };
  const summary = vocabSummary(student, 0, student.level, list);
  const books = list.map((book, i) => {
    const t = summary.tracks[i];
    const st = bookStatus(student, book, list[0].key, dayOf());
    return {
      key: book.key,
      title: book.title,
      generalOpen: st.generalOpen,
      generalMissing: st.missing.length,
      generalNextDay: st.generalNextDay,
      units: book.units.map(u => {
        const cur = t.list[u.n - 1] || {};
        const st = states?.[i]?.units[u.n - 1];
        const percent = cur.percent ?? null;
        // A pilot unit still in its own steps (retake, Xatolarim, locked) is not a weekend resubmission.
        const own = st && !['done', 'passed'].includes(st.state);
        const rt = percent === null || own ? null : unitRetake(student, { unit: u.n, book: book.key, firstBook: list[0].key, current: percent }, today).state;
        return {
          n: u.n, title: u.title, words: u.words, percent, date: cur.date || null, source: cur.source || null,
          ...(rt ? { retake: rt } : {}),
          ...(st ? { state: st.state, attempts: st.attempts, openMistakes: st.openMistakes, teacher: st.teacher } : {})
        };
      }),
      general: t.latestTest,
      generalWords: book.units.reduce((a, u) => a + Math.min(u.words, book.generalPerUnit || GENERAL_WORDS_PER_UNIT), 0),
      average: t.average
    };
  });
  // The plan's books of the earlier levels (2026-12-15): after this level's, for practice; not counted.
  if (pilot) {
    const states = new Map(previousVocab(student).map(b => [b.key, b]));
    for (const { level, books: prev } of previousPlanBooks(student.level)) {
      const sum = vocabSummary(student, 0, level, prev);
      prev.forEach((book, i) => {
        const t = sum.tracks[i];
        const st = bookStatus(student, book, prev[0].key, today);
        books.push({
          key: book.key, title: book.title, previous: true, level,
          generalOpen: st.generalOpen, generalMissing: st.missing.length, generalNextDay: st.generalNextDay,
          units: book.units.map(u => {
            const cur = t.list[u.n - 1] || {};
            const s2 = states.get(book.key)?.units[u.n - 1];
            const percent = cur.percent ?? null;
            const rt = percent === null ? null : unitRetake(student, { unit: u.n, book: book.key, firstBook: prev[0].key, current: percent }, today).state;
            return { n: u.n, title: u.title, words: u.words, percent, date: cur.date || null, source: cur.source || null, ...(rt ? { retake: rt } : {}), ...(s2 ? { state: s2.state, attempts: s2.attempts, openMistakes: 0, teacher: s2.teacher } : {}) };
          }),
          general: t.latestTest,
          generalWords: book.units.reduce((a, u) => a + Math.min(u.words, book.generalPerUnit || GENERAL_WORDS_PER_UNIT), 0),
          average: t.average
        });
      });
    }
  }
  // `book`, `units`, `general`, `generalWords` repeat the first book for screens made before several books.
  return { ...base, books, book: { key: books[0].key, title: books[0].title }, units: books[0].units, general: books[0].general, generalWords: books[0].generalWords, average: summary.overall.average };
}

/**
 * The test a student is about to take: the pack, the unit ids and the
 * homework tag the quiz engine carries to the end. `unit`: a unit number or
 * 'general'; `bookKey`: which of the level's books (the first when not given).
 */
export async function homeworkPlan(student, unit, bookKey = null, userId = null) {
  const { pilot, list } = await booksFor(student);
  if (!list.length) throw new Error('Ustozingiz hali bu daraja uchun kitob tanlamagan');
  let book = bookKey ? list.find(b => b.key === bookKey) : list[0];
  // A book of an earlier level of the plan (2026-12-15): practice — no study-plan steps, results kept with the book.
  const prev = !book && pilot && bookKey ? previousPlanBooks(student.level).find(x => x.books.some(b => b.key === bookKey)) : null;
  if (prev) book = prev.books.find(b => b.key === bookKey);
  if (!book) throw new Error('Bu kitob sizning darajangizda yo‘q');
  const firstKey = prev ? prev.books[0].key : list[0].key;
  const base = { courseStudentId: String(student._id), level: student.level, bookKey: book.key, firstBook: firstKey, bookTitle: book.title, pilot: pilot && !prev, ...(prev ? { prevLevel: prev.level } : {}) };
  if (unit === 'general') {
    const st = bookStatus(student, book, firstKey, dayOf());
    if (!st.generalOpen) throw new Error(`Umumiy testni haftada bir marta topshirish mumkin — keyingisi ${uzDate(st.generalNextDay)} dan`);
    return {
      packKey: book.key, unitIds: book.units.map(u => u.id), perUnit: book.generalPerUnit || GENERAL_WORDS_PER_UNIT,
      homework: { ...base, kind: 'general', label: `${book.title} — umumiy test`, unitNumbers: Object.fromEntries(book.units.map(u => [u.id, u.n])) }
    };
  }
  const u = book.units.find(x => x.n === Number(unit));
  if (!u) throw new Error('Bu unit topilmadi');
  const where = { unit: u.n, book: book.key, firstBook: firstKey, ...(prev ? { level: prev.level } : {}) };
  const current = currentUnitPercent(student, where);
  // A unit with a result: the weekend resubmission (2026-12-12), or closed.
  let retake = null;
  if (pilot && !prev) {
    const gate = vocabGate(student, list, book.key, u.n, await openMistakesByUnit(userId));
    if (!gate.ok) {
      if (current === null || !['done', 'passed'].includes(gate.unit?.state)) throw new Error(gate.reason);
      retake = unitRetake(student, { ...where, current });
    }
  } else if (current !== null) {
    retake = unitRetake(student, { ...where, current });
  }
  if (retake && retake.state !== 'open') throw new Error(retake.reason);
  return {
    packKey: book.key, unitIds: [u.id], perUnit: 0,
    homework: {
      ...base, kind: 'unit', unit: u.n, label: `${book.title} — ${u.title}${retake ? ' (qayta topshirish)' : ''}`, unitNumbers: { [u.id]: u.n },
      ...(retake ? { retake: true, retakeWeek: retake.week, before: current } : {})
    }
  };
}

/**
 * A finished weekend resubmission (2026-12-12) on the student: its score
 * becomes the unit's result, higher or lower; the earlier ones stay as
 * history. Returns { retake, raised, kept, before }. It was
 * open when the test started, so a test finished just after Sunday midnight
 * still counts (homework.retakeWeek).
 */
export function applyRetake(student, homework, date = dayOf()) {
  const where = { book: homework.bookKey || null, firstBook: homework.firstBook || homework.bookKey || null };
  if (retakeUsed(student, { unit: homework.unit, ...where, week: homework.retakeWeek })) throw new Error('Bu unit shu hafta qayta topshirilgan');
  const before = currentUnitPercent(student, { unit: homework.unit, ...where });
  const raised = before === null || homework.percent > before;
  if (!student.vocabRetakes) student.vocabRetakes = [];
  student.vocabRetakes.push({ level: student.level, ...(where.book ? { book: where.book } : {}), unit: homework.unit, date, week: homework.retakeWeek, percent: homework.percent, before, raised });
  recordUnitResult(student, { unit: homework.unit, percent: homework.percent, date, via: 'online', ...where, words: Object.values(homework.wordsByUnit || {})[0] || null });
  return { retake: true, raised, kept: homework.percent, before };
}

/** Save a finished homework test on the course student (called by the quiz engine). */
export async function saveHomeworkResult(homework) {
  const student = await applyTestLevel(await CourseStudent.findById(homework.courseStudentId));
  if (!student || student.removedAt) throw new Error('O‘quvchi topilmadi');
  // The level may have changed while the test was running: results belong to the level it was taken for.
  if (student.level !== homework.level) throw new Error('Darajangiz o‘zgargan — testni qaytadan boshlang');
  const date = dayOf();
  const where = { book: homework.bookKey || null, firstBook: homework.firstBook || homework.bookKey || null };
  const words = homework.wordsByUnit || {};
  if (homework.kind === 'unit' && homework.retake) {
    const out = applyRetake(student, homework, date);
    await student.save();
    return out;
  }
  if (homework.kind === 'unit') {
    if (homework.pilot) {
      // Study plan: at most two attempts, and none once the unit is passed.
      const u = vocabUnits(student, [{ key: homework.bookKey, units: [{ n: homework.unit, id: '', title: '', words: 0 }] }])[0].units[0];
      if (u.passed || u.attempts.length >= 2) throw new Error('Bu unit allaqachon topshirilgan');
    } else if (currentUnitPercent(student, { unit: homework.unit, ...where, ...(homework.prevLevel ? { level: homework.prevLevel } : {}) }) !== null) {
      // Two tabs, or a test started before the rule: the first result stands.
      throw new Error('Bu unit allaqachon topshirilgan');
    }
    const only = Object.values(words)[0] || null;
    recordUnitResult(student, { unit: homework.unit, percent: homework.percent, date, via: 'online', ...where, words: only });
  } else {
    const perUnit = {};
    const wordsByUnit = {};
    for (const [unitId, p] of Object.entries(homework.perUnit || {})) {
      const n = homework.unitNumbers?.[unitId];
      if (n) { perUnit[n] = p; if (words[unitId]) wordsByUnit[n] = words[unitId]; }
    }
    recordGeneralTest(student, { date, perUnit, percent: homework.percent, via: 'online', ...where, wordsByUnit, onlyRaise: true });
  }
  await student.save();
  return true;
}

/**
 * NO LONGER CALLED (Jamshid, 2026-12-01): learning a word in Xatolarim does
 * not raise homework results any more. Kept for reference and its tests.
 */
export async function raiseHomeworkForLearntWord(userId, { packKey, word }) {
  const student = await linkedCourseStudent(userId);
  if (!student) return 0;
  const raised = raiseForLearntWord(student, { book: packKey, word });
  if (raised) {
    student.markModified('vocab');
    student.markModified('vocabTests');
    await student.save();
  }
  return raised;
}

export default { linkedCourseStudent, homeworkView, homeworkPlan, saveHomeworkResult, raiseHomeworkForLearntWord, bookStatus, retakeWindow, retakeUsed, unitRetake, applyRetake, GENERAL_EVERY_DAYS };
