import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { GRAMMAR_DRAFTS, grammarDrafts } from '../content/grammarDrafts.js';
import { cleanGrammar } from '../services/GrammarUnits.js';
import { STUDY_PLAN } from '../content/studyPlan.js';

test('grammar drafts: A2 10, B1 12, B2 10 units, numbered 1..n', () => {
  assert.equal(grammarDrafts('A2').length, 10);
  assert.equal(grammarDrafts('B1').length, 12);
  assert.equal(grammarDrafts('B2').length, 10);
  assert.deepEqual(grammarDrafts('C1'), []);
  for (const [level, list] of Object.entries(GRAMMAR_DRAFTS)) {
    assert.ok(STUDY_PLAN[level], `${level} is a plan level`);
    assert.deepEqual(list.map(d => d.n), list.map((_, i) => i + 1), level);
    assert.equal(new Set(list.map(d => d.title.toLowerCase())).size, list.length, `${level} titles are unique`);
  }
});

test('grammar drafts: every unit passes the same check as the admin form', () => {
  for (const [level, list] of Object.entries(GRAMMAR_DRAFTS)) {
    for (const d of list) {
      const clean = cleanGrammar({ title: d.title, questions: JSON.stringify(d.questions) });
      assert.equal(clean.questions.length, 5, `${level} ${d.n}`);
      clean.questions.forEach((q, i) => assert.equal(q.options[q.answer], d.questions[i].options[d.questions[i].answer]));
    }
  }
});

test('admin: bulk upload button and the drafts route', () => {
  const admin = fs.readFileSync(new URL('../public/admin.js', import.meta.url), 'utf8');
  assert.match(admin, /data-hw-gbulk/);
  assert.match(admin, /grammar-drafts\?level=/);
  const routes = fs.readFileSync(new URL('../routes/studyPlanAdmin.js', import.meta.url), 'utf8');
  assert.match(routes, /router\.get\('\/grammar-drafts'/);
});
