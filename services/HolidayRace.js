import mongoose from 'mongoose';
import HolidayHomework from '../models/HolidayHomework.js';
import User from '../models/User.js';
import { progress, isTestProfile, mapLimit } from './StudyPlan.js';
import { itemStatus } from './HolidayHomework.js';
import { studentsOf } from './HolidayReminders.js';
import { running, tashkentDay } from './HolidaySets.js';

/**
 * The holiday homework race (Jamshid, 2026-12-26: "create a race like animated short video everyday to make them do
 * their homework. So you create animal character for each student and they compete each other to finish the homework
 * first. so each homework part should be counted differently. but there should be overal progress as well. we make
 * the illustrative image everyday to urge them their homework"; sample approved the same day with "lets create").
 *
 * One race per holiday set: every student of the group gets an animal (kept on the set, so it never changes), and
 * runs as far as the share of the set's website homework they have done. Each part (vocabulary, grammar, passages,
 * short videos, Eshit va yoz, Lesley) is counted on its own; the overall line is everything together. "+N bugun" is
 * what was done since yesterday's row (one row of counts is kept per day). Names: the student's nickname, else the
 * first name (with an initial when two share it) — never the full name.
 *
 * Drawn in the browser (public/race.js) as a picture and a short video; the teacher downloads them in the admin panel,
 * and the students see it on their Ta'til vazifasi screen once he turns the race on for them (raceLive).
 */

/** The parts, in the order they show. */
export const RACE_PARTS = [
  { key: 'vocab', name: 'Lugʻat', icon: '📘', color: '#5cc8ff' },
  { key: 'grammar', name: 'Grammatika', icon: '✏️', color: '#ff8fb1' },
  { key: 'reading', name: 'Oʻqish', icon: '📖', color: '#c59bff' },
  { key: 'video', name: 'Video', icon: '🎬', color: '#6fe3d2' },
  { key: 'typing', name: 'Eshit va yoz', icon: '🎧', color: '#9be15d' },
  { key: 'lesley', name: 'Speaking', icon: '🎤', color: '#ffb547' }
];

/** The animals, handed out in this order (faces first: they read best on the track). */
export const ANIMALS = [
  '🦊', '🐯', '🐰', '🦁', '🐼', '🐵', '🐨', '🐸', '🐻', '🐱', '🐶', '🐷', '🐮', '🐔', '🐧', '🦉', '🐹', '🐭', '🐺', '🦄',
  '🐲', '🐙', '🦝', '🦓', '🦒', '🐘', '🦛', '🐢', '🐬', '🦋', '🐝', '🐞', '🦜', '🦩', '🐳', '🦔', '🦦', '🦥', '🐿️', '🦘'
];

const MONTHS = ['yanvar', 'fevral', 'mart', 'aprel', 'may', 'iyun', 'iyul', 'avgust', 'sentabr', 'oktabr', 'noyabr', 'dekabr'];
const dateUz = d => `${Number(d.slice(8, 10))}-${MONTHS[Number(d.slice(5, 7)) - 1]}`;
const daysBetween = (a, b) => Math.round((Date.parse(`${b}T00:00:00Z`) - Date.parse(`${a}T00:00:00Z`)) / 864e5);
const KEEP_DAYS = 45;

/** Every student keeps their animal; new students get the first one nobody has (then they repeat). */
export function assignAnimals(racers, ids) {
  const have = new Map();
  for (const r of racers || []) if (r?.student && r.animal && !have.has(r.student)) have.set(r.student, r.animal);
  const used = new Set(have.values());
  const added = [];
  for (const id of ids) {
    if (have.has(id)) continue;
    const free = ANIMALS.find(a => !used.has(a)) || ANIMALS[(have.size + added.length) % ANIMALS.length];
    used.add(free);
    have.set(id, free);
    added.push({ student: id, animal: free });
  }
  return { animals: have, added };
}

