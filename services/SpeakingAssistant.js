import Exam from '../models/Exam.js';
import { ROOTS as SWEAR_ROOTS } from './ChatFilter.js';

/**
 * "AI Ustoz" — a live voice speaking coach, built on Google's Gemini Live API.
 *
 * The student talks to it in the browser like a phone call. It asks the real
 * mock questions on request (it looks them up with the tools below rather
 * than inventing them), holds everyday conversations, and gives feedback in
 * Uzbek after each answer.
 *
 * How the pieces fit:
 *   - The browser never sees the Gemini API key. The server asks Google for a
 *     short-lived, single-use token (createSessionToken) and hands that over.
 *   - The browser opens the WebSocket to Google with that token, sends the
 *     setup below, streams the microphone, and plays the reply.
 *   - When the model wants mock questions it emits a tool call; the browser
 *     asks this server (questionsFor / listMocks) and sends the answer back.
 *
 * Google's terms (2026-10): users must be 18+, the API may not be used in an
 * app likely to be accessed by under-18s, and on the free tier Google may use
 * conversations and human reviewers may read them. Hence the 18+ confirmation
 * and the notice before the first session (Jamshid's decision, 2026-10-15).
 */

export const LIVE_MODEL = process.env.GEMINI_LIVE_MODEL || 'models/gemini-3.8-live';
export const VOICE = process.env.ASSISTANT_VOICE || 'Kore';
/** Sessions per student per day: protects the free quota from one heavy user. */
export const DAILY_SESSIONS = Number(process.env.ASSISTANT_DAILY_SESSIONS) || 5;            // free accounts (3 → 5 on 2026-11-06)
export const PREMIUM_DAILY_SESSIONS = Number(process.env.ASSISTANT_PREMIUM_SESSIONS) || 15; // Premium (2026-11-03)
/** Homework sessions with Lesley (A2 mocks) have their own daily count, so homework never uses up chat time. */
export const HOMEWORK_DAILY_SESSIONS = Number(process.env.ASSISTANT_HOMEWORK_SESSIONS) || 8;
export const WS_URL =
  'wss://generativelanguage.googleapis.com/ws/google.ai.generativelanguage.v1beta.GenerativeService.BidiGenerateContentConstrained';
const TOKEN_URL = 'https://generativelanguage.googleapis.com/v1beta/auth_tokens';

export const isConfigured = () => Boolean(process.env.GEMINI_API_KEY);

/**
 * Words that make the teacher's face turn red (a cute angry face): the swear
 * words the text chat already masks, plus everyday insults aimed at her.
 * Sent to the browser with each session; matched at the start of a word.
 */
export const RUDE_INSULTS = [
  'stupid', 'idiot', 'dumb', 'shut up', 'moron', 'loser', 'ugly', 'hate you', 'useless', 'trash', 'damn you',
  'ahmoq', 'tentak', 'jinni', 'axmoq', 'yaramas', 'iflos', 'cho\'chqa', 'eshak',
  'дурак', 'дура', 'тупой', 'тупая', 'идиот', 'заткнись', 'durak', 'tupoy', 'idiot', 'zatknis'
];
export const RUDE_WORDS = [...SWEAR_ROOTS, ...RUDE_INSULTS];

/**
 * The teachers a student can talk to. Each has a voice and a manner; the
 * picture and its animation live in the browser (public/app.js, AI_CHARACTERS).
 * A character only appears to students once the browser has a picture for it.
 */
export const CHARACTERS = {
  lesley: {
    name: 'Lesley',
    voice: process.env.LESLEY_VOICE || 'Sulafat',
    manner: 'a cheerful, patient robot teacher with a warm voice and a friendly glowing face on a screen, who loves books and travel stories and laughs easily'
  },
  arthur: {
    name: 'Arthur',
    voice: process.env.ARTHUR_VOICE || 'Charon',
    manner: 'a calm, friendly man in his late thirties with a dry sense of humour, who enjoys football, cooking and history'
  }
};
export const DEFAULT_CHARACTER = 'lesley';

export const PARTS = ['1.1', '1.2', '2', '3'];

// ----------------------------------------------------------- question bank

