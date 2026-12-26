import { VOCAB_PASS, PASS } from '../content/studyPlan.js';
import { progress, isTestProfile } from './StudyPlan.js';
import { setsFor, running, tashkentDay } from './HolidaySets.js';
import { MOCK_PASS_PCT, MOCK_MAX } from './LesleyMocks.js';

/**
 * Holiday homework, the student's side (2026-12-26): for each set the student follows, every item with whether it is
 * done, worked out from the same study-plan results as the rest of the site (services/StudyPlan.js progress()).
 *
 * Done means: a vocabulary unit submitted (each unit is submitted once); a grammar unit, passage, short video or
 * Lesley mock passed; an Eshit va yoz lesson finished; or marked "O'tdi" by the teacher. Tried but not passed yet
 * shows its best % and counts as not done, so the reminder still names it.
 */

const daysBetween = (a, b) => Math.round((Date.parse(`${b}T00:00:00Z`) - Date.parse(`${a}T00:00:00Z`)) / 864e5);

/** One item's state from the student's plan `p`: { known, done, pct, action }. `known` false = not in this student's plan. */
export function itemStatus(p, item) {
  const n = Number(item.key);
  const best = (x, pass) => (x.teacher ? Math.max(x.best ?? 0, pass) : x.best ?? null);
  switch (item.section) {
    case 'vocab': {
      const [book, unit] = String(item.key).split(':');
      // The group's own books, then the books of the levels below (they can be set for the holiday too).
      const u = [...(p?.vocab?.books || []), ...(p?.vocab?.previous || [])].find(b => b.key === book)?.units?.find(x => x.n === Number(unit));
      if (!u) return { known: false };
      const done = Boolean(u.teacher) || u.current !== null;
      return { known: true, done, pct: u.teacher ? Math.max(u.current ?? 0, VOCAB_PASS) : u.current, action: done ? null : { type: 'vocab-unit', book, unit: Number(unit) } };
    }
    case 'grammar': {
      const g = p?.grammar?.units?.find(x => x.n === n);
      if (!g) return { known: false };
      return { known: true, done: Boolean(g.passed || g.teacher), pct: best(g, PASS), action: { type: 'grammar', n } };
    }
    case 'reading': {
      const r = p?.reading?.stories?.find(x => x.n === n);
      if (!r) return { known: false };
      return { known: true, done: Boolean(r.passed || r.teacher), pct: best(r, PASS), action: { type: 'story', n } };
    }
    case 'video': {
      const v = p?.listening?.videos?.find(x => x.n === n);
      if (!v) return { known: false };
      return { known: true, done: Boolean(v.passed || v.teacher), pct: best(v, PASS), action: { type: 'video', n } };
    }
    case 'typing': {
      const t = p?.listening?.typing?.lessons?.find(x => x.n === n);
      if (!t) return { known: false };
      return { known: true, done: Boolean(t.done), pct: t.pct ?? null, action: { type: 'typing', level: p.listening.typing.level, n } };
    }
    case 'lesley': {
      const m = p?.speaking?.lesley?.list?.find(x => x.n === n);
      if (!m) return { known: false };
      const pct = m.best === null || m.best === undefined ? null : Math.round((m.best / (m.max || MOCK_MAX)) * 100);
      return { known: true, done: Boolean(m.passed || m.teacher), pct: m.teacher ? Math.max(pct ?? 0, MOCK_PASS_PCT) : pct, action: { type: 'speaking', part: 'lesley' } };
    }
    default: return { known: false };
  }
}

/** One set as the student sees it, with every item's state. */
export function setView(set, p, { now = Date.now() } = {}) {
  const today = tashkentDay(now);
  const items = (set.items || []).map(it => {
    const st = itemStatus(p, it);
    return { section: it.section, key: it.key, label: it.label, title: it.title || '', known: st.known, done: Boolean(st.done), pct: st.pct ?? null, action: st.known && !st.done ? st.action : null };
  }).filter(it => it.known);
  const done = items.filter(it => it.done).length;
  return {
    id: String(set._id), title: set.title || 'Ta’til vazifasi', level: set.level, from: set.from, deadline: set.deadline,
    daysLeft: Math.max(0, daysBetween(today, set.deadline)), over: today > set.deadline, running: running(set, today),
    live: Boolean(set.live), items, tasks: set.tasks || [], done, total: items.length
  };
}

/**
 * What the student sees of a set: only what is still to do (Jamshid, 2026-12-26: "students who already submitted the
 * homework should not see the done part they should only see the homework which they haven't done yet"). An item
 * done before the set was made, or since, leaves the list; `left` counts what remains, `total` and `done` stay for
 * the "everything is done" line.
 */
export function studentView(v) {
  const items = v.items.filter(it => !it.done);
  return { ...v, items, left: items.length };
}

/** Every set the student follows now, worked out from their plan (`plan`, else read here): only what is left to do. */
export async function holidayView(student, { userId = null, plan = null, now = Date.now(), sets = null } = {}) {
  const mine = await setsFor(student, { now, isTest: isTestProfile, sets });
  if (!mine.length) return [];
  const p = plan || await progress(student, { userId, now });
  return mine.map(s => studentView(setView(s, p, { now })));
}

export default { itemStatus, setView, studentView, holidayView };
