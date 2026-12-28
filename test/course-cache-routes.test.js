/**
 * The course panel's answers from memory (2026-12-23), over HTTP with the database's collections stubbed:
 * every kind of write is announced, and an attendance save reads only the students it marked.
 */
import test from 'node:test';
import assert from 'node:assert/strict';
import express from 'express';
import mongoose from 'mongoose';

const { default: CourseStudent } = await import('../models/CourseStudent.js');
const { onCourseChange } = await import('../services/CourseChanges.js');

const oid = n => new mongoose.Types.ObjectId(String(n).padStart(24, '0'));
const store = new Map();
const base = (n, name, extra = {}) => ({ _id: oid(n), name, level: 'A1', active: true, removedAt: null, parentCode: `10000${n}`, loginCode: `20000${n}`, familyId: oid(n),
  attendance: [], results: [], payments: [], periods: [{ from: '2026-09', to: null, level: 'A1', fee: null }], createdAt: new Date('2026-09-01'), updatedAt: new Date('2026-12-01'), ...extra });
const reads = [];
const cursor = list => ({ toArray: async () => list, close: async () => {} });
const matches = (d, f) => (!f._id || (f._id.$in ? f._id.$in.some(x => String(x) === String(d._id)) : String(f._id) === String(d._id))) && (f.removedAt === undefined || (f.removedAt === null ? !d.removedAt : Boolean(d.removedAt)));

// every other collection is empty
const proto = Object.getPrototypeOf(CourseStudent.collection);
for (const [name, fn] of Object.entries({
  find: () => cursor([]), findOne: async () => null, aggregate: () => cursor([]), distinct: async () => [], countDocuments: async () => 0,
  updateOne: async () => ({ acknowledged: true, matchedCount: 1, modifiedCount: 1 }), updateMany: async () => ({ acknowledged: true, matchedCount: 1, modifiedCount: 1 })
})) proto[name] = fn;
Object.assign(CourseStudent.collection, {
  find: (f, o) => { reads.push(f._id?.$in ? f._id.$in.map(x => Number(String(x))) : 'all'); return cursor(structuredCloneish([...store.values()].filter(d => matches(d, f)))); },
  findOne: async f => structuredCloneish([...store.values()].filter(d => matches(d, f)))[0] || null,
  countDocuments: async () => 0,
  distinct: async () => [oid(1), oid(2)],
  updateOne: async (f, u) => { const d = store.get(String(f._id)); if (d) { Object.assign(d, u.$set || {}); for (const [k, v] of Object.entries(u.$push || {})) d[k] = [...d[k], ...(v.$each || [v])]; } return { acknowledged: true, matchedCount: 1, modifiedCount: 1 }; }
});
function structuredCloneish(list) { return list.map(d => ({ ...d, attendance: d.attendance.map(a => ({ ...a })), periods: d.periods.map(p => ({ ...p })) })); }
[base(1, 'Zara'), base(2, 'Ali'), base(3, 'Bek')].forEach(d => store.set(String(d._id), d));

const { default: router } = await import('../routes/courseStudents.js');
const app = express();
app.use(express.json());
app.use((req, res, next) => { req.user = { id: String(oid(9)), role: 'admin' }; next(); });
app.use('/cs', router);
app.use((err, req, res, next) => res.status(err.statusCode || 500).json({ error: err.message, stack: err.stack }));
const server = await new Promise(r => { const s = app.listen(0, () => r(s)); });
const url = p => `http://127.0.0.1:${server.address().port}/cs${p}`;
test.after(() => { server.close(); setTimeout(() => process.exit(), 50).unref(); });

test('every kind of write says which students it changed', async () => {
  const seen = []; const off = onCourseChange(ids => seen.push(ids));
  await CourseStudent.updateOne({ _id: oid(1) }, { $set: { testLevel: '' } });
  await CourseStudent.updateMany({ parentCode: '1' }, { $set: { lastParentVisit: new Date() } });
  await CourseStudent.updateMany({ _id: { $in: [oid(3)] } }, { $set: { codeVersion: 2 } });
  const s = await CourseStudent.findById(oid(2)).select('attendance');
  s.attendance.push({ date: '2026-12-01', status: 'late' });
  await s.save();
  off();
  assert.deepEqual(seen, [[String(oid(1))], [String(oid(1)), String(oid(2))], [String(oid(3))], [String(oid(2))]]);
});

test('the list opens from memory; an attendance save reads only the marked students and shows at once', async () => {
  const first = await (await fetch(url('/'))).json();
  assert.deepEqual(first.data?.students.map(s => s.name), ['Ali', 'Bek', 'Zara'], JSON.stringify(first).slice(0, 600));
  reads.length = 0;
  await (await fetch(url('/'))).json();
  assert.deepEqual(reads, [], 'nothing changed: nothing read');
  const day = new Date().toISOString().slice(0, 10);
  const saved = await (await fetch(url('/attendance'), { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ date: day, level: 'A1', marks: { [String(oid(1))]: 'late' } }) })).json();
  assert.equal(saved.data?.students.find(s => s.name === 'Zara').marks[day], 'late', JSON.stringify(saved).slice(0, 600));
  assert.deepEqual(reads, [[1], [1]], 'the route reads the marked student, then the list reads them again');
});

test('free students (2026-12-28): mark as free, then make paying again; the free months before stay free', async () => {
  const post = body => fetch(url(`/${oid(2)}/free`), { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(body) });
  const ali = r => r.data.students.find(s => s.name === 'Ali');
  const month = new Date(Date.now() + 5 * 3600e3).toISOString().slice(0, 7);
  const [y, m] = month.split('-').map(Number);
  const next = new Date(Date.UTC(y, m, 1)).toISOString().slice(0, 7);

  let r = await (await post({ free: true })).json();
  assert.equal(ali(r).free, true, JSON.stringify(r).slice(0, 400));
  assert.equal(ali(r).payment.status, 'free');
  assert.deepEqual(ali(r).freePeriods, [{ from: month, to: null }]);
  assert.equal(r.data.students.find(s => s.name === 'Bek').free, false, 'only the marked student');

  r = await (await post({ free: false, from: next })).json();
  assert.equal(ali(r).free, true, 'pays from next month: still free this month');
  assert.deepEqual(ali(r).freePeriods, [{ from: month, to: month }]);

  r = await (await post({ free: false })).json();
  assert.equal(ali(r).free, false);
  assert.notEqual(ali(r).payment.status, 'free');
  assert.deepEqual(ali(r).freePeriods, []);

  const bad = await post({ free: 'yes' });
  assert.equal(bad.status, 400);
  const far = await post({ free: true, from: '2099-01' });
  assert.equal(far.status, 400);
});