/** Short names for the race: nickname, else first name; "Aziz R." when two would read the same. */
export function raceNames(people) {
  const first = p => {
    const nick = String(p.nickname || '').trim();
    if (nick) return nick.slice(0, 16);
    const w = String(p.name || '').trim().split(/\s+/).filter(Boolean);
    return (w[0] || 'Oʻquvchi').slice(0, 16);
  };
  const base = people.map(first);
  const count = new Map();
  base.forEach(n => count.set(n.toLowerCase(), (count.get(n.toLowerCase()) || 0) + 1));
  const out = people.map((p, i) => {
    if (count.get(base[i].toLowerCase()) === 1 || p.nickname) return base[i];
    const second = String(p.name || '').trim().split(/\s+/)[1];
    return second ? `${base[i]} ${second[0].toUpperCase()}.` : base[i];
  });
  const seen = new Map();
  return out.map(n => {
    const k = n.toLowerCase();
    seen.set(k, (seen.get(k) || 0) + 1);
    return seen.get(k) > 1 ? `${n} ${seen.get(k)}` : n;
  });
}

/**
 * The race from each racer's done items. `rows`: [{ id, name, animal, done: { section: count } }] — `name` already
 * short. `baseline`: yesterday's { id: doneCount } (null = no row yet, so no "+N"). Ties share the place.
 */
export function buildRace(set, rows, { today, baseline = null, me = null, withIds = false } = {}) {
  const totals = {};
  for (const it of set.items || []) totals[it.section] = (totals[it.section] || 0) + 1;
  const parts = RACE_PARTS.filter(p => totals[p.key]).map(p => ({ ...p, total: totals[p.key] }));
  const total = parts.reduce((a, p) => a + p.total, 0);
  const racers = rows.map(r => {
    const counts = parts.map(p => Math.min(p.total, r.done?.[p.key] || 0));
    const done = counts.reduce((a, b) => a + b, 0);
    const before = baseline && Object.prototype.hasOwnProperty.call(baseline, r.id) ? Number(baseline[r.id]) || 0 : null;
    return {
      ...(withIds ? { id: r.id } : {}), name: r.name, animal: r.animal, parts: counts, done, total,
      pct: total ? Math.round((done / total) * 100) : 0, today: before === null ? null : Math.max(0, done - before),
      ...(me && r.id === me ? { me: true } : {})
    };
  }).sort((a, b) => b.done - a.done || (b.today ?? 0) - (a.today ?? 0) || a.name.localeCompare(b.name));
  let place = 0;
  racers.forEach((r, i) => { if (i === 0 || r.done !== racers[i - 1].done) place = i + 1; r.place = place; });
  const champs = parts.map((p, j) => {
    const best = Math.max(0, ...racers.map(r => r.parts[j]));
    const who = best ? racers.filter(r => r.parts[j] === best) : [];
    return { key: p.key, name: p.name, icon: p.icon, best, total: p.total, names: who.slice(0, 3).map(r => r.name), animals: who.slice(0, 3).map(r => r.animal), more: Math.max(0, who.length - 3) };
  });
  const day = today || tashkentDay();
  return {
    id: String(set._id), title: set.title || 'Ta’til vazifasi', level: set.level, from: set.from, deadline: set.deadline,
    today: day, date: dateUz(day), dayNo: Math.max(1, daysBetween(set.from, day) + 1), daysLeft: Math.max(0, daysBetween(day, set.deadline)),
    over: day > set.deadline, parts: parts.map(({ key, name, icon, color, total: t }) => ({ key, name, icon, color, total: t })),
    total, racers, champs, finished: racers.filter(r => total && r.done === total).length, live: Boolean(set.raceLive)
  };
}

/** Yesterday's (or the last earlier day's) counts, or null. */
export function baselineOf(raceDays, today) {
  const earlier = (raceDays || []).filter(d => d?.day && d.day < today).sort((a, b) => (a.day < b.day ? 1 : -1));
  return earlier[0]?.counts || null;
}

/** The done count per part of one student's plan `p` (items the student's plan doesn't have count as not done). */
export function doneByPart(set, p) {
  const out = {};
  for (const it of set.items || []) {
    const st = itemStatus(p, it);
    if (st.known && st.done) out[it.section] = (out[it.section] || 0) + 1;
  }
  return out;
}

// ------------------------------------------------------------ worked out from the database

