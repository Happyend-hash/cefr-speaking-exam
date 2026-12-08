/** The test profile's level switch (2026-12-08): another level is shown in memory only, never saved. */
import test from 'node:test';
import assert from 'node:assert/strict';
import mongoose from 'mongoose';
import CourseStudent from '../models/CourseStudent.js';
import { showLevel } from '../services/StudyPlan.js';

test('the shown level is never written when the student is saved', () => {
  const s = CourseStudent.hydrate({ _id: new mongoose.Types.ObjectId(), name: 'James', level: 'B1', testLevel: 'A2', kinoDone: [] });
  showLevel(s, 'A2');
  assert.equal(s.level, 'A2');
  assert.equal(s.$locals.realLevel, 'B1');
  assert.equal(s.isModified('level'), false);
  s.kinoDone.push({ level: s.level, n: 1, id: 'abc12345' });
  const [, ops] = s.$__delta();
  assert.ok(ops.$push.kinoDone, 'the new result is written');
  assert.equal(ops.$set?.level, undefined, 'the shown level is not');
});

test('testLevel accepts a level or nothing', () => {
  const s = new CourseStudent({ name: 'X', level: 'B1', testLevel: 'Z9' });
  assert.ok(s.validateSync()?.errors?.testLevel);
  assert.ok(!new CourseStudent({ name: 'X', level: 'B1', testLevel: '' }).validateSync()?.errors?.testLevel);
});
