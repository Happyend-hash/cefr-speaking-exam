/**
 * Grammar video units (2026-12-06): made in the Admin panel, a video plus
 * 5 questions; students pass with 4 of 5 and the next unit opens.
 */
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'fs';
import os from 'os';
import path from 'path';
import { cleanGrammar, markGrammar, grammarItems, signVideo, readVideoLink, storeVideo, isVideoFile, sendVideo } from '../services/GrammarUnits.js';

const q5 = Array.from({ length: 5 }, (_, i) => ({ q: `Q${i + 1}?`, options: ['a', 'b', 'c'], answer: i % 3 }));
const unit = n => ({ n, title: `Unit ${n}`, questions: q5 });

test('the form needs a title and 5 full questions', () => {
  assert.deepEqual(cleanGrammar({ title: '  Plurals ', questions: JSON.stringify(q5) }).title, 'Plurals');
  assert.throws(() => cleanGrammar({ title: '', questions: q5 }), /title/);
  assert.throws(() => cleanGrammar({ title: 'x', questions: q5.slice(0, 4) }), /5 questions/);
  assert.throws(() => cleanGrammar({ title: 'x', questions: [...q5.slice(0, 4), { q: 'Q', options: ['a'], answer: 0 }] }), /2–4 options/);
  assert.throws(() => cleanGrammar({ title: 'x', questions: [...q5.slice(0, 4), { q: 'Q', options: ['a', 'b'], answer: 2 }] }), /tick/);
});

test('4 of 5 passes and opens the next unit', () => {
  const right = q5.map(q => q.answer);
  assert.equal(markGrammar(unit(1), right).percent, 100);
  assert.equal(markGrammar(unit(1), [...right.slice(0, 4), 9]).percent, 80);
  const student = { level: 'A1', planTests: [{ level: 'A1', section: 'grammar', item: 1, percent: 80 }], planPassed: [] };
  const items = grammarItems(student, [unit(1), unit(2), unit(3)]);
  assert.deepEqual(items.map(i => i.state), ['passed', 'open', 'locked']);
  student.planTests[0].percent = 60;
  assert.deepEqual(grammarItems(student, [unit(1), unit(2)]).map(i => i.state), ['open', 'locked']);
});

test('video links are signed and expire', () => {
  const key = 'a'.repeat(24);
  assert.equal(readVideoLink(signVideo(key)), key);
  assert.equal(readVideoLink(signVideo(key, Date.now() - 7 * 3600 * 1000)), null);
  assert.equal(readVideoLink(`${signVideo(key).slice(0, -2)}xx`), null);
});

test('an uploaded MP4 is kept on the volume and streamed with seeking', async () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'gv-'));
  process.env.GRAMMAR_DIR = path.join(dir, 'grammar');
  const tmp = path.join(dir, 'up');
  const mp4 = Buffer.concat([Buffer.from([0, 0, 0, 24]), Buffer.from('ftypisom'), Buffer.alloc(1000, 7)]);
  fs.writeFileSync(tmp, mp4);
  assert.equal(await isVideoFile(tmp), true);
  const key = await storeVideo(tmp);
  assert.equal(fs.existsSync(tmp), false);
  assert.equal(fs.readFileSync(path.join(process.env.GRAMMAR_DIR, `${key}.mp4`)).length, mp4.length);
  let sent = null;
  const res = { set() { return this; }, status() { return this; }, type() { return this; }, send(x) { sent = x; }, sendFile(f) { sent = f; } };
  await sendVideo({ params: { token: signVideo(key) }, headers: {} }, res);
  assert.match(String(sent), new RegExp(`${key}\\.mp4$`));
  fs.writeFileSync(tmp, 'not a video at all');
  assert.equal(await isVideoFile(tmp), false);
  delete process.env.GRAMMAR_DIR;
  fs.rmSync(dir, { recursive: true, force: true });
});