// Working out a race reads every student's plan (half a minute for a big group), so nobody waits for it: the last
// race worked out is kept (in memory and on the set) and served at once; a fresh one is worked out in the background
// when it is older than STALE_MS, every RACE_TICK_MS for running sets, and at 23:00 for "+N bugun".
const cache = new Map();   // set id → { at, set, rows, baseline, today }
const computing = new Map();   // set id → promise
const STALE_MS = 10 * 60_000;
const RACE_TICK_MS = 15 * 60_000;
/** Mark races to be worked out again (they still show until the new one is ready). */
export const forgetRaces = id => { for (const [k, v] of cache) if (!id || k === String(id)) v.at = 0; };

/**
 * Work the race of a set out now: the group's students (the teacher's test profile only when nobody else is there),
 * their counts, new animals and today's row of counts, all written into the set.
 */
async function computeRace(setId, { now = Date.now() } = {}) {
  const set = await HolidayHomework.findOne({ _id: setId, removedAt: null }).lean();
  if (!set) { cache.delete(String(setId)); return null; }
  const today = tashkentDay(now);
  const all = await studentsOf({ ...set, live: true });
  const tests = await Promise.all(all.map(s => isTestProfile(s)));
  let students = all.filter((s, i) => !tests[i]);
  if (!students.length) students = all;
  const users = await User.find({ email: { $in: students.map(s => s.accountEmail) } }).select('email nickname').lean();
  const byEmail = new Map(users.map(u => [String(u.email).toLowerCase(), u]));
  const ids = students.map(s => String(s._id));
  const { animals, added } = assignAnimals(set.racers, ids);
  if (added.length) await HolidayHomework.updateOne({ _id: set._id }, { $push: { racers: { $each: added } } });
  const names = raceNames(students.map(s => ({ name: s.name, nickname: byEmail.get(String(s.accountEmail).toLowerCase())?.nickname || '' })));
  const rows = await mapLimit(students, 4, async (s, i) => {
    const u = byEmail.get(String(s.accountEmail).toLowerCase());
    const p = await progress(s, { userId: u?._id || null, now }).catch(() => null);
    return { id: ids[i], name: names[i], animal: animals.get(ids[i]), done: p ? doneByPart(set, p) : {} };
  });
  // Today's row of counts (the day's last look stays; the 23:00 look marks it final).
  const counts = Object.fromEntries(rows.map(r => [r.id, Object.values(r.done).reduce((a, b) => a + b, 0)]));
  const final = Number(new Date(now + 5 * 3600_000).toISOString().slice(11, 13)) >= 23;
  const baseline = baselineOf(set.raceDays, today);
  const snap = { at: new Date(), today, rows, baseline };
  const write = { $set: { raceSnap: snap } };
  if (running(set, today) || today === set.deadline) {
    await HolidayHomework.updateOne({ _id: set._id }, { $pull: { raceDays: { day: today } } });
    write.$push = { raceDays: { $each: [{ day: today, counts, final }], $slice: -KEEP_DAYS } };
  }
  await HolidayHomework.updateOne({ _id: set._id }, write);
  const out = { at: Date.now(), set, rows, baseline, today };
  cache.set(String(setId), out);
  return out;
}

function refresh(setId, opts) {
  const key = String(setId);
  if (!computing.has(key)) {
    const p = computeRace(setId, opts).catch(error => { console.warn('Holiday race failed:', error.message); return cache.get(key) || null; })
      .finally(() => computing.delete(key));
    computing.set(key, p);
  }
  return computing.get(key);
}

/**
 * The race of a set: the one in memory, else the one kept on the set, served at once; worked out again in the
 * background when old. `wait`: with nothing kept yet, wait for it. `fresh`: work it out now and wait.
 */
async function raceRows(setId, { now = Date.now(), fresh = false, wait = false } = {}) {
  const key = String(setId);
  if (fresh) return refresh(setId, { now });
  let hit = cache.get(key);
  if (!hit) {
    const kept = await HolidayHomework.findOne({ _id: setId, removedAt: null }).select('-raceDays').lean();
    if (!kept) return null;
    if (kept.raceSnap?.rows) {
      hit = { at: new Date(kept.raceSnap.at).getTime() || 0, set: kept, rows: kept.raceSnap.rows, baseline: kept.raceSnap.baseline || null, today: kept.raceSnap.today };
      cache.set(key, hit);
    }
  }
  if (!hit) { const p = refresh(setId, { now }); return wait ? p : null; }
  if (Date.now() - hit.at > STALE_MS || hit.today !== tashkentDay(now)) refresh(setId, { now });
  return hit;
}

