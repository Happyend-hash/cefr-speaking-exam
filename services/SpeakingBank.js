import Exam from '../models/Exam.js';
import AIEvaluationService, { firstJsonObject, DEFAULT_ANSWER_MODEL } from './AIEvaluationService.js';
import { speakingPart, SECTION_PART_TO_KEY } from '../content/speakingRubric.js';
import { pictureForMarker, imageKey } from './ExamPictures.js';
import { PASS } from '../content/studyPlan.js';

/**
 * Speaking practice in the study plan (Jamshid, 2026-12-02): questions taken
 * from the site's own speaking mocks, one mock's questions a day, answered by
 * recording on the site and scored at once by a cheap model. A question
 * passes at 4 (out of 5; 6 for Part 3); the next one opens only then.
 *
 *   B1: Part 1.2 × 25, Part 2 × 10      B2: Part 2 × 15, Part 3 × 10
 *   (A2 is checked by Lesley in 20 mocks since 2026-12-11: services/LesleyMocks.js)
 *
 * Each part is its own track. Lesson N of a track = mock N's questions of that
 * part, due on day N of the level.
 */

export const BANK = {
  // A2 moved to Lesley's mocks on 2026-12-11 (services/LesleyMocks.js): 20 mocks checked by Lesley.
  B1: [{ part: '1.2', count: 25 }, { part: '2', count: 10 }],
  B2: [{ part: '2', count: 15 }, { part: '3', count: 10 }]
};
// The same 80% as every other homework (2026-12-06): the points a part needs,
// e.g. 4 of 5, 5 of 6. Was a flat 4 points.
export const SPEAKING_PASS_PCT = PASS;
export const speakingPass = (max = 5) => Math.ceil((max * SPEAKING_PASS_PCT) / 100 - 1e-9);
export const SPEAKING_PASS = speakingPass(5);
export const BANK_MODEL = () => process.env.SPEAKING_BANK_MODEL || DEFAULT_ANSWER_MODEL;
export const DAILY_ANSWER_LIMIT = 60;

const mockNumber = title => Number(String(title || '').match(/(\d+)/)?.[1] || 9999);

let cache = { at: 0, mocks: null };
/** Published speaking mocks with their questions flattened, in mock-number order (cached 5 minutes). */
export async function speakingMocks() {
  if (cache.mocks && Date.now() - cache.at < 300_000) return cache.mocks;
  const list = await Exam.find({ module: 'speaking', isPublished: true }).select('title sections').lean();
  const out = list
    .map(exam => {
      let n = 0;
      const questions = [];
      for (const section of exam.sections || []) {
        for (const q of section.questions || []) {
          n += 1;
          questions.push({
            taskNumber: n, part: String(section.part), text: q.text || '',
            prepTime: q.prepTime ?? 5, answerTime: q.answerTime ?? 30,
            images: (section.images || []).map(imageKey).filter(Boolean),
            topic: section.topic || '', pros: section.pros || q.pros || [], cons: section.cons || q.cons || []
          });
        }
      }
      return { id: String(exam._id), title: exam.title, number: mockNumber(exam.title), questions };
    })
    .filter(m => m.questions.length)
    .sort((a, b) => a.number - b.number || a.title.localeCompare(b.title));
  cache = { at: Date.now(), mocks: out };
  return out;
}
export const forgetMocks = () => { cache = { at: 0, mocks: null }; };

/** The level's tracks: [{ part, name, max, items: [{ key, seq, lesson, mockTitle, text, … }] }]. */
export async function bankFor(level, list = null) {
  const config = BANK[level] || [];
  if (!config.length) return [];
  const all = list || await speakingMocks();
  return config.map(cfg => {
    const partKey = SECTION_PART_TO_KEY[cfg.part];
    const meta = speakingPart(partKey);
    const items = [];
    let lesson = 0;
    for (const m of all) {
      const qs = m.questions.filter(q => q.part === cfg.part);
      if (!qs.length) continue;
      lesson += 1;
      for (const q of qs) {
        if (items.length >= cfg.count) break;
        items.push({
          key: `${m.id}:${q.taskNumber}`, seq: items.length + 1, lesson, mockTitle: m.title,
          part: cfg.part, partKey, max: meta?.max || 5,
          text: q.text, prepTime: q.prepTime, answerTime: q.answerTime,
          images: q.images, topic: cfg.part === '2' || cfg.part === '3' ? q.topic : '',
          pros: cfg.part === '3' ? q.pros : [], cons: cfg.part === '3' ? q.cons : []
        });
      }
      if (items.length >= cfg.count) break;
    }
    return { part: cfg.part, name: meta?.name || `Part ${cfg.part}`, max: meta?.max || 5, items };
  }).filter(t => t.items.length);
}

