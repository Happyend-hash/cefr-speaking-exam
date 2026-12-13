/**
 * Listen and Write audio (2026-12-13): a lesson's audio is cut at its pauses into one clip per
 * sentence; students only play them (they write in the printed book).
 */
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { parseSilences, speechBetween, alignPauses, pickPauses, scriptSentenceList, scriptSentences, lessonNumber, findSentences, cutClip, audioDuration, cleanSegments, signAudio, readAudioLink, lessonFromFileName, dictationLessonView, dictationList, storeFile, recut, deleteFile } from '../services/Dictation.js';

let ffmpeg = true;
try { execFileSync('ffmpeg', ['-version'], { stdio: 'ignore' }); } catch { ffmpeg = false; }

/** 5 "sentences" (1.6 s tones) with 1.2 s pauses and a little background noise. */
function lessonAudio(dir) {
  const tone = path.join(dir, 'tone.wav'), out = path.join(dir, 'lesson.mp3');
  execFileSync('ffmpeg', ['-hide_banner', '-loglevel', 'error', '-y', '-f', 'lavfi', '-i', 'sine=f=300:d=1.6', '-f', 'lavfi', '-i', 'anullsrc=r=44100:cl=mono',
    '-filter_complex', '[0]volume=0.5[a];[1]atrim=0:1.2[s];[a][s]concat=n=2:v=0:a=1,aloop=loop=4:size=124000[out]', '-map', '[out]', '-t', '14', tone]);
  execFileSync('ffmpeg', ['-hide_banner', '-loglevel', 'error', '-y', '-i', tone, '-f', 'lavfi', '-i', 'anoisesrc=d=14:c=pink:a=0.003', '-filter_complex', 'amix=inputs=2:normalize=0', out]);
  return out;
}

test('silences → sentences with a little room around the voice; clicks dropped', () => {
  const sil = parseSilences('[silencedetect] silence_start: 1.5\n[silencedetect] silence_end: 2.7 | silence_duration: 1.2\n[silencedetect] silence_start: 4.0\n[silencedetect] silence_end: 4.1\n[silencedetect] silence_start: 4.2', 6);
  assert.deepEqual(sil, [{ start: 1.5, end: 2.7 }, { start: 4, end: 4.1 }, { start: 4.2, end: 6 }]);
  const segs = speechBetween(sil, 6);
  assert.equal(segs.length, 2, 'the 0.1 s blip between 4.1 and 4.2 is not a sentence');
  assert.deepEqual(segs[0], { start: 0, end: 1.75 });
  assert.equal(segs[1].start, 2.58);
  assert.equal(segs[1].end, 4.25);
});

test('a lesson recording is cut into its sentences, each its own short MP3', { skip: !ffmpeg && 'no ffmpeg' }, async () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'dict-test-'));
  try {
    const file = lessonAudio(dir);
    const r = await findSentences(file, { minPause: 0.7 });
    assert.equal(r.sentences.length, 5);
    r.sentences.forEach(s => assert.ok(s.end - s.start > 1.5 && s.end - s.start < 2.2, JSON.stringify(s)));
    const fewer = await findSentences(file, { minPause: 2 });
    assert.equal(fewer.sentences.length, 1, 'a longer pause than the gaps keeps it in one piece');
    const clip = await cutClip(file, r.sentences[2].start, r.sentences[2].end);
    const d = await audioDuration(clip);
    assert.ok(Math.abs(d - (r.sentences[2].end - r.sentences[2].start)) < 0.12, `clip ${d}`);
    fs.unlinkSync(clip);
    await assert.rejects(findSentences(path.join(dir, 'tone.wav.txt')), /not an audio file/);
  } finally { fs.rmSync(dir, { recursive: true, force: true }); }
});

test('changing a lesson cuts only the sentences whose times changed', { skip: !ffmpeg && 'no ffmpeg' }, async () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'dict-test-'));
  process.env.DICTATION_DIR = path.join(dir, 'store');
  try {
    const file = lessonAudio(dir);
    const { sentences } = await findSentences(file);
    fs.copyFileSync(file, path.join(dir, 'src.mp3'));
    const sourceKey = await storeFile(path.join(dir, 'src.mp3'), 'mp3');
    const lesson = { source: { key: sourceKey, ext: 'mp3' }, sentences: [] };
    const first = await recut(lesson, sentences);
    assert.equal(first.list.length, 5);
    lesson.sentences = first.list;
    // join 1+2, keep the rest
    const joined = [{ start: sentences[0].start, end: sentences[1].end }, ...sentences.slice(2)];
    const r = await recut(lesson, joined);
    assert.equal(r.list.length, 4);
    assert.deepEqual(r.list.slice(1).map(s => s.key), first.list.slice(2).map(s => s.key), 'unchanged clips are kept');
    assert.deepEqual(r.unused.sort(), first.list.slice(0, 2).map(s => s.key).sort());
    for (const k of r.unused) await deleteFile(k);
    assert.equal(fs.readdirSync(process.env.DICTATION_DIR).length, 1 + 4, 'source + 4 clips');
  } finally { delete process.env.DICTATION_DIR; fs.rmSync(dir, { recursive: true, force: true }); }
});

