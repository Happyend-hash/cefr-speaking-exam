/** "Doing now" (2026-12-06): the part of the site a signed-in student has open, for the Online now list. */
import test from 'node:test';
import assert from 'node:assert/strict';
import { noteDoing, cleanDoing, onlineNow, _test } from '../services/UsageStats.js';

test('labels are cleaned, kept per student, and keep their start time while unchanged', () => {
  _test.reset();
  assert.equal(cleanDoing('  Speaking mock\n · <b>Mock 12</b> '), 'Speaking mock · b Mock 12 /b');
  assert.equal(cleanDoing('x'.repeat(300)).length, 140);
  assert.equal(noteDoing('u1', ''), false);
  noteDoing('u1', 'Home', 1000);
  noteDoing('u1', 'Home', 5000);
  assert.deepEqual(_test.doing.get('u1'), { label: 'Home', since: 1000, at: 5000 });
  noteDoing('u1', 'Reading story 4: The Mine', 9000);
  assert.equal(_test.doing.get('u1').since, 9000);
  assert.equal(onlineNow(10000), 1);   // a label also counts as being online
});
