/**
 * The two files Jamshid double-clicks on his PC to put updates live (2026-12-12):
 * both must take Claude's waiting update from the claude-updates branch.
 */
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';

const read = name => fs.readFileSync(new URL(`../${name}`, import.meta.url), 'utf8');

for (const name of ['push-update.bat', 'apply-update.bat']) {
  test(`${name} takes the waiting update from claude-updates and has Windows line endings`, () => {
    const src = read(name);
    assert.ok(src.includes('git fetch -q origin claude-updates'), 'fetches the waiting branch');
    assert.ok(src.includes('origin/claude-updates'), 'merges it');
    assert.ok(!/push\b[^\r\n]*(--force|-f\b|claude-updates)/.test(src), 'never force-pushes or pushes the waiting branch');
    assert.equal(src.split('\n').length - 1, src.split('\r\n').length - 1, 'every line ends in CRLF');
  });
}

test('push-update.bat runs from a temp copy, so an update that changes it cannot break the running file', () => {
  const src = read('push-update.bat');
  assert.match(src, /copy \/y "%~f0" "%TEMP%\\english-hub-push-update\.bat"/);
  assert.ok(src.includes('git push origin main'));
  assert.ok(src.includes('git merge --abort'), 'a failed merge leaves the folder clean');
});
