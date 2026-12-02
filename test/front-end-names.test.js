/**
 * The front-end files are one big closure each: two `function x()` with the
 * same name means the second silently replaces the first everywhere. That is
 * how the study plan's speaking page (2026-12-02) replaced the Klub page.
 */
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

// Known before this test existed; to be looked at separately.
const KNOWN = new Set(['app.js:startTicking']);

for (const file of ['app.js', 'admin.js', 'parent.js']) {
  test(`${file}: no two top-level functions share a name`, () => {
    const src = readFileSync(new URL(`../public/${file}`, import.meta.url), 'utf8');
    const names = [...src.matchAll(/^ {2}(?:async )?function (\w+)\(/gm)].map(m => m[1]);
    const seen = new Set();
    const dup = names.filter(n => (seen.has(n) ? true : (seen.add(n), false))).filter(n => !KNOWN.has(`${file}:${n}`));
    assert.deepEqual(dup, []);
  });
}
