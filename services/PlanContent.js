import PlanContentModel from '../models/PlanContent.js';

/**
 * The teacher's changes to the plan's stories and videos (models/PlanContent.js),
 * kept in memory so storiesOf() / videosOf() stay quick and synchronous.
 * Loaded when the database connects, after every change in the Admin panel,
 * and once a minute (in case another server process made a change).
 */
let records = [];

/** Replace the in-memory records (tests use this instead of the database). */
export function setPlanContent(list = []) {
  records = list.map(r => ({ section: r.section, book: r.book, n: Number(r.n), added: Boolean(r.added), removed: Boolean(r.removed), data: r.data || null }));
}

export async function loadPlanContent() {
  setPlanContent(await PlanContentModel.find().lean());
  return records;
}

export function startPlanContentSync() {
  loadPlanContent().catch(error => console.error('Plan content: load failed:', error.message));
  const timer = setInterval(() => loadPlanContent().catch(() => {}), 60_000);
  timer.unref?.();
}

/** The records of one book (copies). */
export const contentRecords = (section, book) => records.filter(r => r.section === section && r.book === book).map(r => ({ ...r }));

/**
 * The book's items as the plan uses them: the written ones, then the ones
 * added in the Admin panel, without the removed ones. When anything changed,
 * the weeks follow the new order (3 a week), so a removed item leaves no gap.
 */
export function mergeContent(section, book, base = []) {
  const mine = records.filter(r => r.section === section && r.book === book);
  if (!mine.length) return base;
  const removed = new Set(mine.filter(r => r.removed).map(r => r.n));
  const added = mine.filter(r => r.added && r.data).sort((a, b) => a.n - b.n).map(r => ({ ...r.data, n: r.n, added: true }));
  return [...base, ...added]
    .filter(x => !removed.has(x.n))
    .map((x, i) => ({ ...x, week: Math.floor(i / 3) + 1 }));
}

/** The number for a new item: never one used before (results are stored by number). */
export function nextNumber(section, book, base = []) {
  const used = [...base.map(x => x.n), ...records.filter(r => r.section === section && r.book === book).map(r => r.n)];
  return (used.length ? Math.max(...used) : 0) + 1;
}

export default { setPlanContent, loadPlanContent, startPlanContentSync, contentRecords, mergeContent, nextNumber };
