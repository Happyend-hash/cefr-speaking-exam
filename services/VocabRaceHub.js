import { toLatinUz } from '../utils/uzLatin.js';
import crypto from 'crypto';
import { VOCAB_PACKS } from '../content/vocabPacks.js';

/**
 * Word Sprint: a teacher picks a vocabulary pack (Destination B1, or one of
 * the English Hub books) and one or more of its units, students join with
 * the room code, and once the teacher starts it everyone races through every
 * word in those units — at their own pace, on their own device. Correct = 10
 * points + up to 10 for speed, same formula as Word Duel. There is no
 * lockstep and no waiting for anyone else: a fast, accurate student simply
 * finishes sooner. The race ends, and points are awarded, once every joined
 * student has finished or the teacher ends it early.
 *
 * Not every pack has a synonym or part of speech for each word (only
 * Destination B1 does), so a question type is only offered for a word when
 * the data for it actually exists — see buildQuestions().
 *
 * Same shape as the other game hubs: one SSE stream per browser, short POSTs
 * back, all live state in memory on this one server process.
 */

export const QUESTION_MS = 10000;
export const NEXT_MS = 900; // brief pause after an answer before the next word
export const VOCAB_RACE_STYLES = ['track', 'kart', 'rocket', 'animal'];
const DROP_GRACE_MS = 10000;
// A solo test (practice, homework, Xatolarim) waits for a student who went
// away instead of marking every remaining word wrong (2026-11-06): a phone
// that locked or left the app used to come back to a 0% homework result.
export const IDLE_PAUSE_WORDS = 3;               // unanswered words in a row → pause (stream may be dead)
const PAUSED_GIVE_UP_MS = 30 * 60 * 1000;        // a paused test nobody comes back to ends, unsaved
const CODE_CHARS = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'; // no 0/O/1/I
const CODE_LEN = 4;
const ROOM_TTL_MS = 3 * 60 * 60 * 1000; // rooms nobody ever starts are swept up