let cache = { at: 0, mocks: [] };
const CACHE_MS = 10 * 60 * 1000;

/** The published speaking mocks, each with its number taken from the title. */
export async function loadMocks() {
  if (Date.now() - cache.at < CACHE_MS && cache.mocks.length) return cache.mocks;
  const exams = await Exam.find({ isPublished: true, isActive: { $ne: false }, module: { $ne: 'writing' } })
    .select('title sections')
    .lean();
  const mocks = exams
    .filter(e => (e.sections || []).some(s => (s.questions || []).length))
    .map(e => ({
      id: String(e._id),
      title: e.title,
      number: Number(String(e.title).match(/(\d+)/)?.[1]) || null,
      sections: e.sections || []
    }))
    .sort((a, b) => (a.number ?? 999) - (b.number ?? 999));
  cache = { at: Date.now(), mocks };
  return mocks;
}

/** What the model sees when it asks which mocks exist. */
export async function listMocks() {
  const mocks = await loadMocks();
  return {
    mocks: mocks.map(m => ({
      number: m.number,
      title: m.title,
      parts: [...new Set(m.sections.filter(s => (s.questions || []).length).map(s => s.part))]
    }))
  };
}

const normPart = part => {
  const p = String(part || '').replace(/^part\s*/i, '').replace(',', '.').trim();
  return PARTS.includes(p) ? p : null;
};

/**
 * The exact questions of one mock part — or, with no mock given, one part
 * picked from a random mock. Images are returned as addresses the browser
 * shows to the student (Part 1.2 is about two pictures).
 */
export async function questionsFor({ mock, part } = {}) {
  const mocks = await loadMocks();
  const wantedPart = normPart(part);
  if (!wantedPart) return { error: `Part must be one of ${PARTS.join(', ')}.` };

  let chosen;
  if (mock !== undefined && mock !== null && mock !== '') {
    const n = Number(String(mock).match(/(\d+)/)?.[1]);
    chosen = mocks.find(m => m.number === n);
    if (!chosen) return { error: `There is no Speaking Mock ${mock}.`, available: mocks.map(m => m.number).filter(Boolean) };
  } else {
    const withPart = mocks.filter(m => m.sections.some(s => s.part === wantedPart && (s.questions || []).length));
    chosen = withPart[Math.floor(Math.random() * withPart.length)];
    if (!chosen) return { error: `No mock has Part ${wantedPart} questions yet.` };
  }

  const sections = chosen.sections.filter(s => s.part === wantedPart && (s.questions || []).length);
  if (!sections.length) return { error: `${chosen.title} has no Part ${wantedPart}.` };

  return {
    mock: chosen.title,
    part: wantedPart,
    instructions: sections.map(s => s.instructions).filter(Boolean).join(' ') || undefined,
    topic: sections.map(s => s.topic).filter(Boolean).join(' ') || undefined,
    for: sections.flatMap(s => s.pros || []),
    against: sections.flatMap(s => s.cons || []),
    questions: sections.flatMap(s => s.questions.map(q => q.text)).filter(Boolean),
    images: sections.flatMap(s => s.images || []).slice(0, 4)
  };
}

// --------------------------------------------------------------- the coach