/** The race for the teacher (with student ids, to change an animal). */
export async function raceForAdmin(setId, { now = Date.now(), fresh = false } = {}) {
  const r = await raceRows(setId, { now, fresh, wait: true });
  if (!r) return null;
  return buildRace(r.set, r.rows, { today: r.today, baseline: r.baseline, withIds: true });
}

/**
 * The races a student sees: sets of their group whose race is on (always, for the teacher's test profile). Never
 * waits for a race to be worked out: a set with none kept yet is left out (`pending` lists them).
 */
export async function racesForStudent(student, sets, { now = Date.now() } = {}) {
  if (!sets?.length) return { races: [], pending: 0 };
  const test = await isTestProfile(student);
  const races = [];
  let pending = 0;
  for (const s of sets) {
    if (!s.raceLive && !test) continue;
    if (!(s.items || []).length) continue;
    const r = await raceRows(s._id, { now });
    if (!r) { pending += 1; continue; }
    races.push(buildRace({ ...r.set, ...s }, r.rows, { today: r.today, baseline: r.baseline, me: String(student._id) }));
  }
  return { races, pending };
}

/** The teacher picks another animal for a student: if another racer has it, they swap. */
export async function setAnimal(setId, studentId, animal) {
  if (!ANIMALS.includes(animal)) throw new Error('Unknown animal');
  const set = await HolidayHomework.findById(setId).select('racers').lean();
  if (!set) throw new Error('Not found');
  const list = (set.racers || []).map(r => ({ student: r.student, animal: r.animal }));
  const mine = list.find(r => r.student === String(studentId));
  const other = list.find(r => r.animal === animal && r.student !== String(studentId));
  if (other) other.animal = mine?.animal || ANIMALS.find(a => !list.some(r => r.animal === a)) || other.animal;
  if (mine) mine.animal = animal; else list.push({ student: String(studentId), animal });
  const byId = new Map(list.map(r => [r.student, r.animal]));
  // The race kept so far shows the new animals at once.
  const hit = cache.get(String(setId));
  const rows = hit?.rows.map(r => ({ ...r, animal: byId.get(r.id) || r.animal }));
  if (hit) hit.rows = rows;
  await HolidayHomework.updateOne({ _id: set._id }, { $set: { racers: list, ...(rows ? { 'raceSnap.rows': rows } : {}) } });
}

/**
 * Every RACE_TICK_MS: each running set's race is worked out again in the background (so students always get one
 * at once), and at 23:00 Tashkent the day's counts are marked final, so tomorrow's "+N bugun" starts from them.
 */
export async function raceDayEnd(now = Date.now()) {
  if (mongoose.connection.readyState !== 1) return 0;
  const late = Number(new Date(now + 5 * 3600_000).toISOString().slice(11, 13)) >= 23;
  const today = tashkentDay(now);
  const sets = await HolidayHomework.find({ removedAt: null, from: { $lte: today }, deadline: { $gte: today } }).select('raceDays raceSnap.at items').lean();
  let n = 0;
  for (const s of sets) {
    if (!(s.items || []).length) continue;
    const finalDone = (s.raceDays || []).some(d => d.day === today && d.final);
    if (late && finalDone) continue;
    const age = Date.now() - (cache.get(String(s._id))?.at || new Date(s.raceSnap?.at || 0).getTime());
    if (!late && age < RACE_TICK_MS - 60_000) continue;
    await refresh(s._id, { now });
    n += 1;
  }
  return n;
}

export function startRaceDays() {
  const tick = () => raceDayEnd().catch(error => console.error('Holiday race refresh failed:', error.message));
  setTimeout(tick, 3 * 60 * 1000).unref?.();
  const t = setInterval(tick, 5 * 60 * 1000);
  t.unref?.();
  return t;
}

export default { RACE_PARTS, ANIMALS, assignAnimals, raceNames, buildRace, baselineOf, doneByPart, raceForAdmin, racesForStudent, setAnimal, raceDayEnd, startRaceDays, forgetRaces };