test('the editor’s times are checked: inside the audio, in order, at least 0.2 s', () => {
  assert.deepEqual(cleanSegments([{ start: '0.004', end: 2 }, { start: 3, end: 99 }], 10), [{ start: 0, end: 2 }, { start: 3, end: 10 }]);
  assert.throws(() => cleanSegments([], 10), /at least one/);
  assert.throws(() => cleanSegments([{ start: 2, end: 2.1 }], 10), /0.2 s/);
  assert.throws(() => cleanSegments([{ start: 3, end: 4 }, { start: 1, end: 2 }], 10), /in order/);
});

test('students get signed links that expire, and no text', () => {
  const key = 'a'.repeat(24);
  const token = signAudio(key, 1000);
  assert.equal(readAudioLink(token, 2000), key);
  assert.equal(readAudioLink(token, 1000 + 7 * 3600 * 1000), null, 'expired after 6 hours');
  assert.equal(readAudioLink(`${token}x`, 2000), null);
  const view = dictationLessonView({ n: 3, title: 'Lesson 3', sentences: [{ start: 0, end: 2.04, key }] });
  assert.equal(view.sentences[0].i, 1);
  assert.equal(view.sentences[0].seconds, 2);
  assert.match(view.sentences[0].url, /^\/api\/dictation-audio\//);
  assert.deepEqual(dictationList([{ n: 3, title: 'Lesson 3', sentences: [{}, {}] }]), [{ n: 3, title: 'Lesson 3', sentences: 2 }]);
});

test('the lesson script says how many sentences, and roughly where each one ends', () => {
  const script = 'A1 · Track 01 · Hello\nGrammar: to be\nVoice: a woman\nSave audio as: A1 Track 01 - Hello.mp3\n\nHello! <break time="1.0s" /> My name is Anna. I am from Tashkent, a big city. Mr. Karimov is my teacher. Are you a student?';
  assert.deepEqual(scriptSentenceList(script), ['Hello!', 'My name is Anna.', 'I am from Tashkent, a big city.', 'Mr Karimov is my teacher.', 'Are you a student?']);
  assert.equal(scriptSentences(script), 5);
  // speech 0–10 s; a short comma pause at 3 s, sentence ends at 2, 5 and 8 s (longer pauses)
  const sil = [{ start: 1.9, end: 2.5 }, { start: 3.0, end: 3.25 }, { start: 5.0, end: 5.6 }, { start: 8.0, end: 8.5 }, { start: 10, end: 11 }];
  const three = alignPauses(sil, 11, [10, 15, 15, 10]);
  assert.deepEqual(speechBetween(three, 11).length, 4);
  assert.ok(!three.some(x => x.start === 3.0), 'the comma pause is not a sentence end');
  assert.equal(speechBetween(pickPauses(sil, 11, { expect: 4 }), 11).length, 4);
  assert.equal(speechBetween(pickPauses(sil, 11, { minPause: 0.55 }), 11).length, 3);
});

test('file names give the lesson number and title', () => {
  assert.equal(lessonNumber('A2 Track 05 - At the market.mp3'), 5);
  assert.equal(lessonNumber('B1_Track12_script.txt'), 12);
  assert.deepEqual(lessonFromFileName("A1 Track 01 - Hello, I'm Anna.mp3"), { n: 1, title: "Hello, I'm Anna" });
  assert.deepEqual(lessonFromFileName('07_At school.mp3'), { n: 7, title: 'At school' });
  assert.deepEqual(lessonFromFileName('Lesson 12.m4a'), { n: 12, title: 'Lesson 12' });
  assert.deepEqual(lessonFromFileName('intro.mp3'), { n: null, title: 'intro' });
});

test('the student page, the teacher panel and the routes are wired', () => {
  const app = fs.readFileSync(new URL('../public/app.js', import.meta.url), 'utf8');
  assert.match(app, /function dictationScreen\(\)/);
  assert.match(app, /DICT_SPEEDS = \[0\.75, 1, 1\.25, 1\.5\]/);
  assert.match(app, /preservesPitch = true/);
  const admin = fs.readFileSync(new URL('../public/admin.js', import.meta.url), 'utf8');
  assert.match(admin, /data-dict-files/);
  assert.match(admin, /\/admin\/study-plan\/dictation/);
  const server = fs.readFileSync(new URL('../server.js', import.meta.url), 'utf8');
  assert.match(server, /\/api\/dictation-audio\/:token/);
  const plan = fs.readFileSync(new URL('../routes/studyPlan.js', import.meta.url), 'utf8');
  assert.match(plan, /router\.get\('\/dictation\/:n'/);
});
