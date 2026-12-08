import fs from 'fs/promises';
import path from 'path';
import crypto from 'crypto';
import mongoose from 'mongoose';

/**
 * The voice of "Eshit va yoz": each sentence is read by a neural AI voice (Jamshid, 2026-12-08:
 * "students hear sentence and clear AI voice read it"). Made once per sentence and kept:
 *  - Azure neural text-to-speech when AZURE_SPEECH_KEY + AZURE_SPEECH_REGION are set (the same
 *    Speech resource the pronunciation scores use), voice TYPING_VOICE (default en-US-JennyNeural);
 *  - else OpenAI text-to-speech when OPENAI_API_KEY is set (tts-1, voice TYPING_OPENAI_VOICE, default nova);
 *  - else none: the page falls back to the browser's own voice.
 * Kept on the Railway volume (<volume>/typing-audio/<hash>.mp3, TYPING_AUDIO_DIR override), or in
 * MongoDB without a volume. Slow playback is done by the player (playbackRate), so one file per sentence.
 */

const VOICE = () => process.env.TYPING_VOICE || 'en-US-JennyNeural';
const OPENAI_VOICE = () => process.env.TYPING_OPENAI_VOICE || 'nova';

export function audioDir() {
  if (process.env.TYPING_AUDIO_DIR) return process.env.TYPING_AUDIO_DIR;
  if (process.env.RAILWAY_VOLUME_MOUNT_PATH) return path.join(process.env.RAILWAY_VOLUME_MOUNT_PATH, 'typing-audio');
  return null;
}

export function ttsEngine() {
  if (process.env.AZURE_SPEECH_KEY && process.env.AZURE_SPEECH_REGION) return 'azure';
  if (process.env.OPENAI_API_KEY) return 'openai';
  return null;
}

/** One file per voice + text. */
export const audioKey = text => crypto.createHash('sha1').update(`${ttsEngine()}|${ttsEngine() === 'openai' ? OPENAI_VOICE() : VOICE()}|${text}`).digest('hex');

const TypingAudio = mongoose.models.TypingAudio || mongoose.model('TypingAudio', new mongoose.Schema({
  key: { type: String, required: true, unique: true },
  mp3: { type: Buffer, required: true }
}, { timestamps: true }));

const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&apos;');

async function azure(text) {
  const region = String(process.env.AZURE_SPEECH_REGION).trim().toLowerCase();
  const voice = VOICE();
  const lang = voice.slice(0, 5);
  const ssml = `<speak version="1.0" xml:lang="${lang}"><voice name="${esc(voice)}"><prosody rate="-8%">${esc(text)}</prosody></voice></speak>`;
  const res = await fetch(`https://${region}.tts.speech.microsoft.com/cognitiveservices/v1`, {
    method: 'POST',
    headers: {
      'Ocp-Apim-Subscription-Key': process.env.AZURE_SPEECH_KEY,
      'Content-Type': 'application/ssml+xml',
      'X-Microsoft-OutputFormat': 'audio-24khz-48kbitrate-mono-mp3',
      'User-Agent': 'english-hub'
    },
    body: ssml,
    signal: AbortSignal.timeout(20000)
  });
  if (!res.ok) throw new Error(`Azure voice: ${res.status}`);
  return Buffer.from(await res.arrayBuffer());
}

async function openai(text) {
  const res = await fetch('https://api.openai.com/v1/audio/speech', {
    method: 'POST',
    headers: { Authorization: `Bearer ${process.env.OPENAI_API_KEY}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({ model: 'tts-1', voice: OPENAI_VOICE(), input: text, response_format: 'mp3', speed: 0.95 }),
    signal: AbortSignal.timeout(30000)
  });
  if (!res.ok) throw new Error(`OpenAI voice: ${res.status}`);
  return Buffer.from(await res.arrayBuffer());
}

// One request to the voice service at a time (the free Azure tier allows one), and the same
// sentence asked twice at once is made once.
let chain = Promise.resolve();
const making = new Map();

async function read(key) {
  const dir = audioDir();
  if (dir) { try { return await fs.readFile(path.join(dir, `${key}.mp3`)); } catch { return null; } }
  if (mongoose.connection.readyState !== 1) return null;
  const row = await TypingAudio.findOne({ key }).lean();
  return row ? Buffer.from(row.mp3.buffer || row.mp3) : null;
}

async function keep(key, mp3) {
  const dir = audioDir();
  if (dir) { await fs.mkdir(dir, { recursive: true }); await fs.writeFile(path.join(dir, `${key}.mp3`), mp3); return; }
  if (mongoose.connection.readyState === 1) await TypingAudio.updateOne({ key }, { $set: { mp3 } }, { upsert: true });
}

/** The sentence read aloud (mp3 Buffer), made the first time it is asked for; null when no voice service is set. */
export async function sentenceAudio(text, { make = { azure, openai } } = {}) {
  const engine = ttsEngine();
  if (!engine) return null;
  const key = audioKey(text);
  const kept = await read(key);
  if (kept) return kept;
  if (making.has(key)) return making.get(key);
  const job = chain.then(async () => {
    const again = await read(key);
    if (again) return again;
    const mp3 = await make[engine](text);
    if (!mp3?.length) throw new Error('empty audio');
    await keep(key, mp3);
    return mp3;
  });
  chain = job.catch(() => {});
  making.set(key, job);
  try { return await job; } finally { making.delete(key); }
}

export default { sentenceAudio, ttsEngine, audioKey, audioDir };
