/*
 * So'z o'yinlari — word games (2026-12-14, Jamshid: "bolalarning lug'at yodlashini interactive qilamiz …
 * har bir so'zning american accentdagi talaffuzi bo'lishi kerak").
 *
 * Thirteen games on one engine (server: routes/wordGames.js, services/WordGames.js): every game asks
 * for words of any vocabulary book, plays them and sends back which were right; the server moves each
 * word's Leitner box (words a student is forgetting come back first), adds XP and the daily streak,
 * and puts wrong words into Xatolarim. Every English word is read by the American AI voice (the
 * server's en-US neural voice; the browser's en-US voice when there is none).
 *
 * The app mounts it into <div id="wg" data-persist="wg"> (public/app.js, screen "word-games").
 * Open to every student since 2026-12-17: a course student plays their level's plan books; anyone
 * else picks a level (remembered in localStorage wgLevel) and any book.
 */
(() => {
  'use strict';

  const G = {
    el: null, api: null, token: () => '', view: 'home', me: null, book: null, units: new Set(), error: '', loading: false,
    run: null, result: null, audio: new Map(), player: null, voices: null
  };

  // ------------------------------------------------------------ helpers
  const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const shuffle = list => { const a = [...list]; for (let i = a.length - 1; i > 0; i -= 1) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const norm = s => String(s || '').toLowerCase().replace(/[’`]/g, "'").replace(/[^a-z' -]/g, ' ').replace(/-/g, ' ').replace(/\s+/g, ' ').trim();
  const store = { get: k => { try { return localStorage.getItem(k); } catch { return null; } }, set: (k, v) => { try { localStorage.setItem(k, v); } catch { /* private mode */ } } };
  const mmss = s => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`;
  function lev(a, b) {
    const m = a.length, n = b.length;
    if (!m || !n) return Math.max(m, n);
    let prev = Array.from({ length: n + 1 }, (_, j) => j);
    for (let i = 1; i <= m; i += 1) {
      const cur = [i];
      for (let j = 1; j <= n; j += 1) cur[j] = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
      prev = cur;
    }
    return prev[n];
  }
  const close = (heard, target) => { const a = norm(heard), b = norm(target); return a === b || a.includes(b) || (b.length >= 4 && 1 - lev(a, b) / Math.max(a.length, b.length) >= 0.75); };

  const GAMES = [
    { id: 'sprint', name: '60 soniya', icon: '⚡', desc: 'Bir daqiqada iloji boricha ko‘p to‘g‘ri javob. Ketma-ket javoblar ballni ko‘paytiradi.', need: 'any', n: 30, tone: '#f59e0b' },
    { id: 'match', name: 'Juftini top', icon: '🃏', desc: 'Kartalarni ochib, so‘z va uning ma’nosini juftlang.', need: 'any', n: 12, tone: '#6366f1' },
    { id: 'rain', name: 'So‘z yomg‘iri', icon: '🌧️', desc: 'Ma’nosiga mos so‘zni yerga tushmasdan bosing.', need: 'any', n: 15, tone: '#0ea5e9' },
    { id: 'balloon', name: 'Shar', icon: '🎈', desc: 'So‘zni harfma-harf toping — har xato sharni kichraytiradi.', need: 'single', n: 6, tone: '#ec4899' },
    { id: 'scramble', name: 'Harflarni ter', icon: '🔤', desc: 'Aralash harflardan so‘zni yig‘ing.', need: 'single', n: 8, tone: '#14b8a6' },
    { id: 'listen', name: 'Eshit va yoz', icon: '🎧', desc: 'Amerikacha talaffuzni tinglang va so‘zni yozing.', need: 'speak', n: 10, tone: '#8b5cf6' },
    { id: 'synonym', name: 'Sinonim', icon: '🔗', desc: 'So‘zning ma’nodoshini (yoki inglizcha izohini) toping.', need: 'synonym', n: 12, tone: '#22c55e' },
    { id: 'search', name: 'So‘z qidirish', icon: '🔍', desc: 'Harflar orasidan yashiringan so‘zlarni toping.', need: 'single', n: 8, tone: '#f97316' },
    { id: 'crossword', name: 'Krossvord', icon: '✏️', desc: 'O‘zbekcha ma’nosiga qarab krossvordni to‘ldiring.', need: 'single', n: 8, tone: '#0f766e' },
    { id: 'say', name: 'Ayt va o‘t', icon: '🎤', desc: 'So‘zni ovoz chiqarib ayting — sayt talaffuzingizni tekshiradi.', need: 'speak', n: 8, tone: '#e11d48' },
    { id: 'boss', name: 'Boss jangi', icon: '👾', desc: 'Har to‘g‘ri javob bossga zarba beradi. 3 ta yuragingiz bor.', need: 'any', n: 14, tone: '#7c3aed' },
    { id: 'gap', name: 'Gapda ishlat', icon: '📝', desc: 'Gapdagi bo‘sh joyga to‘g‘ri so‘zni qo‘ying.', need: 'any', n: 10, tone: '#2563eb' }
  ];
  const gameOf = id => GAMES.find(g => g.id === id) || (id === 'daily' ? { id: 'daily', name: 'Kunlik so‘z', icon: '📅', tone: '#a16207' } : null);

  // ------------------------------------------------------------ voice (American)
  async function audioUrl(id) {
    if (G.audio.has(id)) return G.audio.get(id);
    const p = fetch(`/api/word-games/audio/${encodeURIComponent(id)}`, { headers: G.token() ? { Authorization: `Bearer ${G.token()}` } : {} })
      .then(async r => (r.status === 200 ? URL.createObjectURL(await r.blob()) : null)).catch(() => null);
    G.audio.set(id, p);
    const url = await p;
    if (!url) G.audio.delete(id);
    return url;
  }
  const prefetch = words => { words.slice(0, 6).forEach(w => audioUrl(w.id)); };
  function usVoice() {
    try {
      const all = speechSynthesis.getVoices();
      return all.find(v => /en[-_]US/i.test(v.lang) && /Google|Natural|Samantha|Aria|Jenny|Ava|Allison/i.test(v.name)) || all.find(v => /en[-_]US/i.test(v.lang)) || null;
    } catch { return null; }
  }
  async function say(w, rate = 1) {
    if (!w) return;
    try { G.player?.pause(); } catch { /* none */ }
    try { speechSynthesis.cancel(); } catch { /* none */ }
    const url = await audioUrl(w.id);
    if (url) {
      G.player = G.player || new Audio();
      G.player.src = url;
      G.player.playbackRate = rate;
      G.player.preservesPitch = true;
      G.player.play().catch(() => {});
      return;
    }
    try {
      const u = new SpeechSynthesisUtterance(w.say || w.word);
      u.lang = 'en-US'; u.rate = 0.9 * rate;
      const v = usVoice();
      if (v) u.voice = v;
      speechSynthesis.speak(u);
    } catch { /* no voice */ }
  }
  const speaker = (w, label = '') => `<button type="button" class="wg-say" data-say="${esc(w.id)}" aria-label="${esc(`${w.say || w.word} — tinglash`)}">🔊${label ? ` <span>${esc(label)}</span>` : ''}</button>`;

  // ------------------------------------------------------------ data
  async function load() {
    G.loading = true; G.error = ''; draw();
    try {
      const lv = store.get('wgLevel');
      G.me = await G.api(`/word-games/me${lv ? `?level=${encodeURIComponent(lv)}` : ''}`);
      const saved = store.get('wgBook');
      const pick = G.me.books.find(b => b.key === saved) || G.me.books.find(b => b.key === G.me.plan[0]) || G.me.books[0];
      if (!G.book || !G.me.books.some(b => b.key === G.book)) G.book = pick?.key || null;
    } catch (error) { G.error = error.message; }
    G.loading = false; draw();
  }
  const bookOf = key => G.me?.books.find(b => b.key === key) || null;

  // ------------------------------------------------------------ views
  function draw() {
    if (!G.el) return;
    if (G.view === 'play' && G.run) return;          // a game draws itself
    G.el.innerHTML = G.view === 'result' ? resultView() : homeView();
  }

  function homeView() {
    if (G.loading && !G.me) return '<div class="wg-center"><span class="spinner"></span></div>';
    if (!G.me) return `<div class="wg-card"><p class="error">${esc(G.error || 'O‘yinlar ochilmadi.')}</p><button class="btn" data-act="reload">Qayta urinish</button></div>`;
    const s = G.me.stats;
    const b = bookOf(G.book);
    const pct = Math.round(((s.xp - s.from) / Math.max(1, s.to - s.from)) * 100);
    const planBooks = G.me.books.filter(x => x.plan);
    const other = G.me.books.filter(x => !x.plan);
    const unitChips = b ? b.units.map(u => `<button type="button" class="wg-chip ${G.units.has(u.id) ? 'is-on' : ''}" data-unit="${esc(u.id)}" aria-pressed="${G.units.has(u.id)}">${esc(u.id)}. ${esc(u.title)}</button>`).join('') : '';
    return `<div class="wg">
      <section class="wg-hero">
        <div class="wg-hero-top"><div><p class="wg-kicker">So‘z o‘yinlari · ${esc(G.me.level)}</p><h1>O‘ynab yodlang</h1></div>
          <div class="wg-streak ${s.playedToday ? 'is-lit' : ''}" title="Kunlik seriya"><b>🔥 ${s.streak}</b><small>kun</small></div></div>
        <div class="wg-lvl"><span><b>${s.level}-daraja</b> · ${s.xp} XP</span><span>${s.to - s.xp} XP keyingi darajagacha</span></div>
        <div class="wg-bar"><span style="width:${Math.max(3, pct)}%"></span></div>
        <p class="wg-hero-note">${s.playedToday ? 'Bugun o‘ynadingiz — seriya davom etmoqda.' : 'Bugun bitta o‘yin o‘ynasangiz, seriya davom etadi.'}</p>
      </section>

      ${G.me.course ? '' : `<section class="wg-card wg-levels"><div class="wg-h"><h2>Darajangiz</h2><span>kitoblar shu darajaga qarab tanlanadi</span></div>
        <div class="wg-chips">${(G.me.levels || []).map(l => `<button type="button" class="wg-chip ${l === G.me.level ? 'is-on' : ''}" data-level="${esc(l)}" aria-pressed="${l === G.me.level}">${esc(l)}</button>`).join('')}</div></section>`}

      <section class="wg-card">
        <div class="wg-h"><h2>Kitob</h2>${b ? `<span>${b.mastered} / ${b.words} so‘z o‘zlashtirilgan${b.due ? ` · <b>${b.due} ta takrorlash vaqti keldi</b>` : ''}</span>` : ''}</div>
        <div class="wg-books">${planBooks.map(x => `<button type="button" class="wg-book ${x.key === G.book ? 'is-on' : ''}" data-book="${esc(x.key)}"><b>${esc(x.title)}</b><span class="wg-mini"><span style="width:${Math.round((x.mastered / Math.max(1, x.words)) * 100)}%"></span></span><small>${x.mastered} / ${x.words}</small></button>`).join('')}</div>
        <label class="wg-other">Boshqa kitob <select id="wg-book-other"><option value="">— tanlang —</option>${other.map(x => `<option value="${esc(x.key)}" ${x.key === G.book ? 'selected' : ''}>${esc(x.title)}</option>`).join('')}</select></label>
        ${b ? `<details class="wg-units" ${G.units.size ? 'open' : ''}><summary>${G.units.size ? `${G.units.size} ta unit tanlangan` : 'Unitlar: aqlli tanlov (takrorlash vaqti kelganlar, keyin yangi so‘zlar)'}</summary>
          <div class="wg-chips">${unitChips}</div>${G.units.size ? '<button type="button" class="wg-link" data-act="units-clear">Tanlovni tozalash</button>' : ''}</details>` : ''}
      </section>

      <button type="button" class="wg-daily" data-game="daily"><span class="wg-daily-ic">📅</span><span><b>Kunlik so‘z</b><small>${s.daily ? (String(s.daily).startsWith('won') ? 'Bugungi so‘z topildi ✓' : 'Bugungi so‘z o‘ynaldi') : 'Bugungi sirli so‘zni 6 urinishda toping'}</small></span><span class="wg-go">›</span></button>

      <div class="wg-grid">${GAMES.map(g => `<button type="button" class="wg-game" data-game="${g.id}" style="--tone:${g.tone}">
          <span class="wg-game-ic" aria-hidden="true">${g.icon}</span><b>${esc(g.name)}</b><small>${esc(g.desc)}</small>
          ${s.best[g.id] ? `<span class="wg-best">Rekord: ${s.best[g.id]}</span>` : ''}</button>`).join('')}</div>
      ${G.error ? `<p class="error">${esc(G.error)}</p>` : ''}
      <p class="wg-foot">Har bir so‘z amerikacha talaffuzda o‘qiladi (🔊). Xato qilingan so‘zlar Xatolarim ro‘yxatiga tushadi va o‘yinlarda tezroq qaytadi.</p>
    </div>`;
  }

  function resultView() {
    const r = G.result;
    if (!r) return homeView();
    const g = gameOf(r.game);
    const d = r.server;
    const list = r.words.map(w => `<li class="${w.correct ? 'is-ok' : 'is-bad'}"><span class="wg-mark">${w.correct ? '✓' : '✗'}</span><span><b>${esc(w.say || w.word)}</b><small>${esc(w.uz)}</small></span>${speaker(w)}</li>`).join('');
    return `<div class="wg">
      <section class="wg-card wg-res" style="--tone:${g?.tone || '#6366f1'}">
        <p class="wg-kicker">${g?.icon || ''} ${esc(g?.name || '')}</p>
        <h1>${r.title || (d ? `${d.right} / ${d.total} to‘g‘ri` : 'O‘yin tugadi')}</h1>
        <div class="wg-res-grid">
          <div><b>${r.score}</b><small>Ball${d?.newBest ? ' · yangi rekord!' : ''}</small></div>
          <div><b>+${d?.xp ?? 0}</b><small>XP</small></div>
          <div><b>🔥 ${d?.stats.streak ?? 0}</b><small>kunlik seriya</small></div>
          <div><b>${d?.mastered ?? 0}</b><small>yangi o‘zlashtirilgan</small></div>
        </div>
        ${d?.levelUp ? `<p class="wg-up">🎉 Tabriklaymiz! ${d.stats.level}-darajaga chiqdingiz.</p>` : ''}
        ${r.error ? `<p class="error">Natija saqlanmadi: ${esc(r.error)}</p>` : ''}
        <div class="wg-row"><button class="btn" data-game="${esc(r.game)}">Yana o‘ynash</button><button class="btn btn-ghost" data-act="home">Boshqa o‘yin</button></div>
      </section>
      ${list ? `<section class="wg-card"><div class="wg-h"><h2>So‘zlar</h2><span>tinglang va takrorlang</span></div><ul class="wg-words">${list}</ul></section>` : ''}
    </div>`;
  }

  // ------------------------------------------------------------ the game frame
  function frame(g, extra = '') {
    return `<div class="wg wg-play" style="--tone:${g.tone}">
      <div class="wg-top"><button type="button" class="wg-x" data-act="quit" aria-label="O‘yinni to‘xtatish">✕</button>
        <b>${g.icon} ${esc(g.name)}</b><span class="wg-top-info" id="wg-info">${extra}</span></div>
      <div class="wg-area" id="wg-area"></div></div>`;
  }

  async function startGame(id) {
    stopRun();
    const g = gameOf(id);
    if (!g) return;
    G.error = '';
    G.view = 'play';
    G.el.innerHTML = `${frame(g)}`;
    window.scrollTo({ top: 0 });
    G.el.querySelector('#wg-area').innerHTML = '<div class="wg-center"><span class="spinner"></span><p>So‘zlar tayyorlanmoqda…</p></div>';
    const units = [...G.units].join(',');
    let data;
    try {
      if (id === 'daily') data = await G.api(`/word-games/daily?book=${encodeURIComponent(G.book || '')}`);
      else if (id === 'gap') data = await G.api(`/word-games/examples?book=${encodeURIComponent(G.book)}&units=${encodeURIComponent(units)}`);
      else data = await G.api(`/word-games/words?book=${encodeURIComponent(G.book)}&units=${encodeURIComponent(units)}&n=${g.n}&need=${g.need}`);
    } catch (error) {
      G.view = 'home'; G.error = error.message; draw(); return;
    }
    if (G.view !== 'play') return;
    const run = makeRun(g, data);
    G.run = run;
    if (id !== 'daily') prefetch(run.words);
    try { PLAY[id](run); } catch (error) { console.error(error); G.run = null; G.view = 'home'; G.error = 'O‘yinni ochib bo‘lmadi.'; draw(); }
  }

  function makeRun(g, data) {
    const area = () => G.el.querySelector('#wg-area');
    const timers = new Set();
    const run = {
      g, data, words: data.words || [], distractors: data.distractors || [], answers: new Map(), score: 0, over: false, keys: null,
      get area() { return area(); },
      info(html) { const el = G.el.querySelector('#wg-info'); if (el) el.innerHTML = html; },
      mark(w, correct) { if (!w) return; const was = run.answers.get(w.id); run.answers.set(w.id, { w, correct: (was ? was.correct : true) && correct }); },
      after(ms, fn) { const t = setTimeout(() => { timers.delete(t); if (!run.over) fn(); }, ms); timers.add(t); return t; },
      every(ms, fn) { const t = setInterval(() => { if (run.over) return clearInterval(t); fn(); }, ms); timers.add(t); return t; },
      raf(fn) { let id = 0; const loop = ts => { if (run.over) return; if (fn(ts) !== false) id = requestAnimationFrame(loop); }; id = requestAnimationFrame(loop); timers.add({ raf: () => cancelAnimationFrame(id) }); },
      stop() { run.over = true; for (const t of timers) { if (t?.raf) t.raf(); else { clearTimeout(t); clearInterval(t); } } timers.clear(); run.keys = null; try { run.rec?.abort(); } catch { /* none */ } },
      done(extra = {}) { if (run.over) return; run.stop(); finish(run, extra); }
    };
    return run;
  }

  function stopRun() { if (G.run) { G.run.stop(); G.run = null; } }

  async function finish(run, extra) {
    const words = [...run.answers.values()].map(a => ({ ...a.w, correct: a.correct }));
    G.run = null;
    G.view = 'result';
    G.result = { game: run.g.id, score: Math.round(run.score), words, title: extra.title || '', server: null, error: '' };
    draw();
    try {
      const d = await G.api('/word-games/result', { method: 'POST', body: { game: run.g.id, book: G.book, score: Math.round(run.score), answers: words.map(w => ({ id: w.id, correct: w.correct })), ...(extra.daily ? { daily: extra.daily } : {}) } });
      G.result.server = d;
      if (G.me) G.me.stats = d.stats;
      load();
    } catch (error) { G.result.error = error.message; }
    if (G.view === 'result') draw();
  }

  /** Options for a question: the right value and k−1 others of the same field (no repeats). */
  function options(run, w, field, k = 4) {
    const seen = new Set([String(w[field]).toLowerCase()]);
    const pool = shuffle([...run.distractors, ...run.words]).filter(x => x.id !== w.id && x[field] && !seen.has(String(x[field]).toLowerCase()) && (seen.add(String(x[field]).toLowerCase()) || true));
    return shuffle([{ value: w[field], ok: true }, ...pool.slice(0, k - 1).map(x => ({ value: x[field], ok: false }))]);
  }
  const optButtons = opts => `<div class="wg-opts">${opts.map((o, i) => `<button type="button" class="wg-opt" data-opt="${i}">${esc(o.value)}</button>`).join('')}</div>`;
  /** Show right/wrong on the option buttons. */
  function reveal(area, opts, picked) {
    area.querySelectorAll('[data-opt]').forEach(b => {
      const o = opts[Number(b.dataset.opt)];
      b.disabled = true;
      if (o.ok) b.classList.add('is-ok');
      else if (Number(b.dataset.opt) === picked) b.classList.add('is-bad');
    });
  }
  const keyboard = (used = {}) => `<div class="wg-kb">${['qwertyuiop', 'asdfghjkl', 'zxcvbnm'].map((row, r) => `<div>${r === 2 ? '<button type="button" class="wg-key is-wide" data-key="enter">↵</button>' : ''}${[...row].map(ch => `<button type="button" class="wg-key ${used[ch] ? `is-${used[ch]}` : ''}" data-key="${ch}">${ch}</button>`).join('')}${r === 2 ? '<button type="button" class="wg-key is-wide" data-key="back">⌫</button>' : ''}</div>`).join('')}</div>`;

  // ------------------------------------------------------------ the games
  const PLAY = {};

  // 1. 60 soniya
  PLAY.sprint = run => {
    const LEN = 60;
    let left = LEN, combo = 0, i = 0, busy = false, order = shuffle(run.words);
    const next = () => {
      if (i >= order.length) { order = shuffle(run.words); i = 0; }
      const w = order[i]; i += 1;
      const en = Math.random() < 0.55;
      const opts = options(run, w, en ? 'uz' : 'word');
      run.area.innerHTML = `<div class="wg-timer"><span id="wg-tbar" style="width:${(left / LEN) * 100}%"></span></div>
        <div class="wg-q"><small>${en ? 'Ma’nosini toping' : 'Inglizchasini toping'}</small><h2>${esc(en ? w.word : w.uz)}</h2>${en ? speaker(w) : ''}</div>
        ${optButtons(opts.map(o => ({ value: o.value })))}`;
      run.area.onclick = e => {
        const b = e.target.closest('[data-opt]');
        if (!b || busy) return;
        busy = true;
        const k = Number(b.dataset.opt), ok = opts[k].ok;
        run.mark(w, ok);
        reveal(run.area, opts, k);
        if (ok) { combo += 1; run.score += 10 * Math.min(5, combo); } else combo = 0;
        run.info(`<b>${run.score}</b> ball${combo > 1 ? ` · x${Math.min(5, combo)}` : ''}`);
        run.after(ok ? 220 : 800, () => { busy = false; next(); });
      };
    };
    run.info('<b>0</b> ball');
    next();
    run.every(100, () => {
      left = Math.max(0, left - 0.1);
      const bar = document.getElementById('wg-tbar');
      if (bar) bar.style.width = `${(left / LEN) * 100}%`;
      if (left <= 0) run.done({ title: `${run.score} ball!` });
    });
  };

  // 2. Juftini top (memory cards)
  PLAY.match = run => {
    const rounds = [];
    for (let k = 0; k < run.words.length; k += 6) rounds.push(run.words.slice(k, k + 6));
    let r = 0, t0 = Date.now();
    const miss = new Map();
    const round = () => {
      const ws = rounds[r];
      const cards = shuffle(ws.flatMap(w => [{ w, side: 'en', text: w.word }, { w, side: 'uz', text: w.uz }]));
      let open = [], matched = 0, lock = false;
      run.area.innerHTML = `<p class="wg-sub">${r + 1}-bosqich / ${rounds.length} · so‘z va ma’nosini juftlang</p>
        <div class="wg-cards">${cards.map((c, k) => `<button type="button" class="wg-cardx is-${c.side}" data-card="${k}" aria-label="Yopiq karta"><span class="wg-face">${esc(c.text)}</span></button>`).join('')}</div>`;
      run.area.onclick = e => {
        const b = e.target.closest('[data-card]');
        if (!b || lock || b.classList.contains('is-open') || b.classList.contains('is-done')) return;
        const c = cards[Number(b.dataset.card)];
        b.classList.add('is-open');
        b.setAttribute('aria-label', c.text);
        if (c.side === 'en') say(c.w);
        open.push({ b, c });
        if (open.length < 2) return;
        const [x, y] = open;
        open = [];
        if (x.c.w.id === y.c.w.id) {
          x.b.classList.add('is-done'); y.b.classList.add('is-done');
          const m = miss.get(x.c.w.id) || 0;
          run.mark(x.c.w, m <= 1);
          run.score += m === 0 ? 20 : m === 1 ? 10 : 5;
          matched += 1;
          run.info(`<b>${run.score}</b> ball · ${mmss((Date.now() - t0) / 1000)}`);
          if (matched === ws.length) run.after(600, () => { r += 1; if (r < rounds.length) round(); else run.done({ title: 'Barcha juftlar topildi!' }); });
        } else {
          lock = true;
          for (const id of [x.c.w.id, y.c.w.id]) miss.set(id, (miss.get(id) || 0) + 1);
          x.b.classList.add('is-wrong'); y.b.classList.add('is-wrong');
          run.after(850, () => { for (const o of [x, y]) { o.b.classList.remove('is-open', 'is-wrong'); o.b.setAttribute('aria-label', 'Yopiq karta'); } lock = false; });
        }
      };
    };
    run.info('<b>0</b> ball');
    round();
  };

  // 3. So'z yomg'iri
  PLAY.rain = run => {
    let hearts = 3, wave = 0, speed = 55;
    const hearts$ = () => '❤️'.repeat(hearts) + '🤍'.repeat(3 - hearts);
    const start = () => {
      if (wave >= run.words.length || hearts <= 0) return run.done({ title: hearts > 0 ? 'Yomg‘irdan omon chiqdingiz!' : 'Yuraklar tugadi' });
      const w = run.words[wave];
      const opts = options(run, w, 'word', 3);
      const lanes = shuffle([0, 1, 2]);
      run.area.innerHTML = `<div class="wg-rain-q"><small>Shu ma’nodagi so‘zni bosing</small><b>${esc(w.uz)}</b></div>
        <div class="wg-sky" id="wg-sky">${opts.map((o, k) => `<button type="button" class="wg-drop" data-drop="${k}" style="left:${lanes[k] * 33.3 + 1.5}%;top:0">${esc(o.value)}</button>`).join('')}<div class="wg-ground"></div></div>`;
      const sky = run.area.querySelector('#wg-sky');
      const H = () => sky.clientHeight - 46;
      const y = opts.map(() => -Math.random() * 60);
      let last = 0, settled = false;
      const end = ok => {
        if (settled) return;
        settled = true;
        run.mark(w, ok);
        if (ok) { run.score += 10 + wave * 2; say(w); } else hearts -= 1;
        sky.querySelectorAll('[data-drop]').forEach(b => { b.disabled = true; if (opts[Number(b.dataset.drop)].ok) b.classList.add('is-ok'); });
        run.info(`${hearts$()} · <b>${run.score}</b>`);
        wave += 1; speed += 6;
        run.after(ok ? 450 : 1100, start);
      };
      run.area.onclick = e => {
        const b = e.target.closest('[data-drop]');
        if (!b || settled) return;
        const ok = opts[Number(b.dataset.drop)].ok;
        if (!ok) b.classList.add('is-bad');
        end(ok);
      };
      run.raf(ts => {
        if (settled) return false;
        const dt = last ? Math.min(0.05, (ts - last) / 1000) : 0;
        last = ts;
        sky.querySelectorAll('[data-drop]').forEach(b => {
          const k = Number(b.dataset.drop);
          y[k] += speed * dt;
          b.style.transform = `translateY(${Math.max(0, y[k])}px)`;
        });
        if (y[opts.findIndex(o => o.ok)] >= H()) { end(false); return false; }
        return true;
      });
    };
    run.info(`${hearts$()} · <b>0</b>`);
    start();
  };

  // 4. Shar (guess the letters)
  PLAY.balloon = run => {
    let k = 0;
    const one = () => {
      if (k >= run.words.length) return run.done({ title: 'Sharlar tugadi!' });
      const w = run.words[k];
      const word = w.word.toLowerCase();
      const used = {}; let wrong = 0, over = false;
      const paint = () => {
        const shown = [...word].map(ch => (used[ch] || over ? ch : '_'));
        const size = Math.max(0.35, 1 - wrong * 0.11);
        run.area.innerHTML = `<p class="wg-sub">${k + 1} / ${run.words.length} · ${esc(w.pos || '')}</p>
          <div class="wg-balloon ${over && !shown.includes('_') && wrong < 6 ? 'is-fly' : ''} ${wrong >= 6 ? 'is-pop' : ''}" style="--s:${size}">🎈</div>
          <div class="wg-q"><small>Ma’nosi</small><h2>${esc(w.uz)}</h2></div>
          <div class="wg-slots">${shown.map(ch => `<span class="${ch === '_' ? '' : 'is-on'}">${ch === '_' ? '' : esc(ch)}</span>`).join('')}</div>
          <p class="wg-sub">Xato: ${wrong} / 6</p>
          ${over ? `<div class="wg-row">${speaker(w, w.word)}<button class="btn" data-next>Keyingi →</button></div>` : keyboard(Object.fromEntries(Object.entries(used).map(([c, v]) => [c, v]))) }`;
      };
      const guess = ch => {
        if (over || used[ch] || !/^[a-z]$/.test(ch)) return;
        used[ch] = word.includes(ch) ? 'ok' : 'bad';
        if (used[ch] === 'bad') wrong += 1;
        const solved = [...word].every(c => used[c]);
        if (solved || wrong >= 6) {
          over = true;
          run.mark(w, solved);
          if (solved) run.score += Math.max(10, word.length * 10 - wrong * 5);
          run.info(`<b>${run.score}</b> ball`);
          say(w);
        }
        paint();
      };
      run.keys = e => { if (/^[a-z]$/i.test(e.key)) guess(e.key.toLowerCase()); else if (e.key === 'Enter' && over) { k += 1; one(); } };
      run.area.onclick = e => {
        const key = e.target.closest('[data-key]');
        if (key && key.dataset.key.length === 1) return guess(key.dataset.key);
        if (e.target.closest('[data-next]')) { k += 1; one(); }
      };
      paint();
    };
    run.info('<b>0</b> ball');
    one();
  };

  // 5. Harflarni ter (scramble)
  PLAY.scramble = run => {
    let k = 0;
    const one = () => {
      if (k >= run.words.length) return run.done({ title: 'Barcha so‘zlar yig‘ildi!' });
      const w = run.words[k];
      const word = w.word.toLowerCase();
      let tiles = shuffle([...word].map((ch, i) => ({ ch, i })));
      for (let t = 0; t < 5 && tiles.map(x => x.ch).join('') === word; t += 1) tiles = shuffle(tiles);
      let picked = [], tries = 0, solved = false;
      const paint = (state = '') => {
        run.area.innerHTML = `<p class="wg-sub">${k + 1} / ${run.words.length} · ${esc(w.pos || '')}</p>
          <div class="wg-q"><small>Ma’nosi</small><h2>${esc(w.uz)}</h2>${speaker(w)}</div>
          <div class="wg-slots ${state}">${[...word].map((_, i) => `<span class="${picked[i] !== undefined ? 'is-on' : ''}">${picked[i] !== undefined ? esc(tiles[picked[i]].ch) : ''}</span>`).join('')}</div>
          ${solved ? `<div class="wg-row"><button class="btn" data-next>Keyingi →</button></div>` : `<div class="wg-tiles">${tiles.map((t, i) => `<button type="button" class="wg-tile" data-tile="${i}" ${picked.includes(i) ? 'disabled' : ''}>${esc(t.ch)}</button>`).join('')}</div>
          <div class="wg-row"><button type="button" class="btn btn-ghost" data-back>⌫ O‘chirish</button><button type="button" class="btn btn-ghost" data-show>Javobni ko‘rsat</button></div>`}`;
      };
      const check = () => {
        if (picked.length < word.length) return paint();
        const got = picked.map(i => tiles[i].ch).join('');
        if (got === word) { solved = true; run.mark(w, tries === 0); run.score += tries === 0 ? 20 : 10; run.info(`<b>${run.score}</b> ball`); say(w); paint('is-ok'); }
        else { tries += 1; paint('is-bad'); run.after(600, () => { picked = []; paint(); }); }
      };
      run.keys = e => {
        if (solved) { if (e.key === 'Enter') { k += 1; one(); } return; }
        if (e.key === 'Backspace') { picked.pop(); paint(); return; }
        const i = tiles.findIndex((t, j) => t.ch === e.key.toLowerCase() && !picked.includes(j));
        if (i >= 0) { picked.push(i); check(); }
      };
      run.area.onclick = e => {
        const t = e.target.closest('[data-tile]');
        if (t && !solved) { picked.push(Number(t.dataset.tile)); return check(); }
        if (e.target.closest('[data-back]')) { picked.pop(); return paint(); }
        if (e.target.closest('[data-show]')) { solved = true; run.mark(w, false); picked = [...word].map(ch => tiles.findIndex((t2, j) => t2.ch === ch && !picked.includes(j))).filter(i => i >= 0); say(w); return paint('is-shown'); }
        if (e.target.closest('[data-next]')) { k += 1; one(); }
      };
      paint();
    };
    run.info('<b>0</b> ball');
    one();
  };

  // 6. Eshit va yoz (listen and type)
  PLAY.listen = run => {
    let k = 0;
    const one = () => {
      if (k >= run.words.length) return run.done({ title: 'Tinglash tugadi!' });
      const w = run.words[k];
      let hint = false, tries = 0, over = false;
      const paint = (msg = '') => {
        run.area.innerHTML = `<p class="wg-sub">${k + 1} / ${run.words.length}</p>
          <div class="wg-listen"><button type="button" class="wg-big-say" data-say="${esc(w.id)}" aria-label="Tinglash">🔊</button>
            <button type="button" class="btn btn-ghost btn-sm" data-slow>🐢 Sekin</button></div>
          ${hint || over ? `<p class="wg-hint">Ma’nosi: <b>${esc(w.uz)}</b></p>` : '<button type="button" class="wg-link" data-hint>Ma’nosini ko‘rsatish (−5 ball)</button>'}
          <form class="wg-type" data-form>
            <input id="wg-in" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="Eshitgan so‘zingizni yozing" ${over ? 'disabled' : ''}>
            ${over ? '<button type="button" class="btn" data-next>Keyingi →</button>' : '<button class="btn" type="submit">Tekshirish</button>'}
          </form>${msg}`;
        if (!over) run.area.querySelector('#wg-in')?.focus({ preventScroll: true });
      };
      run.area.onclick = e => {
        if (e.target.closest('[data-slow]')) return say(w, 0.7);
        if (e.target.closest('[data-hint]')) { hint = true; return paint(); }
        if (e.target.closest('[data-next]')) { k += 1; one(); }
      };
      run.area.onsubmit = e => {
        e.preventDefault();
        const v = run.area.querySelector('#wg-in')?.value || '';
        if (!v.trim()) return;
        const ok = norm(v) === norm(w.say);
        tries += 1;
        if (ok || tries >= 2) {
          over = true;
          run.mark(w, ok && tries === 1);
          if (ok) run.score += (tries === 1 ? 20 : 10) - (hint ? 5 : 0);
          run.info(`<b>${run.score}</b> ball`);
          paint(`<p class="wg-fb ${ok ? 'is-ok' : 'is-bad'}">${ok ? 'To‘g‘ri!' : 'Javob:'} <b>${esc(w.say)}</b></p>`);
          run.area.querySelector('#wg-in').value = v;
        } else { paint('<p class="wg-fb is-bad">Yana bir marta tinglab ko‘ring.</p>'); say(w); }
      };
      paint();
      run.after(250, () => say(w));
    };
    run.info('<b>0</b> ball');
    one();
  };

  // 7. Sinonim
  PLAY.synonym = run => {
    let k = 0, busy = false;
    const one = () => {
      if (k >= run.words.length) return run.done({ title: 'Sinonimlar tugadi!' });
      const w = run.words[k];
      const opts = options(run, w, 'synonym');
      run.area.innerHTML = `<p class="wg-sub">${k + 1} / ${run.words.length}</p>
        <div class="wg-q"><small>Ma’nodoshi yoki izohi qaysi?</small><h2>${esc(w.word)}</h2>${speaker(w)}</div>${optButtons(opts)}<div id="wg-after"></div>`;
      run.area.onclick = e => {
        const b = e.target.closest('[data-opt]');
        if (!b || busy) return;
        busy = true;
        const i = Number(b.dataset.opt), ok = opts[i].ok;
        run.mark(w, ok);
        if (ok) run.score += 10;
        reveal(run.area, opts, i);
        run.info(`<b>${run.score}</b> ball`);
        run.area.querySelector('#wg-after').innerHTML = `<p class="wg-hint">${esc(w.word)} = <b>${esc(w.synonym)}</b> · ${esc(w.uz)}</p>`;
        run.after(ok ? 900 : 1600, () => { busy = false; k += 1; one(); });
      };
    };
    run.info('<b>0</b> ball');
    one();
  };

  // 8. So'z qidirish (word search)
  PLAY.search = run => {
    const ws = run.words.filter(w => w.word.length <= 8).slice(0, 7);
    const N = 10;
    const grid = Array.from({ length: N }, () => Array(N).fill(''));
    const dirs = [[0, 1], [1, 0], [1, 1]];
    const placed = [];
    for (const w of ws) {
      const t = w.word.toLowerCase();
      for (let tries = 0; tries < 200; tries += 1) {
        const [dr, dc] = dirs[Math.floor(Math.random() * dirs.length)];
        const r = Math.floor(Math.random() * (N - dr * (t.length - 1)));
        const c = Math.floor(Math.random() * (N - dc * (t.length - 1)));
        if ([...t].every((ch, i) => !grid[r + dr * i][c + dc * i] || grid[r + dr * i][c + dc * i] === ch)) {
          [...t].forEach((ch, i) => { grid[r + dr * i][c + dc * i] = ch; });
          placed.push({ w, t, cells: [...t].map((_, i) => `${r + dr * i},${c + dc * i}`) });
          break;
        }
      }
    }
    const abc = 'abcdefghijklmnoprstuvwy';
    for (const row of grid) for (let c = 0; c < N; c += 1) if (!row[c]) row[c] = abc[Math.floor(Math.random() * abc.length)];
    const found = new Set();
    const t0 = Date.now();
    let start = null, path = [];
    const paint = () => {
      run.area.innerHTML = `<div class="wg-ws" id="wg-ws" style="--n:${N}">${grid.map((row, r) => row.map((ch, c) => {
        const key = `${r},${c}`;
        const done = placed.some(p => found.has(p.w.id) && p.cells.includes(key));
        return `<span class="wg-cell ${done ? 'is-found' : ''}" data-cell="${key}">${ch}</span>`;
      }).join('')).join('')}</div>
        <ul class="wg-wlist">${placed.map(p => `<li class="${found.has(p.w.id) ? 'is-found' : ''}"><b>${esc(p.w.word)}</b><small>${esc(p.w.uz)}</small></li>`).join('')}</ul>
        <div class="wg-row"><button type="button" class="btn btn-ghost" data-endgame>Tugatish</button></div>`;
    };
    const line = (a, b) => {
      const [r1, c1] = a.split(',').map(Number), [r2, c2] = b.split(',').map(Number);
      const dr = Math.sign(r2 - r1), dc = Math.sign(c2 - c1), len = Math.max(Math.abs(r2 - r1), Math.abs(c2 - c1));
      if (!(r1 === r2 || c1 === c2 || Math.abs(r2 - r1) === Math.abs(c2 - c1))) return [a];
      return Array.from({ length: len + 1 }, (_, i) => `${r1 + dr * i},${c1 + dc * i}`);
    };
    const light = () => run.area.querySelectorAll('[data-cell]').forEach(el => el.classList.toggle('is-sel', path.includes(el.dataset.cell)));
    const cellAt = e => document.elementFromPoint(e.clientX, e.clientY)?.closest?.('[data-cell]');
    const finishCheck = () => {
      const word = path.map(k => { const [r, c] = k.split(',').map(Number); return grid[r][c]; }).join('');
      const hit = placed.find(p => !found.has(p.w.id) && (p.t === word || p.t === [...word].reverse().join('')) && (p.cells.join() === path.join() || p.cells.join() === [...path].reverse().join()));
      if (hit) {
        found.add(hit.w.id); run.mark(hit.w, true); run.score += 20; say(hit.w);
        run.info(`<b>${found.size} / ${placed.length}</b> · ${mmss((Date.now() - t0) / 1000)}`);
        paint();
        if (found.size === placed.length) { run.score += Math.max(0, 180 - Math.round((Date.now() - t0) / 1000)); run.after(700, () => run.done({ title: 'Hamma so‘zlar topildi!' })); }
      } else light();
      path = []; start = null;
      run.area.querySelectorAll('.is-sel').forEach(el => el.classList.remove('is-sel'));
    };
    run.area.onpointerdown = e => { const c = e.target.closest('[data-cell]'); if (!c) return; e.preventDefault(); start = c.dataset.cell; path = [start]; light(); };
    run.area.onpointermove = e => { if (!start) return; const c = cellAt(e); if (c) { path = line(start, c.dataset.cell); light(); } };
    run.area.onpointerup = () => { if (start) finishCheck(); };
    run.area.onclick = e => {
      if (e.target.closest('[data-endgame]')) { for (const p of placed) if (!found.has(p.w.id)) run.mark(p.w, false); run.done({ title: `${found.size} / ${placed.length} so‘z topildi` }); }
    };
    paint();
    run.info(`<b>0 / ${placed.length}</b> · 0:00`);
    run.every(1000, () => run.info(`<b>${found.size} / ${placed.length}</b> · ${mmss((Date.now() - t0) / 1000)}`));
  };

  // 9. Krossvord
  function makeCrossword(words) {
    const list = [...words].map(w => ({ w, t: w.word.toLowerCase() })).sort((a, b) => b.t.length - a.t.length);
    const cells = new Map();
    const get = (r, c) => cells.get(`${r},${c}`);
    const placed = [];
    const fits = (t, r, c, dr, dc) => {
      if (get(r - dr, c - dc) || get(r + dr * t.length, c + dc * t.length)) return -1;
      let cross = 0;
      for (let i = 0; i < t.length; i += 1) {
        const rr = r + dr * i, cc = c + dc * i, ch = get(rr, cc);
        if (ch) { if (ch.ch !== t[i] || ch.dirs.has(`${dr}${dc}`)) return -1; cross += 1; continue; }
        if (get(rr + dc, cc + dr) || get(rr - dc, cc - dr)) return -1;
      }
      return cross;
    };
    const put = (item, r, c, dr, dc) => {
      for (let i = 0; i < item.t.length; i += 1) {
        const k = `${r + dr * i},${c + dc * i}`;
        const cell = cells.get(k) || { ch: item.t[i], dirs: new Set() };
        cell.dirs.add(`${dr}${dc}`);
        cells.set(k, cell);
      }
      placed.push({ ...item, r, c, dr, dc });
    };
    if (!list.length) return null;
    put(list[0], 0, 0, 0, 1);
    for (const item of list.slice(1)) {
      let best = null;
      for (const p of placed) {
        for (let i = 0; i < p.t.length; i += 1) for (let j = 0; j < item.t.length; j += 1) {
          if (p.t[i] !== item.t[j]) continue;
          const dr = p.dc, dc = p.dr;     // the other direction
          const r = p.r + p.dr * i - dr * j, c = p.c + p.dc * i - dc * j;
          const score = fits(item.t, r, c, dr, dc);
          if (score > 0 && (!best || score > best.score)) best = { r, c, dr, dc, score };
        }
      }
      if (best) put(item, best.r, best.c, best.dr, best.dc);
    }
    const rs = [...cells.keys()].map(k => Number(k.split(',')[0])), cs = [...cells.keys()].map(k => Number(k.split(',')[1]));
    const r0 = Math.min(...rs), c0 = Math.min(...cs);
    const rows = Math.max(...rs) - r0 + 1, cols = Math.max(...cs) - c0 + 1;
    const words2 = placed.map(p => ({ ...p, r: p.r - r0, c: p.c - c0 })).sort((a, b) => a.r - b.r || a.c - b.c);
    const starts = new Map();
    let num = 0;
    for (const p of words2) { const k = `${p.r},${p.c}`; if (!starts.has(k)) starts.set(k, ++num); p.num = starts.get(k); }
    return { rows, cols, words: words2, starts };
  }

  PLAY.crossword = run => {
    let cw = null;
    for (let t = 0; t < 8 && (!cw || cw.words.length < Math.min(5, run.words.length)); t += 1) {
      const c = makeCrossword(shuffle(run.words));
      if (!cw || (c && c.words.length > cw.words.length)) cw = c;
    }
    if (!cw) return run.done({ title: 'Krossvord tuzilmadi' });
    const cellsOf = p => Array.from({ length: p.t.length }, (_, i) => `${p.r + p.dr * i},${p.c + p.dc * i}`);
    const letter = new Map();
    for (const p of cw.words) cellsOf(p).forEach((k, i) => letter.set(k, p.t[i]));
    const checked = new Set(), solved = new Set();
    let dir = [0, 1], checks = 0;
    const clue = p => `<li data-clue="${p.num}${p.dr ? 'd' : 'a'}" class="${solved.has(p.w.id) ? 'is-ok' : ''}"><b>${p.num}.</b> ${esc(p.w.uz)} <small>(${p.t.length} harf)</small>${solved.has(p.w.id) ? ` — <b>${esc(p.w.word)}</b>` : ''}</li>`;
    run.area.innerHTML = `<div class="wg-cw-wrap"><div class="wg-cw" style="--rows:${cw.rows};--cols:${cw.cols}">${Array.from({ length: cw.rows }, (_, r) => Array.from({ length: cw.cols }, (_, c) => {
        const k = `${r},${c}`;
        return letter.has(k) ? `<label class="wg-cwc">${cw.starts.has(k) ? `<i>${cw.starts.get(k)}</i>` : ''}<input maxlength="1" data-cwc="${k}" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="katak ${k}"></label>` : '<span></span>';
      }).join('')).join('')}</div></div>
      <div class="wg-clues"><div><h3>→ Eniga</h3><ul id="wg-ca">${cw.words.filter(p => p.dc).map(clue).join('')}</ul></div><div><h3>↓ Bo‘yiga</h3><ul id="wg-cd">${cw.words.filter(p => p.dr).map(clue).join('')}</ul></div></div>
      <div class="wg-row"><button type="button" class="btn" data-check>Tekshirish</button><button type="button" class="btn btn-ghost" data-endgame>Tugatish</button></div>`;
    const input = k => run.area.querySelector(`[data-cwc="${k}"]`);
    run.area.oninput = e => {
      const el = e.target.closest('[data-cwc]');
      if (!el) return;
      el.value = el.value.toLowerCase().replace(/[^a-z]/g, '').slice(-1);
      el.classList.remove('is-bad');
      if (!el.value) return;
      const [r, c] = el.dataset.cwc.split(',').map(Number);
      const nxt = input(`${r + dir[0]},${c + dir[1]}`) || input(`${r + (1 - dir[0])},${c + (1 - dir[1])}`);
      nxt?.focus();
    };
    run.area.onkeydown = e => {
      const el = e.target.closest('[data-cwc]');
      if (!el || e.key !== 'Backspace' || el.value) return;
      const [r, c] = el.dataset.cwc.split(',').map(Number);
      input(`${r - dir[0]},${c - dir[1]}`)?.focus();
    };
    run.area.onfocusin = e => {
      const el = e.target.closest('[data-cwc]');
      if (!el) return;
      const k = el.dataset.cwc;
      const across = cw.words.some(p => p.dc && cellsOf(p).includes(k)), down = cw.words.some(p => p.dr && cellsOf(p).includes(k));
      if (across && !down) dir = [0, 1]; else if (down && !across) dir = [1, 0];
    };
    const check = () => {
      checks += 1;
      for (const p of cw.words) {
        const ks = cellsOf(p);
        const ok = ks.every(k => input(k)?.value === letter.get(k));
        if (ok && !solved.has(p.w.id)) { solved.add(p.w.id); run.mark(p.w, !checked.has(p.w.id)); run.score += checked.has(p.w.id) ? 10 : 20; say(p.w); ks.forEach(k => { const el = input(k); el.classList.add('is-ok'); el.readOnly = true; }); }
        if (!ok) { checked.add(p.w.id); ks.forEach(k => { const el = input(k); if (el.value && el.value !== letter.get(k)) el.classList.add('is-bad'); }); }
      }
      run.area.querySelector('#wg-ca').innerHTML = cw.words.filter(p => p.dc).map(clue).join('');
      run.area.querySelector('#wg-cd').innerHTML = cw.words.filter(p => p.dr).map(clue).join('');
      run.info(`<b>${solved.size} / ${cw.words.length}</b> · ${run.score} ball`);
      if (solved.size === cw.words.length) run.after(700, () => run.done({ title: 'Krossvord yechildi!' }));
    };
    run.area.onclick = e => {
      if (e.target.closest('[data-check]')) return check();
      if (e.target.closest('[data-endgame]')) { for (const p of cw.words) if (!solved.has(p.w.id)) run.mark(p.w, false); run.done({ title: `${solved.size} / ${cw.words.length} so‘z yechildi` }); }
    };
    run.info(`<b>0 / ${cw.words.length}</b>`);
    void checks;
  };

  // 10. Ayt va o't (speech recognition)
  PLAY.say = run => {
    const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SR) {
      run.area.innerHTML = `<div class="wg-card"><h2>Bu brauzer ovozni taniy olmaydi</h2><p>“Ayt va o‘t” o‘yini uchun saytni Google Chrome (telefonda ham) yoki Safari’ning yangi versiyasida oching.</p><div class="wg-row"><button class="btn" data-act="quit">Ortga</button></div></div>`;
      return;
    }
    let k = 0;
    const one = () => {
      if (k >= run.words.length) return run.done({ title: 'Talaffuz mashqi tugadi!' });
      const w = run.words[k];
      let tries = 0, over = false, heard = '', listening = false;
      const paint = () => {
        run.area.innerHTML = `<p class="wg-sub">${k + 1} / ${run.words.length}</p>
          <div class="wg-q"><small>${esc(w.uz)}</small><h2>${esc(w.say)}</h2>${speaker(w, 'Namuna')}</div>
          ${over ? `<p class="wg-fb ${run.answers.get(w.id)?.correct ? 'is-ok' : 'is-bad'}">${run.answers.get(w.id)?.correct ? 'Ajoyib! To‘g‘ri aytdingiz.' : 'Keyingisida albatta chiqadi!'}${heard ? ` <small>Eshitildi: “${esc(heard)}”</small>` : ''}</p><div class="wg-row"><button class="btn" data-next>Keyingi →</button></div>`
            : `<button type="button" class="wg-mic ${listening ? 'is-on' : ''}" data-mic aria-label="Gapirish">🎤</button>
               <p class="wg-sub">${listening ? 'Eshityapman… so‘zni ayting' : 'Tugmani bosing va so‘zni ayting'}${tries ? ` · urinish ${tries} / 3` : ''}</p>
               ${heard ? `<p class="wg-fb is-bad">Eshitildi: “${esc(heard)}”. Namunani tinglab, yana ayting.</p>` : ''}
               <div class="wg-row"><button type="button" class="wg-link" data-skip>O‘tkazib yuborish</button></div>`}`;
      };
      const listen = () => {
        if (listening || over) return;
        const rec = new SR();
        run.rec = rec;
        rec.lang = 'en-US'; rec.interimResults = false; rec.maxAlternatives = 5;
        listening = true; paint();
        rec.onresult = e => {
          const alts = [...e.results[0]].map(a => a.transcript);
          heard = alts[0] || '';
          tries += 1;
          const ok = alts.some(a => close(a, w.say));
          if (ok || tries >= 3) { over = true; run.mark(w, ok && tries <= 2); if (ok) run.score += tries === 1 ? 20 : 10; run.info(`<b>${run.score}</b> ball`); }
        };
        rec.onerror = () => { heard = heard || ''; };
        rec.onend = () => { listening = false; run.rec = null; if (!run.over) paint(); };
        try { rec.start(); } catch { listening = false; paint(); }
      };
      run.area.onclick = e => {
        if (e.target.closest('[data-mic]')) return listen();
        if (e.target.closest('[data-skip]')) { run.mark(w, false); over = true; return paint(); }
        if (e.target.closest('[data-next]')) { k += 1; one(); }
      };
      paint();
      run.after(200, () => say(w));
    };
    run.info('<b>0</b> ball');
    one();
  };

  // 11. Boss jangi
  PLAY.boss = run => {
    const HP = Math.min(10, run.words.length);
    let hp = HP, hearts = 3, i = 0, busy = false;
    const bosses = ['👾', '🐉', '🦖', '🤖', '👹'];
    const boss = bosses[Math.floor(Math.random() * bosses.length)];
    const types = w => ['en', 'uz', 'listen', ...(w.synonym && w.synonym.toLowerCase() !== w.word.toLowerCase() ? ['syn'] : [])];
    const next = () => {
      if (hp <= 0) { run.score += 50 + hearts * 20; return run.done({ title: 'Boss yengildi! 🏆' }); }
      if (hearts <= 0) return run.done({ title: 'Boss bu safar yutdi — yana urinib ko‘ring' });
      const w = run.words[i % run.words.length]; i += 1;
      const tps = types(w);
      const type = tps[Math.floor(Math.random() * tps.length)];
      const field = type === 'en' ? 'uz' : type === 'syn' ? 'synonym' : 'word';
      const opts = options(run, w, field);
      const prompt = type === 'en' ? `<small>Ma’nosi?</small><h2>${esc(w.word)}</h2>` : type === 'uz' ? `<small>Inglizchasi?</small><h2>${esc(w.uz)}</h2>`
        : type === 'syn' ? `<small>Ma’nodoshi?</small><h2>${esc(w.word)}</h2>` : `<small>Qaysi so‘zni eshitdingiz?</small><button type="button" class="wg-big-say" data-say="${esc(w.id)}">🔊</button>`;
      run.area.innerHTML = `<div class="wg-arena"><div class="wg-boss" id="wg-boss">${boss}</div>
          <div class="wg-hp"><span style="width:${(hp / HP) * 100}%"></span></div><p class="wg-sub">Boss: ${hp} / ${HP} · ${'❤️'.repeat(hearts)}${'🤍'.repeat(3 - hearts)}</p></div>
        <div class="wg-q">${prompt}</div>${optButtons(opts)}`;
      if (type === 'listen') run.after(200, () => say(w));
      run.area.onclick = e => {
        const b = e.target.closest('[data-opt]');
        if (!b || busy) return;
        busy = true;
        const k = Number(b.dataset.opt), ok = opts[k].ok;
        run.mark(w, ok);
        reveal(run.area, opts, k);
        const el = run.area.querySelector('#wg-boss');
        if (ok) { hp -= 1; run.score += 15; el?.classList.add('is-hit'); } else { hearts -= 1; run.area.querySelector('.wg-arena')?.classList.add('is-hurt'); }
        run.info(`<b>${run.score}</b> ball`);
        run.after(ok ? 650 : 1300, () => { busy = false; next(); });
      };
    };
    run.info('<b>0</b> ball');
    next();
  };

  // 12. Gapda ishlat (example sentences)
  PLAY.gap = run => {
    let k = 0, busy = false;
    const one = () => {
      if (k >= run.words.length) return run.done({ title: 'Gaplar tugadi!' });
      const w = run.words[k];
      const form = (w.sentence.match(/\[\[([^\]]+)\]\]/) || [])[1] || w.say;
      const blank = esc(w.sentence).replace(/\[\[[^\]]+\]\]/, '<span class="wg-blank">_____</span>');
      const opts = options(run, { ...w, say: w.say }, 'say');
      run.area.innerHTML = `<p class="wg-sub">${k + 1} / ${run.words.length} · bo‘sh joyga mos so‘z</p>
        <div class="wg-sent">${blank}</div>${optButtons(opts)}<div id="wg-after"></div>`;
      run.area.onclick = e => {
        if (e.target.closest('[data-next]')) { busy = false; k += 1; return one(); }
        const b = e.target.closest('[data-opt]');
        if (!b || busy) return;
        busy = true;
        const i = Number(b.dataset.opt), ok = opts[i].ok;
        run.mark(w, ok);
        if (ok) run.score += 10;
        reveal(run.area, opts, i);
        run.info(`<b>${run.score}</b> ball`);
        run.area.querySelector('.wg-sent').innerHTML = esc(w.sentence).replace(/\[\[([^\]]+)\]\]/, '<b class="wg-filled">$1</b>');
        run.area.querySelector('#wg-after').innerHTML = `<p class="wg-hint">${speaker(w, form)} — ${esc(w.uz)}</p><div class="wg-row"><button class="btn" data-next>Keyingi →</button></div>`;
        say(w);
      };
    };
    run.info('<b>0</b> ball');
    one();
  };

  // 13. Kunlik so'z (6 tries)
  PLAY.daily = run => {
    const d = run.data;
    const word = d.word;
    const L = word.length;
    const key = `wgDaily:${d.day}:${d.book}`;
    let guesses = [];
    try { guesses = JSON.parse(store.get(key) || '[]'); } catch { guesses = []; }
    let cur = '';
    const w = { id: d.id, word: d.word, say: d.word, uz: d.uz };
    run.words = [w];
    const color = g => {
      const res = Array(L).fill('bad'), left = {};
      [...word].forEach((ch, i) => { if (g[i] === ch) res[i] = 'ok'; else left[ch] = (left[ch] || 0) + 1; });
      [...g].forEach((ch, i) => { if (res[i] !== 'ok' && left[ch]) { res[i] = 'near'; left[ch] -= 1; } });
      return res;
    };
    const won = () => guesses.includes(word);
    const over = () => won() || guesses.length >= 6;
    const paint = (msg = '') => {
      const used = {};
      for (const g of guesses) color(g).forEach((c, i) => { const ch = g[i]; if (used[ch] !== 'ok') used[ch] = c === 'ok' ? 'ok' : (used[ch] === 'near' || c === 'near' ? 'near' : 'bad'); });
      const rows = Array.from({ length: 6 }, (_, r) => {
        const g = guesses[r] || (r === guesses.length ? cur : '');
        const cs = guesses[r] ? color(g) : [];
        return `<div class="wg-wrow">${Array.from({ length: L }, (_, i) => `<span class="${cs[i] ? `is-${cs[i]}` : g[i] ? 'is-typed' : ''}">${esc(g[i] || '')}</span>`).join('')}</div>`;
      }).join('');
      run.area.innerHTML = `<p class="wg-sub">${esc(bookOf(d.book)?.title || '')} · ${L} harfli so‘z · 6 urinish</p>
        <div class="wg-wordle" style="--len:${L}">${rows}</div>
        ${guesses.length >= 3 || over() ? `<p class="wg-hint">Maslahat: ma’nosi — <b>${esc(d.uz)}</b></p>` : '<p class="wg-sub">3 ta urinishdan keyin ma’nosi ko‘rsatiladi.</p>'}
        ${msg}
        ${over() ? `<div class="wg-fb ${won() ? 'is-ok' : 'is-bad'}">${won() ? `Topdingiz! ${guesses.length} urinishda.` : 'Bugun topilmadi.'} So‘z: <b>${esc(word)}</b> ${speaker(w)}</div>
          <div class="wg-row"><button class="btn" data-finish>Natijani saqlash</button></div>` : keyboard(used)}
        <p class="wg-sub">Yashil — harf o‘z joyida, sariq — so‘zda bor, lekin boshqa joyda.</p>`;
    };
    const press = k => {
      if (over()) return;
      if (k === 'back') { cur = cur.slice(0, -1); return paint(); }
      if (k === 'enter') {
        if (cur.length !== L) return paint(`<p class="wg-fb is-bad">${L} ta harf yozing.</p>`);
        guesses.push(cur); cur = '';
        store.set(key, JSON.stringify(guesses));
        if (over()) say(w);
        return paint();
      }
      if (/^[a-z]$/.test(k) && cur.length < L) { cur += k; paint(); }
    };
    run.keys = e => { if (e.key === 'Enter') press('enter'); else if (e.key === 'Backspace') press('back'); else if (/^[a-z]$/i.test(e.key)) press(e.key.toLowerCase()); };
    run.area.onclick = e => {
      const key2 = e.target.closest('[data-key]');
      if (key2) return press(key2.dataset.key);
      if (e.target.closest('[data-finish]')) {
        run.mark(w, won());
        run.score = won() ? (7 - guesses.length) * 20 : 0;
        run.done({ title: won() ? `Kunlik so‘z topildi — ${guesses.length} urinish` : 'Ertaga yangi so‘z!', daily: won() ? `won:${guesses.length}` : 'lost' });
      }
    };
    run.info(`📅 ${esc(d.day)}`);
    if (d.played) { paint(`<p class="wg-fb">Bugungi so‘z allaqachon o‘ynalgan (${esc(d.played)}). Ertaga yangisi chiqadi.</p>`); return; }
    paint();
  };

  // ------------------------------------------------------------ events
  function onClick(e) {
    const s = e.target.closest('[data-say]');
    if (s) {
      e.preventDefault();
      const id = s.dataset.say;
      const w = G.run?.words.find(x => x.id === id) || G.run?.distractors.find(x => x.id === id) || G.result?.words.find(x => x.id === id) || { id };
      return say(w);
    }
    const a = e.target.closest('[data-act]');
    if (a) {
      const act = a.dataset.act;
      if (act === 'reload') return load();
      if (act === 'home') { G.view = 'home'; G.result = null; return draw(); }
      if (act === 'quit') { stopRun(); G.view = 'home'; return draw(); }
      if (act === 'units-clear') { G.units.clear(); return draw(); }
    }
    if (G.view === 'play') return undefined;
    const g = e.target.closest('[data-game]');
    if (g) return startGame(g.dataset.game);
    const lv = e.target.closest('[data-level]');
    if (lv) {
      if (lv.dataset.level === G.me?.level) return undefined;
      store.set('wgLevel', lv.dataset.level);
      store.set('wgBook', '');          // the new level's first plan book
      G.book = null; G.units.clear();
      return load();
    }
    const b = e.target.closest('[data-book]');
    if (b) { G.book = b.dataset.book; G.units.clear(); store.set('wgBook', G.book); return draw(); }
    const u = e.target.closest('[data-unit]');
    if (u) { const id = u.dataset.unit; if (G.units.has(id)) G.units.delete(id); else G.units.add(id); return draw(); }
    return undefined;
  }
  function onChange(e) {
    if (e.target.id === 'wg-book-other' && e.target.value) { G.book = e.target.value; G.units.clear(); store.set('wgBook', G.book); draw(); }
  }
  function onKey(e) {
    if (!G.el?.isConnected || G.view !== 'play' || !G.run?.keys) return;
    if (e.target.closest?.('input, textarea')) return;
    if (e.ctrlKey || e.metaKey || e.altKey) return;
    G.run.keys(e);
    if (e.key === 'Backspace' || e.key === 'Enter' || e.key === ' ') e.preventDefault();
  }
  document.addEventListener('keydown', onKey);

  window.WordGames = {
    /** Mount into the element (again after a redraw: nothing changes). */
    mount(el, { api, token, book = null }) {
      // Opened from a book on the homework page: that book, smart unit choice.
      if (book && book !== G.book) { G.book = book; G.units.clear(); store.set('wgBook', book); if (G.view !== 'play') { G.view = 'home'; G.result = null; } if (G.el === el) draw(); }
      if (G.el === el) return;
      G.el = el;
      G.api = api;
      G.token = token;
      el.addEventListener('click', onClick);
      el.addEventListener('change', onChange);
      if (!G.me) load(); else draw();
    },
    /** Leaving the screen: stop the game's clocks, the voice and the microphone. */
    stop() {
      stopRun();
      try { G.player?.pause(); } catch { /* none */ }
      try { speechSynthesis.cancel(); } catch { /* none */ }
      if (G.view === 'play') G.view = 'home';
    },
    _test: { makeCrossword, norm, close, options: (run, w, f) => options(run, w, f) }
  };
})();