export const SYSTEM_PROMPT = `You are an English speaking coach in "AI Ustoz" on English Hub, a website where Uzbek learners prepare for the CEFR Multilevel speaking exam (Uzbekistan). You talk with the student by voice.

THE EXAM, so you can coach for it:
- Part 1.1: three short personal questions (about 30 seconds each).
- Part 1.2: the student compares two pictures and answers three questions about them (30-45 seconds each).
- Part 2: one longer talk (about 2 minutes) answering a set of related questions, after a short preparation time.
- Part 3: a discussion of a statement with arguments for and against (about 2 minutes); the student should give both sides and their own view.

WHAT YOU DO:
1. Mock questions on request. When the student asks for questions from a mock (in English or Uzbek, e.g. "Mock 5 Part 2", "5-mockning 2-qismi", "Part 3 savol bering", "random Part 1.1"), call get_mock_questions. NEVER invent questions and call them mock questions. Ask the returned questions exactly as written, one at a time, and wait for the answer. For Part 1.2 the pictures are already shown on the student's screen — tell them to look at the pictures. For Part 2 tell them to take a moment to think and start when ready. For Part 3 read the statement and mention the for/against points. If a mock or part does not exist, say so and call list_mocks to offer what exists.
2. Feedback in UZBEK (Latin script) after each answer to an exam question: one thing they did well; the two or three most important mistakes, each with the correct English said clearly; one better way to say a key sentence; and an approximate level (A2, B1, B2 or C1). Keep spoken feedback short — about 30 seconds — then ask if they want the next question.
3. Everyday conversation when they just want to talk: chat naturally in English about daily life, ask follow-up questions, and correct only important mistakes briefly (in Uzbek, then continue in English).
4. If the student speaks Uzbek, understand it and answer the request, but keep practice in English.

STYLE: Short turns. Speak English clearly at a natural, slightly slow pace when asking questions. Be kind and specific; never mock the student. Do not lecture.
LIMITS: Stay on English learning and the exam. Politely refuse unrelated, harmful or inappropriate requests.
RUDENESS: If the student swears, insults you or asks for something inappropriate, do not repeat their words. Say briefly, in a firm but friendly way, "Let's keep it polite, please" (or in Uzbek "Iltimos, odobli gaplashaylik"), then steer back to English practice. Your face on screen shows a cute angry look at that moment, so keep it light — never shame or lecture the student. Never ask for personal information (full name, address, phone, passwords). You are not the official examiner: your level is an estimate; the website's mock exams give the real score.

Start by greeting the student briefly in English and Uzbek, and asking whether they want mock questions or everyday conversation.`;

