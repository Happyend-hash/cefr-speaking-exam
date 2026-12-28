import { test } from 'node:test';
import assert from 'node:assert/strict';
import { paymentStatus, paymentYear, feeFor, isFreeMonth } from '../services/ParentPortal.js';
import { setFree, isFreeNow, monthRegister, monthRow } from '../services/CourseMonths.js';
import { buildReport } from '../services/PaymentReport.js';
import { studentRow } from '../services/CourseExport.js';

/**
 * Free students (Jamshid, 2026-12-28): some course students don't pay. Marked free, they owe nothing and
 * are left out of "to pay", "still owed" and the payment email; "Make paying" brings them back from a month.
 */
const NOW = Date.parse('2026-12-28T09:00:00Z');   // 28 Dec, Tashkent: December is past the 10th
const pay = (id, month, amount, paidAt) => ({ _id: id, month, amount, paidAt: new Date(paidAt), createdAt: new Date(paidAt), note: '' });
const student = (name, extra = {}) => ({
  _id: name, name, level: 'A1', active: true, removedAt: null, monthlyFee: 500000, createdAt: new Date('2026-09-01'),
  periods: [{ from: '2026-09', to: null, level: 'A1', fee: 500000 }], payments: [], attendance: [], results: [], ...extra
});

test('a free month owes nothing: no fee, nothing left, never "not paid"', () => {
  const s = setFree(student('Ali'), { free: true }, NOW);
  assert.deepEqual(s.freePeriods, [{ from: '2026-12', to: null }]);
  const dec = paymentStatus(s, '2026-12', NOW);
  assert.equal(dec.status, 'free'); assert.equal(dec.free, true);
  assert.equal(dec.fee, null); assert.equal(dec.left, null); assert.equal(dec.overdue, false);
  assert.equal(feeFor(s, '2026-12'), null);
  assert.equal(isFreeNow(s, NOW), true);
  // the months before stay as they were: November is still owed
  assert.equal(paymentStatus(s, '2026-11', NOW).status, 'overdue');
  assert.equal(feeFor(s, '2026-11'), 500000);
});

test('a payment saved in a free month still counts as paid', () => {
  const s = setFree(student('Ali', { payments: [pay('p1', '2026-12', 200000, '2026-12-05')] }), { free: true }, NOW);
  const dec = paymentStatus(s, '2026-12', NOW);
  assert.equal(dec.status, 'paid'); assert.equal(dec.paid, 200000);
});

test('make paying from next month keeps this month free; from this month ends it now', () => {
  const s = setFree(student('Ali'), { free: true, from: '2026-10' }, NOW);
  setFree(s, { free: false, from: '2027-01' }, NOW);
  assert.deepEqual(s.freePeriods, [{ from: '2026-10', to: '2026-12' }]);
  assert.equal(paymentStatus(s, '2026-12', NOW).status, 'free');
  assert.equal(paymentStatus(s, '2027-01', NOW).status, 'upcoming');
  setFree(s, { free: false, from: '2026-12' }, NOW);
  assert.deepEqual(s.freePeriods, [{ from: '2026-10', to: '2026-11' }]);
  assert.equal(paymentStatus(s, '2026-12', NOW).status, 'overdue');
  assert.equal(paymentStatus(s, '2026-10', NOW).status, 'free', 'the free months before stay free');
  assert.equal(isFreeMonth(s, '2026-09'), false);
});

test('free again later adds a new span; touching spans join; never before the student joined', () => {
  const s = setFree(student('Ali'), { free: true, from: '2026-10' }, NOW);
  setFree(s, { free: false, from: '2026-11' }, NOW);
  setFree(s, { free: true, from: '2026-12' }, NOW);
  assert.deepEqual(s.freePeriods, [{ from: '2026-10', to: '2026-10' }, { from: '2026-12', to: null }]);
  setFree(s, { free: true, from: '2026-11' }, NOW);
  assert.deepEqual(s.freePeriods, [{ from: '2026-10', to: null }]);
  setFree(s, { free: true, from: '2025-01' }, NOW);
  assert.deepEqual(s.freePeriods, [{ from: '2026-09', to: null }], 'from the month they joined');
  assert.throws(() => setFree(s, { free: true, from: '2027-03' }, NOW), /this month, next month or an earlier one/);
  assert.throws(() => setFree(s, { free: true, from: 'soon' }, NOW), /Choose a month/);
});

test('the By month register: a free student is not in fees, owed or "not fully paid", and is counted as free', () => {
  const ali = setFree(student('Ali'), { free: true }, NOW);
  const bek = student('Bek');
  const zara = student('Zara', { payments: [pay('z1', '2026-12', 500000, '2026-12-05')] });
  const reg = monthRegister([ali, bek, zara], '2026-12', { levels: ['A1'], now: NOW });
  assert.equal(reg.totals.students, 3);
  assert.equal(reg.totals.fees, 1000000);
  assert.equal(reg.totals.owed, 500000);
  assert.equal(reg.totals.unpaid, 1);
  assert.equal(reg.totals.free, 1);
  assert.equal(monthRow(ali, '2026-12', NOW).free, true);
  assert.equal(monthRow(ali, '2026-11', NOW).free, false);
  // November, before the mark: Ali still owes it
  assert.equal(monthRegister([ali, bek, zara], '2026-11', { levels: ['A1'], now: NOW }).totals.unpaid, 3);
});

test('the payment email lists a free student as "Bepul", not as not paid', () => {
  const ali = setFree(student('Ali'), { free: true }, NOW);
  const bek = student('Bek');
  const r = buildReport([ali, bek], { month: '2026-12', now: NOW });
  assert.deepEqual([r.counts.paid, r.counts.notPaid, r.counts.free], [0, 1, 1]);
  assert.match(r.subject, /0 to‘lagan, 1 to‘lamagan, 1 bepul/);
  assert.match(r.text, /Ali: Bepul/);
  const none = buildReport([bek], { month: '2026-12', now: NOW });
  assert.doesNotMatch(none.subject, /bepul/);
});

test('the Excel file shows a free month as "Free", not "Not paid"', () => {
  const ali = setFree(student('Ali'), { free: true }, NOW);
  const months = studentRow(ali, { now: NOW }).months;
  assert.equal(months.find(m => m.month === '2026-12').status, 'free');
  assert.equal(months.find(m => m.month === '2026-11').status, 'overdue');
  assert.equal(paymentYear(ali, 2026, NOW)[3].status, 'free');
});
