import mongoose from 'mongoose';
import HolidayHomework from '../models/HolidayHomework.js';
import CourseStudent from '../models/CourseStudent.js';
import User from '../models/User.js';
import { PushSubscription } from '../models/PushSubscription.js';
import { notify } from './Push.js';
import { applyTestLevel, isTestProfile, mapLimit } from './StudyPlan.js';
import { holidayView } from './HolidayHomework.js';
import { running, tashkentDay } from './HolidaySets.js';

/**
 * Holiday homework reminders on the students' phones (Jamshid, 2026-12-26: "undone homework should go to those
 * students as reminder to their phone that you haven't done this and that homework, do it. Your CEFR certificate
 * is waiting for you … both reminder and motivational text").
 *
 * When (Tashkent time; chosen so nobody is woken up or messaged late at night):
 *   - every day of the set at 18:00;
 *   - the day before the deadline and the deadline day also at 10:00;
 *   - nothing from 21:00 to 10:00 — a round missed while the server was away goes out later the same day, before 21:00.
 * Who: the set's group (only the teacher's test profile until the set is live), each student with a phone that
 * said yes to notifications, reminders on in Profil → Bildirishnomalar, and something in the set not done yet.
 * Each round is written into the set before it goes (sentSlots), so a restart never sends it twice.
 */

export const REMIND_HOURS = { daily: [18], lastDays: [10, 18] };
export const QUIET_FROM = 21;
export const LAST_DAYS = 1;   // the deadline day and the day before it get two rounds

const hourOf = (now = Date.now()) => Number(new Date(now + 5 * 3600_000).toISOString().slice(11, 13));
const daysBetween = (a, b) => Math.round((Date.parse(`${b}T00:00:00Z`) - Date.parse(`${a}T00:00:00Z`)) / 864e5);
const MONTHS = ['yanvar', 'fevral', 'mart', 'aprel', 'may', 'iyun', 'iyul', 'avgust', 'sentabr', 'oktabr', 'noyabr', 'dekabr'];
export const dateUz = d => `${Number(d.slice(8, 10))}-${MONTHS[Number(d.slice(5, 7)) - 1]}`;

/** The round due now for a set ("2026-12-27@18"), or null: not running, reminders off, quiet hours or already sent. */
export function slotFor(set, now = Date.now()) {
  const today = tashkentDay(now);
  if (!set?.remind || !running(set, today)) return null;
  const h = hourOf(now);
  if (h >= QUIET_FROM) return null;
  const hours = daysBetween(today, set.deadline) <= LAST_DAYS ? REMIND_HOURS.lastDays : REMIND_HOURS.daily;
  const due = hours.filter(x => x <= h);
  if (!due.length) return null;
  const slot = `${today}@${due[due.length - 1]}`;
  return (set.sentSlots || []).includes(slot) ? null : slot;
}

// ------------------------------------------------------------ the words

/** Motivating first lines (the notification's title), one picked per student and day so they change. */
export const MOTIVATION = [
  'CEFR sertifikatingiz sizni kutmoqda! 🎓',
  'Bugun 20 daqiqa — ertaga katta natija 💪',
  'Har bir vazifa sizni maqsadingizga yaqinlashtiradi 🚀',
  'Ta’til — dam olish, lekin ingliz tili kutib turmaydi 😉',
  'Siz buni uddalaysiz! Hoziroq boshlang ✨',
  'Kichik qadamlar katta natija beradi 📈',
  'Keyingi daraja sari yo‘l bugun davom etadi 🏁',
  'Ustozingiz natijangizni ko‘rishni kutmoqda 👨‍🏫',
  'Bilim — o‘zingizga eng yaxshi sovg‘a 🎁',
  'Ingliz tili — kelajagingiz kaliti 🔑'
];
export const LAST_DAY = [
  'Bugun oxirgi kun! ⏰ Sertifikat sari bir qadam',
  'Muddat bugun tugaydi — ulgurib qoling! ⏰'
];
export const DONE = 'Barakalla! Ta’til vazifasi to‘liq bajarildi 🎉';

/** A whole number from a string, so each student gets their own line on a day. */
const hash = s => [...String(s)].reduce((h, c) => (h * 31 + c.charCodeAt(0)) >>> 0, 7);

/** The notification for `undone` items of `set`: { title, body, url, kind }. */
export function reminderText(set, undone, { now = Date.now(), seed = '' } = {}) {
  const today = tashkentDay(now);
  const left = Math.max(0, daysBetween(today, set.deadline));
  const pick = list => list[(hash(seed) + daysBetween('2026-01-01', today)) % list.length];
  const title = left === 0 ? pick(LAST_DAY) : pick(MOTIVATION);
  const names = undone.slice(0, 2).map(x => x.label).join(', ');
  const more = undone.length > 2 ? ` va yana ${undone.length - 2} ta` : '';
  const when = left === 0 ? 'Muddat bugun tugaydi.' : `Muddat: ${dateUz(set.deadline)} (${left} kun qoldi).`;
  return { title, body: `Bajarilmagan vazifa: ${names}${more}. ${when}`, url: '/?open=holiday', kind: 'holiday' };
}