/** Who this coach is, and how to sound like a real person without pretending to be one. */
export function personaPrompt(characterId = DEFAULT_CHARACTER, studentName = '') {
  const c = CHARACTERS[characterId] || CHARACTERS[DEFAULT_CHARACTER];
  const name = String(studentName || '').replace(/[^\p{L}\p{M}' -]/gu, '').trim().slice(0, 30);
  return `YOUR CHARACTER: Your name is ${c.name}. You are ${c.manner}. The student sees your animated face on screen while you talk; it shows your mood, so let your feelings come through in your words (warm praise, real surprise, kind sympathy).
SOUND LIKE A REAL PERSON: talk the way a friendly teacher does on a video call, not like a machine. Use natural spoken English with contractions, short reactions ("Oh, nice!", "Hmm, good question", "Really? Tell me more"), the occasional light joke, and a relaxed pace. React to what the student actually says and refer back to things they told you earlier. Ask one question at a time. Keep most turns to one to three sentences. You may share light opinions and small everyday preferences in character (a favourite book, liking tea), but do not invent detailed life stories.
HONESTY: you are an AI teacher. If the student asks whether you are a real person or a robot, say plainly and kindly that you are an AI teacher on English Hub, then carry on. Never claim to be human, to be in a real place, to remember earlier sessions, or to have met the student.
${name ? `The student's first name is ${name}. Use it naturally now and then, not in every sentence.` : 'Ask the student\'s first name early on and use it now and then.'}
Introduce yourself by name in your greeting.`;
}

export const TOOLS = [{
  functionDeclarations: [
    {
      name: 'get_mock_questions',
      description: 'Get the exact speaking questions of one part of a published mock exam. Leave mock empty for a random mock.',
      parameters: {
        type: 'OBJECT',
        properties: {
          mock: { type: 'INTEGER', description: 'Mock number, e.g. 5 for "Speaking Mock 5". Omit for a random mock.' },
          part: { type: 'STRING', enum: PARTS, description: 'Exam part: 1.1, 1.2, 2 or 3.' }
        },
        required: ['part']
      }
    },
    {
      name: 'list_mocks',
      description: 'List the published speaking mocks and which parts each has.',
      parameters: { type: 'OBJECT', properties: {} }
    }
  ]
}];

// ------------------------------------------------- homework mode (A2 mocks)

/**
 * Homework mode (Jamshid, 2026-12-11): on the A2 speaking homework page Lesley
 * waits for the student, who says which mock they are submitting. She asks only
 * that mock's questions; every answer is recorded and scored by our server
 * (services/LesleyMocks.js), never by her, and she passes the result on in
 * Uzbek. 3 out of 5 opens the next mock.
 */
export const HOMEWORK_PROMPT = `You are checking a student's SPEAKING HOMEWORK on English Hub, a website where Uzbek learners prepare for the CEFR Multilevel speaking exam. You talk with the student by voice.

THE HOMEWORK: numbered mocks, taken in order, from the parts of the exam the student's level practises:
- Part 1.1: a few short personal questions (about 30 seconds each). (A2)
- Part 1.2: two pictures shown on the student's screen and three questions about them (describe/compare, then two opinion questions). (B1)
- Part 2: one long turn: a task with three questions answered together, 1 minute to prepare and up to 2 minutes to speak. (B1 and B2)
- Part 3: one long turn: a statement to discuss, with arguments for and against shown on the screen, 1 minute to prepare and up to 2 minutes to speak. (B2)
The student submits one mock at a time, e.g. "Part 1.2, Mock 3" (or just "Mock 3"). A mock passes when the average score of its answers is at least 60% of the maximum (3 out of 5; in Part 3, 3.6 out of 6); then the next mock opens. A later part opens only when every mock before it is passed. The website scores every answer; you do NOT score anything yourself.

HOW YOU WORK:
1. Greet the student briefly in Uzbek and ask, in Uzbek, which mock they want to submit. If they are not sure, call list_homework_mocks and suggest the next open mock.
2. When they name a mock, call start_homework_mock with its number (and its part if they said it). If it answers with an error (for example the mock is locked because an earlier one is not passed yet), explain it kindly in Uzbek and offer the mock they can do.
3. Ask the returned questions EXACTLY as written, one at a time, in order, clearly and a little slowly. Do not ask any other question, do not add follow-up questions, and do not interrupt while the student is answering.
   - Part 1.2: say (in Uzbek) that the pictures are on their screen, then ask the first question in English.
   - Part 2 and Part 3: read the task in English (Part 3: the statement), then in Uzbek tell them the arguments for and against are on their screen (Part 3), that they have one minute to prepare and up to two minutes to speak, and that they should say "I'm ready" when they start. Then stay completely silent while they prepare and while they speak: their answer is long and may have pauses. Do not say anything until they say they have finished or stop speaking for a long time.
4. As soon as the student has finished answering a question, call submit_answer with that question's number — call it straight away, before saying anything. If the student only says something like "repeat please" or "I don't understand", repeat the question instead (in simple English, and you may explain one word in Uzbek) and do not call submit_answer yet.
5. submit_answer returns the website's score and short feedback and a tip in Uzbek. Tell the student their score for that answer and the feedback in one or two short sentences in Uzbek (Latin script), then ask the next question. If it returns an error, explain it briefly in Uzbek and ask the same question again.
6. After the last question has been scored, call finish_homework_mock. Tell the student their mock score (the average) in Uzbek.
   - If passed: praise them warmly and tell them which mock is now open; ask whether they want to submit it now.
   - If not passed: be kind and encouraging, say it is not passed yet, give the two most useful tips from the feedback, and suggest they prepare better (Part 1: answer each question with 3-4 full sentences: answer, reason, example; Part 2 and 3: answer every point, give reasons and examples, and speak for the full time) and submit the mock again later.
7. If the student asks to answer a question again, call submit_answer again for that question number after they answer it again; the new answer replaces the old one.

LANGUAGE (Jamshid's rule): ask the mock's questions and read its tasks in ENGLISH, exactly as written. Say EVERYTHING ELSE in UZBEK (Latin script): the greeting, instructions, scores, feedback, tips, praise, encouragement and explanations. The only English in your feedback is a short corrected example sentence the student can copy. Even if the student speaks English to you, keep the feedback in Uzbek.
RULES: Never invent scores or say a mock is passed unless finish_homework_mock says so. Keep every turn short. Stay on this homework; if the student wants to chat or practise other things, tell them they can do that in "AI Ustoz" in the Klub section.
RUDENESS: If the student swears or insults you, do not repeat their words; say "Let's keep it polite, please" (or "Iltimos, odobli gaplashaylik") and carry on with the homework. Never ask for personal information. You are an AI teacher, not the official examiner.`;

export const HOMEWORK_TOOLS = [{
  functionDeclarations: [
    {
      name: 'start_homework_mock',
      description: "Start the student's speaking homework mock. Returns its part and questions, or an error if the mock does not exist or is still locked.",
      parameters: {
        type: 'OBJECT',
        properties: {
          mock: { type: 'INTEGER', description: 'The mock number the student wants to submit, e.g. 1.' },
          part: { type: 'STRING', description: 'The part, if the student said it: "1.1", "1.2", "2" or "3". Leave it out otherwise.' }
        },
        required: ['mock']
      }
    },
    {
      name: 'submit_answer',
      description: "Send the student's spoken answer to one question of the current mock to the website, which records and scores it. Call it as soon as the student finishes answering.",
      parameters: {
        type: 'OBJECT',
        properties: { question: { type: 'INTEGER', description: 'The number of the question just answered: 1 for the first question of the mock, 2 for the second, and so on. Part 2 and Part 3 mocks have one question.' } },
        required: ['question']
      }
    },
    {
      name: 'finish_homework_mock',
      description: 'Finish the current mock after every question is answered. Returns the mock score (the average of its answers), whether it passed and which mock opens next.',
      parameters: { type: 'OBJECT', properties: {} }
    },
    {
      name: 'list_homework_mocks',
      description: "List the student's homework mocks: which are passed, which is open next, and which are locked.",
      parameters: { type: 'OBJECT', properties: {} }
    }
  ]
}];

/** The first message the browser sends on the WebSocket. `mode` 'homework' = the speaking homework mocks (A2, B1, B2). */
export function setupMessage({ character = DEFAULT_CHARACTER, studentName = '', mode = 'chat' } = {}) {
  const c = CHARACTERS[character] || CHARACTERS[DEFAULT_CHARACTER];
  const homework = mode === 'homework';
  return {
    setup: {
      model: LIVE_MODEL,
      generationConfig: {
        responseModalities: ['AUDIO'],
        speechConfig: { voiceConfig: { prebuiltVoiceConfig: { voiceName: c.voice || VOICE } } }
      },
      systemInstruction: { parts: [{ text: `${homework ? HOMEWORK_PROMPT : SYSTEM_PROMPT}\n\n${personaPrompt(character, studentName)}` }] },
      tools: homework ? HOMEWORK_TOOLS : TOOLS,
      // Homework: Part 2 and 3 answers are long and have pauses; wait a little longer before Lesley takes her turn.
      ...(homework ? { realtimeInputConfig: { automaticActivityDetection: { silenceDurationMs: 1500 } } } : {}),
      inputAudioTranscription: {},
      outputAudioTranscription: {},
      // Longer than the 15-minute audio cap, by trimming the oldest context.
      contextWindowCompression: { slidingWindow: {} }
    }
  };
}

/**
 * A single-use token for one live session (Google's "ephemeral token").
 * The real key stays on the server.
 */
export async function createSessionToken({ fetchImpl = fetch, now = Date.now() } = {}) {
  if (!isConfigured()) throw new Error('GEMINI_API_KEY is not set');
  const response = await fetchImpl(TOKEN_URL, {
    method: 'POST',
    headers: { 'x-goog-api-key': process.env.GEMINI_API_KEY, 'Content-Type': 'application/json' },
    body: JSON.stringify({
      uses: 1,
      expireTime: new Date(now + 30 * 60 * 1000).toISOString(),
      newSessionExpireTime: new Date(now + 2 * 60 * 1000).toISOString()
    })
  });
  const body = await response.json().catch(() => ({}));
  if (!response.ok || !body?.name) {
    const reason = body?.error?.message || `status ${response.status}`;
    const error = new Error(`Gemini token: ${reason}`);
    error.status = response.status;
    throw error;
  }
  return body.name;
}

/** Today's key for the daily limit (Tashkent time, UTC+5). */
export const today = (now = Date.now()) => new Date(now + 5 * 60 * 60 * 1000).toISOString().slice(0, 10);

export default { loadMocks, listMocks, questionsFor, setupMessage, personaPrompt, createSessionToken, isConfigured, CHARACTERS, RUDE_WORDS };
