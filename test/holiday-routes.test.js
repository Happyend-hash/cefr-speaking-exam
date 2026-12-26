/**
 * Holiday homework in the Admin panel (2026-12-26), over HTTP with the database's collections stubbed: a set is
 * checked and saved with the items' names, turned on for every student, and deleted.
 */
import test from 'node:test';
import assert from 'node:assert/strict';
import express from 'express';
import mongoose from 'mongoose';

const { default: HolidayHomework } = await import('../models/HolidayHomework.js');

const cursor = list => ({ toArray: async () => list, close: async () => {} });
const proto = Object.getPrototypeOf(HolidayHomework.collection);
for (const [name, fn] of Object.entries({
  find: () => cursor([]), findOne: async () => null, aggregate: () => cursor([]), distinct: async () => [], countDocuments: async () => 0,
  updateOne: async () => ({ acknowledged: true, matchedCount: 1, modifiedCount: 1 }), updateMany: async () => ({ acknowledged: true, matchedCount: 1, modifiedCount: 1 }),
  findOneAndUpdate: async () => null
})) proto[name] = fn;

const store = new Map();
const same = (a, b) => String(a) === String(b);
const fits = (d, f) => (!f._id || same(d._id, f._id)) && (!f.level || d.level === f.level) && (f.removedAt === undefined || (f.removedAt === null ? !d.removedAt : Boolean(d.removedAt)));
Object.assign(HolidayHomework.collection, {
  find: f => cursor([...store.values()].filter(d => fits(d, f)).map(d => ({ ...d }))),
  findOne: async f => { const d = [...store.values()].find(x => fits(x, f)); return d ? { ...d } : null; },
  insertOne: async doc => { store.set(String(doc._id), { ...doc }); return { acknowledged: true, insertedId: doc._id }; },
  updateOne: async (f, u) => { const d = store.get(String(f._id)); if (d) Object.assign(d, u.$set || {}); return { acknowledged: true, matchedCount: d ? 1 : 0, modifiedCount: 1 }; }
});

const { default: router } = await import('../routes/studyPlanAdmin.js');
const app = express();
app.use(express.json());
app.use((req, res, next) => { req.user = { id: String(new mongoose.Types.ObjectId()), role: 'admin', email: 'teacher@example.com' }; next(); });
app.use('/sp', router);
app.use((err, req, res, next) => res.status(err.statusCode || 500).json({ message: err.message }));
const server = await new Promise(r => { const s = app.listen(0, () => r(s)); });
const call = async (path, method = 'GET', body) => {
  const res = await fetch(`http://127.0.0.1:${server.address().port}/sp${path}`, { method, headers: body ? { 'Content-Type': 'application/json' } : {}, body: body ? JSON.stringify(body) : undefined });
  return { status: res.status, body: await res.json() };
};
test.after(() => { server.close(); setTimeout(() => process.exit(), 50).unref(); });

const day = n => new Date(Date.now() + 5 * 3600_000 + n * 864e5).toISOString().slice(0, 10);

test('the list has the group’s items to pick from', async () => {
  const r = await call('/holiday?level=A2');
  assert.equal(r.status, 200);
  const vocab = r.body.data.catalog.find(s => s.key === 'vocab');
  assert.ok(vocab.groups[0].items.length > 0);
  assert.match(vocab.groups[0].items[0].name, / · Unit 1$/);
  assert.deepEqual(r.body.data.sets, []);
  assert.deepEqual(r.body.data.rules.daily, [18]);
  // The levels below: A1's books show for A2 (2026-12-26), none below A1.
  assert.ok(vocab.groups.some(g => / \(A1\)$/.test(g.title)), 'A1 books for an A2 group');
  const a1 = (await call('/holiday?level=A1')).body.data.catalog.find(s => s.key === 'vocab');
  assert.ok(!a1.groups.some(g => / \(A\d\)$/.test(g.title)));
});