/**
 * Each item with its attempts and state, per track:
 *   passed · open (answer or retry it) · locked (the one before is not passed yet)
 *   · later (passed the one before, but its day has not come; `day` 0 = the level's first day).
 */
export function bankStates(student, tracks, day = null) {
  return tracks.map(t => {
    let prevPassed = true;
    const items = t.items.map(it => {
      const tries = (student.planTests || []).filter(x => x.level === student.level && x.section === 'speaking' && x.key === it.key);
      const best = tries.length ? Math.max(...tries.map(x => x.band ?? 0)) : null;
      const teacher = (student.planPassed || []).some(p => p.level === student.level && p.section === 'speaking' && p.book === it.key);
      const need = speakingPass(it.max ?? t.max);
      const passed = teacher || (best !== null && best >= need);
      const passedOn = tries.filter(x => (x.band ?? 0) >= need).map(x => x.date).sort()[0] || null;
      const state = passed ? 'passed' : !prevPassed ? 'locked' : day !== null && it.lesson - 1 > day ? 'later' : 'open';
      prevPassed = passed;
      return { ...it, attempts: tries.length, best, teacher, passed, passedOn, state };
    });
    return { ...t, items };
  });
}

/** The examiner's instructions for one part (cached by the API between answers). */
function instructions(partKey) {
  const part = speakingPart(partKey);
  const bands = Object.keys(part.bands).map(Number).sort((a, b) => b - a)
    .map(b => `  ${b} (${part.labels[b]}): ${part.bands[b].join(' ')}`).join('\n');
  return `You are a strict, experienced CEFR Multilevel speaking examiner in Uzbekistan. You mark ONE practice answer to ONE question of ${part.name} (${part.description}), on the official 0–${part.max} scale for this part:

${bands}

Rules:
- Judge only what the transcript shows (it is an automatic transcript of a recording; ignore small transcription slips). Mark as a real examiner would — do not be generous.
- An answer that does not answer this question, is mostly memorised or off-topic, or is very short gets a low band.
- Part 2: every question in the task must be answered; questions left out lower the band.
- Part 3: reading or listing the given points without the candidate's own reasons and examples is band 1–2; both sides should be covered.
- Give feedback to an Uzbek learner in simple Uzbek (Latin script), friendly and concrete.

Reply with JSON only:
{"band": <integer 0-${part.max}>, "feedback": "<1–2 sentences in Uzbek: what was good and what lowered the band>", "tip": "<one concrete thing to do next time, in Uzbek, with a short English example>"}`;
}

/** Score one answer with the cheap model: { band, feedback, tip }. */
export async function scoreAnswer(item, { transcript, seconds = null }) {
  const text = String(transcript || '').trim();
  const max = item.max || 5;
  if (text.split(/\s+/).filter(Boolean).length < 3) {
    return { band: 0, feedback: 'Javob eshitilmadi yoki juda qisqa. Mikrofon yoqilganini tekshirib, savolga to‘liq javob bering.', tip: 'Kamida 3–4 ta gap bilan javob bering.' };
  }
  const task = item.part === '3'
    ? `Statement: ${item.topic || item.text}\nFOR: ${(item.pros || []).join('; ')}\nAGAINST: ${(item.cons || []).join('; ')}\nQuestion: ${item.text}`
    : `${item.topic ? `Topic: ${item.topic}\n` : ''}Question: ${item.text}`;
  const user = `${task}\nTime allowed: ${item.answerTime} seconds${seconds ? `; the recording lasted ${Math.round(seconds)} seconds` : ''}.\n\nTranscript of the candidate's answer:\n"""${text}"""`;
  const pictures = item.images?.length
    ? (await Promise.all(item.images.slice(0, 2).map(pictureForMarker))).filter(Boolean)
    : [];
  const reply = await AIEvaluationService.callClaudeAPI({
    cached: instructions(item.partKey), user, model: BANK_MODEL(), maxTokens: 500,
    ...(pictures.length ? { images: pictures } : {})
  });
  let parsed = {};
  try { parsed = JSON.parse(firstJsonObject(reply) || '{}'); } catch { parsed = {}; }
  const band = Math.max(0, Math.min(max, Math.round(Number(parsed.band))));
  if (!Number.isFinite(band)) throw new Error('The answer could not be scored — try again');
  return {
    band,
    feedback: String(parsed.feedback || '').slice(0, 600),
    tip: String(parsed.tip || '').slice(0, 400)
  };
}

export default { BANK, SPEAKING_PASS, SPEAKING_PASS_PCT, speakingPass, bankFor, bankStates, scoreAnswer, forgetMocks, DAILY_ANSWER_LIMIT };