const shuffle = (list, random) => {
  const a = [...list];
  for (let i = a.length - 1; i > 0; i -= 1) {
    const j = Math.floor(random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
};

const QUESTION_TYPES = [
  { key: 'en_uz', field: 'uz', promptField: 'word', kicker: "To'g'ri o'zbekcha ma'nosini tanlang" },
  { key: 'uz_en', field: 'word', promptField: 'uz', kicker: "Inglizcha so'zni tanlang" },
  { key: 'syn', field: 'synonym', promptField: 'word', kicker: 'Eng yaqin sinonimni tanlang' },
  // SAT prep vocab (2026-12-08): packs with antonyms and English definitions get two more kinds of question.
  { key: 'ant', field: 'antonym', promptField: 'word', kicker: "Antonimini (qarama-qarshi ma'noli so'zni) tanlang" },
  { key: 'def', field: 'word', promptField: 'def', kicker: "Inglizcha ta'rifga mos so'zni tanlang" }
];

export class VocabRaceHub {
  constructor({
    packs = VOCAB_PACKS,
    now = () => Date.now(),
    setTimer = (fn, ms) => { const t = setTimeout(fn, ms); t.unref?.(); return t; },
    clearTimer = t => clearTimeout(t),
    random = Math.random,
    onFinish = () => {},
    onHomework = async () => {},
    // every answer of every player (for "Xatolarim": the words they got wrong)
    onAnswer = () => {},
    // A solo test is also kept in the database while it runs (2026-12-11, services/VocabRuns.js):
    // { start(snapshot), progress(userId, code, progress), end(userId, code) }. A restarted server
    // brings it back with restore() instead of losing it. None in tests: memory only, as before.
    store = null
  } = {}) {
    Object.assign(this, { packs, now, setTimer, clearTimer, random, onFinish, onHomework, onAnswer, store });
    // Set when this server process is shutting down (freeze()): no word is asked or settled any more.
    this.frozen = false;
    this.clients = new Map(); // id -> { user, streams, dropTimer }
    this.rooms = new Map();   // code -> room
    // id -> the code of the room this person is in. Kept apart from `clients`
    // on purpose (2026-10-31): a client entry only exists while the live
    // stream is connected, and a phone drops that stream whenever it locks or
    // the network blinks. When the room was stored on the client, a dropped
    // stream (or a test started before the stream had connected) lost the
    // link, every answer was refused as "poyga topilmadi", each word timed
    // out and the homework was saved as 0%.
    this.roomOf = new Map();
  }

  linkRoom(id, code) {
    if (code) this.roomOf.set(String(id), code);
    else this.roomOf.delete(String(id));
  }

  roomOfUser(id) {
    const code = this.roomOf.get(String(id));
    return code ? this.rooms.get(code) || null : null;
  }

  pack(key) {
    return this.packs.find(p => p.key === key);
  }

  // ------------------------------------------------- kept across restarts

  /** Writes to the database store, never waiting and never breaking the test if it fails. */
  persist(fn) {
    if (!this.store || this.frozen) return;
    try { Promise.resolve(fn(this.store)).catch(() => {}); } catch { /* the test goes on in memory */ }
  }

  /** How far a solo player got: `cursor` is the next word to ask. */
  runProgress(player, cursor = player.cursor) {
    return {
      cursor, score: player.score, correct: player.correct, streak: player.streak, best: player.best,
      answered: player.answered || 0, missed: player.missed, results: player.results || []
    };
  }

  /** Everything needed to bring a solo test back on another server process. */
  runSnapshot(room, player) {
    return {
      userId: player.user.id, code: room.code, packKey: room.packKey, packTitle: room.packTitle, unitIds: room.unitIds,
      style: room.style, homework: room.homework || null, review: Boolean(room.review), words: room.pool.length,
      qs: player.qs, startedAt: room.startedAt, progress: this.runProgress(player)
    };
  }

  /**
   * A solo test this process did not start (the server restarted while it ran): it comes back
   * paused at the word it stopped at, and goes on when the student is back (resume()).
   * Returns the room, or null when it cannot be brought back.
   */
  restore(snap) {
    if (this.frozen || !snap?.userId || !Array.isArray(snap.qs) || !snap.qs.length) return null;
    const userId = String(snap.userId);
    const current = this.roomOfUser(userId);
    if (current && !current.over) return current;
    if (this.rooms.has(snap.code)) return null;
    const p = snap.progress || {};
    const c = this.clients.get(userId);
    const player = {
      user: { id: userId, name: c?.user?.name, premium: c?.user?.premium, avatar: c?.user?.avatar },
      qs: snap.qs, cursor: Math.min(Math.max(Number(p.cursor) || 0, 0), snap.qs.length),
      score: p.score || 0, correct: p.correct || 0, streak: p.streak || 0, best: p.best || 0,
      answered: p.answered || 0, missed: Array.isArray(p.missed) ? p.missed : [], results: Array.isArray(p.results) ? p.results : [],
      finished: false, finishedAt: null, timer: null, askedAt: 0, idle: 0, paused: true
    };
    const room = {
      homework: snap.homework || null, review: Boolean(snap.review), optionPool: null,
      code: snap.code, hostId: null, solo: true, packKey: snap.packKey, packTitle: snap.packTitle || '',
      unitIds: snap.unitIds || [], pool: { length: snap.words || snap.qs.length },
      style: VOCAB_RACE_STYLES.includes(snap.style) ? snap.style : 'track',
      players: new Map([[userId, player]]),
      started: true, over: false, createdAt: this.now(), startedAt: snap.startedAt || this.now(), restored: true
    };
    this.rooms.set(room.code, room);
    this.linkRoom(userId, room.code);
    if (player.cursor >= player.qs.length) { this.finishPlayer(room, player); return room; }
    player.giveUp = this.setTimer(() => { if (player.paused && !room.over && !this.frozen) this.finish(room); }, PAUSED_GIVE_UP_MS);
    return room;
  }

  /**
   * This server process is shutting down (2026-12-11): stop every clock so no word is marked
   * wrong and no result is saved here any more. The tests stay in the database and the new
   * process carries them on.
   */
  freeze() {
    this.frozen = true;
    for (const room of this.rooms.values()) {
      for (const player of room.players.values()) {
        if (player.timer) { this.clearTimer(player.timer); player.timer = null; }
        if (player.giveUp) { this.clearTimer(player.giveUp); player.giveUp = null; }
      }
    }
  }

  // ---------------------------------------------------------- transport

  send(id, event, data = {}) {
    const c = this.clients.get(String(id));
    if (!c) return;
    const frame = `event: ${event}\ndata: ${JSON.stringify(data)}\n\n`;
    for (const s of c.streams) { try { s.write(frame); } catch { /* removed on close */ } }
  }

  broadcast(room, event, data = {}) {
    this.send(room.hostId, event, data);
    for (const id of room.players.keys()) this.send(id, event, data);
  }

  connect(user, stream) {
    const id = String(user.id);
    const c = this.clients.get(id) || { user: { ...user, id }, streams: new Set(), dropTimer: null };
    c.user = { ...c.user, ...user, id };
    c.streams.add(stream);
    if (c.dropTimer) { this.clearTimer(c.dropTimer); c.dropTimer = null; }
    this.clients.set(id, c);
    const room = this.roomOfUser(id);
    const me = room?.players.get(id);
    this.send(id, 'hello', { you: id, room: room ? this.view(room, id) : null });
    if (me?.paused && !room.over) this.resume(id);   // back after going away: the waiting word comes now
  }

  disconnect(id, stream) {
    const c = this.clients.get(String(id));
    if (!c) return;
    c.streams.delete(stream);
    if (c.streams.size) return;
    c.dropTimer = this.setTimer(() => this.clients.delete(String(id)), DROP_GRACE_MS);
  }

  // -------------------------------------------------------------- rooms

  person(id) {
    const u = this.clients.get(String(id))?.user || {};
    return { id: String(id), name: u.name || "O'quvchi", premium: Boolean(u.premium), avatar: u.avatar || null };
  }

  /** The words of some units; `perUnit` takes at most that many random words from each unit (the general test). */
  pool(pack, unitIds, perUnit = 0) {
    const wanted = new Set(unitIds.map(String));
    const out = [];
    for (const u of pack.units) {
      if (!wanted.has(String(u.id))) continue;
      const words = perUnit ? shuffle(u.words, this.random).slice(0, perUnit) : u.words;
      for (const w of words) {
        // A word with several synonyms / antonyms (SAT prep vocab): one of them, at random, is the answer this time.
        const pick = list => (Array.isArray(list) && list.length ? list[Math.floor(this.random() * list.length)] : undefined);
        out.push({
          unitId: String(u.id), word: w.word, pos: w.pos, synonym: w.synonym || pick(w.synonyms), uz: toLatinUz(w.uz),
          ...(w.antonyms ? { antonym: pick(w.antonyms), antonyms: w.antonyms } : {}),
          ...(w.synonyms ? { synonyms: w.synonyms } : {}),
          ...(w.def ? { def: w.def } : {})
        });
      }
    }
    return out;
  }

  makeCode() {
    for (let attempt = 0; attempt < 50; attempt += 1) {
      let code = '';
      for (let i = 0; i < CODE_LEN; i += 1) code += CODE_CHARS[Math.floor(this.random() * CODE_CHARS.length)];
      if (!this.rooms.has(code)) return code;
    }
    return crypto.randomUUID().slice(0, 8).toUpperCase();
  }

  /** hostId must already be checked as staff by the route. */
  create(hostId, packKey, unitIds, style) {
    hostId = String(hostId);
    const pack = this.pack(packKey);
    if (!pack) return { ok: false, reason: 'Bu lug’at to’plami topilmadi' };
    const ids = [...new Set((unitIds || []).map(String))].filter(id => pack.units.some(u => String(u.id) === id));
    if (!ids.length) return { ok: false, reason: 'Kamida bitta bo’lim tanlang' };
    const pool = this.pool(pack, ids);
    if (!pool.length) return { ok: false, reason: 'Bu bo’limlarda so’z topilmadi' };

    this.sweep();
    const code = this.makeCode();
    const room = {
      code, hostId, solo: false, packKey: pack.key, packTitle: pack.title, unitIds: ids, pool,
      style: VOCAB_RACE_STYLES.includes(style) ? style : 'track',
      players: new Map(), // id -> { user, qs, cursor, score, correct, streak, best, missed, finished, finishedAt, timer, askedAt }
      started: false, over: false, createdAt: this.now()
    };
    this.rooms.set(code, room);
    this.linkRoom(hostId, code);
    return { ok: true, code, words: pool.length, style: room.style };
  }

  /**
   * A student practicing on their own: no teacher, no room code, no one to
   * wait for. Same pack/unit picker as a teacher's room, but it starts the
   * very first question immediately and hands it back in the response (not
   * just over SSE) so there's no reconnect race for that first render.
   * `hostId: null` throughout means every host-only check (`room.hostId ===
   * userId`) simply never matches a real user id, so a solo room can safely
   * reuse ask()/answer()/settle()/finishPlayer() unchanged.
   */
  solo(userId, packKey, unitIds, style, { homework = null, perUnit = 0, review = null } = {}) {
    userId = String(userId);
    const pack = this.pack(packKey);
    if (!pack) return { ok: false, reason: 'Bu lug’at to’plami topilmadi' };
    // A revision test ("Xatolarim"): only the words given, from whichever units they are in.
    if (Array.isArray(review)) unitIds = [...new Set(review.map(r => String(r.unitId)))];
    const ids = [...new Set((unitIds || []).map(String))].filter(id => pack.units.some(u => String(u.id) === id));
    if (!ids.length) return { ok: false, reason: Array.isArray(review) ? 'Takrorlash uchun so‘z qolmadi' : 'Kamida bitta bo’lim tanlang' };
    let pool = this.pool(pack, ids, perUnit);
    let optionPool = null;
    if (Array.isArray(review)) {
      const wanted = new Set(review.map(r => `${r.unitId}\u0000${r.word}`));
      optionPool = pool;                     // wrong options still come from the whole units
      pool = pool.filter(e => wanted.has(`${e.unitId}\u0000${e.word}`));
    }
    if (!pool.length) return { ok: false, reason: 'Bu bo’limlarda so’z topilmadi' };

    this.sweep();
    const c = this.clients.get(userId);
    // A second solo practice started while an earlier one of this student's
    // own is still open (e.g. a double-click) -- there's no teacher who'll
    // ever end that one, so close it out now instead of leaking it.
    const prev = this.roomOfUser(userId);
    if (prev && prev.solo && !prev.over) this.finish(prev);

    const code = this.makeCode();
    const player = {
      user: { id: userId, name: c?.user?.name, premium: c?.user?.premium, avatar: c?.user?.avatar },
      qs: null, cursor: 0, score: 0, correct: 0, streak: 0, best: 0, missed: [],
      finished: false, finishedAt: null, timer: null, askedAt: 0, results: []
    };
    const room = {
      homework,   // { courseStudentId, kind: 'unit' | 'general', ... } — "Uyga vazifani topshirish"
      review: Array.isArray(review),   // a revision test of the student's own mistakes
      optionPool,
      code, hostId: null, solo: true, packKey: pack.key, packTitle: pack.title, unitIds: ids, pool,
      style: VOCAB_RACE_STYLES.includes(style) ? style : 'track',
      players: new Map([[userId, player]]),
      started: true, over: false, createdAt: this.now(), startedAt: this.now()
    };
    this.rooms.set(code, room);
    this.linkRoom(userId, code);
    player.qs = this.buildQuestions(room);
    this.send(userId, 'start', { total: player.qs.length });
    this.ask(room, player, 0);
    this.persist(store => store.start(this.runSnapshot(room, player)));
    return { ok: true, code, words: pool.length, style: room.style, question: this.questionView(player) };
  }

  /** The teacher picking a visual race style, any time before the race starts. */
  setStyle(hostId, style) {
    hostId = String(hostId);
    const room = this.roomOfUser(hostId);
    if (!room || room.hostId !== hostId) return { ok: false, reason: 'Xona topilmadi' };
    if (room.started) return { ok: false, reason: 'Poyga allaqachon boshlangan' };
    if (!VOCAB_RACE_STYLES.includes(style)) return { ok: false, reason: 'Noma’lum uslub' };
    room.style = style;
    this.broadcast(room, 'roster', this.roomSummary(room));
    return { ok: true, style };
  }

  sweep() {
    const cutoff = this.now() - ROOM_TTL_MS;
    for (const [code, room] of this.rooms) {
      if (!room.started && room.createdAt < cutoff) this.rooms.delete(code);
    }
  }

  /**
   * The shared, unpersonalized room state — safe to send to everyone in the
   * room with a single broadcast (unlike view(), it never says who the host
   * is, so it can't leak that flag to whoever isn't).
   */
  roomSummary(room) {
    const roster = [...room.players.values()].map(p => ({
      ...this.person(p.user.id), correct: p.correct, total: p.qs?.length || 0, cursor: p.cursor,
      finished: p.finished, finishedAt: p.finishedAt, score: p.score
    }));
    const base = {
      code: room.code, packKey: room.packKey, packTitle: room.packTitle, unitIds: room.unitIds, words: room.pool.length,
      style: room.style, started: room.started, over: room.over, solo: Boolean(room.solo), roster
    };
    return room.over ? { ...base, podium: this.podium(room) } : base;
  }

  /** A snapshot personalized for one client — used for the one-off 'hello' on (re)connect. */
  view(room, forId) {
    const isHost = String(forId) === room.hostId;
    const summary = this.roomSummary(room);
    if (room.over || isHost || !room.started) return { ...summary, isHost };
    const me = room.players.get(String(forId));
    if (!me) return { ...summary, isHost };
    if (me.finished) return { ...summary, isHost, you: { finished: true, score: me.score, correct: me.correct, total: me.qs.length } };
    return { ...summary, isHost, you: this.questionView(me) };
  }

  join(userId, code) {
    userId = String(userId);
    const room = this.rooms.get(String(code || '').toUpperCase());
    if (!room) return { ok: false, reason: 'Xona topilmadi — kodni tekshiring' };
    if (room.over) return { ok: false, reason: 'Bu poyga tugagan' };
    if (userId === room.hostId) return { ok: false, reason: 'Siz bu xonaning o’qituvchisisiz' };
    let player = room.players.get(userId);
    if (!player) {
      if (room.started) return { ok: false, reason: 'Poyga allaqachon boshlangan — keyingisini kuting' };
      const c = this.clients.get(userId);
      player = {
        user: { id: userId, name: c?.user?.name, premium: c?.user?.premium, avatar: c?.user?.avatar },
        qs: null, cursor: 0, score: 0, correct: 0, streak: 0, best: 0, missed: [],
        finished: false, finishedAt: null, timer: null, askedAt: 0
      };
      room.players.set(userId, player);
    }
    this.linkRoom(userId, room.code);
    this.broadcast(room, 'roster', this.roomSummary(room));
    return { ok: true, code: room.code };
  }

  buildQuestions(room) {
    const picked = shuffle(room.pool, this.random);
    return picked.map(entry => {
      // Not every pack has a synonym or part of speech (only Destination B1
      // does) — only offer a question type this word actually has data for.
      const available = QUESTION_TYPES.filter(t => entry[t.field] && entry[t.promptField]);
      const type = available[Math.floor(this.random() * available.length)] || QUESTION_TYPES[0];
      const correctText = entry[type.field];
      const promptText = entry[type.promptField];
      const seen = new Set([correctText]);
      // Never offer another right answer as a wrong one: a different synonym of this word for a synonym
      // question, another antonym for an antonym question, or the word itself.
      const alsoRight = new Set([...(type.key === 'syn' ? entry.synonyms || [] : []), ...(type.key === 'ant' ? entry.antonyms || [] : []), type.key === 'syn' || type.key === 'ant' ? entry.word : null]
        .filter(Boolean).map(x => String(x).trim().toLowerCase()));
      const source = room.optionPool || room.pool;
      const sameUnit = shuffle(source.filter(e => e.unitId === entry.unitId && e.word !== entry.word), this.random);
      const others = shuffle(source.filter(e => e.unitId !== entry.unitId && e.word !== entry.word), this.random);
      const distractors = [];
      for (const src of [sameUnit, others]) {
        for (const cand of src) {
          if (distractors.length >= 3) break;
          const val = cand[type.field];
          if (!val || seen.has(val) || alsoRight.has(String(val).trim().toLowerCase())) continue;
          // Two words with the same meaning (e.g. "on cloud nine" / "on top of
          // the world"): never offer the other one as a "wrong" answer.
          if (cand[type.promptField] && String(cand[type.promptField]).trim().toLowerCase() === String(promptText).trim().toLowerCase()) continue;
          seen.add(val);
          distractors.push(val);
        }
        if (distractors.length >= 3) break;
      }
      while (distractors.length < 3) distractors.push(`${correctText} `);
      const options = shuffle([correctText, ...distractors], this.random);
      return {
        kicker: type.kicker, prompt: promptText, pos: type.promptField === 'word' ? entry.pos : null,
        options, answer: options.indexOf(correctText), word: entry.word, uz: entry.uz, unitId: entry.unitId
      };
    });
  }

  start(hostId) {
    hostId = String(hostId);
    const room = this.roomOfUser(hostId);
    if (!room || room.hostId !== hostId) return { ok: false, reason: 'Xona topilmadi' };
    if (room.started) return { ok: false, reason: 'Poyga allaqachon boshlangan' };
    if (!room.players.size) return { ok: false, reason: 'Hali hech kim qo’shilmadi' };
    room.started = true;
    room.startedAt = this.now();
    for (const player of room.players.values()) {
      player.qs = this.buildQuestions(room);
      this.send(player.user.id, 'start', { total: player.qs.length });
      this.ask(room, player, 0);
    }
    this.broadcast(room, 'started', this.roomSummary(room));
    return { ok: true };
  }

  questionView(player) {
    const q = player.qs[player.cursor];
    // Time left on this word (a resync mid-word must not hand out a fresh 10 s).
    const left = player.paused ? QUESTION_MS : Math.max(1000, player.askedAt + QUESTION_MS - this.now());
    return { i: player.cursor, total: player.qs.length, kicker: q.kicker, prompt: q.prompt, pos: q.pos, options: q.options, seconds: Math.round(left / 1000) };
  }

  connected(id) {
    return Boolean(this.clients.get(String(id))?.streams?.size);
  }

  /** Should this solo player's test wait instead of asking the next word? */
  shouldPause(room, player) {
    if (!room.solo) return false;                 // a teacher's class race keeps everyone on the clock
    const idle = player.idle || 0;
    return Boolean(player.away) || idle >= IDLE_PAUSE_WORDS || (idle >= 1 && !this.connected(player.user.id));
  }

  pause(room, player, next) {
    player.paused = true;
    player.cursor = next;
    if (player.timer) { this.clearTimer(player.timer); player.timer = null; }
    if (player.giveUp) this.clearTimer(player.giveUp);
    player.giveUp = this.setTimer(() => { if (player.paused && !room.over && !this.frozen) this.finish(room); }, PAUSED_GIVE_UP_MS);
  }

  /** The student is back (or asked where they are): carry on from the waiting word. */
  resume(userId) {
    userId = String(userId);
    const room = this.roomOfUser(userId);
    const player = room?.players.get(userId);
    if (!room || !player) return { ok: false, reason: 'poyga topilmadi' };
    player.away = false;
    if (player.paused && !room.over && !player.finished) {
      player.paused = false;
      player.idle = 0;
      if (player.giveUp) { this.clearTimer(player.giveUp); player.giveUp = null; }
      this.ask(room, player, player.cursor);
    }
    return { ok: true, room: this.view(room, userId) };
  }

  /** The app went to the background: finish this word, then wait. */
  away(userId) {
    userId = String(userId);
    const room = this.roomOfUser(userId);
    const player = room?.players.get(userId);
    if (room?.solo && player && !player.finished) player.away = true;
    return { ok: true };
  }

  ask(room, player, i) {
    if (room.over || player.finished || this.frozen) return;
    player.cursor = i;
    player.paused = false;
    player.askedAt = this.now();
    this.send(player.user.id, 'question', this.questionView(player));
    player.timer = this.setTimer(() => this.timeout(room.code, player.user.id, i), QUESTION_MS + 500);
  }

  timeout(code, userId, i) {
    const room = this.rooms.get(code);
    const player = room?.players.get(String(userId));
    if (!room || !player || player.cursor !== i || player.finished || player.paused || this.frozen) return;
    player.idle = (player.idle || 0) + 1;
    this.settle(room, player, null, QUESTION_MS);
  }

  answer(userId, i, choice) {
    userId = String(userId);
    const room = this.roomOfUser(userId);
    const player = room?.players.get(userId);
    if (!room || !player || player.finished) return { ok: false, reason: 'poyga topilmadi' };
    // Shutting down: the student's screen catches up with the new server process (resume).
    if (player.paused || this.frozen) return { ok: false, reason: 'kech qoldingiz' };
    if (Number(i) !== player.cursor) return { ok: false, reason: 'kech qoldingiz' };
    const ms = this.now() - player.askedAt;
    if (ms > QUESTION_MS + 500) return { ok: false, reason: 'vaqt tugadi' };
    if (player.timer) { this.clearTimer(player.timer); player.timer = null; }
    const pick = Number(choice);
    const q = player.qs[i];
    if (!Number.isInteger(pick) || pick < 0 || pick >= q.options.length) return { ok: false, reason: 'noto’g’ri tanlov' };
    player.idle = 0;
    player.answered = (player.answered || 0) + 1;
    player.away = false;
    const reveal = this.settle(room, player, pick, ms);
    // The reveal comes back in the reply as well as over the stream, so a
    // phone whose stream is reconnecting still sees whether it was right.
    return { ok: true, reveal };
  }

  settle(room, player, pick, ms) {
    const q = player.qs[player.cursor];
    const correct = pick !== null && pick === q.answer;
    let gained = 0;
    if (correct) {
      gained = 10 + Math.round(10 * Math.max(0, 1 - ms / QUESTION_MS));
      player.correct += 1;
      player.streak += 1;
      player.best = Math.max(player.best, player.streak);
      player.score += gained;
    } else {
      player.streak = 0;
      player.missed.push({ word: q.word, uz: q.uz });
    }
    (player.results ||= []).push({ unitId: q.unitId, word: q.word, correct });
    if (room.solo) this.persist(store => store.progress(player.user.id, room.code, this.runProgress(player, player.cursor + 1)));
    try {
      Promise.resolve(this.onAnswer({
        userId: player.user.id, packKey: room.packKey, packTitle: room.packTitle, unitId: q.unitId,
        word: q.word, uz: q.uz, correct, review: Boolean(room.review)
      })).catch(() => {});
    } catch { /* never let saving a mistake break the test */ }
    const reveal = { i: player.cursor, answer: q.answer, picked: pick, gained, score: player.score, streak: player.streak };
    this.send(player.user.id, 'reveal', reveal);
    const next = player.cursor + 1;
    // Broadcast (not just to the host) so every player's own screen can show
    // a live race track too, not only the teacher's. `cursor` is words
    // completed so far (right or wrong) -- what places a runner on the
    // shared track, since a fast-but-wrong student still moved forward.
    this.broadcast(room, 'progress', {
      id: player.user.id, correct: player.correct, total: player.qs.length, cursor: next,
      score: player.score, finished: false, finishedAt: null
    });

    this.setTimer(() => {
      if (room.over || this.frozen) return;
      if (next >= player.qs.length) this.finishPlayer(room, player);
      else if (this.shouldPause(room, player)) this.pause(room, player, next);
      else this.ask(room, player, next);
    }, NEXT_MS);
    return reveal;
  }

  /** A homework test's result: overall percent and a percent per unit (by unit id). */
  homeworkResult(player) {
    const byUnit = {};
    for (const r of player.results || []) {
      const u = (byUnit[r.unitId] ||= { correct: 0, total: 0, missed: [] });
      u.total += 1;
      if (r.correct) u.correct += 1;
      else if (r.word) u.missed.push(r.word);
    }
    const total = player.qs.length;
    return {
      percent: total ? Math.round((player.correct / total) * 100) : 0,
      correct: player.correct, total,
      perUnit: Object.fromEntries(Object.entries(byUnit).map(([id, u]) => [id, Math.round((u.correct / u.total) * 100)])),
      // which words were missed in each unit, out of how many: learning them in "Xatolarim" raises the result
      wordsByUnit: Object.fromEntries(Object.entries(byUnit).map(([id, u]) => [id, { total: u.total, missed: [...new Set(u.missed)] }]))
    };
  }

  finishPlayer(room, player) {
    player.finished = true;
    player.finishedAt = this.now();
    if (player.giveUp) { this.clearTimer(player.giveUp); player.giveUp = null; }
    // A homework test where not a single word was answered is not a result:
    // nothing is saved, so it can never replace a real one with 0%.
    const unanswered = room.homework && !(player.answered > 0);
    const homework = room.homework && !unanswered ? { ...room.homework, ...this.homeworkResult(player) } : null;
    this.send(player.user.id, 'finished-you', {
      score: player.score, correct: player.correct, total: player.qs.length, missed: player.missed,
      homework: room.homework ? { percent: homework ? homework.percent : 0, kind: room.homework.kind, label: room.homework.label, retake: Boolean(room.homework.retake), saved: null } : null
    });
    if (unanswered) {
      this.send(player.user.id, 'homework-saved', { ok: false, reason: 'Hech bir so‘zga javob berilmadi — natija saqlanmadi. Testni qaytadan topshiring.' });
    }
    if (homework) {
      // Saved by the route (CourseStudent); the student is told when it is in.
      Promise.resolve(this.onHomework({ userId: player.user.id, homework, code: room.code }))
        // A weekend resubmission (2026-12-12) also says whether it raised the unit, and the score the unit keeps.
        .then(out => this.send(player.user.id, 'homework-saved', { ok: true, percent: homework.percent, ...(out && typeof out === 'object' && out.retake ? { raised: Boolean(out.raised), before: out.before ?? null } : {}) }))
        .catch(error => this.send(player.user.id, 'homework-saved', { ok: false, reason: error?.message || 'saqlanmadi' }));
    }
    this.broadcast(room, 'progress', {
      id: player.user.id, correct: player.correct, total: player.qs.length, cursor: player.qs.length,
      score: player.score, finished: true, finishedAt: player.finishedAt
    });
    if ([...room.players.values()].every(p => p.finished)) this.finish(room);
  }

  podium(room) {
    const ranked = [...room.players.values()]
      .map(p => ({ player: p, points: p.score, finishedAt: p.finishedAt }))
      .sort((a, b) => b.points - a.points || (a.finishedAt ?? Infinity) - (b.finishedAt ?? Infinity));
    return ranked.map((r, i) => ({
      id: r.player.user.id, ...this.person(r.player.user.id),
      points: r.points, correct: r.player.correct, total: r.player.qs?.length || 0, rank: i + 1
    }));
  }

  /** Ends the room now, whether or not everyone has finished. */
  finish(room) {
    if (room.over) return;
    room.over = true;
    for (const player of room.players.values()) if (player.timer) this.clearTimer(player.timer);
    const podium = this.podium(room);
    // A solo student already got their own 'finished-you' (score + missed
    // words) -- there's no one else's podium to show them, so skip 'over'
    // and let them stay on that recap instead of flashing to a 1-name podium.
    if (!room.solo) this.broadcast(room, 'over', this.roomSummary(room));
    // Over: nothing to bring back after a restart.
    if (room.solo) for (const id of room.players.keys()) this.persist(store => store.end(id, room.code));
    for (const id of room.players.keys()) {
      if (this.roomOf.get(id) === room.code) this.linkRoom(id, null);
    }
    this.onFinish({ code: room.code, results: podium.map(r => ({ id: r.id, points: r.points, rank: r.rank })) });
    this.setTimer(() => {
      this.rooms.delete(room.code);
      for (const [id, code] of this.roomOf) if (code === room.code) this.roomOf.delete(id);
    }, ROOM_TTL_MS);
  }

  /** The teacher ending the race early. */
  end(hostId) {
    hostId = String(hostId);
    const room = this.roomOfUser(hostId);
    if (!room || room.hostId !== hostId) return { ok: false, reason: 'Xona topilmadi' };
    this.finish(room);
    return { ok: true };
  }

  /** A student leaving before the race is over: their spot just stops progressing. */
  leave(userId) {
    userId = String(userId);
    const room = this.roomOfUser(userId);
    this.linkRoom(userId, null);
    if (!room) return;
    // No teacher will ever end a solo room, so leaving it early is the only
    // signal that it's abandoned -- close it out (awarding whatever score
    // was earned so far) instead of leaving it in memory until its TTL.
    if (room.solo) { this.finish(room); return; }
    if (room.hostId === userId) return;
    const player = room.players.get(userId);
    if (player?.timer) this.clearTimer(player.timer);
  }
}

export default VocabRaceHub;