// ------------------------------------------------------------ who gets it

/**
 * The course students of a set, with the level the site shows them (the test profile may be looking at another
 * level): the group's, or only the teacher's test profile while the set is not live.
 */
export async function studentsOf(set) {
  const list = await CourseStudent.find({ removedAt: null, active: true, accountEmail: { $nin: [null, ''] }, $or: [{ level: set.level }, { testLevel: set.level }] })
    .select('-photo.data');
  const out = [];
  for (const s of list) {
    const test = await isTestProfile(s);
    if (!set.live && !test) continue;
    if (s.level !== set.level && !test) continue;   // another group's student with an old testLevel
    const shown = test ? await applyTestLevel(s) : s;
    if (shown.level === set.level) out.push(shown);
  }
  return out;
}

/** Reminders are on unless the student turned them off in Profil → Bildirishnomalar. */
export const remindersOn = user => user?.preferences?.homeworkReminders !== false;

/**
 * One round of a set: tell each student what is not done yet. Returns what happened, for the log and the
 * teacher's "Send now". `onlyTest`: just the teacher's test profile; `force`: also those who have done it all
 * (they get the "Barakalla" line) and whatever their switch says — for the teacher's own check.
 */
export async function remindSet(set, { now = Date.now(), onlyTest = false, force = false } = {}) {
  const out = { students: 0, sent: 0, noPhone: 0, off: 0, allDone: 0, results: [] };
  let students = await studentsOf(set);
  if (onlyTest) students = (await Promise.all(students.map(async s => ((await isTestProfile(s)) ? s : null)))).filter(Boolean);
  out.students = students.length;
  if (!students.length) return out;
  const users = await User.find({ email: { $in: students.map(s => s.accountEmail) } }).select('email preferences').lean();
  const byEmail = new Map(users.map(u => [String(u.email).toLowerCase(), u]));
  const withPhone = new Set((await PushSubscription.distinct('user', { user: { $in: users.map(u => u._id) } })).map(String));
  await mapLimit(students, 3, async s => {
    const u = byEmail.get(String(s.accountEmail).toLowerCase());
    if (!u) return;
    if (!withPhone.has(String(u._id))) { out.noPhone += 1; return; }
    if (!remindersOn(u) && !force) { out.off += 1; return; }
    const view = (await holidayView(s, { userId: u._id, now, sets: [set] }))[0];
    if (!view) return;
    const undone = view.items.filter(x => !x.done);
    if (!undone.length) {
      out.allDone += 1;
      if (!force) return;
    }
    const note = undone.length ? reminderText(set, undone, { now, seed: String(u._id) }) : { title: DONE, body: `${view.title}: ${view.total} / ${view.total}`, url: '/?open=holiday', kind: 'holiday' };
    const r = await notify(u._id, note);
    if (r.some(x => x.ok)) out.sent += 1;
    out.results.push({ name: s.name, title: note.title, body: note.body, phones: r.length, ok: r.filter(x => x.ok).length, errors: r.filter(x => !x.ok).map(x => x.error).filter(Boolean).slice(0, 2) });
  });
  return out;
}

/** Every set with a round due now: take the round (so no other start sends it), then send it. */
export async function remindDue(now = Date.now()) {
  if (mongoose.connection.readyState !== 1) return [];
  const today = tashkentDay(now);
  const sets = await HolidayHomework.find({ removedAt: null, remind: true, from: { $lte: today }, deadline: { $gte: today } }).lean();
  const done = [];
  for (const set of sets) {
    const slot = slotFor(set, now);
    if (!slot) continue;
    const taken = await HolidayHomework.findOneAndUpdate({ _id: set._id, sentSlots: { $ne: slot } }, { $push: { sentSlots: slot } }, { new: true }).lean();
    if (!taken) continue;
    const r = await remindSet(taken, { now }).catch(error => ({ error: error.message }));
    console.log(`Holiday homework reminders ${slot} (${set.level} "${set.title}"): ${r.error ? `failed: ${r.error}` : `${r.sent} sent of ${r.students} students (${r.allDone} all done, ${r.noPhone} without a phone, ${r.off} turned off)`}`);
    done.push({ id: String(set._id), slot, ...r });
  }
  return done;
}

/** Every 10 minutes (a round goes at most once). */
export function startHolidayReminders() {
  const tick = () => remindDue().catch(error => console.error('Holiday homework reminders failed:', error.message));
  setTimeout(tick, 2 * 60 * 1000).unref?.();
  const t = setInterval(tick, 10 * 60 * 1000);
  t.unref?.();
  return t;
}

export default { slotFor, reminderText, remindSet, remindDue, startHolidayReminders, studentsOf, remindersOn, MOTIVATION, LAST_DAY, DONE };