test('a set is checked, saved with its items’ names, turned on for everyone and deleted', async () => {
  const { body: list } = await call('/holiday?level=A2');
  const vocab = list.data.catalog.find(s => s.key === 'vocab');
  const keys = vocab.groups[0].items.slice(0, 3).map(i => i.key);
  assert.equal((await call('/holiday', 'POST', { level: 'A2', from: day(0), deadline: day(-1), items: { vocab: keys } })).status, 400, 'deadline before the first day');
  assert.equal((await call('/holiday', 'POST', { level: 'A2', from: day(0), deadline: day(5), items: {} })).status, 400, 'nothing in it');
  assert.equal((await call('/holiday', 'POST', { level: 'XX', from: day(0), deadline: day(5), items: { vocab: keys } })).status, 400, 'unknown group');

  const made = await call('/holiday', 'POST', { level: 'A2', title: '  Yangi yil  ta’tili ', from: day(0), deadline: day(7), items: { vocab: [...keys, 'nope:1'] }, tasks: ['Translate & Write 1–20', ' ', 'Workbook p. 5'] });
  assert.equal(made.status, 200, JSON.stringify(made.body));
  const set = made.body.data.sets[0];
  assert.equal(set.title, 'Yangi yil ta’tili');
  assert.equal(set.items.length, 3, 'only the group’s own items');
  assert.match(set.items[0].label, / · Unit 1$/);
  assert.deepEqual(set.tasks, ['Translate & Write 1–20', 'Workbook p. 5']);
  assert.equal(set.live, false, 'the test profile first');
  assert.equal(set.remind, true);
  assert.match(set.next, /^\d{4}-\d{2}-\d{2} (10|18):00$/);

  const live = await call(`/holiday/${set.id}/live`, 'POST', { on: true });
  assert.equal(live.body.data.sets[0].live, true);
  const quiet = await call(`/holiday/${set.id}/remind`, 'POST', { on: false });
  assert.equal(quiet.body.data.sets[0].remind, false);
  assert.equal(quiet.body.data.sets[0].next, '');

  const changed = await call('/holiday', 'POST', { id: set.id, level: 'A2', title: 'Ta’til', from: day(0), deadline: day(9), items: { vocab: keys.slice(0, 1) }, tasks: [] });
  assert.equal(changed.body.data.sets.length, 1);
  assert.equal(changed.body.data.sets[0].items.length, 1);
  assert.equal(changed.body.data.sets[0].deadline, day(9));

  const gone = await call(`/holiday/${set.id}`, 'DELETE');
  assert.deepEqual(gone.body.data.sets, []);
  assert.equal((await call(`/holiday/${set.id}/live`, 'POST', { on: true })).status, 404);
});

test('the race: students see it only once its switch is on; an animal must be one of the list', async () => {
  const { body: list } = await call('/holiday?level=A2');
  const keys = list.data.catalog.find(s => s.key === 'vocab').groups[0].items.slice(0, 2).map(i => i.key);
  const made = await call('/holiday', 'POST', { level: 'A2', title: 'Poyga', from: day(0), deadline: day(5), items: { vocab: keys } });
  const set = made.body.data.sets.find(x => x.title === 'Poyga');
  assert.equal(set.raceLive, false, 'only the teacher and his test profile first');
  const on = await call(`/holiday/${set.id}/race/live`, 'POST', { on: true });
  assert.equal(on.body.data.sets.find(x => x.id === set.id).raceLive, true);
  const off = await call(`/holiday/${set.id}/race/live`, 'POST', { on: false });
  assert.equal(off.body.data.sets.find(x => x.id === set.id).raceLive, false);
  assert.equal((await call(`/holiday/${set.id}/race/animal`, 'POST', { student: String(new mongoose.Types.ObjectId()), animal: '🍕' })).status, 400);
  assert.equal((await call(`/holiday/${set.id}/race/animal`, 'POST', { student: 'x', animal: '🦊' })).status, 400);
});

