/*
 * CEFR Speaking Exam — client.
 *
 * Deliberately buildless: plain ES2020 in one file, no bundler, no transpiler,
 * no CSS compiler. An earlier version of this app shipped a committed build
 * output whose stylesheet was never compiled and whose API URL still pointed at
 * localhost, and nothing caught either. With no build step there is no build
 * output to go stale — what you read here is exactly what runs.
 *
 * All API calls use relative paths: the Express server serves this file and the
 * API from the same origin, so there is no host to configure and no CORS.
 */

(() => {
  'use strict';

  const API = '/api';
  const root = document.getElementById('root');

  // ---------------------------------------------------------------- state

  const state = {
    screen: 'landing',
    user: null,
    token: null,
    exams: [],
    history: [],
    stats: null,
    exam: null,        // exam being taken
    questions: null,   // flattened, ordered question list (speaking)
    serverTranscription: false, // set from the server when an attempt starts
    mode: 'mock',      // 'mock' (no skipping) or 'practice' (one part, retryable)
    part: null,        // practice only: which part
    resultId: null,
    taskIndex: 0,
    qIndex: 0,
    answered: {},      // taskNumber -> { transcription, hasAudio }
    result: null,      // completed result detail
    // What this student is allowed to do, straight from the server. Never
    // decided here: a counter the page could edit would be a counter students
    // could edit. The server checks again at the start of every attempt.
    access: null,      // { remaining, blocked, contact, message }
    criteriaOpen: false, // result screen: is the criteria panel expanded
    folder: null,      // which module's mocks are being browsed
    mockSearch: '',    // mocks screen: search box
    mockStatus: 'all', // mocks screen: status filter
    mockSort: 'recommended',
    partsMockId: null, // mocks screen: which mock's parts the student is browsing
    clickPackages: null, // topup screen: Click package list, once fetched
    clickLive: false,    // topup screen: are CLICK_* credentials configured on the server
    buyingPkg: '',        // topup screen: package key mid-checkout, disables its button
    cardCopied: false,    // topup screen: briefly true right after "copy card number"
    loading: false,
    error: '',
    notice: ''
  };

  // Recorder state lives outside `state` because it holds live objects that
  // must survive re-renders.
  const rec = {
    mediaRecorder: null,
    chunks: [],
    stream: null,
    recognition: null,
    transcript: '',
    interim: '',
    startedAt: 0,
    tickHandle: null,
    blob: null,
    blobUrl: null,
    elapsed: 0,
    isRecording: false,
    uploading: false
  };

  // ------------------------------------------------------------- storage

  // Storage can throw (private mode, blocked cookies), and a thrown error here
  // would take down the whole app, so every access is guarded.
  const store = {
    get(key) {
      try { return localStorage.getItem(key); } catch { return null; }
    },
    set(key, value) {
      try { localStorage.setItem(key, value); } catch { /* session-only */ }
    },
    remove(key) {
      try { localStorage.removeItem(key); } catch { /* nothing to do */ }
    }
  };

  // ------------------------------------------------------------ play app

  /**
   * Inside the Google Play app (2026-11-22). Google's rules: digital things
   * bought inside a Play app must be paid through Google Play, and the app may
   * not point students to another way to pay. So inside the app the shop,
   * prices and "buy" buttons are hidden; on the website nothing changes.
   * The Play build starts at /?app=play; links opened in the app arrive with an
   * android-app:// referrer. Remembered for the tab (sessionStorage), never in
   * localStorage — the app shares storage with Chrome, where buying must work.
   */
  const PLAY_APP = (() => {
    try {
      const fromApp = new URLSearchParams(location.search).get('app') === 'play'
        || String(document.referrer || '').startsWith('android-app://');
      if (fromApp) sessionStorage.setItem('ehPlayApp', '1');
      return sessionStorage.getItem('ehPlayApp') === '1';
    } catch { return false; }
  })();
  if (PLAY_APP) document.documentElement.classList.add('play-app');

  // ----------------------------------------------------------- utilities

  // Marks are out of 75 (the Multilevel scale), but a progress bar is drawn as a
  // percentage — so a bar must be scaled, never fed the raw mark. Left unscaled,
  // a top C1 of 75/75 would render as a three-quarters-full bar.
  const MAX_SCORE = 75;
  const pctOfMax = score =>
    Math.max(0, Math.min(100, Math.round(((Number(score) || 0) / MAX_SCORE) * 100)));

  /**
   * Uzbek labels for the marking criteria and the headings around them.
   *
   * The AI writes its feedback in Uzbek (FEEDBACK_LANGUAGE on the server), so
   * leaving these headings in English would read as half-translated. The KEYS
   * stay English — they are data the server sends and code matches on; only
   * what the student reads is translated. An unknown key falls back to itself,
   * so adding a criterion server-side never shows a blank heading.
   */
  const CRITERION_LABELS = {
    grammar: 'Grammatika',
    vocabulary: "Lug'at boyligi",
    fluency: 'Ravonlik',
    pronunciation: 'Talaffuz',
    coherence: 'Bog\'lanish va izchillik',
    taskAchievement: 'Topshiriqni bajarish'
  };

  const UI_TEXT = {
    strengths: 'Kuchli tomonlar',
    improvements: 'Ustida ishlash kerak'
  };

  /**
   * The briefing, in Uzbek.
   *
   * Everything a student reads before the first question is gathered here
   * rather than left inline, because this is the one screen where a
   * misunderstanding costs marks — a teacher must be able to find a sentence
   * and reword it without reading the code around it. Latin script, matching
   * the AI feedback (FEEDBACK_LANGUAGE on the server).
   *
   * Two things stay in English on purpose: the part labels (1.1, 1.2, 2, 3),
   * which are what the real exam calls them, and the sample sentence for the
   * microphone check, which the student is meant to say in English.
   */
  const BRIEF_UZ = {
    back: 'Mocklarga qaytish',
    fullMock: "To'liq mock",
    practice: 'Mashq',
    summary: (questions, minutes) =>
      `${questions} ta savol · taxminan ${minutes} daqiqa o'ylash va gapirish vaqti.`,

    whatHeading: 'Nima qilasiz',
    partBlurb: {
      '1.1': "O'zingiz haqingizda qisqa savollar. Darhol javob bering.",
      '1.2': 'Ikki rasmni solishtiring va farqlarini ayting.',
      '2': 'Bitta vaziyat, uchta savol. Uchalasiga ham bitta javobda javob bering.',
      '3': "Mavzu bo'yicha tarafdor va qarshi fikrlar. O'z fikringizni bildiring."
    },
    minutes: n => `~${n} daq`,

    howHeading: "Qanday o'tadi",
    steps: [
      "Har bir savolda avval <strong>o'ylash vaqti</strong> beriladi. Undan foydalaning — bu paytda hech narsa yozib olinmaydi.",
      "So'ng ovoz yozish <strong>o'zi boshlanadi</strong> va vaqt tugagach o'zi to'xtaydi.",
      "Javobingiz o'zi saqlanadi va keyingi savol chiqadi."
    ],
    stepMock: "Mock boshlangandan keyin oxirigacha to'xtamaydi. To'xtatib turolmaysiz, savolni o'tkazib yubora olmaysiz va javobni qayta yoza olmaysiz.",
    stepPractice: "Mashqda savolni o'tkazib yuborishingiz yoki javobni qayta yozishingiz mumkin.",
    stepStay: "Oxirigacha shu sahifada qoling. Sahifadan chiqsangiz, yozilayotgan javob yo'qoladi.",
    quiet: "Avval tinch joy toping — atrofdagi ovozlar ham yozuvga tushadi va javobingizning bir qismi sifatida baholanadi.",

    micHeading: 'Mikrofonni tekshirish',
    micNote: "Bu yerda hech narsa baholanmaydi — bu yozuv o'chirib tashlanadi.",
    micIdle: seconds =>
      `${seconds} soniya yozib, eshitib ko'ring. Baho mikrofonga bog'liq bo'lishidan oldin uning ishlayotganiga ishonch hosil qiling.`,
    micTest: 'Mikrofonni tekshirish',
    micAsking: 'Brauzeringiz ruxsat so\'ramoqda — <strong>Allow</strong> (Ruxsat berish) ni tanlang.',
    micSay: 'Biror narsa ayting — <em>"My name is …, and I am taking a speaking test."</em>',
    micPassed: 'Mikrofoningiz ishlayapti.',
    micPlayback: "Eshitib ko'ring: ovoz sizniki eshitilyaptimi yoki faqat xona shovqinimi?",
    micRetest: 'Qayta tekshirish',
    micQuiet: 'Mikrofon yoniq, lekin sizni deyarli eshitmadi.',
    micQuietHow: peak =>
      `Eng baland ovoz — ${peak}%. Yaqinroq keling, mikrofonni yoqing yoki quloqchinni yeching, so'ng qayta tekshiring. Avval yozuvni eshiting:`,
    micFailed: 'Mikrofondan foydalanib bo\'lmadi.',
    micTryAgain: 'Qayta urinish',

    errNoApi: "Bu brauzer sahifaga mikrofondan foydalanishga ruxsat bermaydi. Saytni Chrome'da oching va qayta urinib ko'ring.",
    errDenied: 'Mikrofon bloklangan. Brauzeringizda shu sayt uchun mikrofonga ruxsat bering va qaytadan tekshiring.',
    errOpen: name => `Mikrofonni ochib bo'lmadi (${name}). Uni boshqa dastur band qilmaganiga ishonch hosil qiling.`,
    errRecorder: name => `Bu brauzer ovoz yoza olmaydi (${name}).`,
    errEmpty: "Umuman hech narsa yozilmadi. Boshqa brauzerdan foydalanib ko'ring.",

    startMock: 'Mock imtihonni boshlash',
    startPractice: 'Mashqni boshlash',
    startNote: 'Bosishingiz bilan birinchi savol boshlanadi.',
    startBlocked: "Boshlash uchun mikrofon tekshiruvidan o'ting.",
    startAnyway: 'Tekshirmasdan boshlash',

    serverWillTranscribe: 'Bu brauzerda nutqni tanish yo\'q, shuning uchun ovozingiz serverda matnga o\'giriladi.',
    noTranscriptionTitle: 'Bu brauzer nutqni matnga o\'gira olmaydi',
    noTranscriptionBody: "Yozuvingiz saqlanadi, lekin imtihon oluvchi o'qiydigan matn bo'lmaydi, shuning uchun javob baholanmaydi. Bu Telegram kabi ilovalar ichidagi brauzerlarda odatiy hol. Boshlashdan oldin saytni Chrome'da oching."
  };

  const criterionLabel = key => CRITERION_LABELS[key] || key;

  /** The measured fluency of a whole attempt, in one Uzbek sentence. */
  const FLUENCY_UZ = {
    summary: f =>
      `Yozuvingizdan o'lchandi: daqiqasiga ${f.wordsPerMin} so'z · ` +
      `${f.longPauses} ta uzoq pauza (1 soniyadan ko'p${f.veryLongPauses ? `, ${f.veryLongPauses} tasi 2 soniyadan ko'p` : ''}), eng uzuni ${f.longestPauseSec} s · ` +
      `${f.fillers} ta to'ldiruvchi tovush (umm, eee) · ${f.repeats} ta takrorlash.`
  };

  const esc = value =>
    String(value ?? '')
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;').replace(/'/g, '&#39;');

  const fmtTime = seconds => {
    const s = Math.max(0, Math.floor(seconds));
    return `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`;
  };

  const fmtDate = value =>
    value ? new Date(value).toLocaleDateString(undefined, { day: 'numeric', month: 'short', year: 'numeric' }) : '';

  async function api(path, { method = 'GET', body, form } = {}) {
    const headers = {};
    if (state.token) headers.Authorization = `Bearer ${state.token}`;
    if (body) headers['Content-Type'] = 'application/json';

    const response = await fetch(`${API}${path}`, {
      method,
      headers,
      body: form ? form : body ? JSON.stringify(body) : undefined
    });

    let payload = {};
    try { payload = await response.json(); } catch { /* non-JSON error page */ }

    if (response.status === 401 && state.token) {
      signOut();
      throw new Error('Your session expired — please sign in again.');
    }
    // A new account that hasn't confirmed its email: the server refuses
    // everything but the code screen, so go there instead of showing errors.
    if (response.status === 403 && payload.code === 'email_unverified' && state.user) {
      state.user = { ...state.user, emailVerificationRequired: true, isEmailVerified: false };
      store.set('user', JSON.stringify(state.user));
      if (state.screen !== 'verify-email') setState({ screen: 'verify-email', loading: false, error: '' });
    }
    if (!response.ok) {
      const error = new Error(payload.message || `Request failed (${response.status})`);
      // The reason, where the server named one. "You have no mocks left" and
      // "your teacher stopped you" arrive the same way and need different
      // screens, and matching on the wording would break the day it changed.
      error.code = payload.code || '';
      error.extra = payload.extra || null;
      error.status = response.status;
      throw error;
    }
    return payload.data !== undefined ? payload.data : payload;
  }

  function setState(patch) {
    Object.assign(state, patch);
    render();
  }

  function go(screen, patch = {}) {
    if (screen !== 'dictation') dictStop();
    if (screen !== 'word-games') window.WordGames?.stop();
    setState({ screen, error: '', notice: '', openAttempt: null, ...patch });
    window.scrollTo({ top: 0, behavior: 'instant' in window ? 'instant' : 'auto' });
  }

  // ---------------------------------------------------------------- auth

  function signIn(data) {
    state.token = data.accessToken;
    state.user = data.user;
    store.set('token', data.accessToken);
    store.set('user', JSON.stringify(data.user));
    if (data.refreshToken) store.set('refresh', data.refreshToken); else store.remove('refresh');
    // A phone that already keeps several accounts (switch account) keeps this one too.
    if (savedAccounts().length) rememberAccount();
    // A fresh signup (or a login before ever completing an earlier one)
    // lands on the verify screen instead of the dashboard -- the server
    // already worked out whether this account still needs to (staff and
    // already-verified accounts never get this flag).
    if (data.requiresVerification) {
      state.screen = 'verify-email';
      return render();
    }
    loadDashboard();
  }

  function signOut({ forget = false } = {}) {
    if (forget && state.user) forgetAccount(accountId(state.user));
    pushForget(state.token);
    store.remove('testMode');
    store.remove('preTest');
    stopSocialStream();
    Object.assign(so, { chats: null, requests: [], people: null, friends: null, friendReq: null, feed: null, stories: null, profile: null, thread: null, withId: null, unread: { messages: 0, requests: 0, friendRequests: 0, total: 0 } });
    stopMicCheck();
    stopVoice();
    stopChat();
    stopDuel();
    stopWritingTimers();
    store.remove('token');
    store.remove('user');
    store.remove('refresh');
    Object.assign(state, {
      token: null, user: null, exams: [], history: [], stats: null,
      exam: null, resultId: null, result: null, screen: 'landing'
    });
    render();
  }

  // ------------------------------------------------------- switch account

  /*
   * Siblings on one phone and one Gmail (2026-12-15, Jamshid): "when they
   * click switch account they enter their 6 digit password and can get in
   * their account using the same gmail. And they can switch back … it should
   * save login info, they shouldn't have to enter their password again."
   *
   * The phone keeps each account it signed in with (savedAccounts: name, Gmail,
   * tokens). Tapping one swaps the tokens and reloads, so nothing of the other
   * child stays in memory. The refresh token (30 days, renewed on every switch)
   * means no code while the account is used at least once a month. "Chiqish"
   * (sign out) removes the account from this phone.
   */
  const SA_KEY = 'savedAccounts';
  const SA_MAX = 6;
  const accountId = u => String(u?._id || u?.id || '');
  const plainGmail = v => String(v || '').toLowerCase().replace(/^([^@+]+)\+[^@]*@/, '$1@');
  function savedAccounts() {
    try {
      const list = JSON.parse(store.get(SA_KEY) || '[]');
      return Array.isArray(list) ? list.filter(a => a && a.id && a.user) : [];
    } catch { return []; }
  }
  const keepAccounts = list => store.set(SA_KEY, JSON.stringify(list.slice(0, SA_MAX)));
  function rememberAccount(user = state.user, token = state.token, refresh = store.get('refresh')) {
    const id = accountId(user);
    if (!id || !token) return;
    const entry = { id, user, token, refresh: refresh || '', at: Date.now() };
    keepAccounts([entry, ...savedAccounts().filter(a => a.id !== id)]);
  }
  const forgetAccount = id => keepAccounts(savedAccounts().filter(a => a.id !== id));

  const sw = { info: null, loading: false, busy: '', need: null, error: '', gmail: '' };
  function switchInfoLoad() {
    if (sw.info || sw.loading || !state.token || state.user?.role !== 'student') return;
    sw.loading = true;
    api('/auth/switch-info').then(d => {
      sw.info = d;
      if (d?.refreshToken && !store.get('refresh')) { store.set('refresh', d.refreshToken); rememberAccount(); }
      render();
    })
      .catch(() => { sw.info = { show: false, gmail: '' }; })
      .finally(() => { sw.loading = false; });
  }
  // The row shows for a Gmail the teacher shared between siblings, the test profile,
  // and any phone that already keeps two accounts.
  const switchShown = () => !inTestMode() && state.user?.role === 'student' && (sw.info?.show || savedAccounts().length > 1);

  async function authFetch(path, body) {
    const response = await fetch(`${API}${path}`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) });
    let payload = {};
    try { payload = await response.json(); } catch { /* not JSON */ }
    if (!response.ok) { const e = new Error(payload.message || `Request failed (${response.status})`); e.status = response.status; throw e; }
    return payload.data !== undefined ? payload.data : payload;
  }

  /** Become this account: its tokens on the phone, then a fresh start (nothing of the other child in memory). */
  function becomeAccount(user, token, refresh) {
    rememberAccount(user, token, refresh);
    store.set('token', token);
    store.set('user', JSON.stringify(user));
    if (refresh) store.set('refresh', refresh); else store.remove('refresh');
    store.remove('kursHint');
    location.href = '/';
  }

  async function switchTo(id) {
    const acc = savedAccounts().find(a => a.id === id);
    if (!acc || sw.busy) return;
    if (id === accountId(state.user)) return go('dashboard');
    rememberAccount();
    sw.busy = id; sw.error = ''; render();
    try {
      if (!acc.refresh) throw new Error('no refresh');
      const d = await authFetch('/auth/refresh', { refreshToken: acc.refresh });
      becomeAccount(d.user || acc.user, d.accessToken, d.refreshToken || acc.refresh);
    } catch (error) {
      // Signed out long ago (or the teacher paused it): the code once more.
      sw.busy = '';
      sw.need = acc;
      sw.gmail = plainGmail(acc.user?.email);
      sw.error = error.status === 403 ? error.message : `${accName(acc.user)}: kodni qayta kiriting.`;
      if (state.screen !== 'switch-account') go('switch-account'); else render();
      const field = document.getElementById('sw-email');
      if (field) field.value = sw.gmail;
      document.getElementById('sw-code')?.focus();
    }
  }

  async function switchAdd(form) {
    const email = form.email.value.trim().toLowerCase();
    const code = form.code.value.trim();
    if (!/^\d{6}$/.test(code)) { sw.error = '6 xonali kodni kiriting.'; return render(); }
    sw.busy = 'add'; sw.error = ''; sw.gmail = email; render();
    try {
      const d = await authFetch('/auth/login', { email, password: code });
      if (accountId(d.user) === accountId(state.user)) {
        rememberAccount(d.user, d.accessToken, d.refreshToken);
        Object.assign(sw, { busy: '', need: null, error: 'Bu hozirgi hisobingiz — u saqlandi.' });
        return render();
      }
      rememberAccount();
      becomeAccount(d.user, d.accessToken, d.refreshToken);
    } catch (error) {
      sw.busy = '';
      sw.error = error.status === 401 ? 'Gmail yoki kod noto‘g‘ri.' : error.message;
      render();
    }
  }

  const accName = u => [u?.firstName, u?.lastName].filter(Boolean).join(' ') || plainGmail(u?.email) || 'Hisob';

  function switchAccountScreen() {
    if (state.user) switchInfoLoad();
    const me = accountId(state.user);
    if (state.user && state.token && !savedAccounts().some(a => a.id === me)) rememberAccount();
    const list = savedAccounts();
    const gmail = sw.gmail || sw.info?.gmail || plainGmail(state.user?.email);
    const card = a => {
      const u = a.user || {};
      const isMe = a.id === me;
      return `<div class="sw-acc ${isMe ? 'is-me' : ''}">
        <button type="button" class="sw-pick" data-sw-pick="${esc(a.id)}" ${sw.busy ? 'disabled' : ''} aria-current="${isMe}">
          <span class="sw-av" aria-hidden="true">${esc((u.firstName || u.email || '?').slice(0, 1).toUpperCase())}</span>
          <span class="sw-text"><strong>${esc(accName(u))}</strong><span class="muted">${esc(plainGmail(u.email))}</span></span>
          ${isMe ? '<span class="sw-tag">Hozirgi</span>' : sw.busy === a.id ? '<span class="sw-tag">Kirilmoqda…</span>' : icon('chevron')}
        </button>
        ${isMe ? '' : `<button type="button" class="sw-forget" data-sw-forget="${esc(a.id)}" aria-label="${esc(accName(u))} — bu telefondan olib tashlash" title="Bu telefondan olib tashlash">×</button>`}
      </div>`;
    };
    return `
      <div class="page-head"><h1>Hisobni almashtirish</h1>
        <p class="muted">Bir telefon, bir Gmail — har kim o‘z hisobida. Saqlangan hisobga bir bosishda o‘tasiz, kod qayta so‘ralmaydi.</p></div>
      ${list.length ? `<section class="card sw-list" aria-label="Saqlangan hisoblar">${list.map(card).join('')}</section>` : ''}
      <section class="card sw-add">
        <h2>${sw.need ? `${esc(accName(sw.need.user))} hisobiga kirish` : 'Boshqa hisob qo‘shish'}</h2>
        <p class="muted">Gmail va o‘qituvchingiz bergan <b>6 xonali kod</b>. Bir marta kiriting — keyin hisob shu telefonda saqlanadi.</p>
        ${sw.error ? `<div class="alert alert-error" role="alert">${esc(sw.error)}</div>` : ''}
        <form id="sw-form" autocomplete="off">
          <div class="field"><label for="sw-email">Gmail</label>
            <input id="sw-email" name="email" type="email" required value="${esc(gmail)}" autocomplete="email" data-keep></div>
          <div class="field"><label for="sw-code">6 xonali kod</label>
            <input id="sw-code" name="code" inputmode="numeric" pattern="\\d{6}" maxlength="6" required autocomplete="one-time-code" data-keep></div>
          <button class="btn btn-block" type="submit" ${sw.busy ? 'disabled' : ''}>${sw.busy === 'add' ? 'Kirilmoqda…' : 'Kirish'}</button>
        </form>
      </section>
      ${state.user ? '<button class="btn btn-ghost btn-block" data-go="profile">← Profil</button>' : '<button class="btn btn-ghost btn-block" data-go="login">← Kirish</button>'}`;
  }

  /** On the sign-in page: the accounts this phone keeps, one tap each (after "Chiqish" of a sibling). */
  function savedAccountsOnLogin() {
    const list = savedAccounts();
    if (!list.length) return '';
    return `<section class="sw-login" aria-label="Saqlangan hisoblar"><span class="muted">Bu telefondagi hisoblar</span>
      ${list.map(a => `<button type="button" class="sw-chip" data-sw-pick="${esc(a.id)}" ${sw.busy ? 'disabled' : ''}>
        <span class="sw-av" aria-hidden="true">${esc((a.user?.firstName || a.user?.email || '?').slice(0, 1).toUpperCase())}</span>${esc(accName(a.user))}</button>`).join('')}
    </section>`;
  }

  root.addEventListener('click', event => {
    const pick = event.target.closest('[data-sw-pick]');
    if (pick) { event.preventDefault(); return switchTo(pick.dataset.swPick); }
    const drop = event.target.closest('[data-sw-forget]');
    if (drop) {
      event.preventDefault();
      forgetAccount(drop.dataset.swForget);
      if (sw.need?.id === drop.dataset.swForget) sw.need = null;
      return render();
    }
    if (event.target.closest('[data-switch-open]')) {
      event.preventDefault();
      Object.assign(sw, { need: null, error: '', busy: '', gmail: '' });
      go('switch-account');
    }
  });
  root.addEventListener('submit', event => {
    if (event.target.id !== 'sw-form') return;
    event.preventDefault();
    switchAdd(event.target);
  });

  // ------------------------------------------------------------- loaders

  async function loadDashboard() {
    // Leaving the briefing by the nav rather than its own button would
    // otherwise leave the microphone open and the recording light on.
    stopMicCheck();
    // The Kurs space (2026-12-06): a course student whose space is Kurs lands there.
    const kursFirst = store.get('kursHint') === '1' && currentSpace() === 'kurs' && state.user?.role === 'student';
    setState({ screen: kursFirst ? 'kurs' : 'dashboard', loading: true, error: '' });
    loadUnread();
    try {
      const [exams, history, profile] = await Promise.all([
        api('/exam'),
        api('/exam/results'),
        api('/user/profile').catch(() => null),
        loadLeaderboard(),
        // Writing results, so Home shows both skills side by side.
        api('/writing/attempts').then(list => { state.writingHistory = list; }).catch(() => {}),
        // Sayt yangiliklari: shown only when the server says this account may see them.
        api('/news').then(d => { state.news = d; }).catch(() => {}),
        // Prices for the "Narxlar va Premium" card.
        api('/payment/packages').then(d => { state.prices = d; }).catch(() => {}),
        // The study plan ("Mening rejam", 2026-12-01): pilot students only.
        api('/plan/me').then(d => { state.plan = d; }).catch(() => {}),
        // The Kurs space: only accounts the server turns it on for.
        state.user?.role === 'student' ? loadCourse() : null
      ]);
      // Premium and the picture come with the profile: the avatar in the
      // top bar and the Profil tab both use them.
      if (profile?.premium) pr.state = profile.premium;
      // Keep the saved copy current too, so the next reload starts from what
      // the server says now (e.g. verification switched off) and not from
      // whatever was true at sign-in.
      if (profile?.user) store.set('user', JSON.stringify(profile.user));
      // Kurs or Imtihon home, now that we know whether this account has the Kurs space.
      const home = state.screen === 'dashboard' && inKurs() ? 'kurs' : state.screen === 'kurs' && !inKurs() ? 'dashboard' : state.screen;
      setState({
        screen: home,
        exams,
        history,
        stats: profile?.stats || null,
        access: profile?.access || state.access,
        user: profile?.user || state.user,
        loading: false
      });
      pushRefresh();
    } catch (error) {
      setState({ loading: false, error: error.message });
    }
  }

  /**
   * Put the teacher's notice away.
   *
   * Cleared on screen first and on the server after: the student has read it,
   * and a note that stays up because the network hiccupped reads as broken. If
   * the request does fail the notice simply comes back on the next load, which
   * is the harmless direction to fail in.
   */
  /**
   * Send the teacher's bands as calibration.
   *
   * Reads the inputs straight from the DOM rather than mirroring them in state:
   * every keystroke would otherwise re-render the panel and throw away the
   * caret, and these five numbers are read exactly once, when Save is pressed.
   */
  async function saveBands() {
    const body = {};
    root.querySelectorAll('[data-band]').forEach(input => {
      const value = input.value.trim();
      if (value !== '') body[input.dataset.band] = Number(value);
    });

    body.note = document.getElementById('band-note')?.value?.trim() || '';
    if (document.getElementById('band-real')?.checked) body.source = 'real-exam';

    setState({ loading: true, error: '', notice: '' });
    try {
      const saved = await api(`/admin/results/${state.result.id}/bands`, { method: 'POST', body });
      // Re-read the result so the panel shows what the server stored rather
      // than what this page hoped it sent.
      const result = await api(`/exam/results/${state.result.id}`);
      setState({
        result,
        loading: false,
        // The teacher's own bands, converted through the official table. Shown
        // because bands are easier to judge than a score, but a score is what
        // the real exam reports — and a teacher whose bands quietly add up to
        // 72 for someone they think of as a 67 should find that out here.
        notice:
          `Saved${Number.isFinite(saved.teacherScore) ? ` — your bands come to ${saved.teacherScore}/75` : ''}` +
          `${Number.isFinite(saved.markedScore) ? ` against the marker's ${saved.markedScore}` : ''}. ` +
          `${saved.anchors} corrected attempt${saved.anchors === 1 ? '' : 's'} now teach the marker.`
      });
    } catch (error) {
      setState({ loading: false, error: error.message });
    }
  }

  /**
   * Re-run today's marker on THIS attempt only.
   *
   * The tool for "did that code change actually move this attempt's marks" —
   * without spending a whole account's worth of AI calls on the blunter admin
   * endpoint that re-marks every attempt at once. Nothing is re-transcribed;
   * the same transcript and recordings go through the current marking code.
   */
  async function remarkAttempt() {
    const before = { score: state.result.overallScore, level: state.result.overallLevel };
    setState({ loading: true, error: '', notice: '' });
    try {
      await api(`/admin/results/${state.result.id}/remark`, { method: 'POST' });
      // Re-read the result so the panel shows what the marker actually
      // produced rather than assuming the call succeeded silently.
      const result = await api(`/exam/results/${state.result.id}`);
      const changed = before.score !== result.overallScore || before.level !== result.overallLevel;
      setState({
        result,
        loading: false,
        notice: changed
          ? CORRECT_UZ.remarkChanged(before.score, before.level, result.overallScore, result.overallLevel)
          : CORRECT_UZ.remarkSame(result.overallScore, result.overallLevel)
      });
    } catch (error) {
      setState({ loading: false, error: error.message });
    }
  }

  async function dismissNotice() {
    setState({ access: { ...(state.access || {}), message: '' } });
    try {
      await api('/user/access/seen', { method: 'POST' });
    } catch { /* it will reappear on the next load */ }
  }

  async function startExam(examId, mode = 'mock', part = null) {
    setState({ loading: true, error: '' });
    try {
      const [exam, started] = await Promise.all([
        api(`/exam/${examId}`),
        api(`/exam/${examId}/start`, { method: 'POST', body: { mode, part } })
      ]);
      resetRecorder();
      clearPhaseTimer();

      // Sections-based speaking tests arrive already flattened and ordered.
      // The writing module still uses the legacy flat task list.
      const questions = started.questions?.length ? started.questions : null;

      setState({
        // Speaking goes through the briefing first: what is coming, and proof
        // the microphone works. Writing needs neither, so it starts directly.
        screen: questions ? 'briefing' : 'exam',
        exam,
        questions,
        micCheck: { phase: 'idle' },
        serverTranscription: Boolean(started.serverTranscription),
        // The server's own count of what's left. A speaking mock is not
        // charged until it is submitted, so this is still the untouched
        // balance; writing charges at start, so its balance already reflects
        // that.
        access: typeof started.remaining === 'number'
          ? { ...(state.access || {}), remaining: started.remaining, credits: started.credits, units: started.units }
          : state.access,
        mode: started.mode || mode,
        part: started.part || part,
        resultId: started.resultId,
        attemptFresh: !started.resumed,
        taskIndex: 0,
        qIndex: 0,
        answered: {},
        loading: false,
        notice: started.resumed ? 'Resuming the attempt you already had in progress.' : ''
      });

      run.phase = 'ready';
      render();
    } catch (error) {
      // Being out of mocks (or unverified) is not a fault, so it does not get
      // a red error bar. It gets the page that explains what to do next.
      if (handleAccessError(error)) return;
      // Another test is still open: offer to carry on with it or delete it,
      // rather than a sentence that leaves the student to find it themselves.
      if (error.code === 'attempt_in_progress' && error.extra) {
        return setState({ loading: false, error: '', openAttempt: { ...error.extra, message: error.message, want: { examId, mode, part } } });
      }
      setState({ loading: false, error: error.message });
    }
  }

  // =======================================================================
  // Timed exam engine (speaking, sections-based)
  //
  // Each question runs think → speak → save, with the countdown driven here
  // rather than by the student. In a mock the whole test plays through without
  // interaction, exactly as the real exam does; in practice mode the student
  // starts each question and may retry it.
  // =======================================================================

  const run = { phase: 'idle', remaining: 0, handle: null };

  function clearPhaseTimer() {
    if (run.handle) clearInterval(run.handle);
    run.handle = null;
  }

  const currentQuestion = () => state.questions?.[state.qIndex] || null;

  /** Count down `run.remaining`, updating the DOM directly so the page is not re-rendered every second. */
  function countdown(onZero) {
    clearPhaseTimer();
    paintTimer();
    run.handle = setInterval(() => {
      run.remaining -= 1;
      paintTimer();
      if (run.remaining <= 0) {
        clearPhaseTimer();
        onZero();
      }
    }, 1000);
  }

  function paintTimer() {
    const el = document.getElementById('phase-timer');
    if (el) el.textContent = fmtTime(Math.max(0, run.remaining));
    const bar = document.getElementById('phase-bar');
    if (bar && run.total) bar.style.width = `${Math.max(0, (run.remaining / run.total) * 100)}%`;
  }

  function beginPrep() {
    const q = currentQuestion();
    if (!q) return;
    resetRecorder();
    run.phase = 'prep';
    run.remaining = q.prepTime;
    run.total = q.prepTime;
    render();
    countdown(beginAnswer);
  }

  async function beginAnswer() {
    const q = currentQuestion();
    if (!q) return;
    run.phase = 'answer';
    run.remaining = q.answerTime;
    run.total = q.answerTime;
    render();

    await beginRecording();
    if (!rec.isRecording) {
      // Microphone blocked — stop here rather than silently recording nothing.
      run.phase = 'blocked';
      return render();
    }
    countdown(finishAnswer);
  }

  function finishAnswer() {
    clearPhaseTimer();
    if (!rec.isRecording) return;
    endRecording();
    run.phase = 'saving';
    render();
    // MediaRecorder delivers the blob asynchronously in onstop.
    setTimeout(uploadCurrentAnswer, 600);
  }

  async function uploadCurrentAnswer() {
    const q = currentQuestion();
    if (!q) return;

    try {
      const form = new FormData();
      if (rec.blob) {
        const ext = rec.blob.type.includes('mp4') ? 'mp4' : rec.blob.type.includes('ogg') ? 'ogg' : 'webm';
        form.append('audio', rec.blob, `q${q.taskNumber}.${ext}`);
      }
      form.append('transcription', (rec.transcript + ' ' + rec.interim).trim());
      form.append('duration', String(Math.round(rec.elapsed)));

      const data = await api(`/exam/results/${state.resultId}/tasks/${q.taskNumber}`, {
        method: 'POST',
        form
      });
      state.answered[q.taskNumber] = { transcription: data.transcription, hasAudio: data.hasAudio };

      // Checking whether the browser HAS speech recognition is not enough: the
      // in-app browsers inside messaging apps often expose the API and then
      // quietly capture nothing. A student was let through a whole test that
      // way. So judge it on the actual result — the moment a saved answer comes
      // back with no words, say so, while there is still a test left to save.
      if (!String(data.transcription || '').trim()) {
        state.emptyTranscripts = (state.emptyTranscripts || 0) + 1;
        if (!state.serverTranscription) {
          state.error =
            `Question ${q.taskNumber} recorded no words. Nothing you say is being turned into ` +
            `text, so these answers cannot be marked. Stop now and open ` +
            `${location.host} directly in Chrome — not inside a messaging app.`;
        }
      }
    } catch (error) {
      // A failed save used to scroll past unnoticed, so a student could record
      // a whole test and only find out at submit that nothing had been kept.
      // Count the failures and keep saying so for the rest of the attempt.
      state.saveFailures = (state.saveFailures || 0) + 1;
      state.error = `Question ${q.taskNumber} could not be saved — ${error.message}`;
    }

    resetRecorder();
    advanceQuestion();
  }

  function advanceQuestion() {
    // Two answers in a row that captured no words, with no server transcription
    // to fall back on, means this browser will not produce text for any of them.
    // A mock runs to the end without pausing, so without this the student would
    // record the remaining questions into nothing and find out at the end. Stop
    // and say why while the sitting can still be redone properly.
    if ((state.emptyTranscripts || 0) >= 2 && !state.serverTranscription) {
      clearPhaseTimer();
      run.phase = 'finished';
      state.error =
        'Stopped: none of your answers are being turned into text, so this test cannot be ' +
        `marked. Your recordings are saved. Open ${location.host} directly in Chrome ` +
        '— not inside Telegram or another app — and take the test again.';
      render();
      return;
    }

    const isLast = state.qIndex >= state.questions.length - 1;

    if (isLast) {
      run.phase = 'finished';
      // Submitting with nothing saved returns a confusing "answer at least one
      // task" from the server. Say what actually went wrong instead.
      if (Object.keys(state.answered).length === 0) {
        state.error =
          'None of your answers reached the server, so there is nothing to mark. ' +
          'Your recordings were not saved. Please report this rather than retaking the test.';
        render();
        return;
      }
      render();
      if (state.mode === 'mock') submitExam();
      return;
    }

    state.qIndex += 1;
    if (state.mode === 'mock') {
      beginPrep();           // a mock never pauses between questions
    } else {
      run.phase = 'ready';
      render();
    }
  }

  /**
   * Delete one attempt from the student's history.
   *
   * Removes the row optimistically so the list does not jump, but re-reads the
   * history from the server afterwards — the truth about what was deleted is
   * the server's, not this list's.
   */
  async function deleteResult(resultId) {
    setState({ confirmDelete: null, error: '', notice: 'Deleting…' });
    try {
      await api(`/exam/results/${resultId}`, { method: 'DELETE' });
      state.history = state.history.filter(item => item.id !== resultId);
      setState({ notice: 'Attempt deleted.' });
      loadDashboard();
    } catch (error) {
      setState({ notice: '', error: `Could not delete that attempt — ${error.message}` });
    }
  }

  /**
   * Delete every selected attempt in one request.
   *
   * A partial result is normal — an attempt being marked right now is kept —
   * so report exactly what survived instead of claiming a clean sweep.
   */
  async function deleteSelected() {
    const ids = state.history.filter(h => (state.selected || {})[h.id]).map(h => h.id);
    if (!ids.length) return;

    setState({ confirmBulk: false, error: '', notice: `Deleting ${ids.length}…` });
    try {
      const data = await api('/exam/results/bulk-delete', { method: 'POST', body: { ids } });
      const kept = data.kept || [];

      state.selected = {};
      setState({
        notice: kept.length
          ? `Deleted ${data.deleted.length}. Kept ${kept.length}: ${kept[0].reason}`
          : `Deleted ${data.deleted.length} attempt${data.deleted.length === 1 ? '' : 's'}.`
      });
      loadDashboard();
    } catch (error) {
      setState({ notice: '', error: `Could not delete those attempts — ${error.message}` });
    }
  }

  async function openResult(resultId) {
    nav.lastResultId = resultId;
    // The details panel closes with the result it belonged to: opening another
    // attempt should show that attempt's headline, not inherit the last one's
    // expanded state.
    setState({ screen: 'result', loading: true, error: '', result: null, criteriaOpen: false });
    try {
      const result = await api(`/exam/results/${resultId}`);
      setState({ result, loading: false });
    } catch (error) {
      setState({ loading: false, error: error.message });
    }
  }

  // ------------------------------------------------------------ recorder

  const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;

  function resetRecorder() {
    stopTicking();
    if (rec.blobUrl) URL.revokeObjectURL(rec.blobUrl);
    if (rec.stream) rec.stream.getTracks().forEach(t => t.stop());
    try { rec.recognition?.stop(); } catch { /* already stopped */ }
    Object.assign(rec, {
      mediaRecorder: null, chunks: [], stream: null, recognition: null,
      transcript: '', interim: '', startedAt: 0, tickHandle: null,
      blob: null, blobUrl: null, elapsed: 0, isRecording: false, uploading: false
    });
  }

  function startTicking() {
    stopTicking();
    rec.tickHandle = setInterval(() => {
      rec.elapsed = (Date.now() - rec.startedAt) / 1000;
      const timer = document.getElementById('timer');
      if (timer) {
        timer.textContent = fmtTime(rec.elapsed);
        const limit = currentTask()?.timeLimit || 0;
        timer.classList.toggle('over', limit > 0 && rec.elapsed > limit);
      }
    }, 250);
  }

  function stopTicking() {
    if (rec.tickHandle) clearInterval(rec.tickHandle);
    rec.tickHandle = null;
  }

  async function beginRecording() {
    if (!navigator.mediaDevices?.getUserMedia) {
      return setState({ error: 'This browser cannot record audio. Try Chrome, Edge or Safari.' });
    }

    try {
      rec.stream = await navigator.mediaDevices.getUserMedia({ audio: true });
    } catch (error) {
      const message = error.name === 'NotAllowedError'
        ? 'Microphone access was blocked. Allow it in your browser settings and try again.'
        : `Could not access the microphone: ${error.message}`;
      return setState({ error: message });
    }

    if (rec.blobUrl) URL.revokeObjectURL(rec.blobUrl);
    rec.chunks = [];
    rec.blob = null;
    rec.blobUrl = null;
    rec.transcript = '';
    rec.interim = '';

    // Pick a container the browser actually supports rather than assuming webm.
    const preferred = ['audio/webm;codecs=opus', 'audio/webm', 'audio/mp4', 'audio/ogg'];
    const mimeType = preferred.find(t => window.MediaRecorder?.isTypeSupported?.(t)) || '';

    try {
      rec.mediaRecorder = new MediaRecorder(rec.stream, mimeType ? { mimeType } : undefined);
    } catch (error) {
      return setState({ error: `Could not start recording: ${error.message}` });
    }

    rec.mediaRecorder.ondataavailable = event => {
      if (event.data && event.data.size > 0) rec.chunks.push(event.data);
    };
    rec.mediaRecorder.onstop = () => {
      rec.blob = new Blob(rec.chunks, { type: rec.mediaRecorder.mimeType || 'audio/webm' });
      rec.blobUrl = URL.createObjectURL(rec.blob);
      rec.stream?.getTracks().forEach(t => t.stop());
      rec.stream = null;
      render();
    };

    // Browser speech recognition gives a free transcript. Chrome and Edge
    // support it; elsewhere the server transcribes instead (needs OPENAI_API_KEY).
    if (SpeechRecognition) {
      try {
        rec.recognition = new SpeechRecognition();
        rec.recognition.continuous = true;
        rec.recognition.interimResults = true;
        rec.recognition.lang = 'en-US';
        rec.recognition.onresult = event => {
          let interim = '';
          for (let i = event.resultIndex; i < event.results.length; i++) {
            const chunk = event.results[i][0].transcript;
            if (event.results[i].isFinal) rec.transcript += chunk + ' ';
            else interim += chunk;
          }
          rec.interim = interim;
          const box = document.getElementById('transcript');
          if (box) box.textContent = (rec.transcript + rec.interim).trim() || 'Listening…';
        };
        rec.recognition.onerror = () => { /* transcript is best-effort */ };
        rec.recognition.start();
      } catch { rec.recognition = null; }
    }

    rec.mediaRecorder.start();
    rec.isRecording = true;
    rec.startedAt = Date.now();
    rec.elapsed = 0;
    startTicking();
    setState({ error: '' });
  }

  function endRecording() {
    if (!rec.isRecording) return;
    stopTicking();
    rec.isRecording = false;
    rec.elapsed = (Date.now() - rec.startedAt) / 1000;
    try { rec.mediaRecorder?.stop(); } catch { /* already stopped */ }
    try { rec.recognition?.stop(); } catch { /* already stopped */ }
    render();
  }

  async function submitTask() {
    const task = currentTask();
    if (!task || !rec.blob) return;

    rec.uploading = true;
    render();

    try {
      const form = new FormData();
      const ext = (rec.blob.type.includes('mp4') && 'mp4') || (rec.blob.type.includes('ogg') && 'ogg') || 'webm';
      form.append('audio', rec.blob, `task-${task.taskNumber}.${ext}`);
      form.append('transcription', (rec.transcript + ' ' + rec.interim).trim());
      form.append('duration', String(Math.round(rec.elapsed)));

      const data = await api(`/exam/results/${state.resultId}/tasks/${task.taskNumber}`, {
        method: 'POST',
        form
      });

      state.answered[task.taskNumber] = {
        transcription: data.transcription,
        hasAudio: data.hasAudio
      };

      resetRecorder();

      const isLast = state.taskIndex >= state.exam.tasks.length - 1;
      setState({
        taskIndex: isLast ? state.taskIndex : state.taskIndex + 1,
        notice: data.warning || '',
        error: ''
      });
    } catch (error) {
      rec.uploading = false;
      setState({ error: error.message });
    }
  }

  /**
   * How often the dashboard re-checks an attempt that is still being marked.
   *
   * Slower than the old submit-screen poll on purpose. That one ran while a
   * student stared at a spinner and every second showed; this one runs in the
   * background behind a page they are already using, and a whole class doing it
   * at four-second intervals is load bought for nothing.
   */
  const PENDING_POLL_MS = 12000;

  /** The one live timer for the above, so it can never be started twice. */
  let pendingWatch = null;

  /**
   * Hand the attempt in and let the student go.
   *
   * Marking already happens on the server after a 202, so holding the student
   * on a spinner until it finished was a leftover from when it did not. It cost
   * something real: thirty students finishing a lesson together meant thirty
   * people watching a loading screen and thirty connections polling, and anyone
   * who locked their phone had no way to tell whether their work had survived.
   *
   * Now the submit is confirmed and they are sent back to the dashboard, where
   * the attempt is already listed as being marked and turns into a score by
   * itself. A student who wants to wait still sees the result in about the same
   * time; a student who does not is no longer made to.
   */
  async function submitExam() {
    const resultId = state.resultId;
    resetRecorder();
    setState({ screen: 'submitted', loading: true, error: '', submittedId: resultId });

    try {
      await api(`/exam/results/${resultId}/submit`, { method: 'POST' });
      setState({ loading: false });
    } catch (error) {
      // A failed hand-in is the one case worth stopping for: nothing is being
      // marked, so sending them to wait for a result would be a lie.
      const dropped = /fetch|network|load failed|aborted/i.test(error.message);
      setState({
        screen: 'exam',
        loading: false,
        error: dropped
          ? 'Your answers are saved, but the connection dropped before they could be handed in. Try Submit again.'
          : error.message
      });
    }
  }

  /**
   * Keep the dashboard honest while something is being marked.
   *
   * Without this the attempt would sit at "Tekshirilmoqda…" until the student
   * reloaded, and a student who waits would conclude it was stuck. One timer at
   * a time, stopped as soon as nothing is pending or the student leaves — a
   * poll that outlives its screen is how a phone's battery disappears.
   */
  function watchPending() {
    clearPendingWatch();
    if (!pendingAttempts().length) return;

    pendingWatch = setTimeout(async () => {
      pendingWatch = null;
      if (state.screen !== 'dashboard') return;

      try {
        const history = await api('/exam/results');
        // Only re-render if something actually changed, so the page does not
        // flicker under a student who is reading it.
        const changed = JSON.stringify(history.map(h => h.status)) !==
                        JSON.stringify(state.history.map(h => h.status));
        state.history = history;
        if (changed) render();
        else watchPending();
      } catch {
        watchPending(); // a dropped poll is not worth reporting; try again
      }
    }, PENDING_POLL_MS);
  }

  function clearPendingWatch() {
    if (pendingWatch) clearTimeout(pendingWatch);
    pendingWatch = null;
  }

  /** Attempts handed in but not yet marked. */
  const pendingAttempts = () =>
    (state.history || []).filter(h => h.status === 'evaluating' || h.status === 'submitted');

  const currentTask = () => state.exam?.tasks?.[state.taskIndex] || null;

  const countWords = text => (text || '').trim().split(/\s+/).filter(Boolean).length;

  /** Submit a written answer. Same endpoint as speaking, with text and no audio. */
  async function submitWriting() {
    const task = currentTask();
    const text = (document.getElementById('essay')?.value || '').trim();
    if (!task || !text) return setState({ error: 'Write your answer before saving it.' });

    rec.uploading = true;
    render();

    try {
      const form = new FormData();
      form.append('transcription', text);
      form.append('duration', '0');

      const data = await api(`/exam/results/${state.resultId}/tasks/${task.taskNumber}`, {
        method: 'POST',
        form
      });

      state.answered[task.taskNumber] = { transcription: data.transcription, hasAudio: false };
      rec.uploading = false;

      const isLast = state.taskIndex >= state.exam.tasks.length - 1;
      setState({ taskIndex: isLast ? state.taskIndex : state.taskIndex + 1, error: '', notice: '' });
    } catch (error) {
      rec.uploading = false;
      setState({ error: error.message });
    }
  }

  /** The answer area for a writing task. */
  function writingBlock(task, done, isLast, allAnswered) {
    if (done) {
      return `<div class="alert alert-ok">Answer saved for ${esc(task.part || 'this task')}.</div>
        <div class="transcript" style="margin-top:12px">${esc(done.transcription)}</div>
        <p class="muted" style="margin-top:8px">${countWords(done.transcription)} words</p>
        <div class="row" style="margin-top:16px;justify-content:space-between">
          <button class="btn btn-ghost btn-sm" data-action="redo">Rewrite</button>
          ${isLast
            ? (allAnswered ? '<button class="btn" data-action="finish">Submit for assessment</button>' : '')
            : '<button class="btn" data-action="next">Next task</button>'}
        </div>`;
    }

    return `
      <textarea id="essay" class="essay" placeholder="Write your answer here…"
                oninput="document.getElementById('wc').textContent = this.value.trim().split(/\\s+/).filter(Boolean).length"></textarea>
      <div class="row" style="justify-content:space-between;margin-top:10px">
        <span class="muted"><span id="wc">0</span> words${task.minWords ? ` · at least ${task.minWords} required` : ''}</span>
        <button class="btn" data-action="save-writing" ${rec.uploading ? 'disabled' : ''}>
          ${rec.uploading ? 'Saving…' : 'Save answer'}
        </button>
      </div>`;
  }

  // ============================================================== WRITING
  //
  // Two ways in, one result screen:
  //
  //   writing-exam   the timed mock — one 60-minute clock for all three parts,
  //                  paste blocked, autosaved while the student types
  //   writing-check  the student pastes writing they already have
  //   writing-result bands on the board's scales, the script with mistakes
  //                  crossed out and the correction beside, and the details
  //
  // The exam screen is drawn ONCE. Typing, the clock, the word counters and
  // the save status all update the page directly: a full re-render on each
  // keystroke would throw away the caret, and in a timed exam that is not an
  // annoyance, it is lost time.

  const WR_UZ = {
    heading: 'Yozma imtihon (Writing)',
    sub: "Rasmiy baholash shkalasi bo'yicha tekshiriladi: Part 1.1 — 0-5, Part 1.2 — 0-5, Part 2 — 0-6.",
    mockTitle: 'Imtihon sharoitida yozish',
    mockBody: "60 daqiqa, uchala qism uchun. Nusxa ko'chirib qo'yish (paste) o'chirilgan. Faqat uchala qism topshirilsa — to'liq mock va 75 ballik natija.",
    mockCost: 'Narxi: 1 mock. Bo\'sh qoldirilgan har bir qism uchun ⅓ qaytariladi.',
    start: 'Boshlash',
    resume: 'Davom ettirish',
    randomTitle: 'Tasodifiy mock',
    randomBody: n => `Har safar ${n} ta mock ichidan tasodifiy biri beriladi. Hammasini yozib chiqmaguningizcha bitta mock ikki marta tushmaydi.`,
    round: (done, n) => `Shu aylanada yozilgan: ${done} / ${n}`,
    best: (s, l) => `Eng yaxshi natija: ${s}/75 · ${l}`,
    checkTitle: 'Tayyor ishimni tekshirish',
    checkBody: "Oldin yozgan xat yoki inshoingizni joylang. Har bir qism alohida baholanadi, xatolar ustiga chizilib, to'g'risi yonida ko'rsatiladi.",
    checkCost: 'Narxi: har bir qism — ⅓ mock.',
    checkOpen: 'Tekshirishga yuborish',
    history: 'Oldingi yozma ishlarim',
    none: "Hali yozma ish yo'q.",
    evaluating: 'Tekshirilmoqda…',
    failed: 'Tekshirib bo\'lmadi',
    partial: "To'liq emas",
    back: 'Yozma imtihonga qaytish',
    balance: n => `Qolgan writing mock: ${n}`,

    timeLeft: 'Qolgan vaqt',
    words: n => `${n} so'z`,
    target: t => `tavsiya: ${t}`,
    saved: t => `Saqlandi ${t}`,
    saving: 'Saqlanmoqda…',
    saveFailed: "Saqlab bo'lmadi — internetni tekshiring. Matningiz shu sahifada turibdi.",
    pasteBlocked: "Imtihon sharoitida nusxa ko'chirib qo'yish mumkin emas. O'zingiz yozing.",
    handIn: 'Topshirish',
    handInConfirm: 'Ha, topshiraman',
    handInCancel: 'Yozishda davom etish',
    handInSure: 'Topshirgandan keyin o\'zgartira olmaysiz.',
    emptyParts: list => `Bo'sh qismlar: ${list}. Ular baholanmaydi va har biri uchun ⅓ mock qaytariladi. To'liq natija (75 ballik) faqat uchala qism bilan beriladi.`,
    timeUp: 'Vaqt tugadi — ishingiz topshirildi.',
    message: 'Siz javob beradigan xabar',
    task: 'Topshiriq',
    under: (words, threshold) => `So'zlar soni ${words} ta — ${threshold} tadan kam bo'lgani uchun bu qism 0 ball oldi.`,
    underCap: (words, threshold, cap) => `So'zlar soni ${words} ta — ${threshold} tadan kam. Rasmiy shkala bo'yicha bunday qisqa javob ko'pi bilan ${cap} ball olishi mumkin.`,
    underMarker: b => `(Yozuvning o'zi ${b} ballga loyiq edi.)`,

    checkIntro: 'Faqat tekshirmoqchi bo\'lgan qismlarni to\'ldiring. Topshiriq matnini ham qo\'shing — shunda vazifa to\'liq bajarilgani ham tekshiriladi va baho aniqroq chiqadi.',
    noPromptHint: "Topshiriq matni yo'q — vazifa bajarilishi (task achievement) tekshirilmaydi, baho faqat til va tuzilishga qarab qo'yiladi.",
    noPromptAsk: parts => `Topshiriq matni kiritilmagan: ${parts}. Bu qismlarda vazifa to'liq bajarilgani tekshirilmaydi, shuning uchun baho to'liq aniq bo'lmaydi.`,
    noPromptAdd: "Topshiriqni qo'shaman",
    noPromptSend: 'Baribir tekshirish',
    noPromptResult: "Topshiriq matni berilmagan: vazifa bajarilishi (task achievement) tekshirilmadi. Bu baho faqat til, tuzilish va uslubga asoslangan — haqiqiy imtihonda mavzudan chetga chiqish bahoni pasaytirishi mumkin.",
    question: 'Topshiriq matni (ixtiyoriy)',
    yourText: 'Sizning matningiz',
    cost: n => n ? `Narxi: ${['', '⅓', '⅔', '1'][n]} mock` : 'Kamida bitta qismni to\'ldiring',
    send: 'Tekshirishga yuborish',

    resultPartialNote: "Faqat uchala qism topshirilganda to'liq mock hisoblanadi va 75 ballik natija beriladi. Bir yoki ikki qism bilan eng yuqori daraja — B1.",
    expert: m => `Ekspert bahosi: ${m} / 16`,
    marked: 'Tekshirilgan matn',
    legend: "<del>qizil</del> — xato, <ins>yashil</ins> — to'g'ri varianti",
    noErrors: 'Aniq xato topilmadi.',
    why: 'Nima uchun bu ball',
    toNext: 'Keyingi ballga chiqish uchun',
    details: 'Batafsil',
    hide: 'Yopish',
    descriptor: 'Shkaladagi tavsif',
    nextBand: b => `${b} ball uchun rasmiy talab`,
    top: 'Bu qismning eng yuqori bali.',
    emailed: 'Tekshirilgan ish emailingizga ham yuborildi.',
    retry: 'Qayta tekshirish',
    waiting: "Ishingiz tekshirilmoqda. Odatda bir daqiqadan kamroq vaqt oladi — sahifani yopsangiz ham natija saqlanadi.",
    notSubmitted: 'Topshirilmagan'
  };

  const WR_PARTS = [
    { key: 'part11', name: 'Part 1.1', what: "Norasmiy xat (do'stga)" },
    { key: 'part12', name: 'Part 1.2', what: 'Rasmiy xat' },
    { key: 'part2', name: 'Part 2', what: 'Blog / maqola' }
  ];

  // Live objects for the writing screens, kept out of `state` for the same
  // reason as the recorder: they must survive re-renders.
  const wr = {
    attempt: null,
    test: null,
    texts: { part11: '', part12: '', part2: '' },
    questions: { part11: '', part12: '', part2: '' },
    active: 'part11',
    offset: 0,          // server clock minus browser clock
    tick: null,
    saveTimer: null,
    dirty: false,
    saving: false,
    pastes: 0,
    confirming: false,
    submitting: false,
    poll: null
  };

  const wrWords = text => String(text || '').trim().split(/\s+/).filter(Boolean).length;

  function stopWritingTimers() {
    clearInterval(wr.tick); wr.tick = null;
    clearTimeout(wr.saveTimer); wr.saveTimer = null;
    clearTimeout(wr.poll); wr.poll = null;
  }

  async function loadWritingHome() {
    stopWritingTimers();
    go('writing', { loading: true });
    try {
      const [tests, attempts, profile] = await Promise.all([
        api('/writing/tests'),
        api('/writing/attempts'),
        api('/user/profile').catch(() => null)
      ]);
      setState({
        writingTests: tests,
        writingHistory: attempts,
        access: profile?.access || state.access,
        loading: false
      });
    } catch (error) {
      setState({ loading: false, error: error.message });
    }
  }

  /** Out of credit or blocked: the same page speaking uses. */
  function handleAccessError(error) {
    if (error.code === 'no_credits' || error.code === 'blocked') {
      setState({
        loading: false,
        error: '',
        access: { ...(state.access || {}), remaining: 0, blocked: error.code === 'blocked' },
        screen: 'topup'
      });
      return true;
    }
    if (error.code === 'unverified') {
      setState({ loading: false, error: '', screen: 'verify-email' });
      return true;
    }
    return false;
  }

  function adoptAttempt(data) {
    wr.attempt = data.attempt;
    wr.test = data.test || null;
    wr.offset = Number(data.serverNow) ? Number(data.serverNow) - Date.now() : 0;
    for (const p of data.attempt.parts) {
      wr.texts[p.key] = p.text || '';
      wr.questions[p.key] = p.question || '';
    }
    wr.active = 'part11';
    wr.dirty = false;
    wr.pastes = 0;
    wr.confirming = false;
    wr.submitting = false;
  }

  async function startWritingMock(testId) {
    setState({ loading: true, error: '' });
    try {
      const data = await api('/writing/mock', { method: 'POST', body: { testId } });
      adoptAttempt(data);
      if (data.credits !== undefined && data.credits !== null) {
        state.access = { ...(state.access || {}), writing: { ...(state.access?.writing || {}), credits: data.credits, units: data.units } };
      }
      state.loading = false;
      go('writing-exam');
    } catch (error) {
      if (!handleAccessError(error)) setState({ loading: false, error: error.message });
    }
  }

  // ------------------------------------------------------------ exam: clock

  const wrRemaining = () =>
    wr.attempt?.deadline
      ? Math.floor((new Date(wr.attempt.deadline).getTime() - (Date.now() + wr.offset)) / 1000)
      : 0;

  function startWritingClock() {
    clearInterval(wr.tick);
    const paint = () => {
      const left = wrRemaining();
      const el = document.getElementById('wr-clock');
      if (el) {
        el.textContent = fmtTime(Math.max(0, left));
        el.classList.toggle('is-low', left <= 5 * 60);
      }
      if (left <= 0 && !wr.submitting) {
        clearInterval(wr.tick);
        submitWritingMock({ auto: true });
      }
    };
    paint();
    wr.tick = setInterval(paint, 1000);
  }

  // ------------------------------------------------------------- exam: save

  function paintSaveStatus(text, bad = false) {
    const el = document.getElementById('wr-save');
    if (!el) return;
    el.textContent = text;
    el.classList.toggle('is-bad', bad);
  }

  function scheduleWritingSave() {
    wr.dirty = true;
    clearTimeout(wr.saveTimer);
    wr.saveTimer = setTimeout(saveWritingNow, 2500);
  }

  async function saveWritingNow() {
    clearTimeout(wr.saveTimer);
    if (!wr.attempt || wr.saving || !wr.dirty || wr.submitting) return;
    wr.saving = true;
    wr.dirty = false;
    paintSaveStatus(WR_UZ.saving);
    try {
      await api(`/writing/attempts/${wr.attempt.id}`, {
        method: 'PUT',
        body: { parts: { ...wr.texts }, pasteBlocked: wr.pastes }
      });
      paintSaveStatus(WR_UZ.saved(new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })));
    } catch (error) {
      wr.dirty = true;
      if (error.code === 'time_up' || error.code === 'closed') {
        stopWritingTimers();
        return openWritingResult(wr.attempt.id, WR_UZ.timeUp);
      }
      paintSaveStatus(WR_UZ.saveFailed, true);
    } finally {
      wr.saving = false;
      // Anything typed while this save was in flight still needs saving.
      if (wr.dirty && !wr.submitting) wr.saveTimer = setTimeout(saveWritingNow, 2500);
    }
  }

  async function submitWritingMock({ auto = false } = {}) {
    if (!wr.attempt || wr.submitting) return;
    wr.submitting = true;
    stopWritingTimers();
    try {
      const data = await api(`/writing/attempts/${wr.attempt.id}/submit`, {
        method: 'POST',
        body: { parts: { ...wr.texts } }
      });
      openWritingResult(data.attempt.id, auto ? WR_UZ.timeUp : '');
    } catch (error) {
      wr.submitting = false;
      // Put the clock back, or a failed hand-in would freeze the exam.
      startWritingClock();
      setState({ error: error.message });
    }
  }

  // ----------------------------------------------------------- exam: screen

  function wrPartMeta(key) {
    return WR_PARTS.find(p => p.key === key);
  }

  function writingExamScreen() {
    const a = wr.attempt;
    const t = wr.test;
    if (!a || !t) return `<div class="center-note"><span class="spinner"></span></div>`;

    const tabs = WR_PARTS.map(p => `
      <button class="wr-tab ${wr.active === p.key ? 'is-active' : ''}" data-wr-tab="${p.key}" type="button">
        <span>${esc(p.name)}</span>
        <span class="wr-tab-count" id="wr-tabcount-${p.key}">${esc(WR_UZ.words(wrWords(wr.texts[p.key])))}</span>
      </button>`).join('');

    const stimulus = `<div class="wr-stimulus">
        <p class="muted" style="font-size:14px">${esc(t.stimulus?.intro || '')}</p>
        <div class="wr-message">${esc(t.stimulus?.text || '').replace(/\n/g, '<br>')}</div>
      </div>`;

    const panels = WR_PARTS.map(p => {
      const part = t.parts[p.key];
      const words = wrWords(wr.texts[p.key]);
      return `<section class="wr-panel ${wr.active === p.key ? 'is-active' : ''}" data-wr-panel="${p.key}">
        ${p.key !== 'part2' ? stimulus : ''}
        <div class="wr-task">
          <div class="section-title">${esc(p.name)} · ${esc(WR_UZ.task)}</div>
          <p style="margin-top:6px">${esc(part.task).replace(/\n/g, '<br>')}</p>
          <p class="muted" style="margin-top:4px;font-size:14px">${esc(part.wordGuide)}</p>
        </div>
        <textarea class="essay wr-text" id="wr-${p.key}" data-wr-text="${p.key}"
                  spellcheck="false" autocomplete="off" autocorrect="off" autocapitalize="sentences"
                  aria-label="${esc(p.name)}">${esc(wr.texts[p.key])}</textarea>
        <div class="wr-counter">
          <span id="wr-count-${p.key}" class="${words >= (part.minWords || 0) ? 'is-met' : ''}">${esc(WR_UZ.words(words))}</span>
          <span class="muted">· ${esc(WR_UZ.target(part.wordGuide.replace(/^Write\s*/i, '')))}</span>
        </div>
      </section>`;
    }).join('');

    const empty = WR_PARTS.filter(p => !wr.texts[p.key].trim()).map(p => p.name);

    return `
      <div class="wr-bar">
        <div>
          <div class="muted" style="font-size:13px">${esc(t.title)}</div>
          <div class="wr-clock-wrap">${icon('clock')}
            <span class="wr-clock" id="wr-clock">${fmtTime(Math.max(0, wrRemaining()))}</span>
            <span class="muted" style="font-size:13px">${esc(WR_UZ.timeLeft)}</span>
          </div>
        </div>
        <div class="wr-bar-right">
          <span class="wr-save muted" id="wr-save" aria-live="polite"></span>
          <button class="btn" data-wr="handin" type="button">${esc(WR_UZ.handIn)}</button>
        </div>
      </div>
      <div class="alert alert-warn" id="wr-paste" style="display:none">${esc(WR_UZ.pasteBlocked)}</div>
      <div class="card wr-confirm" id="wr-confirm" style="display:${wr.confirming ? 'block' : 'none'}">
        <strong>${esc(WR_UZ.handInSure)}</strong>
        <p class="muted" id="wr-empty-note" style="margin-top:6px">${empty.length ? esc(WR_UZ.emptyParts(empty.join(', '))) : ''}</p>
        <div class="row" style="margin-top:12px;gap:10px;flex-wrap:wrap">
          <button class="btn" data-wr="handin-yes" type="button">${esc(WR_UZ.handInConfirm)}</button>
          <button class="btn btn-ghost" data-wr="handin-no" type="button">${esc(WR_UZ.handInCancel)}</button>
        </div>
      </div>
      <div class="wr-tabs" role="tablist">${tabs}</div>
      <div class="card wr-sheet">${panels}</div>`;
  }

  function wireWritingExam() {
    if (state.screen !== 'writing-exam') return;
    if (!wr.tick) startWritingClock();

    const blockPaste = event => {
      event.preventDefault();
      wr.pastes += 1;
      wr.dirty = true;
      const note = document.getElementById('wr-paste');
      if (note) {
        note.style.display = 'block';
        clearTimeout(note._hide);
        note._hide = setTimeout(() => { note.style.display = 'none'; }, 4000);
      }
    };

    root.querySelectorAll('[data-wr-text]').forEach(area => {
      const key = area.dataset.wrText;
      const target = wr.test?.parts?.[key]?.minWords || 0;

      area.addEventListener('paste', blockPaste);
      area.addEventListener('drop', blockPaste);
      area.addEventListener('beforeinput', event => {
        if (event.inputType === 'insertFromPaste' || event.inputType === 'insertFromDrop') blockPaste(event);
      });

      area.addEventListener('input', () => {
        wr.texts[key] = area.value;
        const n = wrWords(area.value);
        const count = document.getElementById(`wr-count-${key}`);
        if (count) {
          count.textContent = WR_UZ.words(n);
          count.classList.toggle('is-met', n >= target);
        }
        const tab = document.getElementById(`wr-tabcount-${key}`);
        if (tab) tab.textContent = WR_UZ.words(n);
        scheduleWritingSave();
      });
    });

    root.querySelectorAll('[data-wr-tab]').forEach(button =>
      button.addEventListener('click', () => {
        wr.active = button.dataset.wrTab;
        root.querySelectorAll('[data-wr-tab]').forEach(b =>
          b.classList.toggle('is-active', b.dataset.wrTab === wr.active));
        root.querySelectorAll('[data-wr-panel]').forEach(p =>
          p.classList.toggle('is-active', p.dataset.wrPanel === wr.active));
        document.getElementById(`wr-${wr.active}`)?.focus();
      }));

    root.querySelectorAll('[data-wr]').forEach(button =>
      button.addEventListener('click', () => {
        const box = document.getElementById('wr-confirm');
        if (button.dataset.wr === 'handin') {
          wr.confirming = true;
          const empty = WR_PARTS.filter(p => !wr.texts[p.key].trim()).map(p => p.name);
          const note = document.getElementById('wr-empty-note');
          if (note) note.textContent = empty.length ? WR_UZ.emptyParts(empty.join(', ')) : '';
          if (box) { box.style.display = 'block'; box.scrollIntoView({ block: 'nearest' }); }
        } else if (button.dataset.wr === 'handin-no') {
          wr.confirming = false;
          if (box) box.style.display = 'none';
        } else if (button.dataset.wr === 'handin-yes') {
          button.disabled = true;
          submitWritingMock();
        }
      }));
  }

  // ------------------------------------------------------------------ check

  function writingCheckScreen() {
    const filled = WR_PARTS.filter(p => wr.texts[p.key].trim()).length;

    const blocks = WR_PARTS.map(p => `
      <div class="card">
        <div class="row" style="justify-content:space-between;gap:10px;flex-wrap:wrap">
          <h3>${esc(p.name)} <span class="muted" style="font-weight:500;font-size:15px">· ${esc(p.what)}</span></h3>
          <span class="muted" id="wc-count-${p.key}">${esc(WR_UZ.words(wrWords(wr.texts[p.key])))}</span>
        </div>
        <label class="field" style="margin-top:12px">
          <span class="muted" style="font-size:13px">${esc(WR_UZ.question)}</span>
          <textarea class="essay wr-question" data-wc-question="${p.key}" rows="2">${esc(wr.questions[p.key])}</textarea>
        </label>
        <p class="wc-noprompt" id="wc-noprompt-${p.key}" ${wr.texts[p.key].trim() && !wr.questions[p.key].trim() ? '' : 'hidden'}>⚠ ${esc(WR_UZ.noPromptHint)}</p>
        <label class="field" style="margin-top:10px">
          <span class="muted" style="font-size:13px">${esc(WR_UZ.yourText)}</span>
          <textarea class="essay" data-wc-text="${p.key}">${esc(wr.texts[p.key])}</textarea>
        </label>
      </div>`).join('');

    return `
      <div>
        <button class="crumb" data-go="writing">${icon('left')} ${esc(WR_UZ.back)}</button>
        <h1 style="font-size:26px;margin:10px 0 4px">${esc(WR_UZ.checkTitle)}</h1>
        <p class="muted">${esc(WR_UZ.checkIntro)}</p>
      </div>
      ${blocks}
      ${wr.askNoPrompt ? `<div class="alert alert-warn wc-ask">
          <span>${esc(WR_UZ.noPromptAsk(wr.askNoPrompt))}</span>
          <span class="row" style="gap:8px;flex-wrap:wrap;margin-top:10px">
            <button class="btn btn-sm" data-wc-noprompt="add">${esc(WR_UZ.noPromptAdd)}</button>
            <button class="btn btn-ghost btn-sm" data-wc-noprompt="send">${esc(WR_UZ.noPromptSend)}</button>
          </span>
        </div>` : ''}
      <div class="row" style="justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap">
        <span class="muted" id="wc-cost">${esc(WR_UZ.cost(filled))}</span>
        <button class="btn btn-lg" data-wc-send="1" ${filled && !state.loading ? '' : 'disabled'}>
          ${state.loading ? '…' : esc(WR_UZ.send)}
        </button>
      </div>`;
  }

  function wireWritingCheck() {
    if (state.screen !== 'writing-check') return;

    const refresh = () => {
      const filled = WR_PARTS.filter(p => wr.texts[p.key].trim()).length;
      const cost = document.getElementById('wc-cost');
      if (cost) cost.textContent = WR_UZ.cost(filled);
      const send = root.querySelector('[data-wc-send]');
      if (send) send.disabled = !filled;
      // The "no task text" hint follows what is typed, without redrawing the page.
      for (const p of WR_PARTS) {
        const hint = document.getElementById(`wc-noprompt-${p.key}`);
        if (hint) hint.hidden = !(wr.texts[p.key].trim() && !wr.questions[p.key].trim());
      }
    };

    root.querySelectorAll('[data-wc-text]').forEach(area =>
      area.addEventListener('input', () => {
        const key = area.dataset.wcText;
        wr.texts[key] = area.value;
        const count = document.getElementById(`wc-count-${key}`);
        if (count) count.textContent = WR_UZ.words(wrWords(area.value));
        refresh();
      }));

    root.querySelectorAll('[data-wc-question]').forEach(area =>
      area.addEventListener('input', () => { wr.questions[area.dataset.wcQuestion] = area.value; refresh(); }));

    root.querySelector('[data-wc-send]')?.addEventListener('click', () => sendWritingCheck());
    root.querySelectorAll('[data-wc-noprompt]').forEach(el =>
      el.addEventListener('click', () => {
        const missing = WR_PARTS.find(p => wr.texts[p.key].trim() && !wr.questions[p.key].trim());
        wr.askNoPrompt = '';
        if (el.dataset.wcNoprompt === 'send') return sendWritingCheck({ confirmed: true });
        render();
        if (missing) root.querySelector(`[data-wc-question="${missing.key}"]`)?.focus();
      }));
  }

  function openWritingCheck() {
    stopWritingTimers();
    wr.texts = { part11: '', part12: '', part2: '' };
    wr.questions = { part11: '', part12: '', part2: '' };
    wr.askNoPrompt = '';
    go('writing-check');
  }

  async function sendWritingCheck({ confirmed = false } = {}) {
    const parts = {};
    for (const p of WR_PARTS) {
      if (wr.texts[p.key].trim()) parts[p.key] = { text: wr.texts[p.key], question: wr.questions[p.key] };
    }
    if (!Object.keys(parts).length) return;

    // A part without its task text can be marked, but not for task achievement:
    // say so before the credit is spent, and let the student add it.
    const noPrompt = WR_PARTS.filter(p => parts[p.key] && !String(parts[p.key].question || '').trim());
    if (noPrompt.length && !confirmed) {
      wr.askNoPrompt = noPrompt.map(p => p.name).join(', ');
      render();
      root.querySelector('.wc-ask')?.scrollIntoView({ block: 'center', behavior: 'smooth' });
      return;
    }
    wr.askNoPrompt = '';

    setState({ loading: true, error: '' });
    try {
      const data = await api('/writing/check', { method: 'POST', body: { parts } });
      if (data.credits !== undefined && data.credits !== null) {
        state.access = { ...(state.access || {}), writing: { ...(state.access?.writing || {}), credits: data.credits, units: data.units } };
      }
      state.loading = false;
      openWritingResult(data.attempt.id);
    } catch (error) {
      if (!handleAccessError(error)) setState({ loading: false, error: error.message });
    }
  }

  // ----------------------------------------------------------------- result

  async function openWritingResult(id, notice = '') {
    stopWritingTimers();
    go('writing-result', { loading: true, writingResult: null, writingDetails: {}, notice });
    await refreshWritingResult(id);
  }

  async function refreshWritingResult(id) {
    try {
      const data = await api(`/writing/attempts/${id}`);
      // Still being written (a deep link to a running mock): go back to it.
      if (data.attempt.status === 'in_progress' && data.attempt.mode === 'mock') {
        adoptAttempt(data);
        state.loading = false;
        return go('writing-exam');
      }
      setState({ writingResult: data.attempt, loading: false });
      if (data.attempt.status === 'evaluating' && state.screen === 'writing-result') {
        clearTimeout(wr.poll);
        wr.poll = setTimeout(() => {
          if (state.screen === 'writing-result' && state.writingResult?.id === id) refreshWritingResult(id);
        }, 4000);
      }
    } catch (error) {
      setState({ loading: false, error: error.message });
    }
  }

  function markedScript(segments) {
    return segments.map(seg =>
      seg.wrong !== undefined
        ? `<span class="wr-fix"${seg.why ? ` title="${esc(seg.why)}"` : ''}><del>${esc(seg.wrong)}</del> <ins>${esc(seg.right)}</ins></span>`
        : esc(seg.text)
    ).join('').replace(/\n/g, '<br>');
  }

  function writingPartCard(p, mode) {
    if (!p.submitted) {
      return `<div class="card wr-part is-skipped">
        <div class="row" style="justify-content:space-between"><h3>${esc(p.name)}</h3>
          <span class="badge">${esc(WR_UZ.notSubmitted)}</span></div>
      </div>`;
    }
    if (p.band === null) return '';

    const open = Boolean(state.writingDetails?.[p.key]);

    return `<div class="card wr-part">
      <div class="row" style="justify-content:space-between;align-items:baseline;gap:12px;flex-wrap:wrap">
        <div>
          <h3>${esc(p.name)}</h3>
          <div class="muted" style="font-size:13px">${esc(p.description)} · ${esc(WR_UZ.words(p.words))}</div>
        </div>
        <div class="wr-band"><strong>${p.band}</strong><span class="muted"> / ${p.max}</span>
          <div class="muted" style="font-size:13px;text-align:right">${esc(p.label)}</div></div>
      </div>

      ${p.underLength
        ? `<div class="alert alert-error" style="margin-top:12px">${esc(Number.isFinite(p.underLength.cap)
               ? WR_UZ.underCap(p.words, p.underLength.threshold, p.underLength.cap)
               : WR_UZ.under(p.words, p.underLength.threshold))}
             ${Number.isFinite(p.underLength.markerBand) && p.underLength.markerBand > p.band ? ` ${esc(WR_UZ.underMarker(p.underLength.markerBand))}` : ''}</div>`
        : ''}

      ${p.task ? `<p class="muted" style="margin-top:12px;font-size:14px"><strong>${esc(WR_UZ.task)}:</strong> ${esc(p.task)}</p>` : ''}
      ${mode === 'check' && !String(p.task || '').trim()
        ? `<div class="alert alert-warn" style="margin-top:12px">⚠ ${esc(WR_UZ.noPromptResult)}</div>` : ''}

      <div style="margin-top:14px">
        <div class="row" style="justify-content:space-between;gap:10px;flex-wrap:wrap">
          <div class="section-title">${esc(WR_UZ.marked)}</div>
          <span class="muted wr-legend">${WR_UZ.legend}</span>
        </div>
        <div class="wr-script">${markedScript(p.segments)}</div>
        ${p.corrections.length
          ? `<ol class="wr-fixes">${p.corrections.map(c =>
              `<li><del>${esc(c.wrong)}</del> → <ins>${esc(c.right || "(olib tashlang)")}</ins>${c.why ? `<span class="muted"> — ${esc(c.why)}</span>` : ''}</li>`).join('')}</ol>`
          : `<p class="muted" style="margin-top:8px">${esc(WR_UZ.noErrors)}</p>`}
      </div>

      ${p.reasoning ? `<div style="margin-top:14px"><div class="section-title">${esc(WR_UZ.why)}</div><p style="margin-top:4px">${esc(p.reasoning)}</p></div>` : ''}
      ${p.feedback ? `<div style="margin-top:12px"><div class="section-title">${esc(WR_UZ.toNext)}</div><p style="margin-top:4px">${esc(p.feedback)}</p></div>` : ''}

      <button class="btn btn-ghost btn-sm" style="margin-top:14px" data-wr-details="${p.key}">
        ${esc(open ? WR_UZ.hide : WR_UZ.details)}
      </button>
      ${open ? `<div class="wr-details">
          <div class="section-title">${esc(WR_UZ.descriptor)} — ${p.band} (${esc(p.label)})</div>
          <ul class="pill-list">${p.descriptor.map(d => `<li>${esc(d)}</li>`).join('')}</ul>
          ${p.next
            ? `<div class="section-title" style="margin-top:12px">${esc(WR_UZ.nextBand(p.next.band))} (${esc(p.next.label)})</div>
               <ul class="pill-list">${p.next.descriptor.map(d => `<li>${esc(d)}</li>`).join('')}</ul>`
            : `<p class="muted" style="margin-top:10px">${esc(WR_UZ.top)}</p>`}
        </div>` : ''}
    </div>`;
  }

  function writingResultScreen() {
    const r = state.writingResult;
    if (state.loading || !r) {
      return `<div class="center-note"><span class="spinner"></span><p style="margin-top:12px">Loading…</p></div>`;
    }

    const crumb = `<button class="crumb" data-go="writing">${icon('left')} ${esc(WR_UZ.back)}</button>`;

    if (r.status === 'evaluating') {
      return `${crumb}
        <div class="card score-hero">
          <div class="muted">${esc(r.title)}</div>
          <span class="spinner" style="margin-top:16px"></span>
          <p style="margin-top:12px">${esc(WR_UZ.waiting)}</p>
        </div>`;
    }

    if (r.status === 'failed') {
      return `${crumb}
        <div class="card score-hero">
          <div class="muted">${esc(r.title)}</div>
          <h2 style="margin-top:10px">${esc(WR_UZ.failed)}</h2>
          <p class="muted" style="margin-top:8px">${esc(r.failureReason)}</p>
          <button class="btn" style="margin-top:16px" data-wr-remark="${esc(r.id)}">${esc(WR_UZ.retry)}</button>
        </div>`;
    }

    const hero = r.complete
      ? `<div class="score-value">${r.score}</div>
         <div class="score-level">${esc(r.level || '')}</div>
         <p class="muted" style="margin-top:6px">${esc(WR_UZ.expert(r.expertMark))}</p>`
      : `<div class="score-value" style="font-size:44px">${esc(r.level || '')}</div>
         <div class="badge" style="margin-top:8px">${esc(WR_UZ.partial)}</div>
         <p class="muted" style="margin-top:10px;max-width:520px;margin-inline:auto">${esc(WR_UZ.resultPartialNote)}</p>`;

    return `
      ${crumb}
      <div class="card score-hero">
        <div class="muted">${esc(r.title)}</div>
        ${hero}
        ${r.emailed ? `<p class="muted" style="margin-top:10px;font-size:13px">${esc(WR_UZ.emailed)}</p>` : ''}
        ${r.expertReviewed ? `<p class="expert-badge">✓ Reviewed by an expert examiner</p>` : ''}
        ${shareButton('writing', r)}
      </div>
      ${sharePanel('writing', r.id)}

      ${r.overallFeedback ? `<div class="card">
        <p>${esc(r.overallFeedback)}</p>
        ${r.strengths?.length ? `<div style="margin-top:12px"><div class="section-title">${esc(UI_TEXT.strengths)}</div>
          <ul class="pill-list">${r.strengths.map(s => `<li>${esc(s)}</li>`).join('')}</ul></div>` : ''}
        ${r.areasForImprovement?.length ? `<div style="margin-top:12px"><div class="section-title">${esc(UI_TEXT.improvements)}</div>
          <ul class="pill-list">${r.areasForImprovement.map(s => `<li>${esc(s)}</li>`).join('')}</ul></div>` : ''}
      </div>` : ''}

      ${r.parts.map(p => writingPartCard(p, r.mode)).join('')}

      ${expertForm('writing', EXPERT_PARTS.writing.filter(([k]) => r.parts.some(p => p.key === k && p.submitted)),
        Object.fromEntries(r.parts.filter(p => p.band !== null).map(p => [p.key, p.band])), r.expertReviewedAt)}

      <div class="row"><button class="btn" data-go="writing">${esc(WR_UZ.back)}</button></div>`;
  }

  function wireWritingResult() {
    if (state.screen !== 'writing-result') return;
    root.querySelectorAll('[data-wr-details]').forEach(button =>
      button.addEventListener('click', () => {
        const key = button.dataset.wrDetails;
        setState({ writingDetails: { ...(state.writingDetails || {}), [key]: !state.writingDetails?.[key] } });
      }));
    root.querySelectorAll('[data-wr-remark]').forEach(button =>
      button.addEventListener('click', async () => {
        button.disabled = true;
        try {
          await api(`/writing/attempts/${button.dataset.wrRemark}/remark`, { method: 'POST' });
          refreshWritingResult(button.dataset.wrRemark);
        } catch (error) {
          setState({ error: error.message });
        }
      }));
  }

  // ------------------------------------------------------------------- home

  /** Writing mocks that come from a book (Multilevel Master 3, 2027-01-01): each can be opened by itself. */
  function wrBookCards() {
    const books = new Map();
    for (const t of state.writingTests || []) if (t.book) books.set(t.book, [...(books.get(t.book) || []), t]);
    return [...books].map(([name, list]) => `<section class="card cb-test wr-book"><h2>${esc(name)} · ${list.length} ta writing mock</h2>
      <div class="pl-units">${list.map((t, k) => `<button type="button" class="pl-unit is-${t.best ? 'passed' : 'open'}" data-wr-book="${esc(t.id)}" ${state.loading ? 'disabled' : ''}>
        <span class="pl-unit-n">${k + 1}</span>
        <span class="pl-unit-t"><b data-no-i18n>${esc((t.topics || []).join(' · ') || t.title)}</b><small>Part 1.1 · 1.2 · 2 · 60 daqiqa${t.inProgress ? ' · davom ettirish' : ''}</small></span>
        <span class="pl-unit-r">${t.best ? `${t.best.score}/75` : ''}</span></button>`).join('')}</div></section>`).join('');
  }
  root.addEventListener('click', event => {
    const el = event.target.closest('[data-wr-book]');
    if (!el || !root.contains(el) || state.loading) return;
    event.preventDefault();
    startWritingMock(el.dataset.wrBook);
  });

  function writingHomeScreen() {
    if (state.loading && !state.writingTests) {
      return `<div class="center-note"><span class="spinner"></span><p style="margin-top:12px">Loading…</p></div>`;
    }

    // One random mock card (2026-12-20): the student is dealt a paper from the bank
    // and meets every mock once before any comes round again.
    const list = state.writingTests || [];
    const open = list.find(t => t.inProgress) || null;
    const fewest = list.length ? Math.min(...list.map(t => t.used || 0)) : 0;
    const round = list.filter(t => (t.used || 0) > fewest).length;
    const top = list.map(t => t.best).filter(Boolean).sort((a, b) => b.score - a.score)[0] || null;
    const tests = list.length ? `
      <div class="card tests-featured">
        <span class="tests-kicker">${esc(WR_UZ.mockTitle)}</span>
        <div class="mock-top"><h2>${esc(open ? open.title : WR_UZ.randomTitle)}</h2>
          ${open ? '<span class="chip chip-progress">In progress</span>' : top ? `<span class="chip chip-done">${icon('check')} ${top.score}/75</span>` : ''}
        </div>
        <p class="mock-sub">${esc(WR_UZ.randomBody(list.length))}</p>
        <p class="mock-meta">${icon('clock')} 60 min · Part 1.1 · 1.2 · 2</p>
        <p class="muted" style="margin-top:6px;font-size:14px">${esc(WR_UZ.round(round, list.length))}</p>
        ${top ? `<p class="muted" style="margin-top:6px;font-size:14px">${esc(WR_UZ.best(top.score, top.level))}</p>` : ''}
        <p class="muted" style="margin-top:6px;font-size:13px">${esc(WR_UZ.mockCost)}</p>
        <div class="spacer"></div>
        <div class="tests-actions">
          <button class="btn btn-lg" data-wr-start="${esc(open ? open.id : 'random')}" ${state.loading ? 'disabled' : ''}>
            ${esc(open ? WR_UZ.resume : WR_UZ.start)}</button>
          ${top ? `<button class="btn btn-ghost btn-lg" data-wr-open="${esc(top.id)}">Natija</button>` : ''}
        </div>
      </div>` : '';

    const check = `<section class="card list-card">
      ${listRow({ attrs: 'data-wr-check="1"', badge: icon('pen'), badgeTone: 'is-green', title: esc(WR_UZ.checkTitle), sub: esc(WR_UZ.checkCost) })}
    </section>`;

    const history = (state.writingHistory || []).length
      ? `<div class="card"><div class="section-head"><h2>${esc(WR_UZ.history)}</h2></div>
          <div class="wr-history">${state.writingHistory.map(h => `
            <button class="wr-history-row" data-wr-open="${esc(h.id)}">
              <span><strong>${esc(h.title)}</strong>
                <span class="muted" style="font-size:13px"> · ${esc((h.parts || []).join(', '))} · ${esc(fmtDate(h.date))}</span></span>
              <span>${
                h.status === 'evaluating' ? `<span class="muted">${esc(WR_UZ.evaluating)}</span>`
                : h.status === 'failed' ? `<span class="badge badge-fail">${esc(WR_UZ.failed)}</span>`
                : h.status === 'in_progress' ? '<span class="chip chip-progress">In progress</span>'
                : h.complete ? `<strong>${h.score}/75</strong> · ${esc(h.level || '')}`
                : `${esc(h.level || '')} <span class="muted">(${esc(WR_UZ.partial)})</span>`
              }</span>
            </button>`).join('')}</div></div>`
      : `<p class="muted">${esc(WR_UZ.none)}</p>`;

    // Writing has its own balance (a package is 4 speaking + 3 writing).
    const credits = state.access?.writing?.credits;

    return `
      ${testsHeader('writing')}
      <div>
        <p class="muted">${esc(WR_UZ.sub)}</p>
        ${credits !== undefined && credits !== null
          ? `<p style="margin-top:6px;font-weight:600">${esc(WR_UZ.balance(credits))}${
              state.access?.writing?.units > 0 ? '' : ` · <button class="link-more" style="margin-top:0" data-go="topup">${esc(ACCESS_UZ.how)}</button>`}</p>`
          : ''}
      </div>
      ${tests}
      ${wrBookCards()}
      ${check}
      <div><div class="section-head"><h2>${GOYA_UZ.title}</h2></div>${goyaFolderCard()}</div>
      ${history}
      ${adSlot('tests')}`;
  }

  function wireWritingHome() {
    if (state.screen !== 'writing') return;
    root.querySelectorAll('[data-wr-start]').forEach(b =>
      b.addEventListener('click', () => startWritingMock(b.dataset.wrStart)));
    root.querySelectorAll('[data-wr-open]').forEach(b =>
      b.addEventListener('click', () => openWritingResult(b.dataset.wrOpen)));
    root.querySelector('[data-wr-check]')?.addEventListener('click', openWritingCheck);
  }

  function wireWriting() {
    // Timers belong to their screens; leaving one stops them.
    if (state.screen !== 'writing-exam') { clearInterval(wr.tick); wr.tick = null; clearTimeout(wr.saveTimer); }
    if (state.screen !== 'writing-result') { clearTimeout(wr.poll); wr.poll = null; }
    wireWritingHome();
    wireWritingExam();
    wireWritingCheck();
    wireWritingResult();
  }

  // =========================================================== MESSAGE BOX
  //
  // The teacher's messages (services/Messages.js): updates, news, gifts of
  // mocks the student unwraps and activates, and score updates written by
  // the site when an expert review changes an attempt's score.

  const INBOX_UZ = {
    title: 'Xabarlar',
    empty: "Hozircha xabar yo'q. English Hub Family jamoasidan yangi xabarlar shu yerda paydo bo'ladi.",
    back: 'Xabarlar',
    del: "O'chirish",
    delConfirm: "Bu xabar o'chirilsinmi?",
    gift: "Sizga sovg'a! 🎁",
    giftHint: "English Hub Family jamoasi siz uchun maxsus sovg'a tayyorladi. Ochib ko'ring!",
    giftOpen: "Sovg'ani ochish",
    giftInside: "Ichida:",
    mocks: (s, w) => [s ? `${s} ta Speaking mock` : '', w ? `${w} ta Writing mock` : ''].filter(Boolean).join(' + '),
    activate: 'Faollashtirish',
    activating: 'Faollashtirilmoqda…',
    activated: "✓ Faollashtirildi! Mocklar hisobingizga qo'shildi.",
    balance: (s, w) => `Hisobingizda: ${s} ta speaking, ${w} ta writing mock`,
    goMock: 'Mock topshirish',
    claimedAt: d => `✓ ${d} kuni faollashtirilgan`,
    banner: n => `📬 Sizda ${n} ta yangi xabar bor`,
    bannerOpen: "Ko'rish",
    giftWaiting: "🎁 sovg'a kutmoqda",
    newTag: 'yangi',
    // Score updates are in English, as the teacher wrote them.
    part: 'Part', before: 'Before', now: 'Now',
    mark: 'Expert mark', score: 'Converted score', level: 'Level',
    openAttempt: 'Open the attempt'
  };

  const LEVEL_EN = l => (l === 'B1dan quyi' ? 'Below B1' : l || '—');

  async function loadUnread() {
    if (!state.user || !isStudentShell()) return;
    loadSocialUnread();
    try {
      const d = await api('/messages/unread');
      if (d.unread !== state.unread || d.support !== state.supportUnread) setState({ unread: d.unread, supportUnread: d.support || 0 });
      syncBadge();
    } catch { /* the badge simply stays as it was */ }
  }

  async function openInbox(id = null) {
    go('inbox', { inboxSel: id, loading: !state.inbox });
    try {
      const data = await api('/messages');
      setState({ inbox: data, loading: false });
      loadUnread();
      if (id) openMessage(id);
    } catch (error) { setState({ loading: false, error: error.message }); }
  }

  function patchMessage(m) {
    if (!state.inbox || !m) return;
    state.inbox.messages = state.inbox.messages.map(x => (x.id === m.id ? { ...x, ...m } : x));
  }

  async function openMessage(id) {
    state.inboxSel = id;
    window.scrollTo({ top: 0 });
    render();
    const m = state.inbox?.messages.find(x => x.id === id);
    if (m && !m.read) {
      try {
        const out = await api(`/messages/${id}/read`, { method: 'POST' });
        patchMessage(out.message);
        render();
        loadUnread();
      } catch { /* stays unread; harmless */ }
    }
  }

  async function giftOpen(id) {
    state.giftAnim = id;
    render();
    try {
      const out = await api(`/messages/${id}/open`, { method: 'POST' });
      setTimeout(() => { patchMessage(out.message); state.giftAnim = null; render(); loadUnread(); }, 900);
    } catch (error) { state.giftAnim = null; setState({ error: error.message }); }
  }

  async function giftClaim(id) {
    if (state.giftBusy) return;
    setState({ giftBusy: true, error: '' });
    try {
      const out = await api(`/messages/${id}/claim`, { method: 'POST' });
      patchMessage(out.message);
      state.giftBalance = { ...(state.giftBalance || {}), [id]: out.balance };
      setState({ giftBusy: false });
      loadUnread();
    } catch (error) { setState({ giftBusy: false, error: error.message }); }
  }

  async function deleteMessage(id) {
    if (!window.confirm(INBOX_UZ.delConfirm)) return;
    try {
      const out = await api(`/messages/${id}`, { method: 'DELETE' });
      state.inbox.messages = state.inbox.messages.filter(m => m.id !== id);
      setState({ inboxSel: null });
      loadUnread();
    } catch (error) { setState({ error: error.message }); }
  }

  const UZ_MONTHS_LOWER = ['yanvar', 'fevral', 'mart', 'aprel', 'may', 'iyun', 'iyul', 'avgust', 'sentabr', 'oktabr', 'noyabr', 'dekabr'];
  const inboxDate = (at, short = false) => {
    const d = new Date(at);
    const day = `${d.getDate()}-${UZ_MONTHS_LOWER[d.getMonth()]}`;
    return short || d.getFullYear() === new Date().getFullYear() ? day : `${day} ${d.getFullYear()}`;
  };

  function giftBox(m) {
    const g = m.gift;
    if (g.claimed) {
      const b = state.giftBalance?.[m.id];
      return `<div class="gift is-claimed">
        <div class="gift-art is-open" aria-hidden="true"><span class="gift-lid"></span><span class="gift-box"></span><span class="gift-ribbon"></span></div>
        <p class="gift-what">${esc(INBOX_UZ.mocks(g.speaking, g.writing))}</p>
        <p class="gift-done">${esc(b ? INBOX_UZ.activated : INBOX_UZ.claimedAt(inboxDate(g.claimedAt)))}</p>
        ${b ? `<p class="muted">${esc(INBOX_UZ.balance(b.speaking, b.writing))}</p>
          <button class="btn btn-lg" data-folder="speaking">${icon('mic')} ${INBOX_UZ.goMock}</button>` : ''}
      </div>`;
    }
    if (!g.opened) {
      const shaking = state.giftAnim === m.id;
      return `<div class="gift">
        <div class="gift-art ${shaking ? 'is-opening' : 'is-waiting'}" aria-hidden="true"><span class="gift-lid"></span><span class="gift-box"></span><span class="gift-ribbon"></span></div>
        <p class="gift-hint">${esc(INBOX_UZ.giftHint)}</p>
        <button class="btn btn-lg gift-btn" data-gift-open="${esc(m.id)}" ${shaking ? 'disabled' : ''}>🎁 ${INBOX_UZ.giftOpen}</button>
      </div>`;
    }
    return `<div class="gift is-revealed">
      <div class="confetti" aria-hidden="true">${Array.from({ length: 18 }, (_, i) => `<i style="--i:${i}"></i>`).join('')}</div>
      <div class="gift-art is-open" aria-hidden="true"><span class="gift-lid"></span><span class="gift-box"></span><span class="gift-ribbon"></span></div>
      <p class="muted">${esc(INBOX_UZ.giftInside)}</p>
      <p class="gift-what">${esc(INBOX_UZ.mocks(g.speaking, g.writing))}</p>
      <button class="btn btn-lg gift-btn" data-gift-claim="${esc(m.id)}" ${state.giftBusy ? 'disabled' : ''}>${state.giftBusy ? INBOX_UZ.activating : `✨ ${INBOX_UZ.activate}`}</button>
    </div>`;
  }

  function scoreTable(s) {
    const n = v => (v === null || v === undefined ? '—' : String(v));
    const cls = (a, b) => (b > a ? 'is-up' : b < a ? 'is-down' : '');
    return `<div class="score-change">
      <table>
        <thead><tr><th>${INBOX_UZ.part}</th><th>${INBOX_UZ.before}</th><th>${INBOX_UZ.now}</th></tr></thead>
        <tbody>
          ${(s.parts || []).map(p => `<tr><td>${esc(p.name)} <span class="muted">/ ${p.max}</span></td><td>${n(p.before)}</td><td class="${cls(p.before, p.after)}">${n(p.after)}</td></tr>`).join('')}
          <tr class="is-total"><td>${INBOX_UZ.mark}</td><td>${n(s.before?.mark)}</td><td class="${cls(s.before?.mark, s.after?.mark)}">${n(s.after?.mark)}</td></tr>
          <tr class="is-total"><td>${INBOX_UZ.score}</td><td>${s.before?.score != null ? `${s.before.score}/75` : '—'}</td><td class="${cls(s.before?.score, s.after?.score)}"><strong>${s.after?.score != null ? `${s.after.score}/75` : '—'}</strong></td></tr>
          <tr class="is-total"><td>${INBOX_UZ.level}</td><td>${esc(LEVEL_EN(s.before?.level))}</td><td><strong>${esc(LEVEL_EN(s.after?.level))}</strong></td></tr>
        </tbody>
      </table>
      <button class="btn" data-msg-attempt="${esc(s.module)}:${esc(s.attemptId)}">${INBOX_UZ.openAttempt}</button>
    </div>`;
  }

  function inboxScreen() {
    const data = state.inbox;
    if (!data) return `<div class="center-note"><span class="spinner"></span></div>`;
    const sel = state.inboxSel && data.messages.find(m => m.id === state.inboxSel);
    if (sel) {
      const canDelete = !(sel.kind === 'gift' && !sel.gift?.claimed);
      return `<button class="crumb" data-inbox-back>${icon('left')} ${INBOX_UZ.back}</button>
        <article class="card inbox-msg">
          <header class="inbox-msg-head">
            <span class="inbox-ic is-${sel.kind}" aria-hidden="true">${sel.kind === 'gift' ? '🎁' : sel.kind === 'score' ? '📈' : icon('mail')}</span>
            <div><h1>${esc(sel.title)}</h1><span class="muted">${esc(inboxDate(sel.at))}</span></div>
          </header>
          ${sel.html ? `<div class="msg-body">${sel.html}</div>` : ''}
          ${sel.kind === 'score' && sel.score ? scoreTable(sel.score) : ''}
          ${sel.kind === 'gift' && sel.gift ? giftBox(sel) : ''}
          ${canDelete ? `<div class="inbox-msg-foot"><button class="link-more" data-msg-del="${esc(sel.id)}">${INBOX_UZ.del}</button></div>` : ''}
        </article>`;
    }
    const strip = html => {
      const d = document.createElement('div');
      d.innerHTML = String(html || '').replace(/<\/(p|div|li|h2|h3|blockquote)>|<br\s*\/?>/gi, ' $&');
      return (d.textContent || '').replace(/\s+/g, ' ').trim();
    };
    const rows = data.messages.map(m => {
      const waiting = m.kind === 'gift' && !m.gift?.claimed;
      return `<button class="inbox-row ${m.read && !waiting ? '' : 'is-unread'}" data-inbox-open="${esc(m.id)}">
        <span class="inbox-ic is-${m.kind}" aria-hidden="true">${m.kind === 'gift' ? '🎁' : m.kind === 'score' ? '📈' : icon('mail')}</span>
        <span class="inbox-row-main">
          <span class="inbox-row-title">${esc(m.title)}</span>
          <span class="inbox-row-text">${waiting ? `<b class="inbox-gift-tag">${INBOX_UZ.giftWaiting}</b> ` : ''}${esc(strip(m.html).slice(0, 110))}</span>
        </span>
        <span class="inbox-row-side"><span class="muted">${esc(inboxDate(m.at, true))}</span>${!m.read ? `<span class="inbox-dot" aria-label="${INBOX_UZ.newTag}"></span>` : ''}</span>
      </button>`;
    }).join('');
    const support = `<button class="inbox-support" data-sp-open>
        <span class="sp-ava is-big" aria-hidden="true">${LOGO_MARK}</span>
        <span class="inbox-row-main"><span class="inbox-row-title">${SP_UZ.team}</span><span class="inbox-row-text">${SP_UZ.pinned}</span></span>
        ${state.supportUnread ? `<span class="nav-badge is-inline">${state.supportUnread}</span>` : `<span class="inbox-support-go">${icon('right')}</span>`}
      </button>`;
    const news = examHubOn() && state.news?.visible ? state.news.news || [] : [];
    return `<div class="page-head"><h1>${INBOX_UZ.title}</h1></div>
      ${support}
      ${news.length ? newsList(news) : ''}
      ${rows ? `<div class="card inbox-list">${rows}</div>` : `<div class="card"><p class="muted">${INBOX_UZ.empty}</p></div>`}`;
  }

  function inboxBanner() {
    if (!state.unread) return '';
    return `<button class="inbox-banner" data-go="inbox"><span>${esc(INBOX_UZ.banner(state.unread))}</span><span class="inbox-banner-go">${INBOX_UZ.bannerOpen} ${icon('right')}</span></button>`;
  }

  function wireInbox() {
    if (state.screen !== 'inbox') return;
    root.querySelectorAll('[data-inbox-open]').forEach(el => el.addEventListener('click', () => openMessage(el.dataset.inboxOpen)));
    root.querySelector('[data-inbox-back]')?.addEventListener('click', () => { state.inboxSel = null; render(); });
    root.querySelector('[data-sp-open]')?.addEventListener('click', () => openSupport());
    root.querySelectorAll('[data-gift-open]').forEach(el => el.addEventListener('click', () => giftOpen(el.dataset.giftOpen)));
    root.querySelectorAll('[data-gift-claim]').forEach(el => el.addEventListener('click', () => giftClaim(el.dataset.giftClaim)));
    root.querySelectorAll('[data-msg-del]').forEach(el => el.addEventListener('click', () => deleteMessage(el.dataset.msgDel)));
    root.querySelectorAll('[data-msg-attempt]').forEach(el => el.addEventListener('click', () => {
      const [module, id] = el.dataset.msgAttempt.split(':');
      if (module === 'writing') openWritingResult(id); else openResult(id);
    }));
  }

  setInterval(() => { if (document.visibilityState === 'visible') loadUnread(); }, 90 * 1000);
  document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible') loadUnread(); });
  setTimeout(loadUnread, 1500);

  // =========================================================== SUPPORT CHAT
  //
  // English Hub Support (services/Support.js): one conversation per student,
  // pinned at the top of their message box. They ask, report a problem,
  // suggest an idea or say what they liked — with a screenshot if they want.

  const SP_UZ = {
    team: 'English Hub Support',
    teamSub: 'Odatda bir kun ichida javob beramiz',
    pinned: "Savol, muammo yoki fikringiz bo'lsa — bizga yozing",
    welcome: "Assalomu alaykum! 👋 Bu English Hub yordam markazi.\n\nSavolingiz bo'lsa, biror narsa ishlamayotgan bo'lsa yoki sayt haqida fikringiz bo'lsa — shu yerga yozing. Nima yoqdi, nima yoqmadi — har bir fikringiz saytni yaxshilashga yordam beradi. 💙",
    kinds: { question: ['❓', 'Savol'], problem: ['🐞', 'Muammo'], idea: ['💡', 'Taklif'], praise: ['💚', 'Yoqdi'], payment: ['💳', 'To‘lov cheki'] },
    kindHint: 'Xabar turi:',
    placeholder: { question: 'Savolingizni yozing…', problem: "Nima ishlamayapti? Qayerda, qachon? Rasm ham qo'shishingiz mumkin…", idea: "Saytga nima qo'shsak yoki o'zgartirsak bo'ladi?…", praise: 'Saytda sizga nima yoqdi?…', payment: 'Nima uchun to‘ladingiz? Masalan: «5 ta speaking mock» yoki «Premium». Chek rasmini 📎 orqali qo‘shing…' },
    attach: "Rasm qo'shish",
    send: 'Yuborish',
    sending: 'Yuborilmoqda…',
    seen: "o'qildi",
    sent: 'yuborildi',
    today: 'Bugun',
    yesterday: 'Kecha',
    bigImage: 'Rasm juda katta yoki ochilmadi',
    thanks: "Rahmat! Xabaringiz yetib keldi — tez orada javob beramiz."
  };

  const sp = { list: null, draft: '', kind: 'question', image: '', busy: false, poll: null, sentNow: false, stickUntil: 0 };

  async function openSupport() {
    go('support');
    await loadSupport(true);
    const box = root.querySelector('.sp-msgs');
    if (box) box.scrollTop = box.scrollHeight;
    // The chosen kind may sit past the edge of the chip row (e.g. "To'lov cheki").
    const chip = root.querySelector('.sp-chip.is-on');
    if (chip?.parentElement) chip.parentElement.scrollLeft = chip.offsetLeft - chip.parentElement.offsetLeft - 8;
    sp.stickUntil = Date.now() + 4000;
  }

  async function loadSupport(first = false) {
    try {
      const data = await api('/support');
      const changed = !sp.list || data.messages.length !== sp.list.length || data.messages.some((m, i) => m.seen !== sp.list[i]?.seen);
      sp.list = data.messages;
      if (first || changed) { renderKeepingComposer(); loadUnread(); }
    } catch (error) { if (first) setState({ error: error.message }); }
  }

  /** Re-draw without losing what is being typed or where the caret is. */
  function renderKeepingComposer() {
    const ta = document.getElementById('sp-text');
    const focused = ta && document.activeElement === ta;
    const caret = focused ? ta.selectionStart : null;
    const box = root.querySelector('.sp-msgs');
    const atBottom = !box || box.scrollHeight - box.scrollTop - box.clientHeight < 80;
    render();
    const again = document.getElementById('sp-text');
    if (again && focused) { again.focus(); again.setSelectionRange(caret, caret); }
    const box2 = root.querySelector('.sp-msgs');
    if (box2 && atBottom) { box2.scrollTop = box2.scrollHeight; sp.stickUntil = Date.now() + 3000; }
  }

  /** A phone screenshot shrunk to at most 1280 px wide as a JPEG, so it uploads quickly. */
  function shrinkShot(file) {
    return new Promise((resolve, reject) => {
      const img = new Image();
      img.onload = () => {
        const scale = Math.min(1, 1280 / img.naturalWidth, 2000 / img.naturalHeight);
        const c = document.createElement('canvas');
        c.width = Math.round(img.naturalWidth * scale); c.height = Math.round(img.naturalHeight * scale);
        const g = c.getContext('2d'); g.fillStyle = '#fff'; g.fillRect(0, 0, c.width, c.height);
        g.drawImage(img, 0, 0, c.width, c.height);
        URL.revokeObjectURL(img.src);
        let q = 0.82; let out = c.toDataURL('image/jpeg', q);
        while (out.length > 1150000 && q > 0.4) { q -= 0.12; out = c.toDataURL('image/jpeg', q); }
        resolve(out);
      };
      img.onerror = () => reject(new Error(SP_UZ.bigImage));
      img.src = URL.createObjectURL(file);
    });
  }

  async function sendSupport() {
    const text = sp.draft.trim();
    if ((!text && !sp.image) || sp.busy) return;
    sp.busy = true; renderKeepingComposer();
    try {
      const out = await api('/support', { method: 'POST', body: { kind: sp.kind, text, image: sp.image || undefined } });
      sp.list = [...(sp.list || []), out.message];
      sp.draft = ''; sp.image = ''; sp.sentNow = true;
      state.error = '';
    } catch (error) { state.error = error.message; }
    sp.busy = false;
    render();
    const box = root.querySelector('.sp-msgs');
    if (box) box.scrollTop = box.scrollHeight;
    sp.stickUntil = Date.now() + 3000;
    document.getElementById('sp-text')?.focus();
  }

  const spTime = at => new Date(at).toLocaleTimeString('uz-UZ', { hour: '2-digit', minute: '2-digit', hour12: false });
  function spDay(at) {
    const d = new Date(at); const t = new Date();
    const same = (a, b) => a.toDateString() === b.toDateString();
    if (same(d, t)) return SP_UZ.today;
    const y = new Date(t); y.setDate(t.getDate() - 1);
    if (same(d, y)) return SP_UZ.yesterday;
    return inboxDate(at);
  }

  function spBubble(m) {
    const mine = m.from === 'user';
    const k = m.kind && SP_UZ.kinds[m.kind];
    return `<div class="sp-row ${mine ? 'is-mine' : 'is-team'}">
      ${mine ? '' : `<span class="sp-ava" aria-hidden="true">${LOGO_MARK}</span>`}
      <div class="sp-bubble">
        ${mine && k ? `<span class="sp-kind is-${m.kind}">${k[0]} ${k[1]}</span>` : ''}
        ${m.image ? `<button class="sp-shot" data-sp-zoom="${esc(m.image)}" aria-label="Rasmni kattalashtirish"><img data-authsrc="${esc(m.image)}" alt="Rasm"></button>` : ''}
        ${m.text ? `<div class="sp-text">${esc(m.text)}</div>` : ''}
        <span class="sp-meta">${esc(spTime(m.at))}${mine ? ` · <span class="${m.seen ? 'is-seen' : ''}">${m.seen ? `✓✓ ${SP_UZ.seen}` : `✓ ${SP_UZ.sent}`}</span>` : ''}</span>
      </div>
    </div>`;
  }

  function supportScreen() {
    if (!sp.list) return `<div class="center-note"><span class="spinner"></span></div>`;
    let lastDay = '';
    const items = [{ from: 'team', text: SP_UZ.welcome, at: sp.list[0]?.at || new Date().toISOString(), welcome: true }, ...sp.list].map(m => {
      const day = spDay(m.at);
      const sep = !m.welcome && day !== lastDay ? `<div class="sp-day"><span>${esc(day)}</span></div>` : '';
      if (!m.welcome) lastDay = day;
      return sep + spBubble(m);
    }).join('');
    const kinds = Object.entries(SP_UZ.kinds).filter(([k]) => !(PLAY_APP && k === 'payment')).map(([k, [e, l]]) =>
      `<button type="button" class="sp-chip is-${k} ${sp.kind === k ? 'is-on' : ''}" data-sp-kind="${k}" aria-pressed="${sp.kind === k}">${e} ${l}</button>`).join('');
    return `<button class="crumb" data-go="inbox">${icon('left')} ${INBOX_UZ.back}</button>
      <section class="sp-chat">
        <header class="sp-head">
          <span class="sp-ava is-big" aria-hidden="true">${LOGO_MARK}</span>
          <div><strong>${SP_UZ.team}</strong><span>${SP_UZ.teamSub}</span></div>
        </header>
        <div class="sp-msgs" aria-live="polite">${items}
          ${sp.sentNow ? `<div class="sp-note">${SP_UZ.thanks}</div>` : ''}
        </div>
        <form class="sp-compose" id="sp-compose">
          <div class="sp-chips" role="group" aria-label="${SP_UZ.kindHint}">${kinds}</div>
          ${sp.image ? `<div class="sp-preview"><img src="${sp.image}" alt=""><button type="button" data-sp-unimage aria-label="Rasmni olib tashlash">×</button></div>` : ''}
          <div class="sp-input">
            <label class="sp-attach" title="${SP_UZ.attach}" aria-label="${SP_UZ.attach}">📎<input type="file" id="sp-file" accept="image/*" hidden></label>
            ${emojiButton('sp-text', 'sp-emo')}
            <textarea id="sp-text" rows="1" maxlength="2000" placeholder="${esc(SP_UZ.placeholder[sp.kind])}">${esc(sp.draft)}</textarea>
            <button type="submit" class="sp-send" ${sp.busy ? 'disabled' : ''} aria-label="${SP_UZ.send}">
              ${sp.busy ? '<span class="spinner"></span>' : '<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" aria-hidden="true"><path d="M3.4 20.4 21 12 3.4 3.6 3.4 10l12.6 2-12.6 2z"/></svg>'}
            </button>
          </div>
        </form>
      </section>
      ${sp.zoom ? `<div class="sp-zoom" data-sp-unzoom><img data-authsrc="${esc(sp.zoom)}" alt=""></div>` : ''}`;
  }

  function wireSupport() {
    if (state.screen !== 'support') { clearInterval(sp.poll); sp.poll = null; return; }
    // Screenshots load after the chat is drawn; if it was at the bottom, keep it there.
    const msgs = root.querySelector('.sp-msgs');
    if (msgs) {
      msgs.querySelectorAll('img').forEach(img => img.addEventListener('load', () => { if (Date.now() < sp.stickUntil) msgs.scrollTop = msgs.scrollHeight; }, { once: true }));
    }
    if (!sp.poll) sp.poll = setInterval(() => { if (state.screen === 'support' && document.visibilityState === 'visible') loadSupport(); }, 8000);
    const ta = document.getElementById('sp-text');
    const grow = () => { if (!ta) return; ta.style.height = 'auto'; ta.style.height = `${Math.min(ta.scrollHeight, 160)}px`; };
    grow();
    ta?.addEventListener('input', () => { sp.draft = ta.value; sp.sentNow = false; grow(); });
    ta?.addEventListener('keydown', e => {
      if (e.key === 'Enter' && !e.shiftKey && !e.isComposing && window.matchMedia('(pointer: fine)').matches) { e.preventDefault(); sendSupport(); }
    });
    document.getElementById('sp-compose')?.addEventListener('submit', e => { e.preventDefault(); sendSupport(); });
    root.querySelectorAll('[data-sp-kind]').forEach(el => el.addEventListener('click', () => { sp.kind = el.dataset.spKind; renderKeepingComposer(); }));
    document.getElementById('sp-file')?.addEventListener('change', async e => {
      const file = e.target.files?.[0];
      if (!file) return;
      try { sp.image = await shrinkShot(file); state.error = ''; } catch (error) { state.error = error.message; }
      renderKeepingComposer();
    });
    root.querySelector('[data-sp-unimage]')?.addEventListener('click', () => { sp.image = ''; renderKeepingComposer(); });
    root.querySelectorAll('[data-sp-zoom]').forEach(el => el.addEventListener('click', () => { sp.zoom = el.dataset.spZoom; renderKeepingComposer(); }));
    root.querySelector('[data-sp-unzoom]')?.addEventListener('click', () => { sp.zoom = null; renderKeepingComposer(); });
  }

  // ================================================================== EMOJI
  //
  // An emoji panel for every chat box (2026-11-03): the standard Unicode
  // emoji — the same free set Telegram has — grouped like a phone keyboard,
  // with search and recently used ones first. They are characters, not
  // pictures, so each phone draws them in its own emoji style. The list
  // (public/emoji-data.js, ~47 KB) loads the first time the panel opens.
  //
  // Any field gets the panel from a button: data-emoji-for="<field id>".

  const EMO_UZ = {
    search: 'Emoji qidirish (inglizcha: heart, smile…)',
    recent: 'Yaqinda ishlatilgan',
    none: 'Topilmadi',
    groups: {
      recent: ['🕘', 'Yaqinda'], smileys: ['😀', 'Kulgichlar'], people: ['👋', 'Odamlar'], animals: ['🐶', 'Hayvonlar va tabiat'],
      food: ['🍏', 'Taomlar'], travel: ['✈️', 'Sayohat'], activities: ['⚽', 'Faoliyat'], objects: ['💡', 'Buyumlar'],
      symbols: ['❤️', 'Belgilar'], flags: ['🏁', 'Bayroqlar']
    }
  };

  const emo = { data: null, loading: null, el: null, target: null, start: null, end: null, q: '' };

  function loadEmojiData() {
    if (emo.data) return Promise.resolve(emo.data);
    if (emo.loading) return emo.loading;
    emo.loading = new Promise((resolve, reject) => {
      const s = document.createElement('script');
      s.src = '/emoji-data.js';
      s.onload = () => {
        emo.data = (window.EMOJI_DATA || []).map(g => {
          const list = g.e.split('\u0001');
          const names = g.n.split('|');
          return { k: g.k, items: list.map((e, i) => [e, names[i] || '']) };
        });
        resolve(emo.data);
      };
      s.onerror = () => { emo.loading = null; reject(new Error('Emoji yuklanmadi')); };
      document.head.appendChild(s);
    });
    return emo.loading;
  }

  const emoRecent = () => { try { return JSON.parse(store.get('emojiRecent') || '[]'); } catch { return []; } };

  function emojiGrid() {
    const q = emo.q.trim().toLowerCase();
    const cell = e => `<button type="button" class="emo-cell" data-emo="${e}" aria-label="${e}">${e}</button>`;
    if (q) {
      const hits = emo.data.flatMap(g => g.items).filter(([, n]) => n.includes(q)).slice(0, 160);
      return hits.length ? `<div class="emo-cells">${hits.map(([e]) => cell(e)).join('')}</div>` : `<p class="emo-none">${EMO_UZ.none}</p>`;
    }
    const recent = emoRecent();
    const groups = [...(recent.length ? [{ k: 'recent', items: recent.map(e => [e, '']) }] : []), ...emo.data];
    return groups.map(g => `<section class="emo-group" data-emo-group="${g.k}">
        <h4>${EMO_UZ.groups[g.k]?.[1] || g.k}</h4>
        <div class="emo-cells">${g.items.map(([e]) => cell(e)).join('')}</div></section>`).join('');
  }

  function drawEmojiPanel() {
    if (!emo.el) return;
    const tabs = Object.entries(EMO_UZ.groups)
      .filter(([k]) => k !== 'recent' || emoRecent().length)
      .map(([k, [e, l]]) => `<button type="button" class="emo-tab" data-emo-tab="${k}" title="${l}" aria-label="${l}">${e}</button>`).join('');
    emo.el.innerHTML = `
      <div class="emo-top"><input type="search" class="emo-search" placeholder="${esc(EMO_UZ.search)}" value="${esc(emo.q)}" autocomplete="off">
        <button type="button" class="emo-close" data-emo-close aria-label="Yopish">✕</button></div>
      ${emo.q ? '' : `<div class="emo-tabs">${tabs}</div>`}
      <div class="emo-scroll">${emo.data ? emojiGrid() : '<div class="center-note"><span class="spinner"></span></div>'}</div>`;
  }

  /**
   * Above the chat box (or under it when it is near the top of the screen),
   * so the box itself never disappears behind the panel. Full width on phones.
   */
  function placeEmojiPanel(anchor) {
    const el = emo.el;
    if (!el || !anchor) return;
    const r = anchor.getBoundingClientRect();
    const vh = window.visualViewport?.height || window.innerHeight;
    const phone = window.matchMedia('(max-width: 640px)').matches;
    const w = phone ? window.innerWidth - 16 : 352;
    const above = r.top - 16;
    const below = vh - r.bottom - 16;
    const useAbove = above >= 240 || above >= below;
    const h = Math.max(180, Math.min(phone ? 320 : 380, useAbove ? above : below));
    el.style.width = `${w}px`;
    el.style.height = `${h}px`;
    el.style.left = `${phone ? 8 : Math.max(8, Math.min(window.innerWidth - w - 8, r.left))}px`;
    el.style.top = `${useAbove ? r.top - h - 8 : r.bottom + 8}px`;
  }

  async function openEmoji(targetId, anchor) {
    const field = document.getElementById(targetId);
    if (!field) return;
    if (emo.el && emo.target === targetId) return closeEmoji();
    emo.target = targetId;
    emo.start = field.selectionStart ?? field.value.length;
    emo.end = field.selectionEnd ?? field.value.length;
    emo.q = '';
    if (!emo.el) {
      emo.el = document.createElement('div');
      emo.el.className = 'emo-panel';
      emo.el.setAttribute('role', 'dialog');
      emo.el.setAttribute('aria-label', 'Emoji');
      document.body.appendChild(emo.el);
      emo.el.addEventListener('click', onEmojiClick);
      emo.el.addEventListener('input', event => {
        if (!event.target.classList.contains('emo-search')) return;
        emo.q = event.target.value;
        const pos = event.target.selectionStart;
        drawEmojiPanel();
        const again = emo.el.querySelector('.emo-search');
        again.focus(); again.setSelectionRange(pos, pos);
      });
    }
    drawEmojiPanel();
    placeEmojiPanel(anchor);
    try { await loadEmojiData(); } catch { /* shown as empty */ }
    if (emo.target === targetId) drawEmojiPanel();
  }

  function closeEmoji() {
    emo.el?.remove();
    emo.el = null;
    emo.target = null;
  }

  function insertEmoji(e) {
    const field = document.getElementById(emo.target);
    if (!field) return closeEmoji();
    const v = field.value;
    const start = Math.min(emo.start ?? v.length, v.length);
    const end = Math.min(emo.end ?? start, v.length);
    const max = Number(field.getAttribute('maxlength')) || Infinity;
    if (v.length - (end - start) + e.length > max) return;
    field.value = v.slice(0, start) + e + v.slice(end);
    emo.start = emo.end = start + e.length;
    try { field.setSelectionRange(emo.start, emo.start); } catch { /* not a text field */ }
    // Tell the screen the text changed (drafts, the mic/send button, sizes).
    field.dispatchEvent(new Event('input', { bubbles: true }));
    const recent = [e, ...emoRecent().filter(x => x !== e)].slice(0, 32);
    store.set('emojiRecent', JSON.stringify(recent));
  }

  function onEmojiClick(event) {
    const cell = event.target.closest('[data-emo]');
    if (cell) return insertEmoji(cell.dataset.emo);
    if (event.target.closest('[data-emo-close]')) return closeEmoji();
    const tab = event.target.closest('[data-emo-tab]');
    if (tab) {
      const sec = emo.el.querySelector(`[data-emo-group="${tab.dataset.emoTab}"]`);
      const box = emo.el.querySelector('.emo-scroll');
      if (sec && box) box.scrollTo({ top: sec.offsetTop - box.offsetTop, behavior: 'smooth' });
    }
  }

  // The 😊 buttons, wherever they are drawn.
  root.addEventListener('click', event => {
    const btn = event.target.closest('[data-emoji-for]');
    if (!btn || !root.contains(btn)) return;
    event.preventDefault();
    openEmoji(btn.dataset.emojiFor, btn);
  });
  // Keep the caret where the student left it, so emoji go there.
  root.addEventListener('focusout', event => {
    const t = event.target;
    if (emo.target && t.id === emo.target) { emo.start = t.selectionStart; emo.end = t.selectionEnd; }
  });
  document.addEventListener('pointerdown', event => {
    if (!emo.el || emo.el.contains(event.target) || event.target.closest?.('[data-emoji-for]')) return;
    closeEmoji();
  });
  document.addEventListener('keydown', event => { if (event.key === 'Escape' && emo.el) closeEmoji(); });

  /** A 😊 button for a field. */
  const emojiButton = (id, cls = '') => `<button type="button" class="emo-btn ${cls}" data-emoji-for="${esc(id)}" aria-label="Emoji" title="Emoji">😊</button>`;

  // =============================================================== DO'STLAR
  //
  // Friends, private chats (text, photos, voice messages), photo posts and
  // 24-hour stories — HelloTalk-style (Jamshid, 2026-11-03). The server
  // decides who may see what (services/Social.js); this draws it.
  //
  //   social   — three tabs: Suhbatlar (chats), Lenta (posts + stories), Odamlar (people)
  //   dm       — one private chat, full screen
  //   person   — a profile: everyone sees the card, friends see the rest

  const SO_UZ = {
    title: "Do'stlar",
    tabs: { chats: 'Suhbatlar', feed: 'Lenta', people: 'Odamlar' },
    search: 'Ism bo‘yicha qidirish…',
    requestsTitle: n => `So‘rovlar · ${n}`,
    requestsSub: 'Sizga yozgan, lekin hali do‘stingiz bo‘lmaganlar',
    friendReqTitle: n => `Do‘stlik so‘rovlari · ${n}`,
    myFriends: 'Do‘stlarim',
    everyone: 'Hamma o‘quvchilar',
    noChats: 'Hali suhbat yo‘q',
    noChatsSub: 'Odamlar bo‘limidan do‘st toping va ingliz tilida yozishing.',
    findPeople: 'Odam topish',
    noPeople: 'Hech kim topilmadi',
    add: 'Do‘st qo‘shish',
    addShort: 'Qo‘shish',
    sent: 'So‘rov yuborildi',
    accept: 'Qabul qilish',
    decline: 'Rad etish',
    friends: 'Do‘stlar',
    message: 'Xabar yozish',
    online: 'online',
    lastSeen: at => `oxirgi marta ${soAgo(at, true)}`,
    you: 'Siz: ',
    photo: '📷 Rasm',
    voice: '🎤 Ovozli xabar',
    placeholder: 'Type in English…',
    firstNote: 'Bu birinchi xabaringiz so‘rov bo‘lib boradi. U qabul qilmaguncha faqat bitta matnli xabar yuborish mumkin.',
    waiting: 'So‘rov yuborildi — javobini kuting. Qabul qilinganda yozishda davom etasiz.',
    incomingNote: name => `${name} sizga birinchi marta yozdi. Suhbatni qabul qilasizmi?`,
    youBlocked: 'Siz bu foydalanuvchini bloklagansiz.',
    cantWrite: 'Bu suhbatga yozib bo‘lmaydi.',
    unblock: 'Blokdan chiqarish',
    block: 'Bloklash',
    blockAsk: name => `${name}ni bloklaysizmi? U sizga yoza olmaydi, do‘stlikdan chiqadi va sizni ko‘rmaydi.`,
    removeFriend: 'Do‘stlikdan chiqarish',
    cancelRequest: 'So‘rovni bekor qilish',
    clearChat: 'Suhbatni o‘chirish',
    clearAsk: 'Suhbat faqat sizdan o‘chadi. Davom etasizmi?',
    report: 'Shikoyat qilish',
    reportAsk: 'Nima bo‘ldi? (ixtiyoriy)',
    reported: 'Rahmat — xabaringiz tekshiriladi.',
    profile: 'Profil',
    yes: 'Ha',
    no: 'Yo‘q',
    cancel: 'Bekor qilish',
    send: 'Yuborish',
    recording: 'Yozilmoqda…',
    voiceLimit: '1 daqiqagacha',
    voiceLimitPremium: '3 daqiqagacha 👑',
    sending: 'Yuborilmoqda…',
    seen: '✓✓',
    delivered: '✓',
    removed: 'Bu xabar website tomonidan olib tashlandi',
    loadOlder: 'Avvalgi xabarlar',
    today: 'Bugun',
    yesterday: 'Kecha',
    locked: 'Postlari va hikoyalarini faqat do‘stlari ko‘radi',
    lockedSub: 'Do‘st bo‘ling — keyin uning kundalik hayotini ko‘rasiz.',
    posts: 'Postlar',
    noPosts: 'Hali post yo‘q',
    friendsCount: 'do‘st',
    postsCount: 'post',
    editProfile: 'Profilni tahrirlash',
    bio: 'O‘zim haqimda (inglizcha)',
    bioPh: 'e.g. I love football and want to reach C1 🚀',
    myLevel: 'Darajam',
    save: 'Saqlash',
    blockedList: 'Bloklanganlar',
    whatsNew: 'Bugun nima qildingiz? Do‘stlaringizga ko‘rsating…',
    newPost: 'Yangi post',
    newStory: 'Yangi hikoya',
    story24: 'Hikoya 24 soatdan keyin o‘chadi',
    kindPost: 'Post',
    kindStory: 'Hikoya · 24 soat',
    choosePhoto: 'Rasm tanlash',
    caption: 'Izoh yozing (inglizcha)…',
    share: 'Ulashish',
    yourStory: 'Hikoyangiz',
    addStory: 'Hikoya',
    feedEmpty: 'Lenta hozircha bo‘sh',
    feedEmptySub: 'Do‘stlar qo‘shing yoki birinchi postingizni ulashing.',
    deletePost: 'O‘chirish',
    deleteAsk: 'Bu post o‘chirilsinmi?',
    likes: n => `${n} ta yoqtirish`,
    comment: 'Izoh',
    commentPh: 'Izoh yozing (inglizcha)…',
    allComments: n => `Barcha ${n} ta izohni ko‘rish`,
    hideComments: 'Kamroq ko‘rsatish',
    deleteComment: 'O‘chirish',
    friendsOnlyComments: 'Faqat do‘stlar izoh yoza oladi',
    privacy: 'Faqat do‘stlaringiz ko‘radi',
    noFriendsYet: 'Hali do‘stingiz yo‘q',
    bigImage: 'Rasm ochilmadi — boshqasini tanlang',
    noMic: 'Mikrofonga ruxsat bering',
    noRecorder: 'Bu brauzer ovoz yozolmaydi',
    tooShort: 'Juda qisqa — tugmani bosib, gapiring'
  };

  const so = {
    tab: 'chats', chats: null, requests: [], people: null, q: '', friends: null, friendReq: null,
    feed: null, feedMore: false, stories: null, profile: null, personId: null,
    withId: null, thread: null, draft: '', photo: '', busy: false, error: '', notice: '',
    unread: { messages: 0, requests: 0, friendRequests: 0, total: 0 },
    menu: null, msgMenu: null, confirm: null, compose: null, edit: null, viewer: null, zoom: null,
    cm: {},          // comments opened under a post: { postId: { list, loading } }
    active: false, abort: null, connected: false, searchTimer: null
  };

  const SO_LEVELS = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'];

  function soAgo(at, long = false) {
    const s = Math.max(0, (Date.now() - new Date(at).getTime()) / 1000);
    if (s < 60) return 'hozir';
    if (s < 3600) return `${Math.floor(s / 60)} daq${long ? ' oldin' : ''}`;
    if (s < 86400) return `${Math.floor(s / 3600)} soat${long ? ' oldin' : ''}`;
    if (s < 172800) return 'kecha';
    return new Date(at).toLocaleDateString('uz-UZ', { day: 'numeric', month: 'short' });
  }

  /** A soft colour of its own for each person, so initials-only faces still look alive. */
  const soHue = id => { let h = 2166136261; for (const c of String(id || '')) h = Math.imul(h ^ c.charCodeAt(0), 16777619) >>> 0; return h % 360; };

  function soAvatar(p, size = 'md', { ring = false } = {}) {
    if (!p) return '';
    return `<span class="so-av is-${size}${premiumClass(p)}${ring ? ' has-ring' : ''}" style="--h:${soHue(p.id)}">
      <span class="so-av-in">${picInner(p)}</span>${p.online ? '<i class="so-dot" title="online"></i>' : ''}</span>`;
  }

  const soLevel = level => (level ? `<span class="so-lvl lvl-${esc(level.toLowerCase())}">${esc(level)}</span>` : '');
  const soStatusLine = p => (p.online ? `<span class="so-online">● ${SO_UZ.online}</span>` : (p.lastSeenAt ? `<span>${esc(SO_UZ.lastSeen(p.lastSeenAt))}</span>` : ''));

  // ------------------------------------------------------------- data

  async function loadSocialUnread() {
    if (!isStudentShell()) return;
    try {
      const u = await api('/social/unread');
      const changed = u.total !== so.unread.total || u.requests !== so.unread.requests || u.friendRequests !== so.unread.friendRequests;
      so.unread = u;
      if (changed) render();
      syncBadge({ from: state.screen === 'dm' ? so.withId || '' : '' });
    } catch { /* the badge stays as it was */ }
    startSocialStream();
  }

  function startSocialStream() {
    if (so.active || !state.token || !isStudentShell()) return;
    so.active = true;
    (async () => {
      while (so.active && state.token) {
        try { await readEvents('/social/stream', so, onSocialEvent); }
        catch (error) { if (error.fatal) { so.active = false; return; } }
        so.connected = false;
        if (!so.active) return;
        await new Promise(r => setTimeout(r, 4000));
      }
    })();
  }

  function stopSocialStream() {
    so.active = false;
    so.abort?.abort();
  }

  function onSocialEvent(event, data) {
    if (event === 'message') {
      const here = state.screen === 'dm' && so.withId === data.with && so.thread;
      if (here) {
        if (!so.thread.messages.some(m => m.id === data.message.id)) so.thread.messages.push(data.message);
        if (so.thread.chat) so.thread.chat.status = data.status;
        if (!data.message.mine) markThreadRead();
        renderDm(true);
      } else {
        if (so.chats && state.screen === 'social') loadChats();
        loadSocialUnread();
      }
      return;
    }
    if (event === 'read') {
      if (state.screen === 'dm' && so.withId === data.by && so.thread) {
        so.thread.messages.forEach(m => { if (m.mine) m.read = true; });
        renderDm(false);
      }
      return;
    }
    if (event === 'comment') {
      if (state.screen === 'social' && so.tab === 'feed') loadFeed();
      if (state.screen === 'person' && so.personId === 'me') loadPerson('me');
      return;
    }
    if (event === 'friend' || event === 'chat') {
      loadSocialUnread();
      if (state.screen === 'social') loadSocialTab(so.tab, true);
      if (state.screen === 'person' && so.personId === data.from) loadPerson(so.personId, true);
      if (state.screen === 'dm' && so.withId === data.from) loadThread(so.withId, true);
    }
  }

  async function openSocial(tab = so.tab) {
    so.tab = tab;
    so.menu = null;
    go('social');
    startSocialStream();
    loadSocialTab(tab);
    loadSocialUnread();
  }

  function loadSocialTab(tab, quiet = false) {
    if (tab === 'chats') return loadChats(quiet);
    if (tab === 'feed') return loadFeed(quiet);
    return loadPeople(quiet);
  }

  async function loadChats() {
    try {
      const d = await api('/social/chats');
      so.chats = d.chats; so.requests = d.requests;
    } catch (error) { so.error = error.message; }
    if (state.screen === 'social') render();
  }

  async function loadPeople() {
    try {
      const [p, f] = await Promise.all([api(`/social/people${so.q ? `?q=${encodeURIComponent(so.q)}` : ''}`), api('/social/friends')]);
      so.people = p.people; so.friends = f.friends; so.friendReq = f.requests;
    } catch (error) { so.error = error.message; }
    if (state.screen === 'social') render();
  }

  async function loadFeed() {
    try {
      const [f, s] = await Promise.all([api('/social/feed'), api('/social/stories')]);
      so.feed = f.posts; so.feedMore = f.more; so.stories = s.stories;
    } catch (error) { so.error = error.message; }
    if (state.screen === 'social') render();
  }

  async function loadMoreFeed() {
    const last = so.feed?.[so.feed.length - 1];
    if (!last) return;
    try {
      const f = await api(`/social/feed?before=${encodeURIComponent(last.at)}`);
      so.feed = [...so.feed, ...f.posts]; so.feedMore = f.more;
    } catch (error) { so.error = error.message; }
    render();
  }

  async function openPerson(id) {
    so.personId = id;
    so.profile = null;
    so.menu = null;
    go('person');
    loadPerson(id);
  }

  async function loadPerson(id) {
    try {
      const d = await api(id === 'me' ? '/social/me' : `/social/people/${encodeURIComponent(id)}`);
      if (so.personId === id) so.profile = d.profile;
    } catch (error) { so.error = error.message; so.profile = { missing: true }; }
    if (state.screen === 'person') render();
  }

  async function openDm(id) {
    so.withId = id;
    so.thread = null;
    so.draft = ''; so.photo = ''; so.menu = null; so.msgMenu = null; so.error = '';
    go('dm');
    startSocialStream();
    await loadThread(id);
  }

  async function loadThread(id, quiet = false) {
    try {
      const d = await api(`/social/chats/${encodeURIComponent(id)}`);
      if (so.withId === id) so.thread = d;
      loadSocialUnread();
    } catch (error) {
      so.error = error.message;
      if (!so.thread) so.thread = { missing: true, messages: [] };
    }
    if (state.screen === 'dm') renderDm(!quiet);
  }

  let readTimer = null;
  function markThreadRead() {
    clearTimeout(readTimer);
    readTimer = setTimeout(() => { if (state.screen === 'dm' && so.withId) api(`/social/chats/${encodeURIComponent(so.withId)}`).catch(() => {}); }, 600);
  }

  async function loadOlder() {
    const first = so.thread?.messages?.[0];
    if (!first) return;
    const box = document.getElementById('so-msgs');
    const before = box ? box.scrollHeight - box.scrollTop : 0;
    try {
      const d = await api(`/social/chats/${encodeURIComponent(so.withId)}?before=${encodeURIComponent(first.at)}`);
      so.thread.messages = [...d.messages, ...so.thread.messages];
      so.thread.more = d.more;
    } catch (error) { so.error = error.message; }
    render();
    const again = document.getElementById('so-msgs');
    if (again) again.scrollTop = again.scrollHeight - before;
  }

  /** Redraw the chat; stick to the newest message when we were already at the bottom (or asked to). */
  function renderDm(toEnd) {
    const box = document.getElementById('so-msgs');
    const atEnd = !box || box.scrollHeight - box.scrollTop - box.clientHeight < 120;
    const field = document.getElementById('so-draft');
    const focused = field && document.activeElement === field;
    render();
    const again = document.getElementById('so-msgs');
    if (again && (toEnd || atEnd)) { again.scrollTop = again.scrollHeight; so.stickUntil = Date.now() + 4000; }
    if (focused) document.getElementById('so-draft')?.focus({ preventScroll: true });
  }

  // ------------------------------------------------------------- actions

  async function soDo(fn, after) {
    if (so.busy) return;
    so.busy = true; so.error = '';
    render();
    try { const out = await fn(); so.busy = false; if (after) await after(out); }
    catch (error) { so.busy = false; so.error = error.message; }
    render();
  }

  const friendAct = (id, act) => soDo(() => {
    if (act === 'add') return api(`/social/people/${id}/friend`, { method: 'POST' });
    if (act === 'accept') return api(`/social/people/${id}/accept`, { method: 'POST' });
    return api(`/social/people/${id}/friend`, { method: 'DELETE' });
  }, async () => {
    loadSocialUnread();
    if (state.screen === 'person') await loadPerson(so.personId);
    else await loadPeople();
  });

  function blockPerson(id, name) {
    so.confirm = {
      text: SO_UZ.blockAsk(name), yes: SO_UZ.block, danger: true,
      run: () => soDo(() => api(`/social/people/${id}/block`, { method: 'POST' }), async () => {
        so.menu = null;
        loadSocialUnread();
        if (state.screen === 'dm') await loadThread(id);
        else if (state.screen === 'person') await loadPerson(id);
        else await loadSocialTab(so.tab);
      })
    };
    render();
  }

  const unblockPerson = id => soDo(() => api(`/social/people/${id}/block`, { method: 'DELETE' }), async () => {
    so.menu = null;
    if (state.screen === 'dm') await loadThread(id);
    else if (state.screen === 'person') await loadPerson(id);
    else if (so.edit) { const b = await api('/social/blocked'); so.edit.blocked = b.blocked; }
  });

  function reportThing(kind, id) {
    const reason = window.prompt(SO_UZ.reportAsk, '');
    if (reason === null) return;
    soDo(() => api('/social/report', { method: 'POST', body: { kind, id, reason } }), () => {
      so.menu = null; so.msgMenu = null;
      so.notice = SO_UZ.reported;
      setTimeout(() => { so.notice = ''; render(); }, 3500);
    });
  }

  async function sendDm() {
    const text = so.draft.trim();
    if ((!text && !so.photo) || so.busy) return;
    so.busy = true; so.error = '';
    renderDm(true);
    try {
      const out = await api(`/social/chats/${encodeURIComponent(so.withId)}`, { method: 'POST', body: so.photo ? { photo: so.photo, text } : { text } });
      if (!so.thread.messages.some(m => m.id === out.message.id)) so.thread.messages.push(out.message);
      if (!so.thread.chat) await loadThread(so.withId, true);
      else so.thread.chat.status = out.status;
      so.draft = ''; so.photo = '';
      const field = document.getElementById('so-draft');
      if (field) field.value = '';
    } catch (error) { so.error = error.message; }
    so.busy = false;
    renderDm(true);
  }

  // Voice messages in a private chat: tap the mic, speak (up to a minute), send.
  const dmRec = { rec: null, stream: null, chunks: [], start: 0, timer: null };
  // Premium: voice messages up to 3 minutes; free: 1 minute (2026-11-03).
  const dmVoiceMax = () => (pr.state?.active ? 180 : 60);
  const dmRecSeconds = () => (dmRec.start ? Math.min(dmVoiceMax(), (Date.now() - dmRec.start) / 1000) : 0);

  async function startDmVoice() {
    if (dmRec.rec || so.busy) return;
    if (!navigator.mediaDevices?.getUserMedia || !window.MediaRecorder) { so.error = SO_UZ.noRecorder; return render(); }
    stopVoicePlayback();
    let stream;
    try { stream = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: true, noiseSuppression: true } }); }
    catch { so.error = SO_UZ.noMic; return render(); }
    const type = recorderType();
    let rec;
    try { rec = new MediaRecorder(stream, { ...(type ? { mimeType: type } : {}), audioBitsPerSecond: 32000 }); }
    catch { stream.getTracks().forEach(t => t.stop()); so.error = SO_UZ.noRecorder; return render(); }
    Object.assign(dmRec, { rec, stream, chunks: [], start: Date.now() });
    rec.ondataavailable = e => { if (e.data?.size) dmRec.chunks.push(e.data); };
    rec.start(250);
    clearInterval(dmRec.timer);
    dmRec.timer = setInterval(() => {
      const el = document.getElementById('so-rec-time');
      if (el) el.textContent = mmss(dmRecSeconds());
      if (dmRecSeconds() >= dmVoiceMax()) finishDmVoice(true);
    }, 250);
    so.error = '';
    renderDm(true);
  }

  function releaseDmMic() {
    clearInterval(dmRec.timer);
    dmRec.timer = null;
    dmRec.stream?.getTracks().forEach(t => t.stop());
    dmRec.stream = null;
  }

  function cancelDmVoice() {
    const rec = dmRec.rec;
    dmRec.rec = null; dmRec.start = 0;
    if (rec && rec.state !== 'inactive') { rec.ondataavailable = null; rec.onstop = null; try { rec.stop(); } catch { /* stopped */ } }
    releaseDmMic();
  }

  async function finishDmVoice(sendIt) {
    const rec = dmRec.rec;
    if (!rec) return;
    if (!sendIt) { cancelDmVoice(); return renderDm(false); }
    const seconds = dmRecSeconds();
    dmRec.rec = null;
    clearInterval(dmRec.timer);
    so.busy = true;
    renderDm(true);
    const blob = await new Promise(resolve => {
      rec.onstop = () => resolve(new Blob(dmRec.chunks, { type: rec.mimeType || 'audio/webm' }));
      try { rec.stop(); } catch { resolve(new Blob(dmRec.chunks, { type: rec.mimeType || 'audio/webm' })); }
    });
    releaseDmMic();
    dmRec.start = 0;
    try {
      if (seconds < 1 || blob.size < 500) throw new Error(SO_UZ.tooShort);
      const form = new FormData();
      form.append('seconds', String(Math.round(seconds)));
      form.append('audio', blob, `voice.${blob.type.includes('mp4') ? 'm4a' : 'webm'}`);
      const out = await api(`/social/chats/${encodeURIComponent(so.withId)}/voice`, { method: 'POST', form });
      if (!so.thread.messages.some(m => m.id === out.message.id)) so.thread.messages.push(out.message);
      if (so.thread.chat) so.thread.chat.status = out.status;
    } catch (error) { so.error = error.message; }
    so.busy = false;
    if (state.screen === 'dm') renderDm(true);
  }

  async function sharePost() {
    const c = so.compose;
    if (!c || so.busy) return;
    const text = (document.getElementById('so-caption')?.value || c.text || '').trim();
    c.text = text;
    await soDo(() => api('/social/posts', { method: 'POST', body: { kind: c.kind, text, photo: c.photo || undefined } }), async () => {
      so.compose = null;
      so.tab = 'feed';
      await loadFeed();
    });
  }

  async function likePost(id) {
    const all = [...(so.feed || []), ...(so.profile?.posts || [])].filter(p => p.id === id);
    if (!all.length) return;
    const was = all[0].liked;
    all.forEach(p => { p.liked = !was; p.likes += was ? -1 : 1; });
    render();
    try { await api(`/social/posts/${id}/like`, { method: 'POST' }); }
    catch (error) { all.forEach(p => { p.liked = was; p.likes += was ? 1 : -1; }); so.error = error.message; render(); }
  }

  function deletePost(id) {
    so.confirm = {
      text: SO_UZ.deleteAsk, yes: SO_UZ.deletePost, danger: true,
      run: () => soDo(() => api(`/social/posts/${id}`, { method: 'DELETE' }), async () => {
        so.menu = null; so.viewer = null;
        if (state.screen === 'person') await loadPerson(so.personId); else await loadFeed();
      })
    };
    render();
  }

  async function saveProfile() {
    const bio = document.getElementById('so-bio')?.value ?? so.edit?.bio ?? '';
    const level = document.getElementById('so-level')?.value ?? '';
    await soDo(() => api('/social/me', { method: 'PATCH', body: { bio, level } }), out => {
      so.edit = null;
      if (state.screen === 'person' && so.personId === 'me') so.profile = out.profile;
    });
  }

  // Stories: full-screen, one after another, 5 seconds each; seen ones lose their ring.
  const seenStories = new Set((() => { try { return JSON.parse(store.get('so-seen') || '[]'); } catch { return []; } })());
  const groupSeen = g => g.items.every(i => seenStories.has(i.id));
  let storyTimer = null;

  function openStories(groups, gi) {
    so.viewer = { groups, gi, ii: Math.max(0, groups[gi].items.findIndex(i => !seenStories.has(i.id))) };
    showStory();
  }

  function showStory() {
    clearTimeout(storyTimer);
    const v = so.viewer;
    if (!v) return render();
    const item = v.groups[v.gi]?.items[v.ii];
    if (!item) { so.viewer = null; return render(); }
    seenStories.add(item.id);
    try { store.set('so-seen', JSON.stringify([...seenStories].slice(-400))); } catch { /* fine */ }
    render();
    storyTimer = setTimeout(() => stepStory(1), 5000);
  }

  function stepStory(dir) {
    const v = so.viewer;
    if (!v) return;
    v.ii += dir;
    if (v.ii < 0) { v.gi -= 1; v.ii = v.gi >= 0 ? v.groups[v.gi].items.length - 1 : 0; }
    if (v.gi >= 0 && v.ii >= v.groups[v.gi].items.length) { v.gi += 1; v.ii = 0; }
    if (v.gi < 0 || v.gi >= v.groups.length) { so.viewer = null; clearTimeout(storyTimer); return render(); }
    showStory();
  }

  // ------------------------------------------------------------- markup

  function socialTabs() {
    const badge = n => (n ? `<span class="so-badge">${n > 99 ? '99+' : n}</span>` : '');
    const counts = { chats: so.unread.messages + so.unread.requests, feed: 0, people: so.unread.friendRequests };
    return `<div class="so-seg" role="tablist">${Object.entries(SO_UZ.tabs).map(([k, label]) => `
      <button role="tab" class="so-seg-btn ${so.tab === k ? 'is-on' : ''}" data-so="tab" data-tab="${k}" aria-selected="${so.tab === k}">${label}${badge(counts[k])}</button>`).join('')}</div>`;
  }

  function socialScreen() {
    const body = so.tab === 'chats' ? chatsView() : so.tab === 'feed' ? feedView() : peopleView();
    return `${funCrumb()}<section class="so-page">
      <header class="so-head">
        <div><h1>${SO_UZ.title}</h1><p>${esc(SO_UZ.privacy)}</p></div>
        <button class="so-me" data-so="me" aria-label="${SO_UZ.profile}">${soAvatar({ id: state.user?.id || state.user?._id || 'me', name: pr.state?.name || state.user?.firstName || '', avatar: pr.state?.avatar, premium: pr.state?.active }, 'sm')}</button>
      </header>
      ${socialTabs()}
      ${so.error ? `<div class="so-error" role="alert">${esc(so.error)}</div>` : ''}
      ${so.notice ? `<div class="so-toast" role="status">${esc(so.notice)}</div>` : ''}
      ${body}
    </section>${soOverlays()}`;
  }

  const soSpinner = () => '<div class="center-note"><span class="spinner"></span></div>';

  function chatRow(c, { request = false } = {}) {
    const p = c.with;
    const last = c.last ? `${c.last.mine ? SO_UZ.you : ''}${esc(c.last.text)}` : '';
    return `<div class="so-row ${c.unread ? 'is-unread' : ''}">
      <button class="so-row-main" data-so="dm" data-id="${esc(p.id)}">
        ${soAvatar(p, 'md')}
        <span class="so-row-text">
          <span class="so-row-top"><strong>${nameMarkup(p)}</strong>${soLevel(p.level)}<time>${esc(soAgo(c.lastAt))}</time></span>
          <span class="so-row-sub">${c.waiting ? `<em>${SO_UZ.sent}</em> · ` : ''}${last}</span>
        </span>
        ${c.unread && !request ? `<span class="so-pill">${c.unread}</span>` : ''}
      </button>
      ${request ? `<div class="so-row-acts">
        <button class="btn btn-sm" data-so="chat-accept" data-id="${esc(p.id)}">${SO_UZ.accept}</button>
        <button class="btn btn-ghost btn-sm" data-so="chat-decline" data-id="${esc(p.id)}">${SO_UZ.decline}</button>
        <button class="so-icon-btn" data-so="block" data-id="${esc(p.id)}" data-name="${esc(p.name)}" title="${SO_UZ.block}" aria-label="${SO_UZ.block}">⛔</button>
      </div>` : ''}
    </div>`;
  }

  function chatsView() {
    const club = examHubOn() ? `<button class="fun-box fun-box-row is-teal" data-fun="club-chat">
        <span class="fun-ic">${icon('users')}</span>
        <span class="fun-text"><strong>${FUN_UZ.clubChat}</strong><span>${FUN_UZ.clubChatSub}</span></span>
        <span class="fun-go">${icon('chevron')}</span>
      </button>` : '';
    if (!so.chats) return club + soSpinner();
    const req = so.requests.length ? `<details class="so-card so-requests" ${so.requestsOpen !== false ? 'open' : ''}>
        <summary><span>${SO_UZ.requestsTitle(so.requests.length)}</span><small>${SO_UZ.requestsSub}</small></summary>
        ${so.requests.map(c => chatRow(c, { request: true })).join('')}
      </details>` : '';
    const list = so.chats.length
      ? `<div class="so-card so-list">${so.chats.map(c => chatRow(c)).join('')}</div>`
      : `<div class="so-empty"><div class="so-empty-art">💬</div><h3>${SO_UZ.noChats}</h3><p>${SO_UZ.noChatsSub}</p>
          <button class="btn" data-so="tab" data-tab="people">${SO_UZ.findPeople}</button></div>`;
    return `${club}${req}${list}`;
  }

  function relationButton(p, { big = false } = {}) {
    const cls = big ? 'btn' : 'btn btn-sm';
    if (p.relation === 'friends') return `<button class="${cls} btn-ghost so-is-friend" data-so="menu" data-menu="friend-${esc(p.id)}">✓ ${SO_UZ.friends}</button>`;
    if (p.relation === 'sent') return `<button class="${cls} btn-ghost" data-so="friend" data-act="remove" data-id="${esc(p.id)}" title="${SO_UZ.cancelRequest}">${SO_UZ.sent}</button>`;
    if (p.relation === 'incoming') return `<button class="${cls}" data-so="friend" data-act="accept" data-id="${esc(p.id)}">${SO_UZ.accept}</button>`;
    return `<button class="${cls} so-add" data-so="friend" data-act="add" data-id="${esc(p.id)}">＋ ${big ? SO_UZ.add : SO_UZ.addShort}</button>`;
  }

  function personCard(p) {
    return `<div class="so-person">
      <button class="so-person-main" data-so="person" data-id="${esc(p.id)}">
        ${soAvatar(p, 'lg')}
        <strong>${nameMarkup(p)}</strong>
        <span class="so-person-meta">${soLevel(p.level)}${p.online ? `<span class="so-online">● ${SO_UZ.online}</span>` : ''}</span>
      </button>
      <div class="so-person-acts">${relationButton(p)}
        <button class="so-icon-btn" data-so="dm" data-id="${esc(p.id)}" title="${SO_UZ.message}" aria-label="${SO_UZ.message}">${icon('message')}</button></div>
    </div>`;
  }

  function peopleView() {
    const reqs = so.friendReq?.incoming || [];
    const reqBlock = reqs.length ? `<div class="so-card"><h3 class="so-h3">${SO_UZ.friendReqTitle(reqs.length)}</h3>
      ${reqs.map(p => `<div class="so-row"><button class="so-row-main" data-so="person" data-id="${esc(p.id)}">${soAvatar(p, 'md')}
        <span class="so-row-text"><span class="so-row-top"><strong>${nameMarkup(p)}</strong>${soLevel(p.level)}</span></span></button>
        <div class="so-row-acts"><button class="btn btn-sm" data-so="friend" data-act="accept" data-id="${esc(p.id)}">${SO_UZ.accept}</button>
        <button class="btn btn-ghost btn-sm" data-so="friend" data-act="remove" data-id="${esc(p.id)}">${SO_UZ.decline}</button></div></div>`).join('')}</div>` : '';
    const friendsRow = so.friends?.length ? `<div class="so-friends-row"><h3 class="so-h3">${SO_UZ.myFriends} · ${so.friends.length}</h3>
      <div class="so-hscroll">${so.friends.map(p => `<button class="so-mini" data-so="person" data-id="${esc(p.id)}">${soAvatar(p, 'md')}<span>${esc(p.name.split(' ')[0])}</span></button>`).join('')}</div></div>` : '';
    const list = !so.people ? soSpinner()
      : so.people.length ? `<div class="so-grid">${so.people.map(personCard).join('')}</div>`
        : `<p class="so-muted-center">${SO_UZ.noPeople}</p>`;
    return `<label class="so-search">${icon('search')}<input id="so-q" type="search" data-keep placeholder="${esc(SO_UZ.search)}" value="${esc(so.q)}" autocomplete="off"></label>
      ${reqBlock}${so.q ? '' : friendsRow}
      <h3 class="so-h3">${SO_UZ.everyone}</h3>${list}`;
  }

  function storiesBar() {
    const groups = so.stories || [];
    const mine = groups.find(g => g.mine);
    const me = { id: state.user?.id || state.user?._id || 'me', name: pr.state?.name || state.user?.firstName || '', avatar: pr.state?.avatar, premium: pr.state?.active };
    const first = `<div class="so-story-me">
      <button class="so-story" data-so="${mine ? 'story-open' : 'compose'}" data-kind="story" data-gi="${mine ? groups.indexOf(mine) : ''}">
        ${soAvatar(me, 'lg', { ring: Boolean(mine) })}<span>${mine ? SO_UZ.yourStory : SO_UZ.addStory}</span></button>
      <button class="so-story-plus" data-so="compose" data-kind="story" aria-label="${SO_UZ.newStory}">＋</button></div>`;
    const others = groups.filter(g => !g.mine).map(g => `<button class="so-story ${groupSeen(g) ? 'is-seen' : ''}" data-so="story-open" data-gi="${groups.indexOf(g)}">
      ${soAvatar(g.user, 'lg', { ring: true })}<span>${esc(g.user.name.split(' ')[0])}</span></button>`).join('');
    return `<div class="so-stories so-hscroll">${first}${others}</div>`;
  }

  function postCard(p) {
    const u = p.user || {};
    return `<article class="so-post">
      <header><button class="so-post-who" data-so="person" data-id="${esc(u.id)}">${soAvatar(u, 'sm')}
        <span><strong>${nameMarkup(u)}</strong>${soLevel(u.level)}<time>${esc(soAgo(p.at, true))}</time></span></button>
        <button class="so-icon-btn" data-so="menu" data-menu="post-${esc(p.id)}" aria-label="…">⋯</button>
        ${so.menu === `post-${p.id}` ? `<div class="so-pop">${p.mine
          ? `<button data-so="post-delete" data-id="${esc(p.id)}">🗑 ${SO_UZ.deletePost}</button>`
          : `<button data-so="report" data-kind="post" data-id="${esc(p.id)}">🚩 ${SO_UZ.report}</button>`}</div>` : ''}
      </header>
      ${p.photo ? `<button class="so-post-photo" data-so="zoom" data-src="${esc(p.photo)}"><img data-authsrc="${esc(p.photo)}" data-quiet alt="" loading="lazy"></button>` : ''}
      ${p.text ? `<p class="so-post-text ${p.photo ? '' : 'is-big'}">${esc(p.text)}</p>` : ''}
      <footer><button class="so-like ${p.liked ? 'is-on' : ''}" data-so="like" data-id="${esc(p.id)}" aria-pressed="${p.liked}">
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 21s-7.5-4.6-9.6-9.2C.9 8.4 3 4.5 6.8 4.5c2.1 0 3.6 1.1 5.2 3 1.6-1.9 3.1-3 5.2-3 3.8 0 5.9 3.9 4.4 7.3C19.5 16.4 12 21 12 21z"/></svg>
        <span>${p.likes ? SO_UZ.likes(p.likes) : ''}</span></button>
        <button class="so-like so-cbtn" data-so="comment-focus" data-id="${esc(p.id)}" aria-label="${SO_UZ.comment}">${icon('message')}<span>${p.comments ? p.comments : ''}</span></button></footer>
      ${commentsBlock(p)}
    </article>`;
  }

  function commentRow(c, postId) {
    const menuKey = `c-${c.id}`;
    return `<div class="so-cmt">
      <button class="so-cmt-av" data-so="person" data-id="${esc(c.user.id)}" aria-label="${esc(c.user.name)}">${soAvatar(c.user, 'sm')}</button>
      <div class="so-cmt-body">
        <div class="so-cmt-bubble"><button class="so-cmt-name" data-so="person" data-id="${esc(c.user.id)}">${nameMarkup(c.user)}</button>
          <span class="so-cmt-text">${esc(c.text)}</span></div>
        <div class="so-cmt-meta"><time>${esc(soAgo(c.at))}</time>
          ${c.canDelete ? `<button data-so="comment-delete" data-id="${esc(c.id)}" data-post="${esc(postId)}">${SO_UZ.deleteComment}</button>` : ''}
          ${c.mine ? '' : `<button data-so="report" data-kind="comment" data-id="${esc(c.id)}">${SO_UZ.report}</button>`}</div>
      </div>
    </div>`;
  }

  /** Under a post: the latest comments (or all of them once opened) and a box to write one. */
  function commentsBlock(p) {
    if (p.kind !== 'post') return '';
    const open = so.cm[p.id];
    const list = open?.list || p.latestComments || [];
    const more = !open?.list && (p.comments || 0) > list.length;
    return `<div class="so-cmts">
      ${more ? `<button class="so-cmt-more" data-so="comments-open" data-id="${esc(p.id)}">${open?.loading ? '…' : SO_UZ.allComments(p.comments)}</button>` : ''}
      ${list.map(c => commentRow(c, p.id)).join('')}
      ${open?.list && open.list.length > 2 ? `<button class="so-cmt-more" data-so="comments-close" data-id="${esc(p.id)}">${SO_UZ.hideComments}</button>` : ''}
      <form class="so-cform" data-post="${esc(p.id)}" autocomplete="off">
        <input id="so-c-${esc(p.id)}" data-keep maxlength="300" placeholder="${esc(SO_UZ.commentPh)}" aria-label="${SO_UZ.comment}" enterkeyhint="send">
        ${emojiButton(`so-c-${p.id}`, 'emo-small')}
        <button type="submit" class="so-cform-send" aria-label="${SO_UZ.send}">${SEND}</button>
      </form>
    </div>`;
  }

  /** Every copy of a post on screen (the feed and a profile can both hold it). */
  const postsById = id => [...(so.feed || []), ...(so.profile?.posts || [])].filter(p => p.id === id);

  async function openComments(id) {
    so.cm[id] = { loading: true };
    render();
    try {
      const d = await api(`/social/posts/${encodeURIComponent(id)}/comments`);
      so.cm[id] = { list: d.comments };
      postsById(id).forEach(p => { p.comments = d.comments.length; });
    } catch (error) { delete so.cm[id]; so.error = error.message; }
    render();
  }

  async function sendComment(form) {
    const id = form.dataset.post;
    const input = form.querySelector('input');
    const text = input?.value.trim();
    if (!text || so.busy) return;
    so.busy = true;
    try {
      const d = await api(`/social/posts/${encodeURIComponent(id)}/comments`, { method: 'POST', body: { text } });
      input.value = '';
      postsById(id).forEach(p => {
        p.comments = (p.comments || 0) + 1;
        p.latestComments = [...(p.latestComments || []), d.comment].slice(-2);
      });
      if (so.cm[id]?.list) so.cm[id].list.push(d.comment);
      so.error = '';
    } catch (error) { so.error = error.message; }
    so.busy = false;
    render();
    document.getElementById(`so-c-${id}`)?.focus({ preventScroll: true });
  }

  async function deleteComment(id, postId) {
    try {
      await api(`/social/comments/${encodeURIComponent(id)}`, { method: 'DELETE' });
      postsById(postId).forEach(p => {
        p.comments = Math.max(0, (p.comments || 1) - 1);
        p.latestComments = (p.latestComments || []).filter(c => c.id !== id);
      });
      if (so.cm[postId]?.list) so.cm[postId].list = so.cm[postId].list.filter(c => c.id !== id);
    } catch (error) { so.error = error.message; }
    render();
  }

  function feedView() {
    if (!so.feed) return soSpinner();
    const composeCard = `<button class="so-card so-compose-card" data-so="compose" data-kind="post">
      ${soAvatar({ id: state.user?.id || state.user?._id || 'me', name: pr.state?.name || state.user?.firstName || '', avatar: pr.state?.avatar }, 'sm')}
      <span>${SO_UZ.whatsNew}</span><span class="so-compose-ic">${icon('image')}</span></button>`;
    const posts = so.feed.length ? so.feed.map(postCard).join('')
      : `<div class="so-empty"><div class="so-empty-art">📸</div><h3>${SO_UZ.feedEmpty}</h3><p>${SO_UZ.feedEmptySub}</p>
          <button class="btn btn-ghost" data-so="tab" data-tab="people">${SO_UZ.findPeople}</button></div>`;
    return `${storiesBar()}${composeCard}<div class="so-feed">${posts}</div>
      ${so.feedMore ? `<button class="btn btn-ghost btn-block" data-so="more-feed">${SO_UZ.loadOlder}</button>` : ''}`;
  }

  function personScreen() {
    const p = so.profile;
    const back = `<button class="crumb" data-so="back-social">${icon('left')} ${SO_UZ.title}</button>`;
    if (!p) return `${back}${soSpinner()}`;
    if (p.missing) return `${back}<div class="so-empty"><h3>${SO_UZ.noPeople}</h3></div>`;
    const hasStories = p.open && p.stories?.length;
    const actions = p.self
      ? `<button class="btn btn-ghost" data-so="edit">${icon('pen')} ${SO_UZ.editProfile}</button>`
      : `${relationButton(p, { big: true })}<button class="btn" data-so="dm" data-id="${esc(p.id)}">${icon('message')} ${SO_UZ.message}</button>
         <button class="so-icon-btn is-big" data-so="menu" data-menu="person" aria-label="…">⋯</button>
         ${so.menu === 'person' ? `<div class="so-pop is-right">
            ${p.relation === 'friends' ? `<button data-so="friend" data-act="remove" data-id="${esc(p.id)}">${SO_UZ.removeFriend}</button>` : ''}
            <button data-so="report" data-kind="user" data-id="${esc(p.id)}">🚩 ${SO_UZ.report}</button>
            <button class="is-danger" data-so="block" data-id="${esc(p.id)}" data-name="${esc(p.name)}">⛔ ${SO_UZ.block}</button></div>` : ''}`;
    const friendMenu = so.menu === `friend-${p.id}` ? `<div class="so-pop"><button data-so="friend" data-act="remove" data-id="${esc(p.id)}">${SO_UZ.removeFriend}</button></div>` : '';
    const head = `<section class="so-card so-profile" style="--h:${soHue(p.id)}">
      <div class="so-profile-cover"></div>
      <button class="so-profile-av" ${hasStories ? 'data-so="profile-stories"' : 'disabled'}>${soAvatar(p, 'xl', { ring: Boolean(hasStories) })}</button>
      <h2>${nameMarkup(p)}</h2>
      <div class="so-profile-meta">${soLevel(p.level)}${soStatusLine(p)}</div>
      ${p.open && p.bio ? `<p class="so-bio">${esc(p.bio)}</p>` : ''}
      ${p.open ? `<div class="so-stats"><span><b>${p.friendCount ?? 0}</b> ${SO_UZ.friendsCount}</span><span><b>${p.posts?.length ?? 0}</b> ${SO_UZ.postsCount}</span></div>` : ''}
      <div class="so-profile-acts">${actions}${friendMenu}</div>
    </section>`;
    if (!p.open) {
      return `${back}${head}<div class="so-card so-locked"><div class="so-lock">${icon('lock')}</div><h3>${SO_UZ.locked}</h3><p>${SO_UZ.lockedSub}</p></div>${soOverlays()}`;
    }
    const posts = p.posts?.length ? `<div class="so-feed">${p.posts.map(x => postCard({ ...x, user: x.user || p })).join('')}</div>`
      : `<p class="so-muted-center">${SO_UZ.noPosts}</p>`;
    return `${back}${so.error ? `<div class="so-error">${esc(so.error)}</div>` : ''}${so.notice ? `<div class="so-toast">${esc(so.notice)}</div>` : ''}
      ${head}<h3 class="so-h3">${SO_UZ.posts}</h3>${posts}${soOverlays()}`;
  }

  function dmDay(at) {
    const d = new Date(at); const t = new Date();
    if (d.toDateString() === t.toDateString()) return SO_UZ.today;
    const y = new Date(t); y.setDate(t.getDate() - 1);
    if (d.toDateString() === y.toDateString()) return SO_UZ.yesterday;
    return d.toLocaleDateString('uz-UZ', { day: 'numeric', month: 'long' });
  }

  function dmBubble(m, prev) {
    const cont = prev && prev.from === m.from && (new Date(m.at) - new Date(prev.at)) < 3 * 60e3;
    const body = m.removed ? `<em class="so-removed">${SO_UZ.removed}</em>`
      : m.kind === 'photo' ? `<button class="so-dm-photo" data-so="zoom" data-src="${esc(m.photo)}"><img data-authsrc="${esc(m.photo)}" data-quiet alt=""></button>${m.text ? `<span class="so-dm-text">${esc(m.text)}</span>` : ''}`
        : m.kind === 'voice' ? voiceMarkup({ id: m.id, audio: m.audio, seconds: m.seconds })
          : `<span class="so-dm-text">${esc(m.text)}</span>`;
    const time = new Date(m.at).toLocaleTimeString('uz-UZ', { hour: '2-digit', minute: '2-digit', hour12: false });
    const menu = !m.mine && !m.removed && so.msgMenu === m.id
      ? `<div class="so-pop is-msg"><button data-so="report" data-kind="message" data-id="${esc(m.id)}">🚩 ${SO_UZ.report}</button></div>` : '';
    return `<div class="so-msg ${m.mine ? 'is-mine' : 'is-theirs'} ${cont ? 'is-cont' : ''} is-${m.kind}">
      <div class="so-bubble" ${!m.mine && !m.removed ? `data-so="msg-menu" data-id="${esc(m.id)}"` : ''}>${body}
        <span class="so-meta">${esc(time)}${m.mine ? ` <span class="so-tick ${m.read ? 'is-read' : ''}">${m.read ? SO_UZ.seen : SO_UZ.delivered}</span>` : ''}</span></div>${menu}
    </div>`;
  }

  function dmComposer(t) {
    const chat = t.chat;
    const name = esc(t.with?.name || '');
    if (t.blocked) {
      return `<div class="so-dm-note"><p>${SO_UZ.cantWrite}</p><button class="btn btn-ghost btn-sm" data-so="unblock" data-id="${esc(t.with.id)}">${SO_UZ.unblock}</button></div>`;
    }
    if (chat?.incoming) {
      return `<div class="so-dm-note is-request"><p>${SO_UZ.incomingNote(name)}</p><div class="so-row-acts">
        <button class="btn" data-so="chat-accept" data-id="${esc(t.with.id)}">${SO_UZ.accept}</button>
        <button class="btn btn-ghost" data-so="chat-decline" data-id="${esc(t.with.id)}">${SO_UZ.decline}</button>
        <button class="btn btn-ghost" data-so="block" data-id="${esc(t.with.id)}" data-name="${name}">⛔ ${SO_UZ.block}</button></div></div>`;
    }
    if (chat?.waiting) return `<div class="so-dm-note"><p>⏳ ${SO_UZ.waiting}</p></div>`;
    const textOnly = !chat && t.with?.relation !== 'friends';
    if (dmRec.rec || (so.busy && dmRec.start)) {
      return `<div class="so-compose is-recording">
        <button type="button" class="so-round is-cancel" data-so="rec-cancel" aria-label="${SO_UZ.cancel}">${CLOSE_X}</button>
        <div class="so-recbar"><span class="so-recdot"></span><span id="so-rec-time">${mmss(dmRecSeconds())}</span><span>${SO_UZ.recording}</span><small>${pr.state?.active ? SO_UZ.voiceLimitPremium : SO_UZ.voiceLimit}</small></div>
        <button type="button" class="so-round is-send" data-so="rec-send" aria-label="${SO_UZ.send}">${SEND}</button></div>`;
    }
    return `${textOnly ? `<p class="so-first-note">✉️ ${SO_UZ.firstNote}</p>` : ''}
      ${so.photo ? `<div class="so-preview"><img src="${so.photo}" alt=""><button type="button" data-so="unphoto" aria-label="${SO_UZ.cancel}">×</button></div>` : ''}
      <form class="so-compose" id="so-compose" autocomplete="off">
        ${textOnly ? '' : `<label class="so-round is-ghost" title="${SO_UZ.choosePhoto}" aria-label="${SO_UZ.choosePhoto}">${icon('image')}<input type="file" id="so-dm-file" accept="image/*" hidden></label>`}
        ${emojiButton('so-draft', 'so-round is-ghost')}
        <textarea id="so-draft" data-keep rows="1" maxlength="500" placeholder="${esc(SO_UZ.placeholder)}" enterkeyhint="send">${esc(so.draft)}</textarea>
        ${!textOnly && !so.draft.trim() && !so.photo
          ? `<button type="button" class="so-round is-mic" data-so="rec-start" aria-label="${SO_UZ.voice}">${icon('mic')}</button>`
          : `<button type="submit" class="so-round is-send" ${so.busy ? 'disabled' : ''} aria-label="${SO_UZ.send}">${so.busy ? '<span class="spinner"></span>' : SEND}</button>`}
      </form>`;
  }

  function dmScreen() {
    const t = so.thread;
    if (!t) return `<section class="so-dm">${soSpinner()}</section>`;
    if (t.missing) return `<section class="so-dm"><button class="crumb" data-so="back-chats">${icon('left')} ${SO_UZ.tabs.chats}</button><div class="so-error">${esc(so.error)}</div></section>`;
    const p = t.with;
    let lastDay = '';
    const msgs = t.messages.map((m, i) => {
      const day = dmDay(m.at);
      const sep = day !== lastDay ? `<div class="so-daysep"><span>${esc(day)}</span></div>` : '';
      lastDay = day;
      return sep + dmBubble(m, i && t.messages[i - 1].at && dmDay(t.messages[i - 1].at) === day ? t.messages[i - 1] : null);
    }).join('');
    const menu = so.menu === 'dm' ? `<div class="so-pop is-right">
      <button data-so="person" data-id="${esc(p.id)}">${icon('user')} ${SO_UZ.profile}</button>
      ${t.chat ? `<button data-so="clear" data-id="${esc(p.id)}">🗑 ${SO_UZ.clearChat}</button>` : ''}
      <button data-so="report" data-kind="user" data-id="${esc(p.id)}">🚩 ${SO_UZ.report}</button>
      ${t.blocked ? `<button data-so="unblock" data-id="${esc(p.id)}">${SO_UZ.unblock}</button>`
        : `<button class="is-danger" data-so="block" data-id="${esc(p.id)}" data-name="${esc(p.name)}">⛔ ${SO_UZ.block}</button>`}</div>` : '';
    return `<section class="so-dm" style="--h:${soHue(p.id)}">
      <header class="so-dm-head">
        <button class="so-round is-ghost" data-so="back-chats" aria-label="Orqaga">${icon('left')}</button>
        <button class="so-dm-who" data-so="person" data-id="${esc(p.id)}">${soAvatar(p, 'sm')}
          <span><strong>${nameMarkup(p)}</strong><small>${soLevel(p.level)} ${soStatusLine(p)}</small></span></button>
        <button class="so-round is-ghost" data-so="menu" data-menu="dm" aria-label="…">⋯</button>${menu}
      </header>
      <div class="so-msgs" id="so-msgs" aria-live="polite">
        ${t.more ? `<button class="so-older" data-so="older">${SO_UZ.loadOlder}</button>` : ''}
        ${msgs || `<div class="so-dm-hello">${soAvatar(p, 'xl')}<strong>${esc(p.name)}</strong><span>Say hello in English 👋</span></div>`}
      </div>
      ${so.error ? `<div class="so-error is-dm" role="alert">${esc(so.error)}</div>` : ''}
      ${so.notice ? `<div class="so-toast">${esc(so.notice)}</div>` : ''}
      <footer class="so-dm-foot">${dmComposer(t)}</footer>
    </section>${soOverlays()}`;
  }

  function soOverlays() {
    let out = '';
    if (so.zoom) out += `<div class="so-zoom" data-so="unzoom"><img data-authsrc="${esc(so.zoom)}" data-quiet alt=""></div>`;
    if (so.confirm) {
      out += `<div class="so-sheet-wrap" data-so="confirm-no"><div class="so-sheet is-small" data-stop><p>${esc(so.confirm.text)}</p>
        <div class="so-sheet-acts"><button class="btn btn-ghost" data-so="confirm-no">${SO_UZ.cancel}</button>
        <button class="btn ${so.confirm.danger ? 'btn-danger' : ''}" data-so="confirm-yes">${esc(so.confirm.yes || SO_UZ.yes)}</button></div></div></div>`;
    }
    if (so.compose) {
      const c = so.compose;
      out += `<div class="so-sheet-wrap" data-so="compose-close"><form class="so-sheet" id="so-compose-form" data-stop>
        <header><h3>${c.kind === 'story' ? SO_UZ.newStory : SO_UZ.newPost}</h3><button type="button" class="so-round is-ghost" data-so="compose-close" aria-label="${SO_UZ.cancel}">${CLOSE_X}</button></header>
        <div class="so-seg is-small">
          <button type="button" class="so-seg-btn ${c.kind === 'post' ? 'is-on' : ''}" data-so="compose-kind" data-kind="post">${SO_UZ.kindPost}</button>
          <button type="button" class="so-seg-btn ${c.kind === 'story' ? 'is-on' : ''}" data-so="compose-kind" data-kind="story">${SO_UZ.kindStory}</button></div>
        ${c.photo ? `<div class="so-compose-photo ${c.kind === 'story' ? 'is-story' : ''}"><img src="${c.photo}" alt=""><button type="button" data-so="compose-unphoto" aria-label="${SO_UZ.cancel}">×</button></div>`
          : `<label class="so-drop">${icon('image')}<span>${SO_UZ.choosePhoto}</span><input type="file" id="so-post-file" accept="image/*" hidden></label>`}
        <div class="emo-field"><textarea id="so-caption" rows="3" maxlength="500" placeholder="${esc(SO_UZ.caption)}">${esc(c.text || '')}</textarea>${emojiButton('so-caption', 'emo-corner')}</div>
        <p class="so-hint">🔒 ${SO_UZ.privacy}${c.kind === 'story' ? ` · ${SO_UZ.story24}` : ''}</p>
        ${so.error ? `<div class="so-error">${esc(so.error)}</div>` : ''}
        <button class="btn btn-block" type="submit" ${so.busy || (c.kind === 'story' && !c.photo) ? 'disabled' : ''}>${so.busy ? SO_UZ.sending : SO_UZ.share}</button>
      </form></div>`;
    }
    if (so.edit) {
      const e = so.edit;
      out += `<div class="so-sheet-wrap" data-so="edit-close"><form class="so-sheet" id="so-edit-form" data-stop>
        <header><h3>${SO_UZ.editProfile}</h3><button type="button" class="so-round is-ghost" data-so="edit-close" aria-label="${SO_UZ.cancel}">${CLOSE_X}</button></header>
        <label class="field"><span>${SO_UZ.bio}</span><textarea id="so-bio" rows="3" maxlength="160" placeholder="${esc(SO_UZ.bioPh)}">${esc(e.bio || '')}</textarea></label>
        <label class="field"><span>${SO_UZ.myLevel}</span><select id="so-level"><option value="">—</option>${SO_LEVELS.map(l => `<option ${e.level === l ? 'selected' : ''}>${l}</option>`).join('')}</select></label>
        ${so.error ? `<div class="so-error">${esc(so.error)}</div>` : ''}
        <button class="btn btn-block" type="submit" ${so.busy ? 'disabled' : ''}>${SO_UZ.save}</button>
        ${e.blocked?.length ? `<h4 class="so-h3">${SO_UZ.blockedList}</h4>${e.blocked.map(b => `<div class="so-row"><span class="so-row-main">${soAvatar(b, 'sm')}<span class="so-row-text"><strong>${esc(b.name)}</strong></span></span>
          <button type="button" class="btn btn-ghost btn-sm" data-so="unblock" data-id="${esc(b.id)}">${SO_UZ.unblock}</button></div>`).join('')}` : ''}
      </form></div>`;
    }
    if (so.viewer) {
      const v = so.viewer;
      const g = v.groups[v.gi];
      const item = g?.items[v.ii];
      if (item) {
        out += `<div class="so-viewer" role="dialog" aria-label="${esc(g.user.name)}">
          <div class="so-viewer-bars">${g.items.map((x, i) => `<i class="${i < v.ii ? 'is-done' : i === v.ii ? 'is-now' : ''}"></i>`).join('')}</div>
          <header>${soAvatar(g.user, 'sm')}<strong>${esc(g.user.name)}</strong><time>${esc(soAgo(item.at, true))}</time>
            ${item.mine ? `<button class="so-round is-ghost is-light" data-so="post-delete" data-id="${esc(item.id)}" aria-label="${SO_UZ.deletePost}">🗑</button>`
              : `<button class="so-round is-ghost is-light" data-so="report" data-kind="post" data-id="${esc(item.id)}" aria-label="${SO_UZ.report}">🚩</button>`}
            <button class="so-round is-ghost is-light" data-so="viewer-close" aria-label="${SO_UZ.cancel}">${CLOSE_X}</button></header>
          <img data-authsrc="${esc(item.photo)}" data-quiet alt="">
          ${item.text ? `<p class="so-viewer-text">${esc(item.text)}</p>` : ''}
          <button class="so-viewer-prev" data-so="story-step" data-dir="-1" aria-label="Oldingi"></button>
          <button class="so-viewer-next" data-so="story-step" data-dir="1" aria-label="Keyingi"></button>
        </div>`;
      }
    }
    return out;
  }

  // ------------------------------------------------------------- events
  //
  // One listener for the whole page, installed once: the screens are redrawn
  // all the time, so every control carries data-so="<action>".

  function soAction(action, el, event) {
    const id = el.dataset.id;
    switch (action) {
      case 'tab': so.tab = el.dataset.tab; so.menu = null; so.error = ''; if (state.screen !== 'social') return openSocial(so.tab); render(); return loadSocialTab(so.tab);
      case 'me': return openPerson('me');
      case 'person': if (state.screen === 'dm') cancelDmVoice(); return openPerson(id);
      case 'dm': return openDm(id);
      case 'back-social': so.profile = null; return openSocial(so.tab);
      case 'back-chats': cancelDmVoice(); so.thread = null; so.withId = null; return openSocial(state.screen === 'dm' ? 'chats' : so.tab);
      case 'friend': return friendAct(id, el.dataset.act);
      case 'block': return blockPerson(id, el.dataset.name || '');
      case 'unblock': return unblockPerson(id);
      case 'report': return reportThing(el.dataset.kind, id);
      case 'menu': so.menu = so.menu === el.dataset.menu ? null : el.dataset.menu; return render();
      case 'msg-menu': so.msgMenu = so.msgMenu === id ? null : id; return renderDm(false);
      case 'chat-accept': return soDo(() => api(`/social/chats/${id}/accept`, { method: 'POST' }), async () => { loadSocialUnread(); if (state.screen === 'dm') await loadThread(id); else await loadChats(); });
      case 'chat-decline': return soDo(() => api(`/social/chats/${id}/decline`, { method: 'POST' }), async () => { loadSocialUnread(); if (state.screen === 'dm') return openSocial('chats'); await loadChats(); });
      case 'clear':
        so.confirm = { text: SO_UZ.clearAsk, yes: SO_UZ.clearChat, danger: true, run: () => soDo(() => api(`/social/chats/${id}`, { method: 'DELETE' }), () => openSocial('chats')) };
        so.menu = null; return render();
      case 'confirm-yes': { const c = so.confirm; so.confirm = null; return c?.run(); }
      case 'confirm-no': if (event.target.closest('[data-stop]') && action !== 'confirm-no') return; so.confirm = null; return render();
      case 'older': return loadOlder();
      case 'unphoto': so.photo = ''; return renderDm(false);
      case 'rec-start': return startDmVoice();
      case 'rec-cancel': return finishDmVoice(false);
      case 'rec-send': return finishDmVoice(true);
      case 'zoom': so.zoom = el.dataset.src; return render();
      case 'unzoom': so.zoom = null; return render();
      case 'like': return likePost(id);
      case 'comment-focus': { const f = document.getElementById(`so-c-${id}`); f?.focus(); f?.scrollIntoView({ block: 'center', behavior: 'smooth' }); return; }
      case 'comments-open': return openComments(id);
      case 'comments-close': delete so.cm[id]; return render();
      case 'comment-delete': return deleteComment(id, el.dataset.post);
      case 'post-delete': return deletePost(id);
      case 'more-feed': return loadMoreFeed();
      case 'compose': so.compose = { kind: el.dataset.kind === 'story' ? 'story' : 'post', text: '', photo: '' }; so.error = ''; return render();
      case 'compose-kind': so.compose.text = document.getElementById('so-caption')?.value || ''; so.compose.kind = el.dataset.kind; return render();
      case 'compose-unphoto': so.compose.text = document.getElementById('so-caption')?.value || ''; so.compose.photo = ''; return render();
      case 'compose-close': so.compose = null; so.error = ''; return render();
      case 'edit':
        so.edit = { bio: so.profile?.bio || '', level: so.profile?.level || '' };
        render();
        api('/social/blocked').then(b => { if (so.edit) { so.edit.blocked = b.blocked; render(); } }).catch(() => {});
        return;
      case 'edit-close': so.edit = null; so.error = ''; return render();
      case 'story-open': return openStories(so.stories || [], Number(el.dataset.gi) || 0);
      case 'profile-stories': return openStories([{ user: so.profile, mine: so.profile.self, items: so.profile.stories }], 0);
      case 'story-step': return stepStory(Number(el.dataset.dir) || 1);
      case 'viewer-close': clearTimeout(storyTimer); so.viewer = null; return render();
      default:
    }
  }

  root.addEventListener('click', event => {
    const el = event.target.closest('[data-so]');
    if (!el || !root.contains(el)) {
      // a tap anywhere else closes an open "⋯" menu
      if ((so.menu || so.msgMenu) && !event.target.closest('.so-pop')) { so.menu = null; so.msgMenu = null; if (['social', 'person', 'dm'].includes(state.screen)) render(); }
      return;
    }
    // A tap inside a sheet must not count as a tap on the dark backdrop behind it.
    const sheet = event.target.closest('[data-stop]');
    if (sheet && !sheet.contains(el)) return;
    if (sheet && el.contains(sheet)) return;
    event.preventDefault();
    soAction(el.dataset.so, el, event);
  });

  root.addEventListener('submit', event => {
    if (event.target.id === 'so-compose') { event.preventDefault(); sendDm(); }
    if (event.target.id === 'so-compose-form') { event.preventDefault(); sharePost(); }
    if (event.target.id === 'so-edit-form') { event.preventDefault(); saveProfile(); }
    if (event.target.classList?.contains('so-cform')) { event.preventDefault(); sendComment(event.target); }
  });

  root.addEventListener('input', event => {
    const t = event.target;
    if (t.id === 'so-draft') {
      const had = Boolean(so.draft.trim());
      so.draft = t.value;
      t.style.height = 'auto'; t.style.height = `${Math.min(t.scrollHeight, 140)}px`;
      if (had !== Boolean(so.draft.trim())) renderDm(false);   // mic ⇄ send
    }
    if (t.id === 'so-q') {
      so.q = t.value;
      clearTimeout(so.searchTimer);
      so.searchTimer = setTimeout(() => loadPeople(), 350);
    }
  });

  root.addEventListener('keydown', event => {
    if (event.target.id === 'so-draft' && event.key === 'Enter' && !event.shiftKey && !event.isComposing && window.matchMedia('(pointer: fine)').matches) {
      event.preventDefault(); sendDm();
    }
    if (event.key === 'Escape' && (so.viewer || so.zoom || so.compose || so.confirm || so.edit)) {
      clearTimeout(storyTimer);
      Object.assign(so, { viewer: null, zoom: null, compose: null, confirm: null, edit: null });
      render();
    }
  });

  root.addEventListener('change', async event => {
    const t = event.target;
    if (t.id !== 'so-dm-file' && t.id !== 'so-post-file') return;
    const file = t.files?.[0];
    if (!file) return;
    try {
      const shot = await shrinkShot(file);
      if (t.id === 'so-dm-file') { so.photo = shot; so.error = ''; renderDm(true); }
      else { so.compose.text = document.getElementById('so-caption')?.value || ''; so.compose.photo = shot; so.error = ''; render(); }
    } catch { so.error = SO_UZ.bigImage; render(); }
  });

  // Phones: when the keyboard opens, the visible part of the page shrinks.
  // The chat follows it, so the writing bar sits right above the keyboard.
  function fitChatToScreen() {
    const r = document.getElementById('root');
    if (!r) return;
    const vv = window.visualViewport;
    if (state.screen === 'dm' && vv) { r.style.height = `${Math.round(vv.height)}px`; window.scrollTo(0, 0); }
    else r.style.height = '';
  }
  window.visualViewport?.addEventListener('resize', fitChatToScreen);

  /** After each draw: voice players in a private chat. */
  function wireSocial() {
    fitChatToScreen();
    if (!['dm', 'social', 'person'].includes(state.screen)) {
      if (dmRec.rec) cancelDmVoice();
      if (so.viewer) { clearTimeout(storyTimer); so.viewer = null; }
      return;
    }
    root.querySelectorAll('.so-page [data-vp], .so-dm [data-vp]').forEach(el => el.addEventListener('click', () => toggleVoice(el)));
    paintVoice();
    // Photos arrive after the chat is drawn; if it was at the newest message, stay there.
    const box = document.getElementById('so-msgs');
    if (box) {
      box.querySelectorAll('img').forEach(img => img.addEventListener('load', () => {
        if (Date.now() < (so.stickUntil || 0)) box.scrollTop = box.scrollHeight;
      }, { once: true }));
    }
  }

  // ======================================================== NATIJALAR VA FIKRLAR
  //
  // The public wall (2026-11-03): reviews of the website written by the
  // teacher, and real exam certificates students upload to show what they
  // achieved (shown once the teacher approves them). Anyone can open it,
  // signed in or not; students upload from "Natijamni yuklash".

  const WL_UZ = {
    title: 'Natijalar va fikrlar',
    heroTitle: 'English Hub o‘quvchilarining haqiqiy natijalari',
    heroSub: 'Rasmiy Multilevel imtihonida erishilgan natijalar va o‘quvchilarimiz fikrlari — o‘zlari yuklagan sertifikatlar bilan.',
    results: 'Haqiqiy imtihon natijalari',
    reviews: 'O‘quvchilar fikrlari',
    noResults: 'Hali natija yuklanmagan — birinchi bo‘ling!',
    noReviews: 'Fikrlar tez orada qo‘shiladi.',
    statResults: 'natija',
    upload: 'Natijamni yuklash',
    inviteTitle: 'Imtihondan yaxshi natija oldingizmi? 🏆',
    inviteSub: 'Sertifikatingizni yuklang — hamma ko‘rsin va ilhomlansin!',
    formTitle: 'Imtihon natijamni yuklash',
    formSub: 'Rasmiy Multilevel sertifikatingiz rasmini va ballaringizni yuklang. Website haqqoniyligini tekshirgach, natijangiz «Natijalar va fikrlar» sahifasida hammaga ko‘rinadi.',
    photo: 'Sertifikat rasmi',
    photoHint: 'Pasport raqami yoki shaxsiy ma’lumotlar bo‘lsa, yopib (qoralab) rasmga oling.',
    level: 'Umumiy daraja',
    overall: 'Umumiy ball',
    speaking: 'Speaking',
    writing: 'Writing',
    listening: 'Listening',
    reading: 'Reading',
    optional: 'ixtiyoriy',
    month: 'Imtihon oyi',
    name: 'Sahifada ko‘rinadigan ism',
    story: 'English Hub sizga qanday yordam berdi?',
    storyPh: 'Masalan: Har hafta mock topshirib, speaking’da 51 dan 64 gacha ko‘tarildim…',
    agree: 'Natijam, ismim va sertifikat rasmi saytda hamma uchun ko‘rinishiga roziman.',
    send: 'Yuborish',
    sending: 'Yuborilmoqda…',
    sent: 'Rahmat! Website haqqoniyligini tekshirgach, natijangiz sahifaga chiqadi. Javobi xabarlar qutingizga keladi.',
    mine: 'Yuklaganlarim',
    status: { pending: 'Tekshirilmoqda', approved: 'Sahifada', rejected: 'Qabul qilinmadi' },
    remove: 'O‘chirish',
    removeAsk: 'Bu natija o‘chirilsinmi?',
    seeWall: 'Sahifani ko‘rish',
    back: 'Orqaga',
    signupCta: 'Siz ham boshlang',
    choose: 'Rasm tanlash',
    months: ['Yanvar', 'Fevral', 'Mart', 'Aprel', 'May', 'Iyun', 'Iyul', 'Avgust', 'Sentabr', 'Oktabr', 'Noyabr', 'Dekabr']
  };

  const wl = { data: null, mine: null, form: null, busy: false, error: '', notice: '', zoom: null };

  const wlMonth = ym => { if (!ym) return ''; const [y, m] = String(ym).split('-'); return `${WL_UZ.months[Number(m) - 1] || ''} ${y}`; };

  async function openWall() {
    go('wall');
    try { wl.data = await api('/wall'); wl.error = ''; } catch (error) { wl.error = error.message; }
    if (state.screen === 'wall') render();
  }

  async function openMyResults() {
    wl.form = wl.form || { level: '', photo: '', agree: false };
    wl.notice = '';
    go('my-results');
    try { wl.mine = (await api('/wall/me')).certificates; } catch (error) { wl.error = error.message; }
    if (state.screen === 'my-results') render();
  }

  function wlScores(c) {
    const s = (k, label, main) => (c[k] !== null && c[k] !== undefined ? `<span class="wl-score ${main ? 'is-main' : ''}"><b>${esc(c[k])}</b><span>${label}</span></span>` : '');
    return `<div class="wl-scores">${s('overall', 'Overall', true)}${s('speaking', 'Speaking', !c.overall)}${s('writing', 'Writing')}${s('listening', 'Listening')}${s('reading', 'Reading')}</div>`;
  }

  function wlResultCard(c) {
    return `<article class="wl-result">
      <button class="wl-cert" data-wl-zoom="${esc(c.photo)}" aria-label="Sertifikatni kattalashtirish">
        <img src="${esc(c.photo)}" alt="${esc(c.name)} — sertifikat" loading="lazy">
        <span class="wl-level is-${esc(c.level.toLowerCase())}">${esc(c.level)}</span></button>
      <div class="wl-body">
        <div class="wl-name"><strong>${esc(c.name)}</strong><time>${esc(wlMonth(c.examMonth))}</time></div>
        ${wlScores(c)}
        ${c.story ? `<p class="wl-story">${esc(c.story)}</p>` : ''}
      </div>
    </article>`;
  }

  function wlReviewCard(r) {
    const who = r.photo
      ? `<img src="${esc(r.photo)}" alt="" loading="lazy">`
      : soAvatar({ id: r.id, name: r.name }, 'md');
    return `<figure class="wl-review">
      <span class="wl-stars" aria-label="${r.stars} / 5">${'★'.repeat(r.stars)}${'☆'.repeat(5 - r.stars)}</span>
      <p>${esc(r.text)}</p>
      <figcaption class="wl-who">${who}<span><strong>${esc(r.name)}</strong>${r.label ? `<span>${esc(r.label)}</span>` : ''}</span></figcaption>
    </figure>`;
  }

  function wallScreen() {
    const d = wl.data;
    const back = state.user ? `<button class="crumb" data-go="dashboard">${icon('left')} ${WL_UZ.back}</button>` : '';
    if (!d) return `${back}${wl.error ? `<div class="alert alert-error">${esc(wl.error)}</div>` : '<div class="center-note"><span class="spinner"></span></div>'}`;
    const stat = (n, label) => `<div class="wl-stat"><b>${n}</b><span>${label}</span></div>`;
    return `${back}<div class="wl">
      <section class="wl-hero">
        <h1>${WL_UZ.heroTitle}</h1>
        <p>${WL_UZ.heroSub}</p>
        <div class="wl-stats">${stat(d.counts.results, WL_UZ.statResults)}${d.counts.C1 ? stat(d.counts.C1, 'C1') : ''}${d.counts.B2 ? stat(d.counts.B2, 'B2') : ''}${d.counts.B1 ? stat(d.counts.B1, 'B1') : ''}</div>
        ${state.user && isStudentShell() ? `<button class="btn" data-wl="upload">🏆 ${WL_UZ.upload}</button>` : state.user ? '' : `<button class="btn" data-go="signup">${WL_UZ.signupCta}</button>`}
      </section>
      <h2 class="wl-h2">${WL_UZ.results} <small>${d.results.length}</small></h2>
      ${d.results.length ? `<div class="wl-results">${d.results.map(wlResultCard).join('')}</div>` : `<div class="wl-empty">${WL_UZ.noResults}</div>`}
      <h2 class="wl-h2">${WL_UZ.reviews} <small>${d.reviews.length}</small></h2>
      ${d.reviews.length ? `<div class="wl-reviews">${d.reviews.map(wlReviewCard).join('')}</div>` : `<div class="wl-empty">${WL_UZ.noReviews}</div>`}
    </div>
    ${wl.zoom ? `<div class="so-zoom" data-wl-unzoom><img src="${esc(wl.zoom)}" alt=""></div>` : ''}`;
  }

  /** The invitation card: Home and Profil. */
  const wlInvite = () => (isStudentShell()
    ? `<button class="wl-invite" data-wl="upload"><span class="wl-invite-ic">🏆</span>
        <span><strong>${WL_UZ.inviteTitle}</strong><span>${WL_UZ.inviteSub}</span></span><span class="wl-go">${icon('chevron')}</span></button>`
    : '');

  function myResultsScreen() {
    const f = wl.form || {};
    const field = (k, label, opt = true) => `<label class="field"><span>${label}${opt ? ` <small>(${WL_UZ.optional})</small>` : ''}</span>
      <input id="wl-${k}" type="number" inputmode="decimal" min="0" max="75" step="0.5" placeholder="0–75" value="${esc(f[k] ?? '')}"></label>`;
    const now = new Date();
    const months = Array.from({ length: 18 }, (_, i) => { const d = new Date(now.getFullYear(), now.getMonth() - i, 1); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`; });
    const mine = (wl.mine || []).map(c => `<div class="wl-mine-row">
        <img data-authsrc="${esc(c.photo)}" data-quiet alt="">
        <div><strong>${esc(c.level)} · ${esc(wlMonth(c.examMonth) || '')}</strong>
          <span class="wl-status is-${esc(c.status)}">${esc(WL_UZ.status[c.status] || c.status)}</span>
          ${c.status === 'rejected' && c.reason ? `<small class="muted">${esc(c.reason)}</small>` : ''}</div>
        <button class="btn btn-ghost btn-sm" data-wl="remove" data-id="${esc(c.id)}">${WL_UZ.remove}</button></div>`).join('');
    return `<button class="crumb" data-go="profile">${icon('left')} ${PROF_UZ.title}</button>
      <div class="wl" style="max-width:640px">
        ${wl.notice ? `<div class="so-toast">${esc(wl.notice)}</div>` : ''}
        <form class="card wl-form" id="wl-form" autocomplete="off">
          <h2>🏆 ${WL_UZ.formTitle}</h2>
          <p>${WL_UZ.formSub}</p>
          <div class="field"><span>${WL_UZ.photo}</span>
            ${f.photo ? `<div class="so-compose-photo"><img src="${f.photo}" alt=""><button type="button" data-wl="unphoto" aria-label="${WL_UZ.remove}">×</button></div>`
              : `<label class="so-drop">${icon('image')}<span>${WL_UZ.choose}</span><input type="file" id="wl-file" accept="image/*" hidden></label>`}
            <small class="muted">🔒 ${WL_UZ.photoHint}</small></div>
          <div class="field"><span>${WL_UZ.level}</span><div class="wl-levels">${['B1', 'B2', 'C1'].map(l => `<button type="button" class="${f.level === l ? 'is-on' : ''}" data-wl="level" data-level="${l}">${l}</button>`).join('')}</div></div>
          <div class="wl-grid">${field('speaking', WL_UZ.speaking, false)}${field('writing', WL_UZ.writing, false)}${field('overall', WL_UZ.overall)}${field('listening', WL_UZ.listening)}${field('reading', WL_UZ.reading)}</div>
          <div class="wl-grid">
            <label class="field"><span>${WL_UZ.month}</span><select id="wl-month">${months.map(m => `<option value="${m}" ${f.examMonth === m ? 'selected' : ''}>${esc(wlMonth(m))}</option>`).join('')}</select></label>
            <label class="field"><span>${WL_UZ.name}</span><input id="wl-name" maxlength="60" value="${esc(f.name ?? [state.user?.firstName, state.user?.lastName].filter(Boolean).join(' '))}"></label>
          </div>
          <label class="field"><span>${WL_UZ.story}</span><textarea id="wl-story" rows="4" maxlength="600" placeholder="${esc(WL_UZ.storyPh)}">${esc(f.story || '')}</textarea></label>
          <label class="wl-check"><input type="checkbox" id="wl-agree" ${f.agree ? 'checked' : ''}><span>${WL_UZ.agree}</span></label>
          ${wl.error ? `<div class="so-error">${esc(wl.error)}</div>` : ''}
          <button class="btn btn-block" type="submit" ${wl.busy ? 'disabled' : ''}>${wl.busy ? WL_UZ.sending : WL_UZ.send}</button>
        </form>
        ${mine ? `<h2 class="wl-h2">${WL_UZ.mine}</h2><div class="wl-mine">${mine}</div>` : ''}
        <button class="btn btn-ghost" data-wl="wall">${WL_UZ.seeWall}</button>
      </div>`;
  }

  /** Keep what was typed when the form is redrawn (a photo chosen, a level tapped). */
  function wlKeep() {
    if (!wl.form) return;
    const v = id => document.getElementById(id)?.value;
    for (const k of ['speaking', 'writing', 'overall', 'listening', 'reading']) { const x = v(`wl-${k}`); if (x !== undefined) wl.form[k] = x; }
    if (v('wl-month') !== undefined) wl.form.examMonth = v('wl-month');
    if (v('wl-name') !== undefined) wl.form.name = v('wl-name');
    if (v('wl-story') !== undefined) wl.form.story = v('wl-story');
    const agree = document.getElementById('wl-agree');
    if (agree) wl.form.agree = agree.checked;
  }

  async function submitCertificate() {
    wlKeep();
    const f = wl.form;
    if (wl.busy) return;
    wl.busy = true; wl.error = '';
    render();
    try {
      await api('/wall/me/certificates', { method: 'POST', body: { ...f } });
      wl.form = { level: '', photo: '', agree: false };
      wl.notice = WL_UZ.sent;
      wl.mine = (await api('/wall/me')).certificates;
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } catch (error) { wl.error = error.message; }
    wl.busy = false;
    render();
  }

  root.addEventListener('click', event => {
    const el = event.target.closest('[data-wl], [data-wl-zoom], [data-wl-unzoom]');
    if (!el || !root.contains(el)) return;
    event.preventDefault();
    if (el.hasAttribute('data-wl-zoom')) { wl.zoom = el.dataset.wlZoom; return render(); }
    if (el.hasAttribute('data-wl-unzoom')) { wl.zoom = null; return render(); }
    const action = el.dataset.wl;
    if (action === 'upload') return openMyResults();
    if (action === 'wall') return openWall();
    if (action === 'level') { wlKeep(); wl.form.level = el.dataset.level; return render(); }
    if (action === 'unphoto') { wlKeep(); wl.form.photo = ''; return render(); }
    if (action === 'remove') {
      if (!window.confirm(WL_UZ.removeAsk)) return;
      api(`/wall/me/certificates/${encodeURIComponent(el.dataset.id)}`, { method: 'DELETE' })
        .then(d => { wl.mine = d.certificates; render(); })
        .catch(error => { wl.error = error.message; render(); });
    }
  });
  root.addEventListener('submit', event => {
    if (event.target.id === 'wl-form') { event.preventDefault(); submitCertificate(); }
  });
  root.addEventListener('change', async event => {
    if (event.target.id !== 'wl-file') return;
    const file = event.target.files?.[0];
    if (!file) return;
    wlKeep();
    try { wl.form.photo = await shrinkShot(file); wl.error = ''; } catch { wl.error = SO_UZ.bigImage; }
    render();
  });

  // =========================================================== EXPERT SCORE
  //
  // Admin only, on the result itself: the bands of a real expert examiner
  // replace the marker's, the score is recalculated, and the student gets a
  // message with the old and new scores (services/ExpertReview.js).

  const EXPERT_PARTS = {
    speaking: [['part11', 'Part 1.1', 5], ['part12', 'Part 1.2', 5], ['part2', 'Part 2', 5], ['part3', 'Part 3', 6]],
    writing: [['part11', 'Part 1.1', 5], ['part12', 'Part 1.2', 5], ['part2', 'Part 2', 6]]
  };

  function expertForm(module, parts, current, reviewedAt) {
    if (state.user?.role !== 'admin') return '';
    const fields = parts.map(([key, name, max]) => `
      <label class="expert-field"><span class="muted">${name} <small>/ ${max}</small></span>
        <input type="number" min="0" max="${max}" step="0.5" data-expert="${key}" value="${current[key] ?? ''}" inputmode="decimal"></label>`).join('');
    return `<div class="card expert-card">
      <strong>Expert score — changes the student's result</strong>
      <p class="muted" style="margin-top:4px;font-size:13px">Type the bands a real expert examiner gives (halves allowed). The score and level are recalculated with the official table,
        the student's result changes, and they get a message showing every part, the mark, the converted score and the level — old and new.
        ${module === 'speaking' ? 'The same bands also teach the marker.' : ''} A re-mark will not run over an expert score.</p>
      <div class="row" style="gap:12px;flex-wrap:wrap;margin-top:12px;align-items:flex-end">${fields}</div>
      <div class="row" style="gap:12px;margin-top:12px;flex-wrap:wrap;align-items:center">
        <label style="display:flex;flex-direction:column;gap:4px;flex:1;min-width:220px">
          <span class="muted" style="font-size:12px">Note for your records (optional, not shown to the student)</span>
          <input type="text" id="expert-note" maxlength="600"></label>
        <label style="display:flex;align-items:center;gap:6px;font-size:13px"><input type="checkbox" id="expert-notify" checked> Send the student a message</label>
        <button class="btn btn-sm" data-expert-save="${module}" ${state.loading ? 'disabled' : ''}>Update the score</button>
      </div>
      ${reviewedAt ? `<p class="muted" style="margin-top:10px;font-size:13px">Expert score set ${esc(fmtDate(reviewedAt))}. Saving again replaces it.</p>` : ''}
    </div>`;
  }

  async function saveExpertScore(module) {
    const body = {};
    root.querySelectorAll('[data-expert]').forEach(input => { if (input.value.trim() !== '') body[input.dataset.expert] = Number(input.value); });
    body.note = document.getElementById('expert-note')?.value?.trim() || '';
    body.notify = document.getElementById('expert-notify')?.checked !== false;
    const id = module === 'writing' ? state.writingResult?.id : state.result?.id;
    if (!window.confirm(`Change this student's ${module} score${body.notify ? ' and send them a message' : ''}?`)) return;
    setState({ loading: true, error: '', notice: '' });
    try {
      const out = await api(`/admin/${module === 'writing' ? 'writing' : 'results'}/${id}/expert-score`, { method: 'POST', body });
      const sc = v => (v === null || v === undefined ? '—' : `${v}/75`);
      const notice = `Score updated: ${sc(out.before.score)} (${LEVEL_EN(out.before.level)}) → ${sc(out.after.score)} (${LEVEL_EN(out.after.level)}).${out.message ? ' The student has been sent a message.' : ''}`;
      if (module === 'writing') { setState({ loading: false }); await refreshWritingResult(id); setState({ notice }); }
      else { const result = await api(`/exam/results/${id}`); setState({ result, loading: false, notice }); }
    } catch (error) { setState({ loading: false, error: error.message }); }
  }

  // =========================================================== LEADERBOARD
  //
  // The ten best AVERAGE full speaking mock scores on the site. Computed on
  // the server (services/Leaderboard.js); this only draws it. Scores survive a
  // student deleting an attempt, and a student needs a few full mocks before
  // they appear — both decided server-side, so nothing here can be gamed.

  const LB_UZ = {
    title: 'Reyting',
    sub: "Eng yuqori o'rtacha speaking bali — faqat to'liq mocklar hisoblanadi",
    you: 'Siz',
    mocks: n => `${n} ta mock`,
    avg: "o'rtacha",
    best: 'eng yaxshi',
    empty: min => `Hali hech kim reytingga kirmagan. Kamida ${min} ta to'liq speaking mock topshirgan birinchi o'quvchi bo'ling!`,
    yourRank: (rank, avg, mocks) => `Sizning o'rningiz: #${rank} · o'rtacha ${avg} · ${mocks} ta mock`,
    needMore: n => `Reytingga kirish uchun yana ${n} ta to'liq speaking mock topshiring.`,
    staff: "O'qituvchilar reytingda ko'rsatilmaydi.",
    nickLabel: 'Reytingdagi ismingiz',
    nickNone: 'taxallus tanlanmagan',
    nickEdit: "O'zgartirish",
    nickSet: 'Taxallus tanlash',
    nickPlaceholder: '3–20 belgi',
    nickSave: 'Saqlash',
    nickCancel: 'Bekor qilish',
    nickHint: "Taxallus tanlamasangiz, ismingiz va familiyangizning bosh harfi ko'rinadi.",
    nickSaved: 'Taxallus saqlandi.'
  };

  const MEDAL = { 1: 'gold', 2: 'silver', 3: 'bronze' };

  const initialsOf = name =>
    String(name || '?').trim().split(/\s+/).map(w => w[0]).join('').slice(0, 2).toUpperCase() || '?';

  // ---------------------------------------------------------------- premium
  //
  // Premium students (services/Premium.js) show a crown, a gold name, a
  // glowing ring and their own picture wherever a name appears in the
  // speaking club, the chat and the leaderboard.

  const CROWN = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 7l4.5 4L12 4l4.5 7L21 7l-2 12H5L3 7z" fill="currentColor"/></svg>';
  // Only ever an address this server made — never whatever a field contains.
  const safePic = url => (/^\/api\/avatars\/[a-f0-9]{32}$/.test(String(url || '')) ? url : null);

  /** What goes inside an avatar circle: the picture, or initials. */
  const picInner = person => safePic(person?.avatar)
    ? `<img class="av-pic" src="${esc(person.avatar)}" alt="" loading="lazy" decoding="async">`
    : `<span>${esc(initialsOf(person?.name))}</span>`;
  const premiumClass = person => (person?.premium ? ' is-premium' : '');
  const crownMark = person =>
    person?.premium ? `<span class="crown" title="Premium" aria-label="Premium" role="img">${CROWN}</span>` : '';
  const nameMarkup = person =>
    `<span class="${person?.premium ? 'gold-name' : ''}">${esc(person?.name || '')}</span>${crownMark(person)}`;

  async function loadLeaderboard() {
    try {
      state.leaderboard = await api('/leaderboard');
    } catch {
      state.leaderboard = null; // the card simply does not show
    }
  }

  function podiumSpot(entry) {
    if (!entry) return '<div class="lb-spot is-empty"></div>';
    const medal = MEDAL[entry.rank];
    return `<div class="lb-spot lb-${medal} ${entry.you ? 'is-you' : ''}">
      <div class="lb-avatar${premiumClass(entry)}">${picInner(entry)}<b class="lb-medal">${entry.rank}</b></div>
      <div class="lb-name" title="${esc(entry.name)}">${nameMarkup(entry)}${entry.you ? ` <span class="lb-you">${LB_UZ.you}</span>` : ''}</div>
      <div class="lb-score">${entry.average.toFixed(1)}</div>
      <div class="lb-meta">${esc(entry.level)} · ${esc(LB_UZ.mocks(entry.mocks))}</div>
      <div class="lb-step"><span>${entry.rank}</span></div>
    </div>`;
  }

  function nicknameRow() {
    const nick = state.user?.nickname || '';
    if (state.user?.role !== 'student') return '';
    if (state.nickEditing) {
      return `<div class="lb-nick is-editing">
        <label for="nick-input" class="lb-nick-label">${LB_UZ.nickLabel}</label>
        <div class="lb-nick-form">
          <input id="nick-input" maxlength="20" autocomplete="off" placeholder="${LB_UZ.nickPlaceholder}" value="${esc(nick)}" />
          <button class="btn btn-sm" data-lb="nick-save" ${state.nickSaving ? 'disabled' : ''}>${state.nickSaving ? '…' : LB_UZ.nickSave}</button>
          <button class="btn btn-ghost btn-sm" data-lb="nick-cancel">${LB_UZ.nickCancel}</button>
        </div>
        <p class="muted" style="font-size:12px;margin-top:6px">${LB_UZ.nickHint}</p>
      </div>`;
    }
    return `<div class="lb-nick">
      <span class="lb-nick-label">${LB_UZ.nickLabel}:</span>
      <strong>${nick ? esc(nick) : `<span class="muted" style="font-weight:500">${LB_UZ.nickNone}</span>`}</strong>
      <button class="link-more" style="margin-top:0" data-lb="nick-edit">${nick ? LB_UZ.nickEdit : LB_UZ.nickSet}</button>
    </div>`;
  }

  function leaderboardCard() {
    const lb = state.leaderboard;
    if (!lb) return '';

    const top = lb.top || [];
    const byRank = r => top.find(e => e.rank === r);
    const rest = top.filter(e => e.rank > 3);

    const podium = top.length
      ? `<div class="lb-podium">${podiumSpot(byRank(2))}${podiumSpot(byRank(1))}${podiumSpot(byRank(3))}</div>`
      : `<div class="lb-empty">${icon('trophy')}<p>${esc(LB_UZ.empty(lb.minMocks))}</p></div>`;

    const list = rest.length
      ? `<ol class="lb-list" start="4">${rest.map(e => `
          <li class="${e.you ? 'is-you' : ''}">
            <span class="lb-rank">${e.rank}</span>
            <span class="lb-mini${premiumClass(e)}">${picInner(e)}</span>
            <span class="lb-row-name">${nameMarkup(e)}${e.you ? ` <span class="lb-you">${LB_UZ.you}</span>` : ''}</span>
            <span class="lb-row-meta">${esc(e.level)} · ${esc(LB_UZ.mocks(e.mocks))}</span>
            <span class="lb-row-score">${e.average.toFixed(1)}</span>
          </li>`).join('')}</ol>`
      : '';

    const me = lb.you || {};
    const standing = state.user?.role !== 'student'
      ? LB_UZ.staff
      : me.rank
      ? LB_UZ.yourRank(me.rank, me.average.toFixed(1), me.mocks)
      : LB_UZ.needMore(me.needed || lb.minMocks);

    return `<section class="card lb-card" aria-labelledby="lb-title">
      <div class="lb-head">
        <div class="lb-head-icon">${icon('trophy')}</div>
        <div>
          <h2 id="lb-title">${LB_UZ.title} <span class="lb-top10">TOP 10</span></h2>
          <p class="muted">${LB_UZ.sub}</p>
        </div>
      </div>
      ${podium}
      ${list}
      <div class="lb-foot">
        <p class="lb-standing">${esc(standing)}</p>
        ${nicknameRow()}
      </div>
    </section>`;
  }

  async function saveNickname() {
    const value = document.getElementById('nick-input')?.value ?? '';
    setState({ nickSaving: true, error: '' });
    try {
      const data = await api('/user/nickname', { method: 'PUT', body: { nickname: value } });
      state.user = { ...(state.user || {}), nickname: data.nickname || undefined };
      store.set('user', JSON.stringify(state.user));
      await loadLeaderboard();
      setState({ nickSaving: false, nickEditing: false, notice: LB_UZ.nickSaved });
    } catch (error) {
      setState({ nickSaving: false, error: error.message });
    }
  }

  function wireLeaderboard() {
    root.querySelectorAll('[data-lb]').forEach(el =>
      el.addEventListener('click', () => {
        const action = el.dataset.lb;
        if (action === 'nick-edit') {
          setState({ nickEditing: true });
          const input = document.getElementById('nick-input');
          input?.focus();
          input?.select();
        } else if (action === 'nick-cancel') {
          setState({ nickEditing: false });
        } else if (action === 'nick-save') {
          saveNickname();
        }
      }));
    document.getElementById('nick-input')?.addEventListener('keydown', event => {
      if (event.key === 'Enter') { event.preventDefault(); saveNickname(); }
      if (event.key === 'Escape') setState({ nickEditing: false });
    });
  }

  // ======================================================= SPEAKING ROOMS
  //
  // Students talk to each other live: a partner found for them, or an open
  // club room of up to five. Audio goes browser to browser (WebRTC); the
  // server only introduces them, through one long-lived stream (GET
  // /api/voice/stream) and short POSTs back.
  //
  // Everything live — connections, audio elements, the microphone, the
  // recorder — lives in `vc`, outside `state`, and the audio elements sit
  // outside #root. The page redraws often; a redraw must never cut a call.

  const VC_UZ = {
    title: 'Speaking xonalari',
    sub: "Boshqa o'quvchilar bilan jonli ingliz tilida gaplashing. Mavzu kartasi imtihondagi haqiqiy savollardan.",
    consentTitle: 'Boshlashdan oldin',
    consentBody: days =>
      `Xavfsizlik uchun barcha suhbatlar yozib olinadi. Yozuvlarni faqat ustoz eshitishi mumkin va ular ${days} kundan keyin avtomatik o'chiriladi.`,
    consentRules: [
      'Faqat ingliz tilida gaplashing.',
      "Hurmat bilan gaplashing — haqorat qilgan o'quvchi bloklanadi.",
      "Shaxsiy ma'lumot (telefon, manzil) aytmang.",
      "Yomon xulq bo'lsa, «Shikoyat» tugmasini bosing."
    ],
    consentAgree: 'Roziman, davom etish',
    connecting: 'Ulanmoqda…',
    partnerTitle: 'Sherik topish',
    partnerBody: "Darajangizga mos o'quvchi bilan juftlashasiz. Mavzu kartasi va 5 daqiqalik taymer beriladi.",
    partnerFind: 'Sherik topish',
    partnerWaiting: "Sherik qidirilmoqda…",
    partnerWaitingNote: "Darajangizdagi sherik bo'lmasa, 20 soniyadan keyin boshqa darajadagi bilan juftlashasiz.",
    cancel: 'Bekor qilish',
    waiting: n => (n ? `${n} kishi kutmoqda` : "Hozir hech kim kutmayapti"),
    clubsTitle: 'Guruh xonalari',
    clubsBody: "Guruh bo'lib gaplashing — 5 kishigacha. Istalgan xonaga kiring.",
    join: 'Kirish',
    full: "To'lgan",
    empty: "Bo'sh — birinchi bo'ling",
    mic: 'Mikrofonga ruxsat bering — brauzeringiz so\'raydi.',
    micDenied: "Mikrofonga ruxsat berilmadi. Brauzer sozlamalarida shu sayt uchun mikrofonni yoqing.",
    recording: 'Yozib olinmoqda',
    topic: 'Mavzu',
    newTopic: 'Yangi mavzu',
    for: 'Tarafdor',
    against: 'Qarshi',
    mute: "Ovozni o'chirish",
    unmute: 'Ovozni yoqish',
    leave: 'Chiqish',
    report: 'Shikoyat',
    reportWho: 'Kim haqida?',
    reportWhy: "Nima bo'ldi? (qisqacha)",
    reportSend: 'Yuborish',
    reportSent: "Shikoyat ustozga yuborildi. Rahmat.",
    you: 'Siz',
    connectingPeer: 'ulanmoqda…',
    failedPeer: "ulanib bo'lmadi",
    alone: "Hozircha xonada faqat siz. Boshqalar kirishini kuting yoki do'stingizni taklif qiling.",
    timeUp: "Vaqt tugadi — xohlasangiz davom eting.",
    partnerLeft: 'Sherigingiz suhbatni tugatdi.',
    rateTitle: name => `${name} bilan suhbat qanday bo'ldi?`,
    rateThanks: 'Rahmat!',
    again: 'Yana sherik topish',
    backToRooms: 'Xonalarga qaytish',
    kicked: 'Ustoz sizni suhbatdan chiqardi.',
    lost: "Aloqa uzildi — qayta ulanmoqda…",
    noRelay: "Mobil internetda ba'zan ulanish qiyin bo'lishi mumkin. Wi-Fi'da yaxshiroq ishlaydi."
  };

  const PAIR_SECONDS = 5 * 60;
  const SEGMENT_MS = 10 * 60 * 1000; // recording pieces of up to ten minutes

  const vc = {
    active: false,          // the stream should be open
    abort: null,            // AbortController for the stream
    connected: false,
    iceServers: [],
    retentionDays: 7,
    me: null,
    rooms: [],
    waiting: 0,
    queued: false,
    room: null,             // current roomView
    peers: new Map(),       // peerId -> { pc, audio, pendingIce, state, level }
    local: null,            // MediaStream
    muted: false,
    recorder: null,
    segmentTimer: null,
    segmentStart: 0,
    uploads: [],
    audioCtx: null,
    meters: new Map(),      // id -> AnalyserNode
    meterTimer: null,
    tick: null,
    pairStart: 0,
    after: null,            // { kind, sessionId, partner:{id,name}, rated }
    reportOpen: false,
    notice: '',
    status: null,           // /voice/status
    chat: [],               // messages typed in the current call
    chatRoom: null          // which call those messages belong to
  };

  const audioBox = () => {
    let box = document.getElementById('vc-audio');
    if (!box) {
      box = document.createElement('div');
      box.id = 'vc-audio';
      box.hidden = true;
      document.body.appendChild(box);
    }
    return box;
  };

  // ------------------------------------------------------------ stream

  /**
   * The speaking club has two tabs: voice rooms and text chat. Each opens its
   * own stream only while it is showing, so a student reading the chat is
   * not sitting in the voice lobby and the other way round.
   */
  async function openVoice(tab = ch.tab || 'voice') {
    ch.tab = tab;
    go('speak', { loading: true });
    try {
      const [status, premium] = await Promise.all([
        api('/voice/status'),
        api('/user/premium').catch(() => null)
      ]);
      vc.status = status;
      pr.state = premium;
      state.loading = false;
      if (vc.status.blocked) return setState({ error: ACCESS_UZ.blockedTitle });
      if (tab !== 'ai') endAssistant({ quiet: true });
      if (tab === 'ai') {
        stopVoice();
        stopChat();
        loadAssistant();
      } else if (tab === 'chat') {
        stopVoice();
        startChat();
      } else if (tab === 'games') {
        stopVoice();
        stopChat();
        loadGamesHub();
      } else {
        stopChat();
        if (vc.status.consented) startStream();
      }
      render();
    } catch (error) {
      setState({ loading: false, error: error.message });
    }
  }

  async function agreeVoice() {
    try {
      await api('/voice/consent', { method: 'POST' });
      vc.status = { ...(vc.status || {}), consented: true };
      startStream();
      render();
    } catch (error) {
      setState({ error: error.message });
    }
  }

  function startStream() {
    if (vc.active) return;
    vc.active = true;
    readStream();
  }

  async function readStream() {
    while (vc.active) {
      vc.abort = new AbortController();
      try {
        const response = await fetch(`${API}/voice/stream`, {
          headers: { Authorization: `Bearer ${state.token}` },
          signal: vc.abort.signal
        });
        if (!response.ok) {
          const payload = await response.json().catch(() => ({}));
          vc.active = false;
          vc.connected = false;
          setState({ error: payload.message || `Speaking rooms unavailable (${response.status})` });
          return;
        }
        vc.connected = true;
        const reader = response.body.getReader();
        const decoder = new TextDecoder();
        let buffer = '';
        for (;;) {
          const { value, done } = await reader.read();
          if (done) break;
          buffer += decoder.decode(value, { stream: true });
          let cut;
          while ((cut = buffer.indexOf('\n\n')) >= 0) {
            const frame = buffer.slice(0, cut);
            buffer = buffer.slice(cut + 2);
            const event = frame.match(/^event: (.+)$/m)?.[1];
            const data = frame.match(/^data: (.+)$/m)?.[1];
            if (event && data) {
              try { onVoiceEvent(event, JSON.parse(data)); } catch (error) { console.error('voice event', event, error); }
            }
          }
        }
      } catch (error) {
        if (!vc.active) return;
      }
      vc.connected = false;
      if (!vc.active) return;
      vc.notice = VC_UZ.lost;
      if (state.screen === 'speak') render();
      await new Promise(r => setTimeout(r, 2000));
    }
  }

  function stopVoice() {
    if (!vc.active && !vc.room && !vc.local) return;
    vc.active = false;
    if (vc.room || vc.queued) api(vc.queued ? '/voice/partner' : '/voice/leave', { method: vc.queued ? 'DELETE' : 'POST' }).catch(() => {});
    leaveCallLocally();
    vc.abort?.abort();
    vc.local?.getTracks().forEach(t => t.stop());
    vc.local = null;
    vc.queued = false;
    vc.connected = false;
  }

  const send = (to, payload) =>
    api('/voice/signal', { method: 'POST', body: { to, payload } }).catch(error => console.warn('signal', error.message));

  // ------------------------------------------------------------- events

  function onVoiceEvent(event, data) {
    if (onTabooEvent(event, data)) {
      if (state.screen === 'speak') render();
      return;
    }
    switch (event) {
      case 'config':
        vc.iceServers = data.iceServers || [];
        vc.retentionDays = data.retentionDays || vc.retentionDays;
        return;
      case 'hello':
        vc.me = data.you;
        vc.rooms = data.rooms || [];
        vc.waiting = data.waiting || 0;
        vc.queued = Boolean(data.queued);
        vc.notice = '';
        if (data.room) {
          // Back after a dropped connection: reconnect to everyone still there.
          enterRoom(data.room, data.room.members.map(m => m.id).filter(id => id !== vc.me));
        }
        break;
      case 'rooms':
        vc.rooms = data.rooms || [];
        vc.waiting = data.waiting || 0;
        break;
      case 'matched':
        vc.queued = false;
        vc.after = null;
        // Remembered now: when the partner leaves, "peer-left" removes them
        // from the room before "ended" arrives, and the rating card still
        // needs to know who they were.
        vc.partner = (data.members || []).find(m => m.id !== vc.me) || null;
        enterRoom(data, data.initiator === vc.me ? data.members.map(m => m.id).filter(id => id !== vc.me) : []);
        vc.pairStart = Date.now();
        break;
      case 'joined':
        vc.after = null;
        vc.partner = null;
        enterRoom(data, data.callPeers || []);
        break;
      case 'session':
        if (vc.room) {
          vc.room.sessionId = data.sessionId;
          startRecording();
        }
        return;
      case 'peer-updated':
        // A crown or picture changed while in the call.
        if (vc.room) vc.room.members = vc.room.members.map(m => (m.id === data.peer.id ? { ...m, ...data.peer } : m));
        break;
      case 'peer-joined':
        if (vc.room && !vc.room.members.some(m => m.id === data.peer.id)) vc.room.members.push(data.peer);
        break;
      case 'peer-left':
        if (vc.room) vc.room.members = vc.room.members.filter(m => m.id !== data.peer);
        closePeer(data.peer);
        break;
      case 'topic':
        if (vc.room) vc.room.topic = data.topic;
        break;
      case 'signal':
        onSignal(data.from, data.payload);
        return;
      case 'chat':
        if (!vc.chat.some(m => m.id === data.id)) vc.chat.push(data);
        break;
      case 'chat-deleted':
        vc.chat = vc.chat.map(m => m.id === data.id ? { ...m, text: '', deleted: true } : m);
        break;
      case 'ended': {
        const partner = vc.partner || vc.room?.members.find(m => m.id !== vc.me);
        vc.after = { kind: 'pair', sessionId: data.sessionId || vc.room?.sessionId, partner, rated: false, reason: data.reason };
        leaveCallLocally();
        break;
      }
      case 'kicked':
        vc.active = false;
        leaveCallLocally();
        vc.abort?.abort();
        state.error = data.reason || VC_UZ.kicked;
        break;
    }
    if (state.screen === 'speak') render();
  }

  // ----------------------------------------------------------- the call

  async function ensureMic() {
    if (vc.local) return vc.local;
    vc.notice = VC_UZ.mic;
    if (state.screen === 'speak') render();
    try {
      vc.local = await navigator.mediaDevices.getUserMedia({
        audio: { echoCancellation: true, noiseSuppression: true, autoGainControl: true }
      });
      vc.notice = '';
      watchLevel(vc.me || 'me', vc.local);
      return vc.local;
    } catch (error) {
      vc.notice = '';
      throw new Error(VC_UZ.micDenied);
    }
  }

  async function enterRoom(room, callPeers) {
    vc.room = { ...room, members: [...(room.members || [])] };
    // A new call starts with an empty chat; coming back to the same call
    // after a dropped connection keeps what was already typed.
    const callId = room.roomId || room.id;
    if (vc.chatRoom !== callId) { vc.chat = []; vc.chatRoom = callId; }
    vc.reportOpen = false;
    try {
      await ensureMic();
    } catch (error) {
      api('/voice/leave', { method: 'POST' }).catch(() => {});
      vc.room = null;
      return setState({ error: error.message });
    }
    applyMute();
    startCallTicking();
    if (vc.room.sessionId) startRecording();
    for (const peerId of callPeers) callPeer(peerId, true);
    if (state.screen === 'speak') render();
  }

  function newPeer(peerId) {
    closePeer(peerId);
    const pc = new RTCPeerConnection({ iceServers: vc.iceServers });
    const peer = { pc, audio: null, pendingIce: [], state: 'connecting' };
    vc.peers.set(peerId, peer);

    vc.local?.getTracks().forEach(track => pc.addTrack(track, vc.local));
    pc.onicecandidate = e => { if (e.candidate) send(peerId, { type: 'ice', candidate: e.candidate }); };
    pc.ontrack = e => {
      const stream = e.streams[0] || new MediaStream([e.track]);
      if (!peer.audio) {
        peer.audio = document.createElement('audio');
        peer.audio.autoplay = true;
        peer.audio.setAttribute('playsinline', '');
        audioBox().appendChild(peer.audio);
      }
      peer.audio.srcObject = stream;
      peer.audio.play().catch(() => {});
      watchLevel(peerId, stream);
    };
    pc.onconnectionstatechange = () => {
      peer.state = pc.connectionState;
      paintPeerState(peerId);
    };
    return peer;
  }

  async function callPeer(peerId, initiator) {
    const peer = newPeer(peerId);
    if (!initiator) return peer;
    const offer = await peer.pc.createOffer();
    await peer.pc.setLocalDescription(offer);
    send(peerId, { type: 'offer', sdp: peer.pc.localDescription });
    return peer;
  }

  async function onSignal(from, payload) {
    if (!vc.room || !payload) return;
    try {
      if (payload.type === 'offer') {
        // A new offer always starts a fresh connection with that person — this
        // is also how someone who dropped out and came back reconnects.
        if (!vc.local) await ensureMic();
        const peer = newPeer(from);
        await peer.pc.setRemoteDescription(payload.sdp);
        for (const c of peer.pendingIce.splice(0)) await peer.pc.addIceCandidate(c).catch(() => {});
        const answer = await peer.pc.createAnswer();
        await peer.pc.setLocalDescription(answer);
        send(from, { type: 'answer', sdp: peer.pc.localDescription });
      } else if (payload.type === 'answer') {
        const peer = vc.peers.get(from);
        if (!peer || peer.pc.signalingState !== 'have-local-offer') return;
        await peer.pc.setRemoteDescription(payload.sdp);
        for (const c of peer.pendingIce.splice(0)) await peer.pc.addIceCandidate(c).catch(() => {});
      } else if (payload.type === 'ice') {
        const peer = vc.peers.get(from);
        if (!peer) return;
        if (peer.pc.remoteDescription) await peer.pc.addIceCandidate(payload.candidate).catch(() => {});
        else peer.pendingIce.push(payload.candidate);
      }
    } catch (error) {
      console.warn('voice signal failed', error);
    }
  }

  function closePeer(peerId) {
    const peer = vc.peers.get(peerId);
    if (!peer) return;
    try { peer.pc.close(); } catch { /* already closed */ }
    if (peer.audio) { peer.audio.srcObject = null; peer.audio.remove(); }
    vc.peers.delete(peerId);
    vc.meters.delete(peerId);
  }

  function leaveCallLocally() {
    stopRecording();
    for (const id of [...vc.peers.keys()]) closePeer(id);
    vc.room = null;
    vc.reportOpen = false;
    vc.taboo = null;
    vc.tabooCard = null;
    clearInterval(vc.tick); vc.tick = null;
  }

  async function leaveRoom() {
    const wasPair = vc.room?.kind === 'pair';
    const partner = vc.partner || vc.room?.members.find(m => m.id !== vc.me);
    const sessionId = vc.room?.sessionId;
    leaveCallLocally();
    await api('/voice/leave', { method: 'POST' }).catch(() => {});
    vc.after = wasPair && partner ? { kind: 'pair', sessionId, partner, rated: false } : null;
    render();
  }

  function applyMute() {
    vc.local?.getAudioTracks().forEach(t => { t.enabled = !vc.muted; });
  }

  // ------------------------------------------------------ recording

  function recorderType() {
    const types = ['audio/webm;codecs=opus', 'audio/webm', 'audio/mp4'];
    return types.find(t => window.MediaRecorder?.isTypeSupported?.(t)) || '';
  }

  /** Record this student's own microphone, in pieces of up to ten minutes. */
  function startRecording() {
    if (!vc.local || !vc.room?.sessionId || vc.recorder || !window.MediaRecorder) return;
    const sessionId = vc.room.sessionId;
    const type = recorderType();
    const chunks = [];
    let recorder;
    try {
      recorder = new MediaRecorder(vc.local, { ...(type ? { mimeType: type } : {}), audioBitsPerSecond: 24000 });
    } catch {
      return;
    }
    vc.recorder = recorder;
    vc.segmentStart = Date.now();
    recorder.ondataavailable = e => { if (e.data?.size) chunks.push(e.data); };
    recorder.onstop = () => {
      const seconds = Math.round((Date.now() - vc.segmentStart) / 1000);
      const blob = new Blob(chunks, { type: recorder.mimeType || type || 'audio/webm' });
      if (blob.size > 2000) uploadSegment(sessionId, blob, seconds);
    };
    recorder.start(1000);
    clearTimeout(vc.segmentTimer);
    vc.segmentTimer = setTimeout(() => {
      // Start a fresh piece: each one is a complete, playable file on its own.
      stopRecording();
      startRecording();
    }, SEGMENT_MS);
  }

  function stopRecording() {
    clearTimeout(vc.segmentTimer);
    vc.segmentTimer = null;
    const recorder = vc.recorder;
    vc.recorder = null;
    if (recorder && recorder.state !== 'inactive') {
      try { recorder.stop(); } catch { /* already stopped */ }
    }
  }

  function uploadSegment(sessionId, blob, seconds) {
    const form = new FormData();
    form.append('audio', blob, `voice.${blob.type.includes('mp4') ? 'mp4' : 'webm'}`);
    form.append('seconds', String(seconds));
    api(`/voice/sessions/${sessionId}/recording`, { method: 'POST', form })
      .catch(error => console.warn('voice recording upload failed', error.message));
  }

  // ------------------------------------------------ levels and timer

  function watchLevel(id, stream) {
    try {
      vc.audioCtx ||= new (window.AudioContext || window.webkitAudioContext)();
      vc.audioCtx.resume?.();
      const source = vc.audioCtx.createMediaStreamSource(stream);
      const analyser = vc.audioCtx.createAnalyser();
      analyser.fftSize = 512;
      source.connect(analyser);
      vc.meters.set(id, analyser);
      if (!vc.meterTimer) vc.meterTimer = setInterval(paintLevels, 120);
    } catch { /* no meter, the call still works */ }
  }

  const levelBuf = new Uint8Array(512);
  function paintLevels() {
    if (state.screen !== 'speak') return;
    for (const [id, analyser] of vc.meters) {
      const el = document.getElementById(`vc-p-${id === 'me' ? vc.me : id}`);
      if (!el) continue;
      analyser.getByteTimeDomainData(levelBuf);
      let sum = 0;
      for (const v of levelBuf) sum += (v - 128) * (v - 128);
      const rms = Math.sqrt(sum / levelBuf.length) / 128;
      const talking = rms > 0.04 && !(id === vc.me && vc.muted);
      el.classList.toggle('is-talking', talking);
    }
  }

  // The call's clock (and the taboo game's). It used to be called startTicking
  // too, which silently replaced the exam recorder's timer (2026-12-05 fix).
  function startCallTicking() {
    clearInterval(vc.tick);
    vc.tick = setInterval(() => {
      const clockEl = document.getElementById('tb-clock');
      if (clockEl && vc.taboo) clockEl.textContent = Math.max(0, Math.ceil((vc.taboo.deadline - Date.now()) / 1000));
      const el = document.getElementById('vc-timer');
      if (!el || !vc.room) return;
      if (vc.room.kind === 'pair') {
        const left = PAIR_SECONDS - Math.floor((Date.now() - vc.pairStart) / 1000);
        el.textContent = left > 0 ? fmtTime(left) : VC_UZ.timeUp;
        el.classList.toggle('is-low', left <= 30);
      } else {
        const since = Math.floor((Date.now() - (vc.room.startedAt || Date.now())) / 1000);
        el.textContent = fmtTime(Math.max(0, since));
      }
    }, 1000);
  }

  function paintPeerState(peerId) {
    const el = document.getElementById(`vc-s-${peerId}`);
    const peer = vc.peers.get(peerId);
    if (!el || !peer) return;
    el.textContent = peer.state === 'connected' ? '' : peer.state === 'failed' ? VC_UZ.failedPeer : VC_UZ.connectingPeer;
    el.closest('.vc-person')?.classList.toggle('is-failed', peer.state === 'failed');
  }

  // --------------------------------------------------------- screens

  function speakScreen() {
    if (state.loading || !vc.status) {
      return `<div class="center-note"><span class="spinner"></span></div>`;
    }
    // In a call the call is the whole screen; its own chat is inside it.
    if (vc.room) return roomScreen();
    const tab = ['chat', 'games', 'ai'].includes(ch.tab) ? ch.tab : 'voice';
    // Inside a chat room the room is the whole screen, like a messenger.
    if (tab === 'chat' && ch.view === 'room' && ch.room) return chatScreen();
    if (examHubOn()) {
      const title = { ai: AI_UZ.tab, voice: CH_UZ.tabVoice, chat: FUN_UZ.clubChat, games: GM_UZ.tab }[tab];
      const sub = tab === 'chat' ? CH_UZ.sub : tab === 'games' ? GM_UZ.sub : tab === 'ai' ? AI_UZ.sub : VC_UZ.sub;
      return `${tab === 'chat' ? funCrumb('social', SO_UZ.title) : funCrumb()}
        <div class="page-head"><h1>${title}</h1><p class="muted">${sub}</p></div>
        ${tab === 'chat' ? chatScreen() : tab === 'games' ? gamesHubScreen() : tab === 'ai' ? aiScreen() : !vc.status.consented ? consentScreen() : lobbyScreen()}`;
    }
    const tabBtn = (id, label, iconName) =>
      `<button class="ch-tab ${tab === id ? 'is-current' : ''}" data-ch-tab="${id}" aria-pressed="${tab === id}">${icon(iconName)} ${label}</button>`;
    return `
      <div class="page-head">
        <h1>Klub</h1>
        <p class="muted">${tab === 'chat' ? CH_UZ.sub : tab === 'games' ? GM_UZ.sub : tab === 'ai' ? AI_UZ.sub : VC_UZ.sub}</p>
      </div>
      <div class="ch-tabs is-three is-four" role="group">
        ${tabBtn('ai', AI_UZ.tab, 'sparkle')}
        ${tabBtn('voice', CH_UZ.tabVoice, 'mic')}
        ${tabBtn('chat', CH_UZ.tabChat, 'message')}
        ${tabBtn('games', GM_UZ.tab, 'target')}
      </div>
      ${tab === 'games' ? '' : typingBox('fun-box-row')}
      ${tab === 'chat' ? chatScreen() : tab === 'games' ? gamesHubScreen() : tab === 'ai' ? aiScreen() : !vc.status.consented ? consentScreen() : lobbyScreen()}`;
  }

  function consentScreen() {
    return `<div class="card form-card vc-consent">
      <div class="vc-consent-icon">${icon('users')}</div>
      <h2>${VC_UZ.consentTitle}</h2>
      <p style="margin-top:10px">${esc(VC_UZ.consentBody(vc.status.retentionDays || 7))}</p>
      <ul class="vc-rules">${VC_UZ.consentRules.map(r => `<li>${esc(r)}</li>`).join('')}</ul>
      <button class="btn btn-lg btn-block" data-vc="agree">${VC_UZ.consentAgree}</button>
    </div>`;
  }

  function lobbyScreen() {
    const after = vc.after ? afterCard() : '';
    const partner = vc.queued
      ? `<div class="vc-wait"><span class="vc-pulse"></span>
           <div><strong>${VC_UZ.partnerWaiting}</strong>
             <p class="muted" style="font-size:13px;margin-top:2px">${VC_UZ.partnerWaitingNote}</p></div>
           <button class="btn btn-ghost btn-sm" data-vc="cancel">${VC_UZ.cancel}</button>
         </div>`
      : `<button class="btn btn-lg" data-vc="find" ${vc.connected ? '' : 'disabled'}>${icon('users')} ${VC_UZ.partnerFind}</button>`;

    const iAmPremium = Boolean(vc.status?.premium);
    const clubs = (vc.rooms || []).map(r => {
      const extra = r.premiumSeats || 0;
      // Full for everyone else; a Premium student still has the gold seat.
      const premiumSeat = r.count >= r.max && r.count < r.max + extra && iAmPremium;
      const full = r.count >= r.max && !premiumSeat;
      const people = r.people || [];
      const seats = Array.from({ length: r.max }, (_, i) => {
        const p = people[i];
        return p
          ? `<span class="vl-seat is-taken${premiumClass(p)}" title="${esc(p.name)}">${picInner(p)}</span>`
          : `<span class="vl-seat"></span>`;
      }).join('')
        + (extra ? `<span class="vl-seat is-gold ${r.count > r.max ? 'is-taken' : ''}" title="${esc(PR_UZ.goldSeat)}">${r.count > r.max && people[r.max] ? picInner(people[r.max]) : CROWN}</span>` : '');
      return `<article class="vl-card ${r.count ? 'is-live' : ''}">
        <div class="vl-card-top">
          ${levelBadge(r.level)}
          ${r.count ? `<span class="vl-live"><span></span>LIVE</span>` : ''}
          <span class="vl-count">${Math.min(r.count, r.max)}/${r.max}${r.count > r.max ? ' +👑' : ''}</span>
        </div>
        <h3 class="vl-name">${esc(r.name)}</h3>
        <div class="vl-seats" aria-label="${r.count} / ${r.max}">${seats}</div>
        <button class="btn btn-block ${full ? 'btn-ghost' : ''}${premiumSeat ? ' btn-gold' : ''}" data-vc-join="${esc(r.id)}" ${full || !vc.connected ? 'disabled' : ''}>
          ${full ? VC_UZ.full : premiumSeat ? `${CROWN} ${PR_UZ.goldSeat}` : `${icon('mic')} ${VC_UZ.join}`}
        </button>
      </article>`;
    }).join('');

    return `
      ${vc.notice ? `<div class="alert alert-warn">${esc(vc.notice)}</div>` : ''}
      ${after}
      <div class="card vc-partner">
        <div class="vc-partner-text">
          <h2>${VC_UZ.partnerTitle}</h2>
          <p class="muted" style="margin-top:4px">${VC_UZ.partnerBody}</p>
          <p class="muted" style="margin-top:6px;font-size:13px">${esc(VC_UZ.waiting(vc.waiting))}</p>
        </div>
        <div class="vc-partner-action">${partner}</div>
      </div>
      <section class="vc-rooms">
        <h3 class="cx-section">${VC_UZ.clubsTitle}</h3>
        <div class="vl-cards">${clubs}</div>
      </section>
      ${adSlot('club')}
      ${vc.status.relay ? '' : `<p class="muted" style="font-size:13px">${VC_UZ.noRelay}</p>`}`;
  }

  function topicCard(topic) {
    if (!topic) return '';
    const text = esc(topic.text).replace(/\n/g, '<br>');
    return `<div class="vc-topic">
      <div class="row" style="justify-content:space-between;gap:10px;align-items:center">
        <span class="vc-topic-label">${esc(topic.title || VC_UZ.topic)}</span>
        <button class="btn btn-ghost btn-sm" data-vc="topic">${VC_UZ.newTopic}</button>
      </div>
      <p class="vc-topic-text">${text}</p>
      ${topic.pros?.length || topic.cons?.length ? `<div class="vc-args">
        <div><div class="section-title">${VC_UZ.for}</div><ul>${(topic.pros || []).map(p => `<li>${esc(p)}</li>`).join('')}</ul></div>
        <div><div class="section-title">${VC_UZ.against}</div><ul>${(topic.cons || []).map(c => `<li>${esc(c)}</li>`).join('')}</ul></div>
      </div>` : ''}
    </div>`;
  }

  function roomScreen() {
    const room = vc.room;
    const others = room.members.filter(m => m.id !== vc.me);
    const me = room.members.find(m => m.id === vc.me) || { id: vc.me, name: VC_UZ.you };
    const max = room.max || (room.kind === 'pair' ? 2 : 5);
    const person = (m, isMe) => {
      const peer = vc.peers.get(m.id);
      const status = isMe ? '' : peer?.state === 'connected' ? '' : peer?.state === 'failed' ? VC_UZ.failedPeer : VC_UZ.connectingPeer;
      return `<div class="vc-person ${isMe ? 'is-me' : ''}" id="vc-p-${esc(m.id)}">
        <div class="vc-avatar${premiumClass(m)}">${picInner(m)}${isMe && vc.muted ? `<span class="vr-muted" title="${esc(VC_UZ.unmute)}">${icon('mic')}</span>` : ''}</div>
        <div class="vc-person-name">${nameMarkup(m)}${isMe ? ` <span class="lb-you">${VC_UZ.you}</span>` : ''}</div>
        <div class="vc-person-meta">${m.level ? esc(m.level) : ''}</div>
        ${isMe ? '' : `<div class="vc-person-state" id="vc-s-${esc(m.id)}">${esc(status)}</div>`}
      </div>`;
    };
    // The free seats are drawn too, so a club looks like a table with room at it.
    const empty = Math.max(0, max - room.members.length);
    const emptySeats = Array.from({ length: empty }, () =>
      `<div class="vc-person is-empty"><div class="vc-avatar">${PLUS}</div><div class="vc-person-name">${CH_UZ.seatEmpty}</div></div>`).join('');

    const reportForm = vc.reportOpen ? `<div class="card vc-report">
        <label class="field"><span class="muted" style="font-size:13px">${VC_UZ.reportWho}</span>
          <select id="vc-report-who">${others.map(o => `<option value="${esc(o.id)}">${esc(o.name)}</option>`).join('')}</select></label>
        <label class="field" style="margin-top:8px"><span class="muted" style="font-size:13px">${VC_UZ.reportWhy}</span>
          <textarea id="vc-report-why" class="essay" rows="2" style="min-height:0"></textarea></label>
        <div class="row" style="gap:8px;margin-top:8px">
          <button class="btn btn-sm" data-vc="report-send">${VC_UZ.reportSend}</button>
          <button class="btn btn-ghost btn-sm" data-vc="report-close">${VC_UZ.cancel}</button>
        </div>
      </div>` : '';

    return `
      <section class="vr-stage ${room.kind === 'pair' ? 'is-pair' : ''}">
        <div class="vr-top">
          <div class="vr-title-block">
            <div class="vr-title">${esc(room.name)}</div>
            <div class="vr-sub">${icon('users')} ${room.members.length}/${max}</div>
          </div>
          <div class="vr-top-right">
            <span class="vr-rec"><span></span>REC</span>
            <span class="vc-timer vr-timer" id="vc-timer">${room.kind === 'pair' ? fmtTime(PAIR_SECONDS) : '00:00'}</span>
          </div>
        </div>
        ${vc.taboo ? '' : topicCard(room.topic)}
        <div class="vc-people vr-seats">
          ${person(me, true)}
          ${others.map(m => person(m, false)).join('')}
          ${emptySeats}
        </div>
        ${others.length ? '' : `<p class="vr-alone">${VC_UZ.alone}</p>`}
        <div class="vc-controls vr-controls">
          <button class="vc-btn vr-btn ${vc.muted ? 'is-on' : ''}" data-vc="mute" aria-pressed="${vc.muted}"><span class="vr-btn-ic">${icon('mic')}</span><span>${vc.muted ? VC_UZ.unmute : VC_UZ.mute}</span></button>
          ${others.length ? `<button class="vc-btn vr-btn" data-vc="report-open"><span class="vr-btn-ic">${icon('flag')}</span><span>${VC_UZ.report}</span></button>` : ''}
          <button class="vc-btn vr-btn vc-leave" data-vc="leave"><span class="vr-btn-ic">${CLOSE_X}</span><span>${VC_UZ.leave}</span></button>
        </div>
      </section>
      ${vc.notice ? `<div class="alert alert-warn">${esc(vc.notice)}</div>` : ''}
      ${tabooPanel()}
      ${reportForm}
      <section class="card ch-call">
        <div class="ch-call-head">${icon('message')} <strong>${CH_UZ.callTitle}</strong></div>
        <div class="ch-list ch-list-call cx-msgs" id="ch-call-list" data-keep-scroll>
          ${vc.chat.length ? messagesMarkup(vc.chat, 'call') : `<p class="muted ch-empty">${CH_UZ.callEmpty}</p>`}
        </div>
        ${composerMarkup('ch-call-input', 'call')}
      </section>`;
  }

  function afterCard() {
    const a = vc.after;
    if (!a?.partner) return '';
    return `<div class="card vc-after">
      ${a.reason === 'partner-left' ? `<p class="muted" style="margin-bottom:6px">${VC_UZ.partnerLeft}</p>` : ''}
      <strong>${esc(VC_UZ.rateTitle(a.partner.name))}</strong>
      ${a.rated
        ? `<p style="margin-top:8px">${VC_UZ.rateThanks}</p>`
        : `<div class="vc-stars">${[1, 2, 3, 4, 5].map(n => `<button data-vc-star="${n}" aria-label="${n}">★</button>`).join('')}</div>`}
      <div class="row" style="gap:8px;margin-top:10px;flex-wrap:wrap">
        <button class="btn btn-sm" data-vc="find">${VC_UZ.again}</button>
        <button class="btn btn-ghost btn-sm" data-vc="after-report">${VC_UZ.report}</button>
      </div>
      ${a.reportOpen ? `<div style="margin-top:10px">
        <textarea id="vc-after-why" class="essay" rows="2" style="min-height:0" placeholder="${esc(VC_UZ.reportWhy)}"></textarea>
        <button class="btn btn-sm" style="margin-top:8px" data-vc="after-report-send">${VC_UZ.reportSend}</button>
      </div>` : ''}
    </div>`;
  }

  // --------------------------------------------------------- wiring

  async function vcAction(action, el) {
    try {
      if (action === 'agree') return agreeVoice();
      if (action === 'find') {
        vc.after = null;
        await ensureMic();
        vc.queued = true; render();
        const r = await api('/voice/partner', { method: 'POST' });
        if (r.matched) vc.queued = false;
        return render();
      }
      if (action === 'cancel') {
        vc.queued = false; render();
        return api('/voice/partner', { method: 'DELETE' });
      }
      if (action === 'leave') return leaveRoom();
      if (action === 'mute') { vc.muted = !vc.muted; applyMute(); return render(); }
      if (action === 'topic') return api('/voice/topic', { method: 'POST' });
      if (action === 'report-open') { vc.reportOpen = true; return render(); }
      if (action === 'report-close') { vc.reportOpen = false; return render(); }
      if (action === 'report-send') {
        const against = document.getElementById('vc-report-who')?.value;
        const reason = document.getElementById('vc-report-why')?.value || '';
        await api('/voice/report', { method: 'POST', body: { sessionId: vc.room?.sessionId, against, reason } });
        vc.reportOpen = false;
        return setState({ notice: VC_UZ.reportSent });
      }
      if (action === 'after-report') { vc.after.reportOpen = !vc.after.reportOpen; return render(); }
      if (action === 'after-report-send') {
        const reason = document.getElementById('vc-after-why')?.value || '';
        await api('/voice/report', { method: 'POST', body: { sessionId: vc.after.sessionId, against: vc.after.partner.id, reason } });
        vc.after.reportOpen = false;
        return setState({ notice: VC_UZ.reportSent });
      }
    } catch (error) {
      vc.queued = false;
      setState({ error: error.message });
    }
  }

  function wireSpeak() {
    if (state.screen !== 'speak') {
      // Leaving the speaking screen hangs up: a call nobody can see is a call
      // nobody can mute or leave.
      if (vc.active || vc.room || vc.local) stopVoice();
      if (ch.active) stopChat();
      // Lesley checking speaking homework stays on while the homework page is open (2026-12-11).
      if ((ai.ws || ai.mic) && !(ai.mode === 'homework' && state.screen === 'plan-speak')) endAssistant({ quiet: true });
      if (state.screen !== 'plan-speak') lhwStopPage();
      if (state.screen === 'plan-speak' && spk.part === 'lesley') mountPortrait();
      return;
    }
    if (ai.mode === 'homework') {
      if (ai.ws || ai.mic) endAssistant({ quiet: true });
      Object.assign(ai, { mode: 'chat', turns: [], phase: 'idle' });
    }
    lhwStopPage();
    wireChat();
    wireAssistant();
    wirePremium();
    root.querySelectorAll('[data-vc]').forEach(el =>
      el.addEventListener('click', () => vcAction(el.dataset.vc, el)));
    root.querySelectorAll('[data-vc-join]').forEach(el =>
      el.addEventListener('click', async () => {
        try {
          vc.after = null;
          await ensureMic();
          await api('/voice/join', { method: 'POST', body: { roomId: el.dataset.vcJoin } });
        } catch (error) {
          setState({ error: error.message });
        }
      }));
    root.querySelectorAll('[data-vc-star]').forEach(el =>
      el.addEventListener('click', async () => {
        const a = vc.after;
        if (!a?.sessionId) return;
        await api('/voice/rate', { method: 'POST', body: { sessionId: a.sessionId, peer: a.partner.id, stars: Number(el.dataset.vcStar) } }).catch(() => {});
        a.rated = true;
        render();
      }));
    if (vc.room) {
      for (const id of vc.peers.keys()) paintPeerState(id);
    }
  }



  // ------------------------------------------------------------ premium strip

  const PR_UZ = {
    title: 'Premium',
    active: days => `Premium faol · ${days} kun qoldi`,
    until: d => `${d} gacha`,
    upload: "Rasm qo'yish",
    change: "Rasmni o'zgartirish",
    remove: 'Olib tashlash',
    uploading: 'Yuklanmoqda…',
    hint: "JPG, PNG yoki WEBP · 2 MB gacha. GIF qo'yib bo'lmaydi. Hurmatli rasm tanlang — ustoz noo'rin rasmni o'chiradi.",
    blocked: "Ustoz sizga rasm qo'yishni to'xtatgan.",
    kept: "Rasmingiz saqlangan — Premium yangilanganda yana ko'rinadi.",
    noGif: "GIF qo'yib bo'lmaydi. Oddiy rasm yuklang: JPG, PNG yoki WEBP.",
    oldGif: "GIF rasmlar endi ko'rsatilmaydi. Oddiy rasm qo'ying: JPG, PNG yoki WEBP.",
    upsellTitle: "Premium bo'ling 👑",
    upsell: days => `Premium — 15 000 so'm, ${days} kun:`,
    perks: [
      "Ismingiz yonida toj belgisi va oltin ism",
      "O'z rasmingiz avatar sifatida",
      "Reklamasiz sayt",
      "AI Ustoz bilan kuniga 15 ta suhbat (bepul: 5 ta)",
      "Do'stlar: cheksiz post va hikoya, 3 daqiqalik ovozli xabar",
      "Speaking xonalarida qo'shimcha joy va birinchi bo'lib sherik topish"
    ],
    buy: 'Premium olish',
    goldSeat: 'Premium joy',
    tooBig: "Rasm 2 MB dan katta — kichikroq rasm tanlang."
  };

  const pr = { state: null, busy: false, error: '' };

  // Written out by hand: browsers have no Uzbek month names and show "M10".
  const UZ_MONTHS = ['yanvar', 'fevral', 'mart', 'aprel', 'may', 'iyun', 'iyul', 'avgust', 'sentabr', 'oktabr', 'noyabr', 'dekabr'];
  const shortDate = d => {
    const x = new Date(d);
    return Number.isNaN(x.getTime()) ? '' : `${x.getDate()}-${UZ_MONTHS[x.getMonth()]}`;
  };

  function premiumStrip() {
    const p = pr.state;
    if (!p || state.user?.role !== 'student') return '';
    const me = { name: p.name, premium: p.active, avatar: p.avatar };
    const avatar = `<div class="pr-avatar${premiumClass(me)}">${picInner(me)}</div>`;
    const error = pr.error ? `<p class="pr-error" role="alert">${esc(pr.error)}</p>` : '';

    if (!p.active) {
      if (PLAY_APP) return '';
      return `<section class="card pr-strip is-free">
        ${avatar}
        <div class="pr-body">
          <h3>${PR_UZ.upsellTitle}</h3>
          <p class="muted">${esc(PR_UZ.upsell(p.days))}</p>
          <ul class="pr-perks">${PR_UZ.perks.map(t => `<li>${CROWN}<span>${esc(t)}</span></li>`).join('')}</ul>
          ${p.hasPicture ? `<p class="muted pr-note">${PR_UZ.kept}</p>` : ''}
        </div>
        <button class="btn btn-gold" data-pr="buy">${PR_UZ.buy}</button>
      </section>`;
    }

    const actions = p.pictureBlocked
      ? `<p class="muted pr-note">${PR_UZ.blocked}</p>`
      : `<div class="pr-actions">
          <label class="btn btn-sm btn-gold pr-upload ${pr.busy ? 'is-busy' : ''}">
            <input type="file" id="pr-file" accept="image/png,image/jpeg,image/webp" ${pr.busy ? 'disabled' : ''}>
            ${pr.busy ? PR_UZ.uploading : p.avatar ? PR_UZ.change : PR_UZ.upload}
          </label>
          ${p.avatar ? `<button class="btn btn-ghost btn-sm" data-pr="remove" ${pr.busy ? 'disabled' : ''}>${PR_UZ.remove}</button>` : ''}
        </div>
        <p class="muted pr-note">${PR_UZ.hint}</p>
        ${p.oldGif ? `<p class="muted pr-note">${PR_UZ.oldGif}</p>` : ''}`;

    return `<section class="card pr-strip is-premium">
      ${avatar}
      <div class="pr-body">
        <div class="pr-name">${nameMarkup(me)}</div>
        <p class="pr-status">${esc(PR_UZ.active(p.daysLeft))} <span class="muted">· ${esc(PR_UZ.until(shortDate(p.until)))}</span></p>
        ${actions}
        ${error}
      </div>
    </section>`;
  }

  async function uploadPicture(file) {
    if (!file) return;
    if (pr.state && file.size > pr.state.maxBytes) {
      pr.error = PR_UZ.tooBig;
      return render();
    }
    // The server checks the file itself too; this only saves a wasted upload.
    if (file.type === 'image/gif' || /\.gif$/i.test(file.name || '')) {
      pr.error = PR_UZ.noGif;
      return render();
    }
    pr.busy = true; pr.error = ''; render();
    try {
      const form = new FormData();
      form.append('picture', file);
      pr.state = await api('/user/avatar', { method: 'POST', form });
      // The leaderboard shows the picture too.
      loadLeaderboard();
    } catch (error) {
      pr.error = error.message;
    }
    pr.busy = false;
    render();
  }

  async function removePicture() {
    pr.busy = true; pr.error = ''; render();
    try {
      pr.state = await api('/user/avatar', { method: 'DELETE' });
    } catch (error) {
      pr.error = error.message;
    }
    pr.busy = false;
    render();
  }

  function wirePremium() {
    document.getElementById('pr-file')?.addEventListener('change', event => uploadPicture(event.target.files?.[0]));
    root.querySelectorAll('[data-pr="remove"]').forEach(el => el.addEventListener('click', removePicture));
    root.querySelectorAll('[data-pr="buy"]').forEach(el => el.addEventListener('click', () => openTopup({ topupReason: 'premium' })));
  }

  // ============================================================ text chat
  //
  // Two places to type: the General / B1 / B2 / C1 rooms on the Chat tab,
  // and a small chat inside every speaking call. Everything is filtered on the
  // server (swearing masked, links and phone numbers removed, English only)
  // and every message is visible to the teacher.

  const CH_UZ = {
    tabVoice: 'Ovozli xonalar',
    tabChat: 'Chat',
    sub: "Boshqa o'quvchilar bilan ingliz tilida yozishing va ovozli xabar yuboring. Xabarlarni ustoz ham ko'radi.",
    roomsTitle: 'Xonalar',
    online: n => (n ? `${n} kishi shu yerda` : "Hozir hech kim yo'q"),
    onlineShort: n => `${n} online`,
    placeholder: 'Write in English…',
    send: 'Yuborish',
    report: 'Shikoyat',
    reportWhy: "Nima bo'ldi? (ixtiyoriy)",
    reportSend: 'Ustozga yuborish',
    reportSent: 'Shikoyat ustozga yuborildi. Rahmat!',
    cancel: 'Bekor qilish',
    deleted: "Bu xabar ustoz tomonidan o'chirildi",
    empty: "Hali xabar yo'q — birinchi bo'lib salom bering! 👋",
    rules: "Faqat ingliz tilida. Havolalar, telefon raqamlari va so'kinishlar avtomatik olib tashlanadi.",
    connecting: 'Ulanmoqda…',
    lost: 'Aloqa uzildi — qayta ulanmoqda…',
    kicked: 'Ustoz sizni chatdan chiqardi.',
    you: 'siz',
    callTitle: 'Chat',
    callEmpty: "Bu yerga yozishingiz mumkin — masalan, so'zni yozib ko'rsatish uchun.",
    // Rooms list
    listTitle: 'Suhbat xonalari',
    listBody: "Mavzu tanlang, 10 kishigacha yozishing va ovozli xabar yuboring.",
    open: 'Xona ochish',
    openPremium: 'Xona ochish · Premium',
    openLocked: PLAY_APP ? "Xona ochish faqat Premium o'quvchilar uchun." : "Xona ochish faqat Premium o'quvchilar uchun. Premium — 15 000 so'm, 30 kun.",
    fixedTitle: 'Umumiy xonalar',
    communityTitle: "O'quvchilar xonalari",
    noCommunity: "Hozircha ochiq xona yo'q. Premium o'quvchilar o'z xonasini ochishi mumkin.",
    join: 'Kirish',
    full: "To'la",
    host: 'Xona egasi',
    seats: (n, max) => `${n}/${max}`,
    // Create form
    newTitle: 'Yangi xona',
    newName: 'Xona nomi',
    newNamePh: 'Masalan: Travel stories',
    newTopic: 'Mavzu (ixtiyoriy)',
    newTopicPh: 'Masalan: Your best trip and why',
    newLevel: 'Daraja',
    anyLevel: 'Hammaga',
    create: 'Ochish',
    creating: 'Ochilmoqda…',
    // Room
    back: 'Xonalar',
    seatEmpty: "Bo'sh joy",
    remove: 'Xonadan chiqarish',
    closeRoom: 'Xonani yopish',
    closeAsk: 'Xonani yopasizmi? Hamma xonalar ro\'yxatiga qaytadi.',
    closeYes: 'Ha, yopish',
    closeNo: "Yo'q",
    roomClosed: name => `"${name}" xonasi yopildi.`,
    roomKicked: name => `Xona egasi sizni "${name}" xonasidan chiqardi.`,
    // Voice messages
    record: 'Ovozli xabar yozish',
    recording: 'Yozilmoqda…',
    voiceSend: 'Yuborish',
    voiceCancel: "O'chirish",
    voiceSending: 'Yuborilmoqda…',
    voicePlay: 'Ovozli xabarni tinglash',
    voiceShort: "Juda qisqa — gapirib, keyin yuboring.",
    voiceNoMic: "Mikrofonga ruxsat berilmadi. Brauzer sozlamalaridan ruxsat bering.",
    voiceUnsupported: "Bu brauzer ovoz yozishni qo'llamaydi — Chrome yoki Safari'ning yangi versiyasidan foydalaning.",
    voiceFailed: "Ovozli xabarni ochib bo'lmadi.",
    voiceLimit: '1 daqiqagacha'
  };

  const ch = {
    tab: 'voice',
    active: false,
    abort: null,
    connected: false,
    me: null,
    canOpen: false,
    staff: false,
    rooms: [],
    community: [],
    view: 'list',           // 'list' of rooms, or inside one 'room'
    room: null,
    info: null,             // the open room as the server described it on joining
    messages: [],
    loadingRoom: false,
    error: '',
    notice: '',
    reportFor: null,        // message id with the report form open
    sending: false,
    creating: false,        // the "new room" form is open
    newLevel: '',
    busy: false,
    seatMenu: null,         // seat (user id) the host tapped
    confirmClose: false
  };

  const VOICE_MAX_SECONDS = 60;

  /** Read a server-sent event stream opened with fetch (keeps the token out of the URL). */
  async function readEvents(path, ctl, onEvent) {
    ctl.abort = new AbortController();
    const response = await fetch(`${API}${path}`, {
      headers: { Authorization: `Bearer ${state.token}` },
      signal: ctl.abort.signal
    });
    if (!response.ok) {
      const payload = await response.json().catch(() => ({}));
      const error = new Error(payload.message || `Unavailable (${response.status})`);
      error.fatal = response.status >= 400 && response.status < 500;
      throw error;
    }
    ctl.connected = true;
    const reader = response.body.getReader();
    const decoder = new TextDecoder();
    let buffer = '';
    for (;;) {
      const { value, done } = await reader.read();
      if (done) return;
      buffer += decoder.decode(value, { stream: true });
      let cut;
      while ((cut = buffer.indexOf('\n\n')) >= 0) {
        const frame = buffer.slice(0, cut);
        buffer = buffer.slice(cut + 2);
        const event = frame.match(/^event: (.+)$/m)?.[1];
        const data = frame.match(/^data: (.+)$/m)?.[1];
        if (event && data) {
          try { onEvent(event, JSON.parse(data)); } catch (error) { console.error('chat event', event, error); }
        }
      }
    }
  }

  function startChat() {
    if (ch.active) return;
    ch.active = true;
    ch.error = '';
    (async () => {
      while (ch.active) {
        try {
          await readEvents('/chat/stream', ch, onChatEvent);
        } catch (error) {
          if (!ch.active) return;
          if (error.fatal) {
            ch.active = false;
            ch.connected = false;
            return setState({ error: error.message });
          }
        }
        ch.connected = false;
        if (!ch.active) return;
        ch.error = CH_UZ.lost;
        if (state.screen === 'speak') render();
        await new Promise(r => setTimeout(r, 2000));
      }
    })();
  }

  function stopChat() {
    ch.active = false;
    ch.connected = false;
    ch.abort?.abort();
    ch.reportFor = null;
    ch.seatMenu = null;
    ch.confirmClose = false;
    // Off the screen means out of the room: the server frees the seat when
    // the stream closes, and coming back starts at the list.
    backToRooms({ tellServer: false });
  }

  const chatVisible = () => state.screen === 'speak' && ch.tab === 'chat' && !vc.room;

  function onChatEvent(event, data) {
    switch (event) {
      case 'hello':
        ch.me = data.you;
        ch.rooms = data.rooms || [];
        ch.community = data.community || [];
        ch.error = '';
        // The server forgets which room we were in when the stream drops,
        // so (re)open it — this also reloads anything missed meanwhile.
        if (ch.view === 'room' && ch.room) openChatRoom(ch.room, { quiet: true });
        break;
      case 'me':
        ch.canOpen = Boolean(data.canOpen);
        ch.staff = Boolean(data.staff);
        break;
      case 'rooms': {
        const before = JSON.stringify(ch.community);
        ch.rooms = data.rooms || [];
        ch.community = data.community || [];
        // Only the online counts of the fixed rooms changed: update them in
        // place, so the page is not redrawn under someone who is typing.
        if (JSON.stringify(ch.community) === before && patchRoomCounts()) return;
        break;
      }
      case 'message':
        if (data.room !== ch.room || ch.view !== 'room' || ch.messages.some(m => m.id === data.id)) return;
        ch.messages.push(data);
        if (ch.messages.length > 200) ch.messages.splice(0, ch.messages.length - 200);
        break;
      case 'deleted':
        ch.messages = ch.messages.map(m => (m.id === data.id ? { ...m, text: '', audio: undefined, deleted: true } : m));
        break;
      case 'room-closed':
      case 'room-kicked':
        if (data.room === ch.room) {
          backToRooms({ tellServer: false });
          ch.notice = event === 'room-closed' ? CH_UZ.roomClosed(data.name) : CH_UZ.roomKicked(data.name);
        }
        break;
      case 'kicked':
        stopChat();
        state.error = data.reason || CH_UZ.kicked;
        break;
    }
    if (chatVisible()) render();
  }

  function patchRoomCounts() {
    if (!chatVisible()) return true;
    if (ch.view !== 'list') return ch.view === 'room' && !ch.rooms.some(r => r.id === ch.room);
    let all = true;
    for (const r of ch.rooms) {
      const el = document.getElementById(`ch-count-${r.id}`);
      if (el) el.textContent = r.online || 0;
      else all = false;
    }
    return all;
  }

  async function openChatRoom(room, { quiet = false } = {}) {
    if (!quiet && ch.room !== room) { ch.messages = []; ch.info = null; }
    ch.room = room;
    ch.view = 'room';
    ch.loadingRoom = true;
    ch.reportFor = null;
    ch.seatMenu = null;
    ch.confirmClose = false;
    ch.notice = '';
    if (chatVisible()) render();
    try {
      const data = await api('/chat/join', { method: 'POST', body: { room } });
      if (ch.room !== room) return;
      ch.messages = data.messages || [];
      ch.info = data.info || null;
      ch.error = '';
    } catch (error) {
      // Full, closed, or removed from it: back to the list, and say why.
      if (ch.room === room) {
        backToRooms({ tellServer: false });
        ch.notice = error.message;
      }
    }
    ch.loadingRoom = false;
    if (chatVisible()) render();
    scrollChatToEnd();
  }

  function backToRooms({ tellServer = true } = {}) {
    if (tellServer && ch.room) api('/chat/leave', { method: 'POST' }).catch(() => {});
    cancelVoiceMessage();
    stopVoicePlayback();
    ch.view = 'list';
    ch.room = null;
    ch.info = null;
    ch.messages = [];
    ch.reportFor = null;
    ch.seatMenu = null;
    ch.confirmClose = false;
    ch.error = '';
  }

  function scrollChatToEnd() {
    root.querySelectorAll('.ch-list').forEach(list => { list.scrollTop = list.scrollHeight; });
  }

  const clock = at => {
    const d = new Date(at);
    return Number.isNaN(d.getTime()) ? '' : d.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', hour12: false });
  };
  const mmss = s => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`;

  /** A voice message's waveform: the same shape every time it is drawn. */
  function waveBars(id, n = 24) {
    let h = 0;
    for (const c of String(id)) h = (h * 31 + c.charCodeAt(0)) >>> 0;
    const bars = [];
    for (let i = 0; i < n; i++) {
      h = (h * 1103515245 + 12345) >>> 0;
      const v = 30 + (h % 70);                       // 30–99 %
      const edge = Math.min(1, (i + 1) / 4, (n - i) / 4);   // taper the ends
      bars.push(`<i style="height:${Math.round(Math.max(18, v * edge))}%"></i>`);
    }
    return bars.join('');
  }

  const PLAY = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5.5v13a1 1 0 0 0 1.5.86l10.4-6.5a1 1 0 0 0 0-1.72L9.5 4.64A1 1 0 0 0 8 5.5Z" fill="currentColor"/></svg>';
  const PAUSE = '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="6.5" y="5" width="4" height="14" rx="1.2" fill="currentColor"/><rect x="13.5" y="5" width="4" height="14" rx="1.2" fill="currentColor"/></svg>';
  const SEND = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3.4 20.4 21 12 3.4 3.6 3.4 10l12.6 2-12.6 2z" fill="currentColor"/></svg>';
  const CLOSE_X = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"/></svg>';
  const PLUS = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg>';

  function voiceMarkup(m) {
    const seconds = Math.max(1, m.seconds || 1);
    return `<button type="button" class="cx-voice" data-vp="${esc(m.id)}" data-src="${esc(m.audio || '')}" data-sec="${seconds}" aria-label="${esc(CH_UZ.voicePlay)}, ${mmss(seconds)}">
      <span class="cx-play">${PLAY}</span>
      <span class="cx-wave">${waveBars(m.id)}</span>
      <span class="cx-dur">${mmss(seconds)}</span>
    </button>`;
  }

  /**
   * One message. `where` is 'room' or 'call' — both can be reported.
   * `prev` is the message before it: a run of messages from one person within
   * a few minutes shows the face and name once, like any messenger.
   */
  function messageMarkup(m, where, prev) {
    if (m.system) return `<div class="ch-system">${esc(m.text)}</div>`;
    const mine = m.user === (where === 'call' ? vc.me : ch.me);
    const cont = prev && !prev.system && prev.user === m.user && (new Date(m.at) - new Date(prev.at)) < 3 * 60 * 1000;
    const voice = m.kind === 'voice' && !m.deleted && m.audio;
    const body = m.deleted
      ? `<span class="ch-deleted">${CH_UZ.deleted}</span>`
      : voice ? voiceMarkup(m) : esc(m.text);
    const reportForm = ch.reportFor === m.id
      ? `<div class="ch-report">
           <input type="text" id="ch-report-why" data-keep maxlength="300" placeholder="${esc(CH_UZ.reportWhy)}">
           <button class="btn btn-sm" data-ch-report-send="${esc(m.id)}">${CH_UZ.reportSend}</button>
           <button class="btn btn-ghost btn-sm" data-ch-report-close>${CH_UZ.cancel}</button>
         </div>`
      : '';
    const face = mine ? '' : cont
      ? '<span class="cx-face-gap"></span>'
      : `<span class="ch-av${premiumClass(m)}">${picInner(m)}</span>`;
    return `<div class="cx-row ${mine ? 'is-mine' : ''} ${cont ? 'is-cont' : ''}">
      ${face}
      <div class="cx-col">
        ${mine || cont ? '' : `<div class="cx-who">${nameMarkup(m)}${m.level ? `<span class="ch-level">${esc(m.level)}</span>` : ''}</div>`}
        <div class="cx-bubble ${voice ? 'is-voice' : ''}${m.premium && !mine ? ' is-premium' : ''}" data-msg="${esc(m.id)}">${body}</div>
        <div class="cx-meta">
          <span class="ch-time">${esc(clock(m.at))}</span>
          ${!mine && !m.deleted ? `<button class="ch-flag" data-ch-report="${esc(m.id)}" title="${CH_UZ.report}" aria-label="${CH_UZ.report}">${icon('flag')}</button>` : ''}
        </div>
        ${reportForm}
      </div>
    </div>`;
  }

  const messagesMarkup = (list, where) => list.map((m, i) => messageMarkup(m, where, list[i - 1])).join('');

  /** The typing bar. Rooms also get the microphone for voice messages; a call does not need one. */
  function composerMarkup(id, where) {
    const voice = where === 'room';
    if (voice && (vm.rec || vm.sending)) {
      return `<div class="cx-compose is-recording">
        <button type="button" class="cx-round cx-cancel" data-vm="cancel" aria-label="${CH_UZ.voiceCancel}" ${vm.sending ? 'disabled' : ''}>${CLOSE_X}</button>
        <div class="cx-recbar" role="status">
          <span class="cx-recdot"></span>
          <span class="cx-rectime" id="vm-time">${mmss(vmSeconds())}</span>
          <span class="cx-reclabel">${vm.sending ? CH_UZ.voiceSending : CH_UZ.recording}</span>
          <span class="cx-reclimit">${CH_UZ.voiceLimit}</span>
        </div>
        <button type="button" class="cx-round cx-send" data-vm="send" aria-label="${CH_UZ.voiceSend}" ${vm.sending ? 'disabled' : ''}>${SEND}</button>
      </div>`;
    }
    return `<form class="cx-compose" data-ch-compose="${where}" autocomplete="off">
      ${voice ? `<button type="button" class="cx-round cx-mic" data-vm="start" aria-label="${CH_UZ.record}" title="${CH_UZ.record}">${icon('mic')}</button>` : ''}
      ${emojiButton(id, 'cx-round cx-emo')}
      <input type="text" id="${id}" data-keep maxlength="500" placeholder="${esc(CH_UZ.placeholder)}" aria-label="${esc(CH_UZ.placeholder)}" enterkeyhint="send">
      <button class="cx-round cx-send" type="submit" aria-label="${CH_UZ.send}">${SEND}</button>
    </form>`;
  }

  // ------------------------------------------------------------ the rooms list

  function levelBadge(level, big) {
    return `<span class="cx-lvl ${big ? 'is-big' : ''} lvl-${esc((level || 'all').toLowerCase())}">${esc(level || 'All')}</span>`;
  }

  function avatarStack(people, max = 5) {
    const shown = people.slice(0, max).map(p =>
      `<span class="cx-stack-av${premiumClass(p)}" title="${esc(p.name)}">${picInner(p)}</span>`).join('');
    const more = people.length > max ? `<span class="cx-stack-more">+${people.length - max}</span>` : '';
    return people.length ? `<span class="cx-stack">${shown}${more}</span>` : '';
  }

  function createFormMarkup() {
    const lvl = (value, label) =>
      `<button type="button" class="cx-seg ${ch.newLevel === value ? 'is-on' : ''}" data-cx-level="${value}" aria-pressed="${ch.newLevel === value}">${label}</button>`;
    return `<form class="card cx-create" data-cx-create autocomplete="off">
      <div class="cx-create-head"><h3>${CH_UZ.newTitle}</h3>
        <button type="button" class="cx-icon-btn" data-cx="create-close" aria-label="${CH_UZ.cancel}">${CLOSE_X}</button></div>
      <label class="field"><span>${CH_UZ.newName}</span>
        <input type="text" id="cx-new-name" data-keep maxlength="40" required placeholder="${esc(CH_UZ.newNamePh)}"></label>
      <label class="field"><span>${CH_UZ.newTopic}</span>
        <input type="text" id="cx-new-topic" data-keep maxlength="120" placeholder="${esc(CH_UZ.newTopicPh)}"></label>
      <div class="field"><span>${CH_UZ.newLevel}</span>
        <div class="cx-segs" role="group">${lvl('', CH_UZ.anyLevel)}${lvl('B1', 'B1')}${lvl('B2', 'B2')}${lvl('C1', 'C1')}</div></div>
      <button class="btn btn-block" type="submit" ${ch.busy ? 'disabled' : ''}>${ch.busy ? CH_UZ.creating : CH_UZ.create}</button>
    </form>`;
  }

  function roomCardMarkup(r) {
    const full = r.count >= r.max;
    const seats = Array.from({ length: r.max }, (_, i) => `<i class="${i < r.count ? 'is-taken' : ''}"></i>`).join('');
    return `<article class="cx-card">
      <div class="cx-card-top">
        ${levelBadge(r.level)}
        <span class="cx-seatline" aria-label="${r.count} / ${r.max}"><span class="cx-seatdots">${seats}</span><b>${CH_UZ.seats(r.count, r.max)}</b></span>
      </div>
      <h3 class="cx-card-name">${esc(r.name)}</h3>
      ${r.topic ? `<p class="cx-card-topic">${esc(r.topic)}</p>` : ''}
      <div class="cx-card-foot">
        <span class="cx-hostline"><span class="cx-host-av${premiumClass(r.host)}">${picInner(r.host)}</span>
          <span class="cx-host-name">${nameMarkup(r.host)}</span></span>
        ${avatarStack(r.people.filter(p => p.id !== r.host.id), 4)}
        <button class="btn btn-sm ${full ? 'btn-ghost' : ''}" data-ch-room="${esc(r.id)}" ${full ? 'disabled' : ''}>${full ? CH_UZ.full : CH_UZ.join}</button>
      </div>
    </article>`;
  }

  function roomsListMarkup() {
    const fixed = (ch.rooms.length ? ch.rooms : [
      { id: 'text-general', name: 'General', online: 0 },
      { id: 'text-b1', name: 'B1 chat', level: 'B1', online: 0 },
      { id: 'text-b2', name: 'B2 chat', level: 'B2', online: 0 },
      { id: 'text-c1', name: 'C1 chat', level: 'C1', online: 0 }
    ]).map(r => `<button class="cx-tile" data-ch-room="${esc(r.id)}">
        ${levelBadge(r.level, true)}
        <span class="cx-tile-text"><span class="cx-tile-name">${esc(r.name)}</span>
          <span class="cx-tile-count"><span class="ch-dot"></span><span id="ch-count-${esc(r.id)}">${r.online || 0}</span> online</span></span>
        <span class="cx-chev">${icon('chevron')}</span>
      </button>`).join('');

    const openBtn = ch.canOpen
      ? `<button class="btn" data-cx="create-open" ${ch.connected ? '' : 'disabled'}>${PLUS} ${CH_UZ.open}</button>`
      : `<button class="btn btn-gold" data-cx="premium">${CROWN} ${CH_UZ.openPremium}</button>`;

    return `
      ${ch.notice ? `<div class="alert alert-warn">${esc(ch.notice)}</div>` : ''}
      ${ch.error ? `<div class="alert alert-warn">${esc(ch.error)}</div>` : ''}
      <section class="cx-intro">
        <div>
          <h2>${CH_UZ.listTitle}</h2>
          <p class="muted">${CH_UZ.listBody}</p>
          ${ch.canOpen ? '' : `<p class="cx-locked">${CH_UZ.openLocked}</p>`}
        </div>
        ${ch.creating ? '' : openBtn}
      </section>
      ${ch.creating ? createFormMarkup() : ''}
      <section>
        <h3 class="cx-section">${CH_UZ.communityTitle}${ch.community.length ? ` <span class="cx-count">${ch.community.length}</span>` : ''}</h3>
        ${ch.community.length
          ? `<div class="cx-cards">${ch.community.map(roomCardMarkup).join('')}</div>`
          : `<p class="cx-none">${CH_UZ.noCommunity}</p>`}
      </section>
      <section>
        <h3 class="cx-section">${CH_UZ.fixedTitle}</h3>
        <div class="cx-tiles">${fixed}</div>
      </section>`;
  }

  // ------------------------------------------------------------ inside a room

  function seatsMarkup(r, iRun) {
    const seats = [];
    const people = [...r.people].sort((a, b) => (a.id === r.host.id ? -1 : b.id === r.host.id ? 1 : 0));
    for (let i = 0; i < r.max; i++) {
      const p = people[i];
      if (!p) {
        seats.push(`<div class="cx-seat is-empty"><span class="cx-seat-av">${PLUS}</span><span class="cx-seat-name">${CH_UZ.seatEmpty}</span></div>`);
        continue;
      }
      const isHost = p.id === r.host.id;
      const canRemove = iRun && !isHost && p.id !== ch.me;
      const inner = `<span class="cx-seat-av${premiumClass(p)}">${picInner(p)}${isHost ? `<span class="cx-host-tag">${CROWN}</span>` : ''}</span>
        <span class="cx-seat-name">${esc(p.name)}${p.id === ch.me ? ` <span class="lb-you">${CH_UZ.you}</span>` : ''}</span>`;
      seats.push(canRemove
        ? `<button class="cx-seat ${ch.seatMenu === p.id ? 'is-open' : ''}" data-cx-seat="${esc(p.id)}" aria-expanded="${ch.seatMenu === p.id}">${inner}</button>`
        : `<div class="cx-seat">${inner}</div>`);
    }
    const menuFor = ch.seatMenu && people.find(p => p.id === ch.seatMenu);
    return `<div class="cx-seats" role="list">${seats.join('')}</div>
      ${menuFor ? `<div class="cx-seat-menu"><span>${esc(menuFor.name)}</span>
        <button class="btn btn-sm btn-danger" data-cx-remove="${esc(menuFor.id)}">${CH_UZ.remove}</button>
        <button class="btn btn-ghost btn-sm" data-cx="seat-close">${CH_UZ.cancel}</button></div>` : ''}`;
  }

  function chatRoomMarkup() {
    const fixed = ch.rooms.find(r => r.id === ch.room);
    const community = ch.community.find(r => r.id === ch.room) || (ch.info?.host ? ch.info : null);
    const name = community?.name || fixed?.name || ch.info?.name || '';
    const iRun = Boolean(community) && (community.host?.id === ch.me || ch.staff);
    const sub = community
      ? `${levelBadge(community.level)} <span>${esc(CH_UZ.seats(community.count, community.max))}</span>${community.topic ? ` · <span class="cx-head-topic">${esc(community.topic)}</span>` : ''}`
      : `<span>${ch.connected ? esc(CH_UZ.online(fixed?.online || 0)) : CH_UZ.connecting}</span>`;
    const list = ch.loadingRoom && !ch.messages.length
      ? `<div class="center-note"><span class="spinner"></span></div>`
      : ch.messages.length
      ? messagesMarkup(ch.messages, 'room')
      : `<p class="muted ch-empty">${CH_UZ.empty}</p>`;

    return `<section class="cx-room">
      <header class="cx-head">
        <button class="cx-icon-btn cx-back" data-cx="back" aria-label="${CH_UZ.back}">${icon('left')}</button>
        <div class="cx-head-text">
          <h2>${esc(name)}</h2>
          <div class="cx-head-sub">${sub}</div>
        </div>
        ${iRun ? `<button class="btn btn-ghost btn-sm cx-close-btn" data-cx="close-ask">${CH_UZ.closeRoom}</button>` : ''}
      </header>
      ${ch.confirmClose ? `<div class="cx-confirm"><span>${CH_UZ.closeAsk}</span>
        <button class="btn btn-sm btn-danger" data-cx="close-yes">${CH_UZ.closeYes}</button>
        <button class="btn btn-ghost btn-sm" data-cx="close-no">${CH_UZ.closeNo}</button></div>` : ''}
      ${community ? seatsMarkup(community, iRun) : ''}
      ${ch.error ? `<div class="alert alert-warn cx-inline-alert">${esc(ch.error)}</div>` : ''}
      <div class="ch-list cx-msgs" id="ch-room-list" data-keep-scroll>${list}</div>
      <div class="cx-foot">
        ${composerMarkup('ch-room-input', 'room')}
        <p class="ch-rules">${CH_UZ.rules}</p>
      </div>
    </section>`;
  }

  function chatScreen() {
    return ch.view === 'room' && ch.room ? chatRoomMarkup() : roomsListMarkup();
  }

  async function sendChat(where, input) {
    const text = input.value.trim();
    if (!text || ch.sending) return;
    ch.sending = true;
    input.value = '';
    try {
      if (where === 'call') {
        const m = await api('/chat/call', { method: 'POST', body: { text } });
        if (!vc.chat.some(x => x.id === m.id)) vc.chat.push(m);
        vc.notice = '';
      } else {
        const m = await api('/chat/send', { method: 'POST', body: { room: ch.room, text } });
        if (m.room === ch.room && !ch.messages.some(x => x.id === m.id)) ch.messages.push(m);
        ch.error = '';
      }
    } catch (error) {
      // Give the text back so nothing typed is lost, and say why.
      const field = document.getElementById(input.id);
      if (field && !field.value) field.value = text;
      if (where === 'call') vc.notice = error.message; else ch.error = error.message;
    }
    ch.sending = false;
    if (state.screen === 'speak') {
      render();
      scrollChatToEnd();
      document.getElementById(input.id)?.focus();
    }
  }

  async function createRoom(form) {
    const name = form.querySelector('#cx-new-name')?.value || '';
    const topic = form.querySelector('#cx-new-topic')?.value || '';
    if (ch.busy) return;
    ch.busy = true; ch.error = ''; render();
    try {
      const room = await api('/chat/rooms', { method: 'POST', body: { name, topic, level: ch.newLevel || null } });
      ch.creating = false;
      ch.newLevel = '';
      ['cx-new-name', 'cx-new-topic'].forEach(id => { const el = document.getElementById(id); if (el) el.value = ''; });
      ch.busy = false;
      return openChatRoom(room.id);
    } catch (error) {
      ch.error = error.message;
    }
    ch.busy = false;
    render();
  }

  // ------------------------------------------------------- voice messages
  //
  // Tap the microphone, speak (up to a minute), tap send. The recording is a
  // normal file the server stores with the exam recordings; playing one back
  // fetches it with the sign-in token, once, and keeps it for the visit.

  const vm = { rec: null, stream: null, chunks: [], start: 0, timer: null, sending: false };
  const vmSeconds = () => (vm.start ? Math.min(VOICE_MAX_SECONDS, (Date.now() - vm.start) / 1000) : 0);

  async function startVoiceMessage() {
    if (vm.rec || vm.sending) return;
    if (!navigator.mediaDevices?.getUserMedia || !window.MediaRecorder) {
      ch.error = CH_UZ.voiceUnsupported;
      return render();
    }
    stopVoicePlayback();
    let stream;
    try {
      stream = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: true, noiseSuppression: true } });
    } catch {
      ch.error = CH_UZ.voiceNoMic;
      return render();
    }
    if (ch.view !== 'room') { stream.getTracks().forEach(t => t.stop()); return; }
    const type = recorderType();
    let rec;
    try {
      rec = new MediaRecorder(stream, { ...(type ? { mimeType: type } : {}), audioBitsPerSecond: 32000 });
    } catch {
      stream.getTracks().forEach(t => t.stop());
      ch.error = CH_UZ.voiceUnsupported;
      return render();
    }
    vm.stream = stream;
    vm.rec = rec;
    vm.chunks = [];
    vm.room = ch.room;
    rec.ondataavailable = e => { if (e.data?.size) vm.chunks.push(e.data); };
    rec.start(250);
    vm.start = Date.now();
    ch.error = '';
    clearInterval(vm.timer);
    vm.timer = setInterval(() => {
      const el = document.getElementById('vm-time');
      if (el) el.textContent = mmss(vmSeconds());
      // A minute is the limit: send what there is.
      if (vmSeconds() >= VOICE_MAX_SECONDS) finishVoiceMessage(true);
    }, 250);
    render();
  }

  function releaseMic() {
    clearInterval(vm.timer);
    vm.timer = null;
    vm.stream?.getTracks().forEach(t => t.stop());
    vm.stream = null;
  }

  /** Drop a recording in progress (leaving the room, the tab, or pressing ✕). */
  function cancelVoiceMessage() {
    const rec = vm.rec;
    vm.rec = null;
    vm.start = 0;
    if (rec && rec.state !== 'inactive') {
      rec.ondataavailable = null;
      rec.onstop = null;
      try { rec.stop(); } catch { /* already stopped */ }
    }
    releaseMic();
  }

  async function finishVoiceMessage(send) {
    const rec = vm.rec;
    if (!rec) return;
    if (!send) { cancelVoiceMessage(); return render(); }
    const seconds = vmSeconds();
    const room = vm.room;
    vm.rec = null;
    vm.sending = true;
    clearInterval(vm.timer);
    render();
    const blob = await new Promise(resolve => {
      rec.onstop = () => resolve(new Blob(vm.chunks, { type: rec.mimeType || 'audio/webm' }));
      try { rec.stop(); } catch { resolve(new Blob(vm.chunks, { type: rec.mimeType || 'audio/webm' })); }
    });
    releaseMic();
    vm.start = 0;
    try {
      if (seconds < 1 || blob.size < 500) throw new Error(CH_UZ.voiceShort);
      const form = new FormData();
      form.append('room', room);
      form.append('seconds', String(Math.round(seconds)));
      form.append('audio', blob, `voice.${blob.type.includes('mp4') ? 'm4a' : 'webm'}`);
      const m = await api('/chat/voice', { method: 'POST', form });
      if (m.room === ch.room && !ch.messages.some(x => x.id === m.id)) ch.messages.push(m);
      ch.error = '';
    } catch (error) {
      ch.error = error.message;
    }
    vm.sending = false;
    if (chatVisible()) { render(); scrollChatToEnd(); }
  }

  // One player for the whole page, outside the redrawn markup: a new message
  // arriving redraws the list, and must not stop what someone is listening to.
  const vp = { audio: null, id: null, loading: null, urls: new Map() };

  function stopVoicePlayback() {
    if (vp.audio) { vp.audio.pause(); vp.audio.src = ''; }
    vp.audio = null;
    vp.id = null;
    vp.loading = null;
    paintVoice();
  }

  async function toggleVoice(el) {
    const id = el.dataset.vp;
    if (vp.id === id && vp.audio) {
      if (vp.audio.paused) vp.audio.play().catch(() => {}); else vp.audio.pause();
      return paintVoice();
    }
    stopVoicePlayback();
    vp.id = id;
    vp.loading = id;
    vp.seconds = Number(el.dataset.sec) || 1;
    paintVoice();
    try {
      let url = vp.urls.get(id);
      if (!url) {
        const response = await fetch(el.dataset.src, { headers: { Authorization: `Bearer ${state.token}` } });
        if (!response.ok) throw new Error(String(response.status));
        url = URL.createObjectURL(await response.blob());
        vp.urls.set(id, url);
      }
      if (vp.id !== id) return;
      const audio = new Audio(url);
      vp.audio = audio;
      audio.ontimeupdate = paintVoice;
      audio.onpause = paintVoice;
      audio.onplay = paintVoice;
      audio.onended = () => { vp.audio = null; vp.id = null; paintVoice(); };
      vp.loading = null;
      await audio.play();
    } catch {
      if (vp.id === id) { vp.id = null; vp.loading = null; vp.audio = null; }
      ch.error = CH_UZ.voiceFailed;
      if (chatVisible()) render();
    }
    paintVoice();
  }

  /** Show which voice message is playing, and how far along, without redrawing. */
  function paintVoice() {
    root.querySelectorAll('.cx-voice').forEach(el => {
      const on = el.dataset.vp === vp.id;
      const playing = on && vp.audio && !vp.audio.paused;
      el.classList.toggle('is-playing', Boolean(playing));
      el.classList.toggle('is-loading', vp.loading === el.dataset.vp);
      el.querySelector('.cx-play').innerHTML = playing ? PAUSE : PLAY;
      const total = Number(el.dataset.sec) || 1;
      const at = on && vp.audio ? vp.audio.currentTime : 0;
      const frac = on ? Math.min(1, at / total) : 0;
      const bars = el.querySelectorAll('.cx-wave i');
      bars.forEach((b, i) => b.classList.toggle('is-done', on && (i + 0.5) / bars.length <= frac));
      el.querySelector('.cx-dur').textContent = mmss(on && at ? Math.max(0, Math.ceil(total - at)) : total);
    });
  }

  function wireChat() {
    root.querySelectorAll('[data-ch-tab]').forEach(el =>
      el.addEventListener('click', () => {
        if (el.dataset.chTab !== ch.tab) openVoice(el.dataset.chTab);
      }));
    root.querySelectorAll('[data-ch-room]').forEach(el =>
      el.addEventListener('click', () => openChatRoom(el.dataset.chRoom)));
    root.querySelectorAll('[data-ch-compose]').forEach(form =>
      form.addEventListener('submit', event => {
        event.preventDefault();
        sendChat(form.dataset.chCompose, form.querySelector('input[type="text"]'));
      }));
    root.querySelectorAll('[data-ch-report]').forEach(el =>
      el.addEventListener('click', () => {
        ch.reportFor = ch.reportFor === el.dataset.chReport ? null : el.dataset.chReport;
        render();
        document.getElementById('ch-report-why')?.focus();
      }));
    root.querySelectorAll('[data-ch-report-close]').forEach(el =>
      el.addEventListener('click', () => { ch.reportFor = null; render(); }));
    root.querySelectorAll('[data-ch-report-send]').forEach(el =>
      el.addEventListener('click', async () => {
        const reason = document.getElementById('ch-report-why')?.value || '';
        try {
          await api('/chat/report', { method: 'POST', body: { messageId: el.dataset.chReportSend, reason } });
          ch.reportFor = null;
          setState({ notice: CH_UZ.reportSent });
        } catch (error) {
          setState({ error: error.message });
        }
      }));

    // Rooms
    root.querySelectorAll('[data-cx]').forEach(el =>
      el.addEventListener('click', async () => {
        const action = el.dataset.cx;
        if (action === 'back') { backToRooms(); return render(); }
        if (action === 'create-open') { ch.creating = true; ch.notice = ''; render(); return document.getElementById('cx-new-name')?.focus(); }
        if (action === 'create-close') { ch.creating = false; ch.error = ''; return render(); }
        if (action === 'premium') return openTopup({ topupReason: 'premium' });
        if (action === 'seat-close') { ch.seatMenu = null; return render(); }
        if (action === 'close-ask') { ch.confirmClose = true; return render(); }
        if (action === 'close-no') { ch.confirmClose = false; return render(); }
        if (action === 'close-yes') {
          const room = ch.room;
          try {
            await api(`/chat/rooms/${encodeURIComponent(room)}/close`, { method: 'POST' });
          } catch (error) {
            ch.error = error.message;
            return render();
          }
          // The server's 'room-closed' takes everyone back; do it here too in case it is slow.
          if (ch.room === room) { backToRooms({ tellServer: false }); render(); }
        }
      }));
    root.querySelectorAll('[data-cx-level]').forEach(el =>
      el.addEventListener('click', () => { ch.newLevel = el.dataset.cxLevel; render(); }));
    root.querySelectorAll('[data-cx-create]').forEach(form =>
      form.addEventListener('submit', event => { event.preventDefault(); createRoom(form); }));
    root.querySelectorAll('[data-cx-seat]').forEach(el =>
      el.addEventListener('click', () => { ch.seatMenu = ch.seatMenu === el.dataset.cxSeat ? null : el.dataset.cxSeat; render(); }));
    root.querySelectorAll('[data-cx-remove]').forEach(el =>
      el.addEventListener('click', async () => {
        try {
          await api(`/chat/rooms/${encodeURIComponent(ch.room)}/remove`, { method: 'POST', body: { userId: el.dataset.cxRemove } });
          ch.seatMenu = null;
        } catch (error) {
          ch.error = error.message;
        }
        render();
      }));

    // Voice messages
    root.querySelectorAll('[data-vm]').forEach(el =>
      el.addEventListener('click', () => {
        const action = el.dataset.vm;
        if (action === 'start') return startVoiceMessage();
        if (action === 'cancel') return finishVoiceMessage(false);
        if (action === 'send') return finishVoiceMessage(true);
      }));
    root.querySelectorAll('.cx-voice').forEach(el =>
      el.addEventListener('click', () => toggleVoice(el)));
    paintVoice();
  }

  // ========================================================= SHARE A RESULT
  //
  // "Natijani ulashish" (Jamshid, 2026-11-10): a finished full mock becomes a
  // score sheet — always the same design, the site's own colours — drawn here
  // on the student's phone, with a QR that opens englishhub.uz/r/CODE, where
  // anyone can check the score is real. With "audio and feedback" chosen, that
  // page also plays the recordings and shows the feedback, for 30 days.

  const SH_UZ = {
    btn: 'Natijani ulashish',
    title: 'Natijani ulashish',
    sub: "O'qituvchingiz yoki do'stlaringizga natija varaqasini yuboring. Undagi QR kod natija haqiqiy ekanini ko'rsatadi.",
    plain: 'Faqat ball',
    plainBody: 'Natija varaqasi: umumiy ball, daraja va har bir qism. QR havola faqat shuni ko‘rsatadi.',
    full: { speaking: 'Ball + audio + izohlar', writing: 'Ball + tekshirilgan matn + izohlar' },
    fullBody: {
      speaking: "Varaqa bilan birga havola orqali yozuvlaringiz, aytganlaringiz va izohlar ham ochiladi — 30 kun.",
      writing: "Varaqa bilan birga havola orqali tekshirilgan matningiz, xatolar va izohlar ham ochiladi — 30 kun."
    },
    make: 'Natija varaqasini tayyorlash',
    making: 'Tayyorlanmoqda…',
    share: 'Ulashish',
    download: 'Rasmni yuklab olish',
    copy: 'Havolani nusxalash',
    copied: '✓ Nusxalandi',
    friend: "Do'stga yuborish",
    pickFriend: "Kimga yuboramiz?",
    noFriends: "Hali do'stlaringiz yo'q — Do'stlar bo'limida do'st qo'shing.",
    sent: name => `✓ ${name}ga yuborildi`,
    link: 'Havola',
    views: n => `${n} marta ochilgan`,
    until: d => `audio va izohlar ${d} gacha ochiq`,
    stop: "Ulashishni to'xtatish",
    stopSure: "Havola va yuborilgan varaqalardagi QR kod ishlamay qoladi. To'xtatilsinmi?",
    stopped: "Ulashish to'xtatildi. Yangi havola uchun qayta ulashing.",
    close: 'Yopish',
    shareText: (s) => `${s.title}: ${s.score}/75 (${s.level}). Tekshirish: https://${s.url}`,
    friendText: s => `My ${s.title} result: ${s.score}/75 (${s.level})`,
    // the public page
    verified: "Haqiqiy natija — englishhub.uz tasdiqlagan",
    verifiedSub: 'Bu natija English Hub saytida topshirilgan mockdan olingan va o‘zgartirilmagan.',
    gone: 'Bu havola ishlamaydi',
    expired: "Audio va izohlarni ko'rish muddati tugagan — faqat ball ko'rsatiladi.",
    detailsUntil: d => `Audio va izohlar ${d} gacha ochiq.`,
    answers: 'Javoblar',
    question: n => `${n}-savol`,
    said: 'Aytilgani',
    overall: 'Umumiy izoh',
    strengths: 'Kuchli tomonlar',
    improve: 'Ustida ishlash kerak',
    marked: 'Tekshirilgan matn',
    cta: 'Siz ham darajangizni bilib oling',
    loading: 'Yuklanmoqda…'
  };
  const SH_LEVEL = {
    'B1dan quyi': ['B1dan quyi', '0–37 ball'], B1: ['B1 — o‘rta', '38–50 ball'],
    B2: ['B2 — o‘rtadan yuqori', '51–64 ball'], C1: ['C1 — ilg‘or', '65–75 ball']
  };

  const SH_MONTHS = ['yanvar', 'fevral', 'mart', 'aprel', 'may', 'iyun', 'iyul', 'avgust', 'sentabr', 'oktabr', 'noyabr', 'dekabr'];
  const shDay = d => { const x = new Date(d); return `${x.getDate()}-${SH_MONTHS[x.getMonth()]}`; };
  const sh = { key: '', kind: '', id: '', details: false, share: null, sheet: null, img: '', busy: false, error: '', notice: '', friends: null, pick: false, copied: false };
  const shKey = (kind, id) => `${kind}:${id}`;

  /** The button on a result, for the student who owns a finished full mock. */
  function shareButton(kind, r) {
    if (!state.user || state.user.role === 'admin') return '';
    const ok = kind === 'speaking'
      ? r.status === 'completed' && r.mode !== 'practice' && typeof r.overallScore === 'number'
      : r.status === 'completed' && r.mode === 'mock' && r.complete;
    if (!ok) return '';
    return `<button class="btn btn-ghost sh-open" data-sh="open" data-kind="${kind}" data-id="${esc(r.id)}">${icon('share')} ${SH_UZ.btn}</button>`;
  }

  function sharePanel(kind, id) {
    if (sh.key !== shKey(kind, id)) return '';
    const opt = (val, title, body) => `<label class="sh-opt ${sh.details === val ? 'is-on' : ''}">
        <input type="radio" name="sh-details" value="${val ? '1' : '0'}" ${sh.details === val ? 'checked' : ''}>
        <span><strong>${title}</strong><small>${body}</small></span></label>`;
    const s = sh.share;
    const until = s?.detailsUntil ? shDay(s.detailsUntil) : '';
    return `<section class="card sh-card" id="sh-card">
      <div class="row" style="justify-content:space-between;align-items:flex-start;gap:10px">
        <div><h2>${SH_UZ.title}</h2><p class="muted" style="margin-top:4px">${SH_UZ.sub}</p></div>
        <button class="sh-x" data-sh="close" aria-label="${SH_UZ.close}">✕</button>
      </div>
      <div class="sh-opts">${opt(false, SH_UZ.plain, SH_UZ.plainBody)}${opt(true, SH_UZ.full[kind], SH_UZ.fullBody[kind])}</div>
      ${sh.error ? `<div class="alert alert-error">${esc(sh.error)}</div>` : ''}
      ${sh.notice ? `<div class="alert alert-ok">${esc(sh.notice)}</div>` : ''}
      ${sh.img ? `<img class="sh-preview" src="${sh.img}" alt="Natija varaqasi">
        <div class="sh-actions">
          <button class="btn" data-sh="share">📤 ${SH_UZ.share}</button>
          <button class="btn btn-ghost" data-sh="download">⬇ ${SH_UZ.download}</button>
          <button class="btn btn-ghost" data-sh="copy">${sh.copied ? SH_UZ.copied : `🔗 ${SH_UZ.copy}`}</button>
          <button class="btn btn-ghost" data-sh="friend">💬 ${SH_UZ.friend}</button>
        </div>
        ${sh.pick ? `<div class="sh-friends"><strong>${SH_UZ.pickFriend}</strong>${sh.friends === null ? `<span class="spinner"></span>`
          : sh.friends.length ? `<div class="sh-friend-list">${sh.friends.map(f => `<button class="sh-friend" data-sh="send" data-to="${esc(f.id)}" data-name="${esc(f.name)}">${esc(f.name)}</button>`).join('')}</div>`
          : `<p class="muted">${SH_UZ.noFriends}</p>`}</div>` : ''}`
      : `<button class="btn btn-lg btn-block" data-sh="make" ${sh.busy ? 'disabled' : ''}>${sh.busy ? SH_UZ.making : SH_UZ.make}</button>`}
      ${s ? `<p class="sh-status">${SH_UZ.link}: <code>${esc(s.url)}</code> · ${esc(SH_UZ.views(s.views))}${s.details && until ? ` · ${esc(SH_UZ.until(until))}` : ''}
        <button class="link-inline sh-stop" data-sh="stop">${SH_UZ.stop}</button></p>` : ''}
    </section>`;
  }

  async function openShare(kind, id) {
    Object.assign(sh, { key: shKey(kind, id), kind, id, share: null, sheet: null, img: '', busy: false, error: '', notice: '', pick: false, copied: false, details: false });
    render();
    document.getElementById('sh-card')?.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
    try {
      const { share } = await api(`/share/${kind}/${id}`);
      if (sh.key !== shKey(kind, id)) return;
      sh.share = share;
      sh.details = Boolean(share?.details);
      render();
    } catch { /* the panel works without it */ }
  }

  async function makeSheet() {
    if (sh.busy) return;
    sh.busy = true; sh.error = ''; sh.notice = ''; render();
    try {
      const data = await api('/share', { method: 'POST', body: { kind: sh.kind, id: sh.id, details: sh.details } });
      sh.share = data.share; sh.sheet = data.sheet;
      const canvas = await drawSheet(data.sheet);
      sh.canvas = canvas;
      sh.img = canvas.toDataURL('image/png');
    } catch (error) {
      sh.error = error.message;
    }
    sh.busy = false;
    render();
  }

  const shBlob = () => new Promise(resolve => sh.canvas.toBlob(resolve, 'image/png'));
  const shFileName = () => `English-Hub-${String(sh.sheet?.title || 'natija').replace(/[^A-Za-z0-9]+/g, '-')}.png`;

  async function shDownload() {
    const blob = await shBlob();
    const url = URL.createObjectURL(blob);
    const a = Object.assign(document.createElement('a'), { href: url, download: shFileName() });
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 4000);
  }

  async function shShare() {
    const blob = await shBlob();
    const file = new File([blob], shFileName(), { type: 'image/png' });
    const text = SH_UZ.shareText(sh.sheet);
    try {
      if (navigator.canShare?.({ files: [file] })) return await navigator.share({ files: [file], text });
      if (navigator.share) { await shDownload(); return await navigator.share({ text }); }
    } catch (error) {
      if (error?.name === 'AbortError') return; // the student closed the share menu
    }
    await shDownload();
  }

  async function shCopy() {
    try { await navigator.clipboard.writeText(`https://${sh.share.url}`); } catch { window.prompt(SH_UZ.copy, `https://${sh.share.url}`); return; }
    sh.copied = true; render();
    setTimeout(() => { sh.copied = false; if (sh.key) render(); }, 1800);
  }

  async function shFriends() {
    sh.pick = !sh.pick; render();
    if (!sh.pick || sh.friends) return;
    try { sh.friends = (await api('/social/friends')).friends || []; } catch { sh.friends = []; }
    render();
  }

  async function shSend(to, name) {
    sh.error = ''; sh.notice = '';
    try {
      // a JPEG keeps the photo well under the chat's size limit
      const photo = sh.canvas.toDataURL('image/jpeg', 0.9);
      await api(`/social/chats/${to}`, { method: 'POST', body: { photo, text: SH_UZ.friendText(sh.sheet) } });
      sh.notice = SH_UZ.sent(name); sh.pick = false;
    } catch (error) {
      sh.error = error.message;
    }
    render();
  }

  async function shStop() {
    if (!sh.share || !window.confirm(SH_UZ.stopSure)) return;
    try {
      await api(`/share/${sh.share.code}`, { method: 'DELETE' });
      Object.assign(sh, { share: null, sheet: null, img: '', canvas: null, notice: SH_UZ.stopped, pick: false });
    } catch (error) { sh.error = error.message; }
    render();
  }

  root.addEventListener('click', event => {
    const el = event.target.closest('[data-sh]');
    if (!el || !root.contains(el)) return;
    const a = el.dataset.sh;
    if (a === 'open') { event.preventDefault(); return openShare(el.dataset.kind, el.dataset.id); }
    if (a === 'close') { sh.key = ''; return render(); }
    if (a === 'make') return makeSheet();
    if (a === 'share') return shShare();
    if (a === 'download') return shDownload();
    if (a === 'copy') return shCopy();
    if (a === 'friend') return shFriends();
    if (a === 'send') return shSend(el.dataset.to, el.dataset.name);
    if (a === 'stop') return shStop();
  });
  root.addEventListener('change', event => {
    if (event.target.name !== 'sh-details') return;
    sh.details = event.target.value === '1';
    // a sheet already made follows the new choice (same link, same QR)
    if (sh.img) { sh.img = ''; sh.canvas = null; makeSheet(); } else render();
  });

  // ------------------------------------------------------ the score sheet

  /** Letters drawn one by one with extra space between them (canvas letterSpacing is not everywhere yet). */
  function spaced(g, text, x, y, spacing, align = 'left') {
    const chars = [...text];
    const width = chars.reduce((w, ch) => w + g.measureText(ch).width, 0) + spacing * (chars.length - 1);
    let cx = align === 'right' ? x - width : align === 'center' ? x - width / 2 : x;
    const keep = g.textAlign; g.textAlign = 'left';
    for (const ch of chars) { g.fillText(ch, cx, y); cx += g.measureText(ch).width + spacing; }
    g.textAlign = keep;
    return width;
  }
  const spacedWidth = (g, text, spacing) => [...text].reduce((w, ch) => w + g.measureText(ch).width, 0) + spacing * ([...text].length - 1);

  function roundRect(g, x, y, w, h, r) {
    g.beginPath();
    g.moveTo(x + r, y);
    g.arcTo(x + w, y, x + w, y + h, r); g.arcTo(x + w, y + h, x, y + h, r);
    g.arcTo(x, y + h, x, y, r); g.arcTo(x, y, x + w, y, r);
    g.closePath();
  }
  const goldGrad = (g, x0, y0, x1, y1) => { const gr = g.createLinearGradient(x0, y0, x1, y1); gr.addColorStop(0, '#ffe08a'); gr.addColorStop(1, '#e9a514'); return gr; };

  /** The English Hub mark (the same paths as the site's logo), at x, y, size s. */
  function drawMark(g, x, y, s, house = '#f5c451', mic = '#fff', tick = '#e9a514') {
    g.save(); g.translate(x, y); g.scale(s / 100, s / 100);
    g.lineCap = 'round'; g.lineJoin = 'round';
    g.strokeStyle = house; g.lineWidth = 7;
    g.stroke(new Path2D('M10 46L50 12L90 46')); g.stroke(new Path2D('M20 40V88H80V40'));
    g.translate(22, 34); g.scale(0.56, 0.56);
    g.fillStyle = mic; roundRect(g, 33, 8, 34, 54, 17); g.fill();
    g.lineWidth = 6; g.strokeStyle = tick; g.stroke(new Path2D('M41 35L48 42L60 27'));
    g.strokeStyle = mic; g.stroke(new Path2D('M22 44A28 28 0 0 0 78 44')); g.stroke(new Path2D('M50 72V86M38 88H62'));
    g.restore();
  }

  async function drawSheet(d) {
    const fonts = ['800 60px Sora', '700 30px Sora', '600 30px Sora', '500 20px Manrope', '600 20px Manrope', '700 20px Manrope', '800 20px Manrope'];
    try { await Promise.all(fonts.map(f => document.fonts.load(f))); } catch { /* the fallback font still draws */ }
    const W = 1080, H = 1350, L = 72, R = 1008;
    const c = document.createElement('canvas'); c.width = W; c.height = H;
    const g = c.getContext('2d');
    const lav = '#d4d0ff', lav2 = '#bdb8f5', lav3 = '#a9a4e8', gold = '#f5c451', ink = '#0f0d33';

    // ground: the site's indigo, gold light top right, violet bottom left, fine dots
    const dx = Math.sin(158 * Math.PI / 180), dy = -Math.cos(158 * Math.PI / 180);
    const half = (Math.abs(W * dx) + Math.abs(H * dy)) / 2;
    const bg = g.createLinearGradient(W / 2 - dx * half, H / 2 - dy * half, W / 2 + dx * half, H / 2 + dy * half);
    bg.addColorStop(0, '#3b34b5'); bg.addColorStop(0.4, '#241f8c'); bg.addColorStop(0.76, '#16134f'); bg.addColorStop(1, '#0d0b2b');
    g.fillStyle = bg; g.fillRect(0, 0, W, H);
    const glow = (x, y, r, color) => { const gr = g.createRadialGradient(x, y, 0, x, y, r); gr.addColorStop(0, color); gr.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = gr; g.fillRect(0, 0, W, H); };
    glow(994, -54, 520, 'rgba(245,196,81,0.26)');
    glow(-86, 1404, 600, 'rgba(110,100,255,0.5)');
    g.fillStyle = 'rgba(255,255,255,0.06)';
    for (let y = 12; y < H; y += 24) for (let x = 12; x < W; x += 24) { g.beginPath(); g.arc(x, y, 1.3, 0, Math.PI * 2); g.fill(); }

    g.textBaseline = 'alphabetic';
    // header
    drawMark(g, L, 64, 64);
    g.font = '800 34px Sora'; g.fillStyle = '#fff'; g.fillText('English ', 150, 96);
    g.fillStyle = gold; g.fillText('Hub', 150 + g.measureText('English ').width, 96);
    g.font = '800 13px Manrope'; spaced(g, 'FAMILY', 151, 120, 6);
    g.font = '700 15px Manrope';
    const pillW = spacedWidth(g, 'NATIJA VARAQASI', 3) + 36;
    roundRect(g, R - pillW, 77, pillW, 38, 19); g.fillStyle = 'rgba(245,196,81,0.08)'; g.fill();
    g.lineWidth = 1.5; g.strokeStyle = 'rgba(245,196,81,0.6)'; g.stroke();
    g.fillStyle = gold; spaced(g, 'NATIJA VARAQASI', R - pillW + 18, 101, 3);
    const rule = g.createLinearGradient(L, 0, R, 0); rule.addColorStop(0, gold); rule.addColorStop(0.6, 'rgba(245,196,81,0.15)'); rule.addColorStop(1, 'rgba(245,196,81,0)');
    g.fillStyle = rule; g.fillRect(L, 158, R - L, 2);

    // module tag
    const tag = `${d.module === 'writing' ? 'WRITING' : 'SPEAKING'} · TO‘LIQ MOCK`;
    g.font = '800 15px Manrope';
    const tagW = spacedWidth(g, tag, 2.5) + 32 + 28;
    roundRect(g, L, 194, tagW, 38, 10); g.fillStyle = goldGrad(g, L, 194, L + tagW, 232); g.fill();
    g.save(); g.translate(L + 16, 204); g.strokeStyle = ink; g.lineWidth = 2.4; g.lineCap = 'round'; g.lineJoin = 'round'; g.scale(0.75, 0.75);
    if (d.module === 'writing') g.stroke(new Path2D('M4 20h4L19 9l-4-4L4 16z'));
    else { roundRect(g, 9, 3, 6, 11, 3); g.stroke(); g.stroke(new Path2D('M5 11a7 7 0 0 0 14 0M12 18v3')); }
    g.restore();
    g.fillStyle = ink; spaced(g, tag, L + 44, 219, 2.5);

    // name (shrinks to fit), mock and date
    let size = 60;
    g.font = `800 ${size}px Sora`;
    while (g.measureText(d.name).width > R - L && size > 36) { size -= 2; g.font = `800 ${size}px Sora`; }
    let name = d.name;
    while (g.measureText(name).width > R - L && name.length > 4) name = `${name.slice(0, -2)}…`;
    g.fillStyle = '#fff'; g.fillText(name, L, 302);
    g.font = '700 25px Manrope'; g.fillStyle = '#fff'; g.fillText(d.title, L, 350);
    const tw = g.measureText(d.title).width;
    g.font = '600 25px Manrope'; g.fillStyle = lav; g.fillText(` · ${d.date}`, L + tw, 350);

    // the score
    const card = (y, h) => { roundRect(g, L, y, R - L, h, 30); g.fillStyle = 'rgba(255,255,255,0.07)'; g.fill(); g.lineWidth = 1.5; g.strokeStyle = 'rgba(255,255,255,0.14)'; g.stroke(); };
    card(397, 203);
    g.font = '800 150px Sora';
    const num = String(d.score);
    const nGrad = g.createLinearGradient(0, 440, 0, 560); nGrad.addColorStop(0, '#ffe9a8'); nGrad.addColorStop(0.55, gold); nGrad.addColorStop(1, '#e9a514');
    g.fillStyle = nGrad; spaced(g, num, 112, 555, -5);
    const nw = spacedWidth(g, num, -5);
    g.font = '700 36px Sora'; g.fillStyle = lav2; g.fillText('/ 75', 112 + nw + 10, 555);
    const X = 410, SW = 968 - X;
    g.font = '800 46px Sora';
    const bw = g.measureText(d.level).width + 44;
    g.save(); g.shadowColor = 'rgba(233,165,20,0.35)'; g.shadowBlur = 30; g.shadowOffsetY = 10;
    roundRect(g, X, 433, bw, 74, 20); g.fillStyle = goldGrad(g, X, 433, X + bw, 507); g.fill(); g.restore();
    g.fillStyle = ink; g.fillText(d.level, X + 22, 487);
    const lt = SH_LEVEL[d.level] || [d.level, ''];
    g.font = '700 22px Sora'; g.fillStyle = '#fff'; g.fillText(lt[0], X + bw + 16, 463);
    g.font = '600 19px Manrope'; g.fillStyle = lav; g.fillText(`${lt[1]} · CEFR`, X + bw + 16, 491);
    const parts = [38, 13, 14, 11], gap = 3, unit = (SW - gap * 3) / 76;
    const idx = { 'B1dan quyi': 0, B1: 1, B2: 2, C1: 3 }[d.level] ?? -1;
    let sx = X;
    const ticks = ['B1dan quyi', 'B1 · 38', 'B2 · 51', 'C1 · 65'];
    g.font = '700 14px Manrope';
    parts.forEach((p, i) => {
      roundRect(g, sx, 525, p * unit, 14, 4); g.fillStyle = i <= idx ? gold : 'rgba(255,255,255,0.14)'; g.fill();
      g.fillStyle = lav3; g.fillText(ticks[i], sx, 561);
      sx += p * unit + gap;
    });
    // the marker sits in its level's own segment: 0–37, 38–50, 51–64, 65–75
    const sc = Math.min(75, Math.max(0, d.score));
    const mx = X + (sc + 0.5) * unit + (sc >= 65 ? 3 : sc >= 51 ? 2 : sc >= 38 ? 1 : 0) * gap - 3;
    roundRect(g, mx - 4, 512, 14, 40, 7); g.fillStyle = 'rgba(255,255,255,0.25)'; g.fill();
    roundRect(g, mx, 516, 6, 32, 3); g.fillStyle = '#fff'; g.fill();

    // each part
    const top = 628, bottom = 1128;
    card(top, bottom - top);
    if (!d.parts.length) {
      // older mocks were marked before the site kept a score for each part
      g.textAlign = 'center';
      g.font = '700 26px Sora'; g.fillStyle = '#fff'; g.fillText('Qismlar bo‘yicha ball yo‘q', W / 2, (top + bottom) / 2 - 8);
      g.font = '600 19px Manrope'; g.fillStyle = lav2; g.fillText('Bu mock qismlar bo‘yicha ball saqlanishidan oldin tekshirilgan.', W / 2, (top + bottom) / 2 + 26);
      g.textAlign = 'left';
    }
    const rows = d.parts.length || 1, rh = (bottom - top - 24) / rows;
    d.parts.forEach((p, i) => {
      const cy = top + 12 + rh * i + rh / 2;
      if (i) { g.fillStyle = 'rgba(255,255,255,0.1)'; g.fillRect(112, top + 12 + rh * i, SW + (X - 112), 1); }
      g.font = '700 29px Sora'; g.fillStyle = '#fff'; g.fillText(p.name, 112, cy - 2);
      g.font = '600 19px Manrope'; g.fillStyle = lav2; g.fillText(p.desc, 112, cy + 26);
      const pipsW = p.max * 30 + (p.max - 1) * 6, px0 = 968 - 150 - 22 - pipsW;
      for (let k = 0; k < p.max; k++) {
        const x = px0 + k * 36;
        roundRect(g, x, cy - 7, 30, 14, 4); g.fillStyle = 'rgba(255,255,255,0.14)'; g.fill();
        const fill = Math.max(0, Math.min(1, p.band - k));
        if (fill > 0) { g.save(); roundRect(g, x, cy - 7, 30, 14, 4); g.clip(); g.fillStyle = gold; g.fillRect(x, cy - 7, 30 * fill, 14); g.restore(); }
      }
      g.textAlign = 'right';
      g.font = '700 20px Sora'; g.fillStyle = lav2; const ofText = ` / ${p.max}`; g.fillText(ofText, 968, cy + 4);
      const ofW = g.measureText(ofText).width;
      g.font = '800 36px Sora'; g.fillStyle = '#fff'; g.fillText(String(p.band), 968 - ofW, cy + 4);
      g.font = '700 17px Manrope'; g.fillStyle = gold;
      let label = p.label; while (g.measureText(label).width > 260 && label.length > 4) label = `${label.slice(0, -2)}…`;
      g.fillText(label, 968, cy + 30);
      g.textAlign = 'left';
    });

    // check it: QR, link and code
    roundRect(g, L, 1158, 132, 132, 18); g.fillStyle = '#fff'; g.fill();
    const n = d.qr.length, cell = 108 / n;
    g.fillStyle = '#16134f';
    d.qr.forEach((row, y) => [...row].forEach((bit, x) => {
      if (bit === '1') {
        const x0 = Math.round(L + 12 + x * cell), y0 = Math.round(1170 + y * cell);
        g.fillRect(x0, y0, Math.round(L + 12 + (x + 1) * cell) - x0, Math.round(1170 + (y + 1) * cell) - y0);
      }
    }));
    g.font = '700 21px Sora'; g.fillStyle = gold; g.fillText('Haqiqiyligini tekshiring', 230, 1206);
    g.font = '600 17px Manrope'; g.fillStyle = lav; g.fillText('QR kodni skanerlang yoki oching:', 230, 1236);
    const chip = (text, x) => {
      g.font = '800 17px Manrope';
      const w = spacedWidth(g, text, 2) + 16;
      roundRect(g, x, 1249, w, 26, 6); g.fillStyle = 'rgba(255,255,255,0.1)'; g.fill();
      g.fillStyle = '#fff'; spaced(g, text, x + 8, 1268, 2);
      return w;
    };
    let fx = 230 + chip(d.url, 230) + 8;
    g.font = '600 17px Manrope'; g.fillStyle = lav; g.fillText('· kod', fx, 1268);
    fx += g.measureText('· kod').width + 8;
    chip(d.code, fx);
    g.textAlign = 'right';
    g.font = '800 24px Sora'; g.fillStyle = '#fff'; g.fillText('englishhub.uz', R, 1216);
    g.font = '700 17px Manrope'; g.fillStyle = lav3; g.fillText('CEFR Speaking & Writing', R, 1242);
    g.textAlign = 'left';
    return c;
  }

  // -------------------------------------------- englishhub.uz/r/CODE (public)

  const shPub = { code: '', data: null, error: '', img: '' };

  async function openShared(code) {
    shPub.code = code; shPub.data = null; shPub.error = ''; shPub.img = '';
    go('shared');
    try {
      shPub.data = await api(`/r/${encodeURIComponent(code)}`);
      shPub.img = (await drawSheet(shPub.data.sheet)).toDataURL('image/png');
    } catch (error) {
      shPub.error = error.message;
    }
    if (state.screen === 'shared') render();
  }

  function sharedScreen() {
    const cta = state.user ? '' : `<section class="card sh-cta"><strong>${SH_UZ.cta}</strong><p class="muted">englishhub.uz — CEFR Speaking va Writing mocklari, rasmiy 75 ballik shkala bo‘yicha.</p><button class="btn" data-go="signup">Boshlash</button></section>`;
    if (shPub.error) return `<section class="card sh-gone"><h2>${SH_UZ.gone}</h2><p class="muted" style="margin-top:6px">${esc(shPub.error)}</p></section>${cta}`;
    const d = shPub.data;
    if (!d) return `<div class="center-note"><span class="spinner"></span><p style="margin-top:12px">${SH_UZ.loading}</p></div>`;
    const s = d.sheet;
    const det = d.details;
    const until = d.detailsUntil ? shDay(d.detailsUntil) : '';
    const list = (title, items) => (items?.length ? `<div style="margin-top:12px"><div class="section-title">${title}</div><ul class="pill-list">${items.map(x => `<li>${esc(x)}</li>`).join('')}</ul></div>` : '');
    let details = '';
    if (det && s.module === 'speaking') {
      details = `${det.feedback ? `<section class="card"><h2>${SH_UZ.overall}</h2><p style="margin-top:8px">${esc(det.feedback)}</p>${det.reasoning ? `<p class="muted" style="margin-top:10px">${esc(det.reasoning)}</p>` : ''}${list(SH_UZ.strengths, det.strengths)}${list(SH_UZ.improve, det.improvements)}</section>` : ''}
        <h2 class="sh-h2">${SH_UZ.answers}</h2>
        ${det.answers.map(a => `<section class="card sh-answer">
          <div class="row" style="justify-content:space-between;gap:8px"><strong>${SH_UZ.question(a.n)}</strong>${a.part ? `<span class="badge">Part ${esc(a.part)}</span>` : ''}</div>
          ${a.question ? `<p class="sh-q">${esc(a.question)}</p>` : ''}
          ${a.audio ? `<audio controls preload="none" src="${esc(a.audio)}"></audio>` : ''}
          ${a.said ? `<div class="section-title" style="margin-top:10px">${SH_UZ.said}</div><div class="transcript" style="margin-top:6px">${esc(a.said)}</div>` : ''}
          ${a.feedback ? `<p class="muted" style="margin-top:10px">${esc(a.feedback)}</p>` : ''}
        </section>`).join('')}`;
    } else if (det && s.module === 'writing') {
      details = `${det.feedback ? `<section class="card"><h2>${SH_UZ.overall}</h2><p style="margin-top:8px">${esc(det.feedback)}</p>${list(SH_UZ.strengths, det.strengths)}${list(SH_UZ.improve, det.improvements)}</section>` : ''}
        ${det.parts.map(p => `<section class="card wr-part">
          <div class="row" style="justify-content:space-between;align-items:baseline;gap:12px;flex-wrap:wrap">
            <div><h3>${esc(p.name)}</h3><div class="muted" style="font-size:13px">${esc(p.desc)} · ${p.words} so‘z</div></div>
            <div class="wr-band"><strong>${p.band}</strong><span class="muted"> / ${p.max}</span><div class="muted" style="font-size:13px;text-align:right">${esc(p.label)}</div></div>
          </div>
          ${p.task ? `<p class="muted" style="margin-top:12px;font-size:14px"><strong>Topshiriq:</strong> ${esc(p.task)}</p>` : ''}
          <div style="margin-top:14px"><div class="section-title">${SH_UZ.marked}</div><div class="wr-script">${markedScript(p.segments || [])}</div></div>
          ${p.reasoning ? `<p style="margin-top:12px">${esc(p.reasoning)}</p>` : ''}
          ${p.feedback ? `<p class="muted" style="margin-top:8px">${esc(p.feedback)}</p>` : ''}
        </section>`).join('')}`;
    }
    return `<div class="sh-page">
      <div class="sh-verified">✓ <span><strong>${SH_UZ.verified}</strong><small>${SH_UZ.verifiedSub}</small></span></div>
      ${shPub.img ? `<img class="sh-sheet" src="${shPub.img}" alt="${esc(`${s.name} — ${s.title}: ${s.score}/75, ${s.level}`)}">` : ''}
      ${det && until ? `<p class="muted sh-note">${esc(SH_UZ.detailsUntil(until))}</p>` : d.detailsExpired ? `<p class="muted sh-note">${SH_UZ.expired}</p>` : ''}
      ${details}
      ${cta}
    </div>`;
  }

  // ============================================================ AI USTOZ
  //
  // A live voice speaking coach (Google Gemini Live). The browser opens a
  // WebSocket to Google with a single-use token from our server, streams the
  // microphone as 16 kHz PCM, plays the 24 kHz PCM reply, and answers the
  // model's tool calls (real mock questions) from our own API. Feedback comes
  // in Uzbek. 18+ only, by Google's terms — see services/SpeakingAssistant.js.

  /*
   * The teachers students talk to. Lesley is an original animated robot
   * (public/robot.js): her face changes with what she is doing and with the
   * mood of what she says. Voice and manner are set on the server
   * (CHARACTERS in services/SpeakingAssistant.js) under the same id.
   */
  const AI_CHARACTERS = [
    { id: 'lesley', name: 'Lesley', role: 'English teacher', kind: 'robot', thumb: '/assistants/robot.svg' }
  ];
  const aiCharacter = () => AI_CHARACTERS.find(c => c.id === ai.character) || AI_CHARACTERS[0];

  const AI_UZ = {
    tab: 'AI Ustoz',
    sub: "AI Ustoz bilan ovozli suhbat: mock savollari, kundalik suhbat va o'zbekcha izoh.",
    soonTitle: 'AI Ustoz tez orada',
    soonBody: "Bu bo'lim hali ishga tushirilmagan. Ustozingiz sozlagandan keyin shu yerda ochiladi.",
    gateTitle: 'AI Ustoz bilan gaplashing',
    gateBody: "Sun'iy intellekt bilan jonli ovozli suhbat — xuddi telefonda gaplashgandek.",
    gatePoints: [
      'Istalgan mockning savollarini so\'rang: "Mock 5, Part 2 savollarini bering"',
      "Javobingizdan keyin o'zbek tilida izoh: xatolar, to'g'ri variant va taxminiy daraja",
      'Yoki shunchaki ingliz tilida kundalik mavzularda suhbatlashing'
    ],
    gateNotice: "AI Ustoz Google Gemini orqali ishlaydi. Google xizmatni yaxshilash uchun suhbatlarni ko'rib chiqishi mumkin, shuning uchun shaxsiy ma'lumotlaringizni (to'liq ism, manzil, telefon, parol) aytmang.",
    gateTick: 'Men 18 yoshdan kattaman va yuqoridagi shartlarga roziman',
    gateGo: 'Davom etish',
    start: 'Suhbatni boshlash',
    end: 'Tugatish',
    mute: "Mikrofonni o'chirish",
    unmute: 'Mikrofonni yoqish',
    connecting: 'Ulanmoqda…',
    listening: 'Tinglayapman — gapiring',
    speaking: name => `${name} gapiryapti…`,
    thinking: "O'ylayapti…",
    muted: "Mikrofon o'chiq",
    ended: 'Suhbat tugadi.',
    left: (n, l) => `Bugun: ${l - n}/${l} suhbat qoldi`,
    headphones: 'Maslahat: quloqchin taqsangiz, AI o\'z ovozini eshitib qolmaydi.',
    tryTitle: 'Masalan, ayting:',
    tries: ['Mock 3, Part 1.1 savollarini bering', 'Random Part 2 savol bering', 'Part 3 bo\'yicha mashq qilaylik', "Let's just chat about my day"],
    you: 'Siz',
    choose: 'Kim bilan gaplashasiz?',
    isAi: "Sun'iy intellekt ustoz",
    noMic: "Mikrofonga ruxsat berilmadi. Brauzer sozlamalaridan ruxsat bering.",
    lost: "Aloqa uzildi. Yana boshlash uchun tugmani bosing.",
    pictures: 'Rasmlar'
  };

  const ai = {
    status: null,        // { available, adult, used, limit, left }
    loading: false,
    error: '',
    tick: false,
    phase: 'idle',       // idle | connecting | live | ended
    activity: 'listening',
    muted: false,
    turns: [],           // { who: 'you'|'ai'|'pics', text, images }
    ws: null,
    mic: null,           // { stream, ctx, node, source }
    out: null,           // { ctx, next, sources:Set }
    pending: '',         // text to send once the session is ready
    level: 0,
    character: store.get('aiCharacter') || 'lesley',
    portrait: null,      // { canvas, instance } while her face is on screen
    mode: 'chat'         // 'homework': checking A2 speaking homework on the homework page (2026-12-11)
  };

  /** The screen where this session shows: AI Ustoz in Klub, or the A2 speaking homework page. */
  const aiOnScreen = () => (ai.mode === 'homework' ? state.screen === 'plan-speak' : state.screen === 'speak' && ch.tab === 'ai');

  async function loadAssistant() {
    ai.loading = true;
    try {
      ai.status = await api('/assistant/status');
      ai.error = '';
    } catch (error) {
      ai.error = error.message;
    }
    ai.loading = false;
    if ((state.screen === 'speak' && ch.tab === 'ai') || state.screen === 'plan-speak') render();
  }

  function aiScreen() {
    if (ai.loading || !ai.status) return `<div class="center-note"><span class="spinner"></span></div>`;
    const s = ai.status;
    if (!s.available) {
      return `<section class="card ai-card"><h2>${AI_UZ.soonTitle}</h2><p class="muted" style="margin-top:6px">${AI_UZ.soonBody}</p></section>`;
    }
    if (!s.adult) {
      return `<section class="card ai-card ai-gate">
        <div class="ai-gate-faces">${AI_CHARACTERS.map(c => `<img src="${esc(c.thumb)}" alt="${esc(c.name)}">`).join('')}</div>
        <h2>${AI_UZ.gateTitle}</h2>
        <p class="muted">${AI_UZ.gateBody}</p>
        <ul class="ai-points">${AI_UZ.gatePoints.map(p => `<li>${esc(p)}</li>`).join('')}</ul>
        <p class="ai-notice">${esc(AI_UZ.gateNotice)}</p>
        <label class="ai-tick"><input type="checkbox" id="ai-tick" ${ai.tick ? 'checked' : ''}> <span>${AI_UZ.gateTick}</span></label>
        ${ai.error ? `<div class="alert alert-error">${esc(ai.error)}</div>` : ''}
        <button class="btn btn-lg btn-block" data-ai="confirm" ${ai.tick ? '' : 'disabled'}>${AI_UZ.gateGo}</button>
      </section>`;
    }

    const live = ai.phase === 'live' || ai.phase === 'connecting';
    const status = ai.phase === 'connecting' ? AI_UZ.connecting
      : ai.phase === 'live' ? (ai.muted ? AI_UZ.muted : ai.activity === 'speaking' ? AI_UZ.speaking(aiCharacter().name) : ai.activity === 'thinking' ? AI_UZ.thinking : AI_UZ.listening)
      : ai.phase === 'ended' ? AI_UZ.ended : '';
    const left = s.limit ? `<span class="ai-left">${esc(AI_UZ.left(s.used, s.limit))}</span>` : '';

    const turns = ai.turns.map(t => t.who === 'pics'
      ? `<div class="ai-pics"><div class="ai-pics-label">${AI_UZ.pictures}</div><div class="ai-pics-row">${t.images.map(src => `<img data-authsrc="${esc(src)}" alt="">`).join('')}</div></div>`
      : `<div class="cx-row ${t.who === 'you' ? 'is-mine' : ''}">
          ${t.who === 'ai' ? `<img class="ch-av ai-av-face" src="${esc(aiCharacter().thumb)}" alt="">` : ''}
          <div class="cx-col">
            <div class="cx-bubble">${esc(t.text)}</div>
          </div>
        </div>`).join('');

    const who = aiCharacter();
    const picker = AI_CHARACTERS.length > 1 && !live ? `
        <div class="ai-pick" role="radiogroup" aria-label="${esc(AI_UZ.choose)}">
          ${AI_CHARACTERS.map(c => `<button class="ai-pick-btn ${c.id === who.id ? 'is-on' : ''}" role="radio" aria-checked="${c.id === who.id}" data-ai-character="${esc(c.id)}">
            <img src="${esc(c.thumb)}" alt=""><span>${esc(c.name)}</span></button>`).join('')}
        </div>` : '';

    return `<section class="ai-stage has-scene has-robot ${live ? 'is-live' : ''} is-${ai.phase} act-${ai.activity}">
        <div id="ai-face" class="ai-robot" data-persist="robot-${esc(who.id)}" role="img" aria-label="${esc(who.name)}"></div>
        <div class="ai-scene-top">
          <div class="ai-face-name"><strong>${esc(who.name)}</strong><span>${esc(AI_UZ.isAi)}</span></div>
          ${left}
        </div>
        ${picker}
        <div class="ai-scene-bottom">
        <div class="ai-status" id="ai-status" role="status">${esc(status)}</div>
        <div class="ai-controls">
          ${live
            ? `<button class="vr-btn ${ai.muted ? 'is-on' : ''}" data-ai="mute"><span class="vr-btn-ic">${icon('mic')}</span><span>${ai.muted ? AI_UZ.unmute : AI_UZ.mute}</span></button>
               <button class="vr-btn vc-leave" data-ai="end"><span class="vr-btn-ic">${CLOSE_X}</span><span>${AI_UZ.end}</span></button>`
            : `<button class="btn btn-lg ai-start" data-ai="start" ${s.left === 0 ? 'disabled' : ''}>${icon('mic')} ${AI_UZ.start}</button>`}
        </div>
        <p class="ai-hint">${AI_UZ.headphones}</p>
        </div>
      </section>
      ${ai.error ? `<div class="alert alert-warn">${esc(ai.error)}</div>` : ''}
      <section class="ai-try">
        <div class="cx-section">${AI_UZ.tryTitle}</div>
        <div class="ai-chips">${AI_UZ.tries.map(t => `<button class="ai-chip" data-ai-say="${esc(t)}">${esc(t)}</button>`).join('')}</div>
      </section>
      ${ai.turns.length ? `<section class="card ai-log"><div class="ch-list cx-msgs ai-msgs" id="ai-log" data-keep-scroll>${turns}</div></section>` : ''}`;
  }

  // ----- conversation log, updated in place (transcripts arrive word by word)

  function aiAppend(who, text) {
    if (!text) return;
    const last = ai.turns[ai.turns.length - 1];
    if (last && last.who === who && !last.closed) last.text += text;
    else ai.turns.push({ who, text });
    paintAiLog();
  }

  function aiCloseTurns() {
    for (const t of ai.turns) t.closed = true;
  }

  let aiPaintQueued = false;
  function paintAiLog() {
    if (aiPaintQueued) return;
    aiPaintQueued = true;
    requestAnimationFrame(() => {
      aiPaintQueued = false;
      if (aiOnScreen()) render();
    });
  }

  function setActivity(activity) {
    if (ai.activity === activity) return;
    ai.activity = activity;
    setPortraitMode();
    const stage = root.querySelector('.ai-stage');
    if (stage) {
      stage.classList.remove('act-listening', 'act-speaking', 'act-thinking');
      stage.classList.add(`act-${activity}`);
    }
    const el = document.getElementById('ai-status');
    if (el && ai.phase === 'live') {
      el.textContent = ai.muted ? AI_UZ.muted : activity === 'speaking' ? AI_UZ.speaking(aiCharacter().name) : activity === 'thinking' ? AI_UZ.thinking : AI_UZ.listening;
    }
  }

  // ----- audio out: 24 kHz 16-bit PCM chunks, played back to back

  function playPcm(base64) {
    if (!ai.out) {
      const Ctx = window.AudioContext || window.webkitAudioContext;
      const ctx = new Ctx({ sampleRate: 24000 });
      const analyser = ctx.createAnalyser();
      analyser.fftSize = 512;
      analyser.smoothingTimeConstant = 0.2;
      analyser.connect(ctx.destination);
      ai.out = { ctx, analyser, next: 0, sources: new Set(), buf: new Float32Array(512) };
    }
    const { ctx } = ai.out;
    const bytes = Uint8Array.from(atob(base64), c => c.charCodeAt(0));
    const samples = new Int16Array(bytes.buffer, 0, Math.floor(bytes.length / 2));
    const buffer = ctx.createBuffer(1, samples.length, 24000);
    const channel = buffer.getChannelData(0);
    for (let i = 0; i < samples.length; i++) channel[i] = samples[i] / 32768;
    const src = ctx.createBufferSource();
    src.buffer = buffer;
    src.connect(ai.out.analyser);
    const at = Math.max(ctx.currentTime + 0.03, ai.out.next);
    src.start(at);
    ai.out.next = at + buffer.duration;
    ai.out.sources.add(src);
    src.onended = () => {
      ai.out?.sources.delete(src);
      if (ai.out && !ai.out.sources.size) { setActivity('listening'); if (ai.mode === 'homework') lhw.aiEnds.push(Date.now()); }
    };
    setActivity('speaking');
  }

  /** How loud her voice is right now, 0..1: how far her mouth opens. */
  function aiVoiceLevel() {
    const out = ai.out;
    if (!out || !out.sources.size) return 0;
    out.analyser.getFloatTimeDomainData(out.buf);
    let sum = 0;
    for (let i = 0; i < out.buf.length; i++) sum += out.buf[i] * out.buf[i];
    const rms = Math.sqrt(sum / out.buf.length);
    return Math.min(1, Math.pow(Math.max(0, rms - 0.012) / 0.13, 0.8));
  }

  /** Her face on screen: started once, kept alive across redraws. */
  function mountPortrait() {
    const el = document.getElementById('ai-face');
    if (!el || !window.RobotFace) {
      if (ai.portrait && !ai.portrait.canvas.isConnected) { ai.portrait.instance.destroy(); ai.portrait = null; }
      return;
    }
    if (ai.portrait?.canvas === el) return setPortraitMode();
    ai.portrait?.instance.destroy();
    ai.portrait = { canvas: el, instance: window.RobotFace.mount(el, { getLevel: aiVoiceLevel }) };
    setPortraitMode();
  }

  /** Asleep before and after a call, waking while it connects, then what she is doing. */
  function setPortraitMode() {
    const mode = ai.phase === 'live' ? ai.activity : ai.phase === 'connecting' ? 'connecting' : 'sleeping';
    ai.portrait?.instance.setMode(mode);
  }

  /*
   * Her mood, from the words she is saying (English or Uzbek). Strong praise
   * gives heart eyes, praise a happy face, surprise wide eyes, and mistakes or
   * comfort a sympathetic face. Each lasts a few seconds, then she goes back
   * to talking or listening.
   */
  const AI_MOODS = [
    // her polite reminder when the student was rude or asked for something inappropriate
    ['angry', /(keep it polite|be polite|that's not (nice|okay|appropriate|polite)|not appropriate|i can't help with that|odobli gaplash|odobsiz|haqorat|bunday so'z)/i],
    ['love', /\b(excellent|perfect|fantastic|brilliant|outstanding|amazing job|love (it|that)|ajoyib|a'lo|barakalla|zo'r[- ]zo'r|mukammal)\b/i],
    ['surprised', /\b(wow|really\?|oh!|no way|interesting|surprising|voy|rostdanmi|qiziq)\b/i],
    ['sad', /\b(sorry|don't worry|mistake|unfortunately|oops|not quite|that's okay|afsus|xato|tashvishlanmang|kechirasiz|qo'rqmang)\b/i],
    ['joy', /\b(great|good job|well done|nice|good|correct|right|exactly|haha|yaxshi|to'g'ri|zo'r|juda yaxshi|qoyil)\b/i]
  ];
  let aiMoodText = '';
  let aiStudentText = '';
  let aiRude = null;   // built from the session's word list: swear words and insults

  /** The student swore or insulted her: a cute angry face, at once. */
  function aiStudentMood(text) {
    if (!aiRude) return;
    aiStudentText = (aiStudentText + text).slice(-60);
    if (aiRude.test(aiStudentText)) {
      ai.portrait?.instance.setMood?.('angry', 4000);
      aiStudentText = '';
    }
  }
  function aiMoodFrom(text) {
    aiMoodText = (aiMoodText + text).slice(-80);
    for (const [mood, re] of AI_MOODS) {
      if (re.test(aiMoodText)) {
        ai.portrait?.instance.setMood?.(mood, mood === 'love' ? 3000 : mood === 'angry' ? 4000 : 3600);
        aiMoodText = '';
        return;
      }
    }
  }

  /** The student started talking over the AI: stop its voice at once. */
  function stopPlayback() {
    if (!ai.out) return;
    for (const src of ai.out.sources) { try { src.stop(); } catch { /* already ended */ } }
    ai.out.sources.clear();
    ai.out.next = 0;
    if (ai.mode === 'homework') lhw.aiEnds.push(Date.now());
  }

  // ----- audio in: microphone -> 16 kHz 16-bit PCM, ~100 ms chunks

  async function startMic() {
    const stream = await navigator.mediaDevices.getUserMedia({
      audio: { echoCancellation: true, noiseSuppression: true, autoGainControl: true, channelCount: 1 }
    });
    const Ctx = window.AudioContext || window.webkitAudioContext;
    const ctx = new Ctx();
    const source = ctx.createMediaStreamSource(stream);
    const node = ctx.createScriptProcessor(4096, 1, 1);
    const ratio = ctx.sampleRate / 16000;
    node.onaudioprocess = event => {
      if (!ai.ws || ai.ws.readyState !== 1 || ai.muted || ai.phase !== 'live') return;
      const input = event.inputBuffer.getChannelData(0);
      const outLength = Math.floor(input.length / ratio);
      const pcm = new Int16Array(outLength);
      let sum = 0;
      for (let i = 0; i < outLength; i++) {
        // Average the samples that fall into each 16 kHz slot (simple low-pass).
        const from = Math.floor(i * ratio);
        const to = Math.min(input.length, Math.floor((i + 1) * ratio));
        let acc = 0;
        for (let j = from; j < to; j++) acc += input[j];
        const v = Math.max(-1, Math.min(1, acc / Math.max(1, to - from)));
        sum += v * v;
        pcm[i] = v < 0 ? v * 32768 : v * 32767;
      }
      ai.level = Math.sqrt(sum / Math.max(1, outLength));
      if (ai.mode === 'homework') lhwKeepPcm(pcm);
      const orb = document.getElementById('ai-orb');
      if (orb) orb.style.setProperty('--lvl', Math.min(1, ai.level * 6).toFixed(2));
      let binary = '';
      const bytes = new Uint8Array(pcm.buffer);
      for (let i = 0; i < bytes.length; i += 0x8000) binary += String.fromCharCode(...bytes.subarray(i, i + 0x8000));
      ai.ws.send(JSON.stringify({ realtimeInput: { audio: { data: btoa(binary), mimeType: 'audio/pcm;rate=16000' } } }));
    };
    source.connect(node);
    // A ScriptProcessor only runs while connected to the output; it writes silence.
    node.connect(ctx.destination);
    ai.mic = { stream, ctx, node, source };
  }

  function stopMic() {
    const m = ai.mic;
    ai.mic = null;
    if (!m) return;
    try { m.node.disconnect(); m.source.disconnect(); } catch { /* gone */ }
    m.stream.getTracks().forEach(t => t.stop());
    m.ctx.close().catch(() => {});
  }

  // ----- the session

  async function startAssistant(firstText = '', mode = 'chat') {
    if (ai.phase === 'connecting' || ai.phase === 'live') {
      if (ai.mode !== mode) endAssistant({ quiet: true });
      else {
        if (firstText) sendAiText(firstText);
        return;
      }
    }
    ai.mode = mode;
    if (mode === 'homework') lhwResetAudio();
    ai.error = '';
    ai.phase = 'connecting';
    ai.turns = [];
    ai.pending = firstText;
    ai.muted = false;
    render();
    try {
      await startMic();
    } catch {
      ai.phase = 'idle';
      ai.error = AI_UZ.noMic;
      return render();
    }
    let session;
    try {
      session = await api('/assistant/session', { method: 'POST', body: { character: aiCharacter().id, mode } });
    } catch (error) {
      stopMic();
      ai.phase = 'idle';
      ai.error = error.message;
      return render();
    }
    if (ai.status && mode === 'homework') ai.status.homework = { ...(ai.status.homework || {}), left: session.homeworkLeft };
    else if (ai.status) { ai.status.used = (ai.status.used || 0) + 1; ai.status.left = session.left; }
    // Rude words, matched at the start of a word ("class" and "assume" are fine).
    try {
      const words = (session.rudeWords || []).map(w => w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'));
      aiRude = words.length ? new RegExp(`(^|[^\\p{L}])(${words.join('|')})`, 'iu') : null;
    } catch { aiRude = null; }
    aiStudentText = '';

    const ws = new WebSocket(session.url);
    ai.ws = ws;
    ws.onopen = () => ws.send(JSON.stringify(session.setup));
    ws.onmessage = async event => {
      const raw = typeof event.data === 'string' ? event.data : await event.data.text();
      let msg;
      try { msg = JSON.parse(raw); } catch { return; }
      onAiMessage(msg);
    };
    ws.onerror = () => { ai.error = AI_UZ.lost; };
    ws.onclose = event => {
      if (ai.ws !== ws) return;
      const wasLive = ai.phase === 'live' || ai.phase === 'connecting';
      endAssistant({ quiet: true });
      if (wasLive && event.code !== 1000) {
        ai.error = event.reason ? `${AI_UZ.lost} (${event.reason})` : AI_UZ.lost;
      }
      if (aiOnScreen()) render();
    };
  }

  function sendAiText(text) {
    if (!ai.ws || ai.ws.readyState !== 1 || ai.phase !== 'live') { ai.pending = text; return; }
    aiCloseTurns();
    aiAppend('you', text);
    aiCloseTurns();
    ai.ws.send(JSON.stringify({ realtimeInput: { text } }));
    setActivity('thinking');
  }

  async function onAiMessage(msg) {
    if (msg.setupComplete) {
      ai.phase = 'live';
      setActivity('listening');
      render();
      // Ask it to greet, or pass on what the student tapped before connecting.
      const first = ai.pending || 'Hello!';
      ai.pending = '';
      if (first === 'Hello!' && ai.mode === 'homework') ai.ws.send(JSON.stringify({ realtimeInput: { text: `Hello! (The student has just opened the speaking homework page.${lhwNext() ? ` Their next open mock is ${lhwName(lhwNext())}.` : ''})` } }));
      else if (first === 'Hello!') ai.ws.send(JSON.stringify({ realtimeInput: { text: 'Hello! (The student has just opened AI Ustoz.)' } }));
      else sendAiText(first);
      return;
    }
    const sc = msg.serverContent;
    if (sc) {
      if (sc.interrupted) { stopPlayback(); setActivity('listening'); }
      if (sc.inputTranscription?.text) {
        if (ai.turns.length && ai.turns[ai.turns.length - 1].who === 'ai') aiCloseTurns();
        aiAppend('you', sc.inputTranscription.text);
        aiStudentMood(sc.inputTranscription.text);
        if (ai.mode === 'homework') { lhw.you.push(Date.now()); lhw.said.push({ t: Date.now(), text: sc.inputTranscription.text }); }
      }
      if (sc.outputTranscription?.text) {
        if (ai.turns.length && ai.turns[ai.turns.length - 1].who === 'you') aiCloseTurns();
        aiAppend('ai', sc.outputTranscription.text);
        aiMoodFrom(sc.outputTranscription.text);
      }
      for (const part of sc.modelTurn?.parts || []) {
        if (part.inlineData?.data && /audio/.test(part.inlineData.mimeType || 'audio')) playPcm(part.inlineData.data);
      }
      if (sc.turnComplete) aiCloseTurns();
    }
    if (msg.toolCall?.functionCalls?.length) {
      setActivity('thinking');
      const functionResponses = [];
      for (const call of msg.toolCall.functionCalls) {
        let result;
        try {
          if (call.name === 'get_mock_questions') {
            const q = new URLSearchParams();
            if (call.args?.mock !== undefined && call.args?.mock !== null) q.set('mock', call.args.mock);
            q.set('part', call.args?.part || '');
            result = await api(`/assistant/questions?${q}`);
            if (result?.images?.length) {
              aiCloseTurns();
              ai.turns.push({ who: 'pics', images: result.images, closed: true });
              paintAiLog();
            }
          } else if (call.name === 'list_mocks') {
            result = await api('/assistant/mocks');
          } else if (ai.mode === 'homework' && LHW_TOOLS[call.name]) {
            result = await LHW_TOOLS[call.name](call.args || {});
          } else {
            result = { error: `Unknown tool ${call.name}` };
          }
        } catch (error) {
          result = { error: error.message };
        }
        // The model does not need the picture addresses; the student sees them.
        const { images, ...forModel } = result || {};
        functionResponses.push({ id: call.id, name: call.name, response: { result: { ...forModel, picturesShownToStudent: Boolean(images?.length) } } });
      }
      if (ai.ws?.readyState === 1) ai.ws.send(JSON.stringify({ toolResponse: { functionResponses } }));
    }
    if (msg.goAway) {
      // Google is about to close the connection (session length limit).
      ai.error = AI_UZ.lost;
    }
  }

  function endAssistant({ quiet = false } = {}) {
    const ws = ai.ws;
    ai.ws = null;
    if (ws && ws.readyState <= 1) { try { ws.close(1000); } catch { /* closed */ } }
    stopMic();
    stopPlayback();
    if (ai.out) { ai.out.ctx.close().catch(() => {}); ai.out = null; }
    if (ai.phase === 'live' || ai.phase === 'connecting') ai.phase = ai.turns.length ? 'ended' : 'idle';
    aiCloseTurns();
    if (!quiet && aiOnScreen()) render();
  }

  function wireAssistant() {
    if (ch.tab !== 'ai') { mountPortrait(); return; }
    mountPortrait();
    root.querySelectorAll('[data-ai-character]').forEach(el =>
      el.addEventListener('click', () => {
        if (ai.phase === 'live' || ai.phase === 'connecting') return;
        ai.character = el.dataset.aiCharacter;
        store.set('aiCharacter', ai.character);
        render();
      }));
    document.getElementById('ai-tick')?.addEventListener('change', event => { ai.tick = event.target.checked; render(); });
    root.querySelectorAll('[data-ai]').forEach(el =>
      el.addEventListener('click', async () => {
        const action = el.dataset.ai;
        if (action === 'confirm') {
          try {
            await api('/assistant/confirm-age', { method: 'POST', body: { adult: true } });
            ai.status = { ...ai.status, adult: true };
            ai.error = '';
          } catch (error) {
            ai.error = error.message;
          }
          return render();
        }
        if (action === 'start') return startAssistant();
        if (action === 'end') return endAssistant();
        if (action === 'mute') {
          ai.muted = !ai.muted;
          return render();
        }
      }));
    root.querySelectorAll('[data-ai-say]').forEach(el =>
      el.addEventListener('click', () => startAssistant(el.dataset.aiSay)));
  }

  // ============================================================== INSTALL
  /**
   * "Ilovani o'rnatish": put the site on the home screen like an app.
   *
   * Android/Chrome offers a one-tap install (beforeinstallprompt); when it
   * doesn't, and on iPhone, the screen shows the steps by hand. If an APK has
   * been uploaded to /downloads it is offered too — the check is a HEAD
   * request, so the button only appears once the file is really there.
   */
  const APK_URL = '/downloads/EnglishHubFamily.apk';
  const inst = { prompt: null, installed: false, apk: false };

  if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
      navigator.serviceWorker.register('/sw.js').catch(() => { /* the site works without it */ });
    });
  }
  window.addEventListener('beforeinstallprompt', event => {
    event.preventDefault();
    inst.prompt = event;
    if (state.screen === 'install') render();
  });
  window.addEventListener('appinstalled', () => {
    inst.installed = true;
    inst.prompt = null;
    if (state.screen === 'install') render();
  });

  function isStandalone() {
    return window.matchMedia?.('(display-mode: standalone)').matches || window.navigator.standalone === true;
  }

  function platform() {
    const ua = navigator.userAgent || '';
    const iPadOS = navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1;
    if (/iPhone|iPad|iPod/i.test(ua) || iPadOS) return 'ios';
    if (/Android/i.test(ua)) return 'android';
    return 'desktop';
  }

  const IN_UZ = {
    menu: "Ilovani o'rnatish",
    menuSub: 'Telefon ekraniga ilova kabi qo‘shing',
    title: "Ilovani o'rnatish",
    sub: "English Hub Family telefoningizda alohida ilova bo'lib ochiladi — brauzer satrlarisiz, bir bosishda.",
    oneTap: 'Bir bosishda o‘rnatish',
    oneTapBody: "Brauzeringiz ilovani to'g'ridan-to'g'ri o'rnatishni taklif qilyapti.",
    installBtn: "O'rnatish",
    done: "Ilova o'rnatildi — uni telefon ekranidan oching.",
    already: "Siz ilovaning o'zidasiz. Hammasi joyida!",
    android: 'Android (Chrome)',
    androidSteps: [
      'Saytni <strong>Chrome</strong> brauzerida oching.',
      'Yuqori o‘ng burchakdagi <strong>⋮</strong> menyuni bosing.',
      '<strong>“Ilovani o‘rnatish”</strong> yoki <strong>“Bosh ekranga qo‘shish”</strong> ni tanlang.',
      '<strong>O‘rnatish</strong> ni bosing — belgi telefon ekranida paydo bo‘ladi.'
    ],
    ios: 'iPhone / iPad (Safari)',
    iosSteps: [
      'Saytni <strong>Safari</strong> brauzerida oching (Chrome emas).',
      'Pastdagi <strong>Ulashish</strong> tugmasini bosing ' + '<span class="in-share" aria-hidden="true">SHARE</span>.',
      'Ro‘yxatdan <strong>“Bosh ekranga”</strong> (Add to Home Screen) ni tanlang.',
      'Yuqorida <strong>Qo‘shish</strong> (Add) ni bosing.'
    ],
    iosNote: "iPhone uchun App Store'dagi ilova hozircha yo'q — bosh ekranga qo'shilgan sayt xuddi ilova kabi ishlaydi.",
    desktop: 'Kompyuter (Chrome / Edge)',
    desktopSteps: [
      'Manzil satrining o‘ng tomonidagi <strong>o‘rnatish</strong> belgisini bosing.',
      '<strong>O‘rnatish</strong> ni tasdiqlang.'
    ],
    apkTitle: 'Android uchun APK fayl',
    apkBody: "Play Market'siz o'rnatish uchun. Telefon “noma'lum manbadan” ruxsat so'rasa, shu brauzerga ruxsat bering.",
    apkBtn: 'APK yuklab olish',
    other: 'Boshqa qurilmalar uchun'
  };

  const SHARE_ICON = '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3v12"/><path d="m8 7 4-4 4 4"/><path d="M5 12v7a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-7"/></svg>';

  async function openInstall() {
    go('install');
    try {
      const res = await fetch(APK_URL, { method: 'HEAD', cache: 'no-store' });
      inst.apk = res.ok && !/text\/html/i.test(res.headers.get('content-type') || '');
    } catch {
      inst.apk = false;
    }
    if (state.screen === 'install') render();
  }

  function installScreen() {
    const steps = list => `<ol class="in-steps">${list.map(t => `<li><span>${t.replace('SHARE', SHARE_ICON)}</span></li>`).join('')}</ol>`;
    const guide = key => ({
      android: [IN_UZ.android, steps(IN_UZ.androidSteps)],
      ios: [IN_UZ.ios, steps(IN_UZ.iosSteps) + `<p class="muted in-note">${IN_UZ.iosNote}</p>`],
      desktop: [IN_UZ.desktop, steps(IN_UZ.desktopSteps)]
    })[key];
    const here = platform();
    const [title, body] = guide(here);
    const others = ['android', 'ios', 'desktop'].filter(k => k !== here).map(k => {
      const [t, b] = guide(k);
      return `<details class="in-other"><summary>${t}</summary>${b}</details>`;
    }).join('');

    const top = isStandalone()
      ? `<section class="card in-card"><p class="in-done">${IN_UZ.already}</p></section>`
      : inst.installed
        ? `<section class="card in-card"><p class="in-done">${IN_UZ.done}</p></section>`
        : inst.prompt
          ? `<section class="card in-card">
              <h2>${IN_UZ.oneTap}</h2>
              <p class="muted">${IN_UZ.oneTapBody}</p>
              <button class="btn btn-lg btn-block" data-install="prompt">${icon('download')} ${IN_UZ.installBtn}</button>
            </section>`
          : '';

    const apk = inst.apk && here !== 'ios'
      ? `<section class="card in-card">
          <h2>${IN_UZ.apkTitle}</h2>
          <p class="muted">${IN_UZ.apkBody}</p>
          <a class="btn btn-ghost btn-block" href="${APK_URL}" download>${icon('download')} ${IN_UZ.apkBtn}</a>
        </section>`
      : '';

    return `
      <button class="crumb" data-go="profile">${icon('left')} ${PROF_UZ.title}</button>
      <div class="page-head"><h1>${IN_UZ.title}</h1><p class="muted">${IN_UZ.sub}</p></div>
      ${top}
      <section class="card in-card">
        <h2>${title}</h2>
        ${body}
      </section>
      ${apk}
      <p class="muted in-note">${IN_UZ.other}</p>
      ${others}`;
  }

  function wireInstall() {
    root.querySelectorAll('[data-install="open"]').forEach(el =>
      el.addEventListener('click', openInstall));
    root.querySelector('[data-install="prompt"]')?.addEventListener('click', async () => {
      const ev = inst.prompt;
      if (!ev) return;
      inst.prompt = null;
      ev.prompt();
      try {
        const choice = await ev.userChoice;
        if (choice?.outcome === 'accepted') inst.installed = true;
      } catch { /* nothing to do */ }
      if (state.screen === 'install') render();
    });
  }

  // ================================================================ GAMES
  //
  // Error Hunter (solo), Word Duel (1 v 1, live) and Taboo (in group voice
  // rooms). Every score is decided on the server; these screens only show
  // and ask. Points go to the games ranking on the Reyting page.

  const GM_UZ = {
    tab: "O'yinlar",
    sub: "Ingliz tilini o'yin orqali mashq qiling — har bir o'yin reytingga ball beradi.",
    today: (p, cap) => `Bugun: ${p} / ${cap} ball`,
    ehTitle: 'Error Hunter',
    ehBody: "10 ta gap, har birida bitta xato. Xato so'zni bosing, keyin to'g'risini tanlang. Har gapga 20 soniya.",
    play: "O'ynash",
    duelTitle: 'Word Duel',
    duelBody: "Boshqa o'quvchi bilan bir xil 10 ta savol: tezroq va to'g'ri javob bergan yutadi. Raqib 15 soniyada topilmasa — mashq boti.",
    findOpponent: 'Raqib topish',
    tabooTitle: 'Taboo',
    tabooBody: "Guruh ovozli xonasida o'ynaladi: so'zni taqiqlangan so'zlarsiz tushuntiring, qolganlar chatda topadi.",
    toRooms: "Ovozli xonalarga o'tish",
    weekLeaders: 'Bu haftaning yetakchilari',
    fullRank: "To'liq reyting",
    you: r => (r ? `Siz: #${r}` : "Siz hali reytingda yo'qsiz"),
    pts: n => `${n} ball`,
    back: "O'yinlar",
    // error hunter
    ehFind: "Xato so'zni bosing",
    ehPick: "To'g'ri variantni tanlang",
    ehRight: "To'g'ri!",
    ehWrong: "Afsus",
    ehTimeout: 'Vaqt tugadi',
    ehNext: 'Keyingi',
    ehFinish: 'Natija',
    ehDone: 'Raund tugadi',
    ehCorrect: (c, t) => `${c} / ${t} gap to'g'ri tuzatildi`,
    counted: (n, p) => (n === p ? `Reytingga +${n} ball` : `Reytingga +${n} ball (bugungi limit)`),
    again: 'Yana o\'ynash',
    // duel
    searching: 'Raqib qidirilmoqda…',
    botSoon: s => `${s} soniyadan keyin mashq boti bilan o'ynaysiz`,
    cancel: 'Bekor qilish',
    vs: 'qarshi',
    getReady: 'Tayyorlaning…',
    oppAnswered: 'Raqib javob berdi',
    win: "G'alaba! 🏆",
    lose: "Bu safar raqib yutdi",
    draw: 'Durang',
    forfeit: "Raqib o'yindan chiqdi — g'alaba sizniki",
    botHalf: "Botga qarshi o'yin reytingga yarim ball beradi.",
    leaveDuel: 'Chiqish',
    // taboo
    tbStart: "🎲 Taboo o'ynash",
    tbNeed: "Taboo uchun xonada kamida 2 kishi kerak",
    tbYouDescribe: 'Siz tushuntirasiz — ovoz bilan!',
    tbDontSay: 'Aytmang:',
    tbSkip: n => `O'tkazish (${n})`,
    tbDescribing: n => `${n} tushuntiryapti — chatda yozib toping!`,
    tbBuzz: 'Taboo! 🚫',
    tbStop: "O'yinni tugatish",
    tbTurn: (t, n) => `Navbat ${t}/${n}`,
    tbCorrect: (by, w, g) => `✓ ${by} topdi: ${w} (+${g})`,
    tbSkipped: w => `⤼ O'tkazildi: ${w}`,
    tbBuzzed: (by, w) => `🚫 ${by} "Taboo!" bosdi — so'z: ${w}`,
    tbStarted: by => `🎲 ${by} Taboo o'yinini boshladi`,
    tbEnd: 'Taboo tugadi — natijalar reytingga qo\'shildi:',
    // word sprint
    vrTitle: 'Vocabulary test',
    vrBody: "Kitoblardagi so'zlar bo'yicha test: o'zingiz mashq qiling, o'qituvchi ochgan xonada poygaga qo'shiling yoki uyga vazifani topshiring.",
    vrHwOption: 'Uyga vazifani topshirish',
    vrHwOptionDesc: book => (book ? `${book} — natija ustozingizga avtomatik yuboriladi` : 'Natija ustozingizga avtomatik yuboriladi'),
    vrHwBookDone: (d, n) => `${n} ta unitdan ${d} tasi`,
    vrHwTitle: 'Uyga vazifa',
    vrHwHintAnytime: "Har bir unit bir marta topshiriladi — natija darhol ustozingizga yoziladi. Natijani oshirish uchun shanba va yakshanba kunlari har bir unitni haftada bir marta qayta topshirish mumkin. Yoki barcha unitlarni bir yo'la «Umumiy test» bilan topshiring: u haftada bir marta, topshirilmagan unitlarni to'ldiradi va topshirilganlarini faqat oshiradi.",
    // Weekend resubmission (Jamshid, 2026-12-12): Saturday and Sunday, each unit once that weekend; only a better score is kept.
    vrHwRetakeOpen: sunday => (sunday
      ? "🔁 Qayta topshirish ochiq — bugun (yakshanba) oxirgi kun. Topshirilgan har bir unitni shu hafta bir marta qayta topshirish mumkin. Yangi natija yoziladi — past bo'lsa ham."
      : "🔁 Qayta topshirish ochiq: bugun va ertaga (shanba, yakshanba). Topshirilgan har bir unitni shu hafta bir marta qayta topshirish mumkin. Yangi natija yoziladi — past bo'lsa ham."),
    vrHwRetakeClosed: day => `🔁 Natijani oshirish: topshirilgan unitlarni shanba va yakshanba kunlari haftada bir marta qayta topshirish mumkin. Keyingisi: ${day.split('-').reverse().join('.')} (shanba).`,
    vrHwRetakeGo: 'Qayta topshirish',
    vrHwRetakeUsed: 'bu hafta qayta topshirildi',
    vrHwRetakeWeekend: 'shanba–yakshanba qayta',
    vrHwRetakeBeforeTitle: 'Qayta topshirish: haftada bir marta',
    vrHwRetakeBeforeBody: p => `Bu unitni shu hafta faqat bir marta qayta topshirasiz. Yangi natija unitning natijasi bo'ladi — ${p}% dan past bo'lsa ham (avvalgi natija tarixda qoladi). So'zlarni takrorlab oling. Test o'rtasida internet uzilsa — ustozingizga ayting.`,
    vrHwRetakeRaised: (a, b) => `✓ Natijangiz oshdi: ${a}% → ${b}%. Ustozingizga yozildi.`,
    vrHwRetakeLower: (a, b) => `Natija pasaydi: ${a}% → ${b}%. Yangi natija ustozingizga yozildi. So'zlarni takrorlang — keyingi shanba yana qayta topshirishingiz mumkin.`,
    vrHwNoBook: "Ustozingiz hali darajangiz uchun kitob tanlamagan. Ustozingizga ayting.",
    vrHwGeneral: 'Umumiy test',
    vrHwGeneralDesc: n => `Barcha unitlardan ${n} ta so'z — yaxshiroq natija unitlarga yoziladi`,
    vrHwGeneralDescAnytime: n => `Barcha unitlar bir yo'la: ${n} ta so'z — bo'sh unitlar to'ladi, yaxshiroq natija yoziladi`,
    vrHwGeneralBeforeTitle: 'Umumiy test: barcha unitlar bir yo‘la',
    vrHwGeneralBeforeBody: "Natija ustozingizga yoziladi: hali topshirilmagan unitlar shu testdagi natija bilan to'ldiriladi, topshirilgan unitlar esa faqat yaxshiroq bo'lsa oshadi. Umumiy testni haftada bir marta topshirish mumkin. Test o'rtasida internet uzilsa — ustozingizga ayting.",
    vrHwGeneralWait: day => `Keyingisi ${day.split('-').reverse().join('.')} dan`,
    vrHwSubmitted: 'topshirildi',
    // Before every homework test (Jamshid, 2026-12-01).
    vrHwBeforeTitle: 'Diqqat: bu test bir marta topshiriladi',
    vrHwBeforeBody: "Testni boshlaganingizdan keyin natija ustozingizga yoziladi. Uni faqat shanba va yakshanba kunlari, haftada bir marta qayta topshirib oshirish mumkin. Agar test o'rtasida internet uzilsa yoki boshqa muammo bo'lsa, ustozingizga ayting — u natijani o'chirsa, unit qayta ochiladi.",
    vrHwBeforeBodyPlan: "Natija darhol ustozingizga yoziladi. 80% dan past bo'lsa, xato so'zlarni Xatolarimda o'rganasiz va faqat bir marta qayta topshira olasiz. Test o'rtasida internet uzilsa — ustozingizga ayting.",
    vrHwBeforeTip: "Boshlashdan oldin internet yaxshi ishlayotganini va 10–15 daqiqa bo'sh vaqtingiz borligini tekshiring.",
    vrHwBeforeTipGeneral: n => `Bu test uzun: ${n} ta savol, taxminan ${Math.max(10, Math.round((n * 12) / 60))} daqiqa. Internet yaxshi ishlayotganini va vaqtingiz yetarli ekanini tekshiring.`,
    vrHwBeforeGo: 'Tushundim, boshlash',
    vrHwBeforeCancel: 'Orqaga',
    vrHwStart: 'Topshirish',
    vrHwNotYet: 'topshirilmagan',
    vrHwDone: p => `Natijangiz: ${p}%`,
    vrHwSaving: 'Ustozingizga yuborilmoqda…',
    vrHwSaved: "✓ Uyga vazifa natijalariga yozildi",
    vrHwFailed: r => `Natija saqlanmadi: ${r}. Ustozingizga ayting.`,
    vrHwBack: 'Unitlarga qaytish',
    vrHwUnknown: "Javob kechikdi — «Unitlarga qaytish»ni bosib, natijangiz yozilganini ko'ring.",
    vrHwAvg: p => `O'rtacha natija: ${p}%`,
    vrHostBtn: 'Xona ochish',
    vrJoinTile: "O'ynash", // students: opens the join-or-practice-alone choice, not straight to the join form
    vrPickPack: "Lug'at to'plamini tanlang",
    vrChangePack: "‹ Boshqa to'plam",
    vrPickUnits: "Bo'lim(lar)ni tanlang",
    vrUnitsHint: "Tanlangan bo'limlardagi barcha so'zlar so'raladi — birortasi ham qoldirilmaydi.",
    vrUnitsSuffix: "bo'lim",
    vrWordsSuffix: "so'z",
    vrWordsTotal: n => (n ? `${n} ta so'z — har biriga 10 soniya` : "Kamida bitta bo'lim tanlang"),
    vrCreate: 'Xona yaratish',
    vrCreating: 'Ochilmoqda…',
    vrCodeLabel: 'Xona kodi — sinfga ayting',
    vrRoster: n => (n ? `${n} kishi qo'shildi` : "Hali hech kim qo'shilmadi"),
    vrStart: 'Poygani boshlash',
    vrStarting: 'Boshlanmoqda…',
    vrNeedPlayer: 'Boshlash uchun kamida bitta o\'quvchi qo\'shilishi kerak',
    vrEnd: 'Poygani yakunlash',
    vrLive: 'Poyga davom etmoqda',
    vrJoinCode: "O'qituvchi bergan kodni kiriting",
    vrJoinBtn: "Qo'shilish",
    vrJoining: "Qo'shilinmoqda…",
    vrWaiting: "O'qituvchi boshlashini kutmoqdasiz…",
    vrChooseHint: 'Nima qilmoqchisiz?',
    vrSoloOption: 'Yakka mashq qilish',
    vrSoloOptionDesc: "So'zlarni o'zingiz mashq qiling — hech kimni kutmaysiz",
    vrJoinOptionDesc: "O'qituvchingiz ochgan xonaga kod bilan qo'shiling",
    vrSoloStart: 'Mashqni boshlash',
    vrSoloStarting: 'Boshlanmoqda…',
    vrSoloDone: 'Mashq tugadi!',
    vrSoloAgain: 'Yana mashq qilish',
    vrYouFinished: 'Siz tugatdingiz — qolganlarni kuting',
    vrPodium: 'Poyga yakunlandi!',
    vrYourScore: n => `Sizning ballingiz: ${n}`,
    vrCorrectOf: (c, t) => `${c} / ${t} to'g'ri`,
    vrMissed: "Xato ketgan so'zlar",
    mistOption: 'Xatolarim',
    mistOptionDesc: n => (n ? `${n} ta so‘zni o‘rganish kerak — takrorlang` : 'Testlarda xato qilgan so‘zlaringiz shu yerga yig‘iladi'),
    mistTitle: 'Xatolarim',
    mistIntro: 'Vocabulary testlarida xato qilgan so‘zlaringiz — kitob bo‘yicha. Takrorlash testida ketma-ket 2 marta to‘g‘ri topilgan so‘z o‘rganilganga o‘tadi. Uy vazifasi natijasi bu yerda o‘zgarmaydi — uni kitob oxiridagi umumiy test orqali oshirasiz.',
    mistEmpty: 'Hozircha xato yo‘q. Vocabulary test ishlang — xato qilgan so‘zlaringiz shu yerga avtomatik tushadi.',
    mistBookMeta: (open, learnt) => `${open} ta qoldi · ${learnt} ta o‘rganildi`,
    mistLeft: n => `${n} ta so‘z`,
    mistLeftSub: 'o‘rganish kerak',
    mistAllDone: 'Barakalla! Bu kitobdagi hamma xato so‘zlarni o‘rgandingiz 🎉',
    mistReview: n => `Takrorlash testi · ${n} ta so‘z`,
    mistReviewHint: (size, streak) => `Test eng ko‘p xato qilingan ${size} ta so‘zdan tuziladi. Ketma-ket ${streak} marta to‘g‘ri topilgan so‘z o‘rganilganga o‘tadi.`,
    mistMisses: n => `${n} marta xato`,
    mistLearntList: n => `O‘rganilgan so‘zlar (${n})`,
    mistBack: 'Barcha kitoblar',
    mistAddedNote: n => `Bu ${n} ta so‘z «Xatolarim»ga qo‘shildi — keyin takrorlab oling.`,
    mistOpen: 'Xatolarimni ochish',
    mistReviewDone: 'Takrorlash tugadi',
    mistReviewResult: (learnt, left) => (learnt ? `${learnt} ta so‘z o‘rganildi! ${left} ta qoldi.` : `${left} ta so‘z qoldi — yana bir bor takrorlang.`),
    mistBackToList: 'Xatolarimga qaytish',
    vrPlayAgain: 'Yana xona ochish',
    vrRoomGone: 'Bu xona endi mavjud emas',
    vrStyleHeading: "Poyga uslubini tanlang",
    vrKelishTartibi: 'Kelish tartibi',
    vrNoFinishersYet: 'Hali hech kim yakunlamadi',
    vrStillRacing: n => `${n} hali poygada`,
    vrAllFinished: 'Poyga tugadi',
    vrInProgress: 'Davom etmoqda'
  };

  const gm = { today: null, caps: null, week: null, loading: false };

  async function loadGamesHub() {
    try {
      const [today, week] = await Promise.all([api('/games/today'), api('/games/leaderboard?period=week')]);
      gm.today = today.today; gm.caps = today.caps; gm.week = week;
    } catch (error) {
      gm.error = error.message;
    }
    if (state.screen === 'speak' && ch.tab === 'games') render();
  }

  function gamesHubScreen() {
    const today = g => (gm.today && gm.caps ? `<span class="gm-today">${esc(GM_UZ.today(gm.today[g] || 0, gm.caps[g]))}</span>` : '');
    const card = (tone, iconName, title, body, g, button) => `<section class="card gm-card">
        <div class="gm-card-head"><span class="gm-icon ${tone}">${icon(iconName)}</span><h2>${title}</h2></div>
        <p>${body}</p>
        <div class="gm-card-foot">${g ? today(g) : '<span></span>'}${button}</div>
      </section>`;
    const week = gm.week;
    const leaders = week
      ? `<section class="card list-card gm-leaders">
          <h2>${GM_UZ.weekLeaders}</h2>
          ${week.top.length
            ? week.top.slice(0, 3).map(r => gameRankRow(r)).join('')
            : `<p class="muted gm-empty">${esc(GM_UZ.you(null))}</p>`}
          <div class="gm-leaders-foot"><span class="muted">${esc(GM_UZ.you(week.you?.rank))}</span>
            <button class="link-more" data-rank-games="1">${GM_UZ.fullRank}</button></div>
        </section>`
      : '';
    const staff = state.user?.role === 'admin' || state.user?.role === 'teacher';
    const vrButton = staff
      ? `<button class="btn" data-gm="vr">${GM_UZ.vrHostBtn}</button>`
      : `<button class="btn" data-gm="vr">${GM_UZ.vrJoinTile}</button>`;
    const wordCard = wgOk() ? card('is-gold', 'star', 'So‘z o‘yinlari', 'Lug‘at kitoblaridagi so‘zlarni 12 xil o‘yinda yodlang: 60 soniya, So‘z yomg‘iri, Krossvord, Boss jangi va boshqalar. Har bir so‘z amerikacha talaffuzda, unutayotgan so‘zlaringiz o‘z vaqtida qaytadi.', null, '<button class="btn" data-wg-open>O‘ynash</button>') : '';
    return `
      ${wordCard}
      ${card('is-indigo', 'flag', GM_UZ.vrTitle, GM_UZ.vrBody, 'vocab-race', vrButton)}
      ${card('is-indigo', 'search', GM_UZ.ehTitle, GM_UZ.ehBody, 'error-hunter', `<button class="btn" data-gm="eh">${GM_UZ.play}</button>`)}
      ${card('is-gold', 'target', GM_UZ.duelTitle, GM_UZ.duelBody, 'duel', `<button class="btn" data-gm="duel">${GM_UZ.findOpponent}</button>`)}
      ${card('is-green', 'users', GM_UZ.tabooTitle, GM_UZ.tabooBody, 'taboo', `<button class="btn btn-ghost" data-ch-tab="voice">${GM_UZ.toRooms}</button>`)}
      ${leaders}`;
  }

  const gameRankRow = r => `<div class="gm-rank-row ${r.you ? 'is-you' : ''}">
      <span class="gm-rank">${r.rank}</span>
      <span class="lb-mini${premiumClass(r)}">${picInner(r)}</span>
      <span class="gm-rank-name">${nameMarkup(r)}${r.you ? ` <span class="lb-you">${LB_UZ.you}</span>` : ''}</span>
      <span class="gm-rank-points">${r.points}</span>
    </div>`;

  // ------------------------------------------------------ error hunter

  const eh = { round: null, index: 0, phase: 'tap', options: null, picked: null, tapped: null, result: null, points: 0, deadline: 0, timer: null, busy: false, done: null };

  async function startErrorHunt() {
    stopVoice(); stopChat();
    clearInterval(eh.timer);
    Object.assign(eh, { round: null, index: 0, phase: 'tap', options: null, picked: null, tapped: null, result: null, points: 0, done: null, busy: false });
    go('eh', { loading: true });
    try {
      eh.round = await api('/games/eh/start', { method: 'POST' });
      state.loading = false;
      beginEhItem();
    } catch (error) {
      setState({ loading: false, error: error.message });
    }
  }

  function beginEhItem() {
    eh.phase = 'tap'; eh.options = null; eh.picked = null; eh.tapped = null; eh.result = null;
    eh.deadline = Date.now() + eh.round.seconds * 1000;
    clearInterval(eh.timer);
    eh.timer = setInterval(() => {
      const left = Math.max(0, eh.deadline - Date.now());
      const bar = document.getElementById('eh-bar');
      if (bar) bar.style.width = `${(left / (eh.round.seconds * 1000)) * 100}%`;
      if (left <= 0 && (eh.phase === 'tap' || eh.phase === 'fix') && !eh.busy) ehSend('timeout', {});
    }, 200);
    render();
  }

  async function ehSend(kind, body) {
    if (eh.busy) return;
    eh.busy = true;
    try {
      const out = await api(`/games/eh/${kind}`, { method: 'POST', body: { roundId: eh.round.roundId, index: eh.index, ...body } });
      if (kind === 'tap' && out.found) {
        eh.phase = 'fix'; eh.options = out.options;
      } else {
        eh.phase = 'reveal'; eh.result = out; eh.points = out.points;
        clearInterval(eh.timer);
        if (out.done) eh.done = { ...out.summary, counted: out.counted ?? 0 };
      }
    } catch (error) {
      state.error = error.message;
      clearInterval(eh.timer);
    }
    eh.busy = false;
    if (state.screen === 'eh') render();
  }

  function ehScreen() {
    if (state.loading || !eh.round) return `<div class="center-note"><span class="spinner"></span></div>`;
    const total = eh.round.total;
    const head = `<div class="gm-top">
        <button class="crumb" data-gm="back">${icon('left')} ${GM_UZ.back}</button>
        <span class="gm-progress">${Math.min(eh.index + 1, total)} / ${total}</span>
        <span class="gm-score">${eh.points} <span>ball</span></span>
      </div>`;

    if (eh.phase === 'summary' && eh.done) {
      return `${head}<section class="card gm-summary">
          <span class="gm-icon is-indigo big">${icon('search')}</span>
          <h2>${GM_UZ.ehDone}</h2>
          <div class="gm-big">${eh.done.points}<span> ball</span></div>
          <p class="muted">${esc(GM_UZ.ehCorrect(eh.done.correct, eh.done.total))}</p>
          <p class="gm-counted">${esc(GM_UZ.counted(eh.done.counted, eh.done.points))}</p>
          <div class="gm-actions"><button class="btn btn-lg" data-gm="eh">${GM_UZ.again}</button>
            <button class="btn btn-ghost btn-lg" data-gm="back">${GM_UZ.back}</button></div>
        </section>`;
    }

    const item = eh.round.items[eh.index];
    const r = eh.result;
    const words = item.words.map((w, i) => {
      let cls = '';
      if (eh.phase === 'fix' && i === eh.tapped) cls = 'is-picked';
      if (eh.phase === 'reveal' && r) {
        if (i === r.at) cls = 'is-error';
        else if (i === eh.tapped) cls = 'is-miss';
      }
      return `<button class="eh-word ${cls}" data-eh-word="${i}" ${eh.phase === 'tap' && !eh.busy ? '' : 'disabled'}>${esc(w)}</button>`;
    }).join('');

    const prompt = eh.phase === 'tap' ? GM_UZ.ehFind : eh.phase === 'fix' ? GM_UZ.ehPick : '';
    const options = eh.phase === 'fix'
      ? `<div class="eh-options">${eh.options.map((o, i) =>
          `<button class="btn btn-ghost eh-option" data-eh-fix="${i}" ${eh.busy ? 'disabled' : ''}>${esc(o)}</button>`).join('')}</div>`
      : '';
    const reveal = eh.phase === 'reveal' && r
      ? `<div class="eh-reveal ${r.right ? 'is-right' : 'is-wrong'}">
          <strong>${r.timeout ? GM_UZ.ehTimeout : r.right ? GM_UZ.ehRight : GM_UZ.ehWrong}${r.gained ? ` · +${r.gained}` : ''}</strong>
          <p class="eh-fixed">${esc(r.sentence)}</p>
          <p class="muted">${esc(r.why)}</p>
          <button class="btn btn-lg btn-block" data-gm="eh-next">${r.done ? GM_UZ.ehFinish : GM_UZ.ehNext}</button>
        </div>`
      : '';

    return `${head}
      <div class="gm-bar"><span id="eh-bar" style="width:${eh.phase === 'reveal' ? 0 : Math.max(0, (eh.deadline - Date.now()) / (eh.round.seconds * 10))}%"></span></div>
      <section class="card eh-card">
        ${prompt ? `<p class="eh-prompt">${prompt}</p>` : ''}
        <div class="eh-sentence">${words}</div>
        ${options}
      </section>
      ${reveal}`;
  }

  // --------------------------------------------------------- word duel

  const dl = { active: false, abort: null, connected: false, me: null, phase: 'idle', opponent: null, total: 10, bot: false,
               q: null, myPick: null, oppAnswered: false, reveal: null, scores: {}, result: null, deadline: 0, timer: null, searchStart: 0, botAfter: 15 };

  function openDuel() {
    stopVoice(); stopChat();
    Object.assign(dl, { phase: 'search', opponent: null, q: null, myPick: null, oppAnswered: false, reveal: null, scores: {}, result: null, searchStart: Date.now() });
    go('duel');
    if (!dl.active) {
      dl.active = true;
      (async () => {
        while (dl.active) {
          try { await readEvents('/games/duel/stream', dl, onDuelEvent); }
          catch (error) { if (error.fatal) { dl.active = false; return setState({ error: error.message }); } }
          dl.connected = false;
          if (!dl.active) return;
          await new Promise(r => setTimeout(r, 2000));
        }
      })();
    } else {
      api('/games/duel/find', { method: 'POST' }).catch(error => setState({ error: error.message }));
    }
    duelTicker();
  }

  function stopDuel() {
    if (!dl.active) return;
    if (dl.phase === 'search') api('/games/duel/find', { method: 'DELETE' }).catch(() => {});
    else if (['matched', 'question', 'reveal'].includes(dl.phase)) api('/games/duel/leave', { method: 'POST' }).catch(() => {});
    dl.active = false;
    dl.abort?.abort();
    clearInterval(dl.timer);
    dl.phase = 'idle';
  }

  function duelTicker() {
    clearInterval(dl.timer);
    dl.timer = setInterval(() => {
      if (state.screen !== 'duel') return;
      const bar = document.getElementById('dl-bar');
      if (bar && dl.phase === 'question' && dl.q) {
        bar.style.width = `${Math.max(0, (dl.deadline - Date.now()) / (dl.q.seconds * 10))}%`;
      }
      const soon = document.getElementById('dl-bot');
      if (soon && dl.phase === 'search') {
        const left = Math.max(0, dl.botAfter - Math.floor((Date.now() - dl.searchStart) / 1000));
        soon.textContent = GM_UZ.botSoon(left);
      }
    }, 200);
  }

  function onDuelEvent(event, data) {
    switch (event) {
      case 'hello':
        dl.me = data.you;
        if (data.match) { dl.phase = 'matched'; dl.opponent = data.match.opponent; dl.scores = data.match.scores; }
        else if (dl.phase === 'search') {
          api('/games/duel/find', { method: 'POST' })
            .then(r => { if (r.botAfter) dl.botAfter = r.botAfter; })
            .catch(error => setState({ error: error.message }));
        }
        break;
      case 'matched':
        Object.assign(dl, { phase: 'matched', opponent: data.opponent, total: data.total, bot: data.bot, scores: data.scores, result: null });
        break;
      case 'question':
        Object.assign(dl, { phase: 'question', q: data, myPick: null, oppAnswered: false, reveal: null, deadline: Date.now() + data.seconds * 1000 });
        break;
      case 'opponent-answered':
        dl.oppAnswered = true;
        break;
      case 'reveal':
        dl.phase = 'reveal'; dl.reveal = data; dl.scores = data.scores;
        break;
      case 'finished':
        dl.phase = 'finished'; dl.result = data; dl.scores = data.scores;
        loadGamesHub();
        break;
      case 'kicked':
        dl.active = false; dl.abort?.abort();
        state.error = GM_UZ.leaveDuel;
        break;
    }
    if (state.screen === 'duel') render();
  }

  function duelPlayer(p, score, isMe) {
    const person = p || { name: '…' };
    return `<div class="dl-player ${isMe ? 'is-me' : ''}">
      <span class="dl-av${premiumClass(person)}">${picInner(person)}</span>
      <span class="dl-name">${nameMarkup(person)}</span>
      <span class="dl-score">${score ?? 0}</span>
    </div>`;
  }

  function duelScreen() {
    const back = `<div class="gm-top"><button class="crumb" data-gm="back">${icon('left')} ${GM_UZ.back}</button>
      ${dl.q && ['question', 'reveal'].includes(dl.phase) ? `<span class="gm-progress">${dl.q.i + 1} / ${dl.q.total}</span>` : '<span></span>'}<span></span></div>`;

    if (dl.phase === 'search' || dl.phase === 'idle') {
      return `${back}<section class="card gm-summary">
          <span class="gm-icon is-gold big">${icon('target')}</span>
          <h2>${GM_UZ.searching}</h2>
          <span class="spinner"></span>
          <p class="muted" id="dl-bot">${esc(GM_UZ.botSoon(dl.botAfter))}</p>
          <button class="btn btn-ghost" data-gm="back">${GM_UZ.cancel}</button>
        </section>`;
    }

    const me = { name: pr.state?.name || state.user?.nickname || state.user?.firstName || '', premium: pr.state?.active, avatar: pr.state?.avatar };
    const board = `<div class="dl-board">
        ${duelPlayer(me, dl.scores[dl.me], true)}
        <span class="dl-vs">${GM_UZ.vs}</span>
        ${duelPlayer(dl.opponent, dl.scores[dl.opponent?.id], false)}
      </div>`;

    if (dl.phase === 'matched') {
      return `${back}${board}<section class="card gm-summary"><h2>${GM_UZ.getReady}</h2><span class="spinner"></span></section>`;
    }

    if (dl.phase === 'finished' && dl.result) {
      const r = dl.result;
      const title = r.reason === 'forfeit' && r.winner === dl.me ? GM_UZ.forfeit : r.winner === dl.me ? GM_UZ.win : r.winner ? GM_UZ.lose : GM_UZ.draw;
      return `${back}${board}<section class="card gm-summary">
          <h2>${esc(title)}</h2>
          <div class="gm-big">${r.scores[dl.me] ?? 0}<span> ball</span></div>
          ${dl.bot ? `<p class="muted">${GM_UZ.botHalf}</p>` : ''}
          <div class="gm-actions"><button class="btn btn-lg" data-gm="duel">${GM_UZ.again}</button>
            <button class="btn btn-ghost btn-lg" data-gm="back">${GM_UZ.back}</button></div>
        </section>`;
    }

    const q = dl.q;
    const rv = dl.phase === 'reveal' ? dl.reveal : null;
    const oppId = dl.opponent?.id;
    const options = q.options.map((o, i) => {
      let cls = '';
      if (rv) {
        if (i === rv.answer) cls = 'is-right';
        else if (i === rv.picks[dl.me]) cls = 'is-wrong';
      } else if (i === dl.myPick) cls = 'is-picked';
      const oppMark = rv && rv.picks[oppId] === i ? `<span class="dl-opp-mark">${esc((dl.opponent?.name || '').slice(0, 1).toUpperCase())}</span>` : '';
      return `<button class="dl-option ${cls}" data-dl-pick="${i}" ${dl.myPick !== null || rv ? 'disabled' : ''}>${esc(o)}${oppMark}</button>`;
    }).join('');

    return `${back}${board}
      <div class="gm-bar"><span id="dl-bar" style="width:${rv ? 0 : 100}%"></span></div>
      <section class="card dl-card">
        <p class="dl-question">${esc(q.text)}</p>
        <div class="dl-options">${options}</div>
        <p class="dl-status">${rv
          ? (rv.gained[dl.me] ? `+${rv.gained[dl.me]}` : '+0')
          : dl.oppAnswered ? `✓ ${GM_UZ.oppAnswered}` : '&nbsp;'}</p>
      </section>`;
  }

  // -------------------------------------------------------- word sprint
  //
  // A teacher opens a room from one or more vocabulary units; students join
  // with the 4-letter code and race through every word in those units at
  // their own pace once the teacher starts it. `vr.host` says which side of
  // the room this browser is on; `vr.phase` tracks that side's own screen.

  const vr = {
    active: false, abort: null, connected: false, me: null, host: false, solo: false,
    phase: 'setup', // host: setup | lobby | live · student: choose | join | solo-setup | waiting | question | reveal | finished-you · both: podium
    packsList: null, pack: null, picked: [], style: 'track',
    code: null, words: 0, packKey: null, packTitle: '', unitIds: [], roster: [], podium: null,
    q: null, myPick: null, reveal: null, score: 0, correct: 0, total: 0, missed: [],
    deadline: 0, timer: null, busy: false,
    hw: null,        // "Uyga vazifa": { linked, book, units, general, … } — null until loaded
    hwRun: null,     // the homework test running now: { kind, label }
    hwResult: null,  // after it: { percent, label, saved: null | true | false, reason }
    mist: null,      // "Xatolarim": { open, learnt, books: [{ packKey, title, open, learnt }] }
    mistBook: null,  // the book open now: { packKey, title, open: [...], learnt: [...] }
    mistRun: null    // a revision test running now: { packKey, before } (words left before it)
  };

  // ------------------------------------------------- Xatolarim (2026-10-28)
  // Every word a student gets wrong in a vocabulary test is kept per book;
  // they revise it with a test of just those words, or press O'rgandim.

  async function loadMistakes() {
    try { vr.mist = await api('/games/vocabrace/mistakes'); }
    catch { vr.mist = vr.mist || { open: 0, learnt: 0, books: [] }; }
    if (state.screen === 'vr') render();
  }

  async function openMistakeBook(packKey) {
    vr.phase = 'mist-book';
    vr.mistBook = vr.mistBook?.packKey === packKey ? vr.mistBook : { packKey, title: (vr.mist?.books || []).find(b => b.packKey === packKey)?.title || '', open: null, learnt: [] };
    render();
    try { vr.mistBook = await api(`/games/vocabrace/mistakes/${encodeURIComponent(packKey)}`); }
    catch (error) { state.error = error.message; }
    if (state.screen === 'vr') render();
  }

  async function vrStartReview(packKey) {
    if (vr.busy) return;
    vr.busy = true; render();
    try {
      const out = await api('/games/vocabrace/mistakes/review', { method: 'POST', body: { packKey, style: vr.style } });
      vr.host = false; vr.solo = true; vr.code = null; vr.words = out.words;
      vr.packKey = packKey; vr.packTitle = vr.mistBook?.title || ''; vr.unitIds = []; vr.roster = [];
      vr.style = out.style || vr.style; vr.total = out.question.total; vr.correct = 0; vr.score = 0; vr.missed = [];
      vr.hwRun = null; vr.hwResult = null;
      vr.mistRun = { packKey, before: vr.mistBook?.open?.length ?? null, after: null };
      vr.phase = 'question'; vr.q = out.question; vr.myPick = null; vr.reveal = null;
      vr.deadline = Date.now() + out.question.seconds * 1000;
    } catch (error) { state.error = error.message; }
    vr.busy = false; render();
  }

  /** After a revision test: how many words are left now (the answers are saved as they are given). */
  async function vrAfterReview() {
    const run = vr.mistRun;
    if (!run) return;
    await new Promise(r => setTimeout(r, 600));   // the last answer's save
    try {
      const list = await api(`/games/vocabrace/mistakes/${encodeURIComponent(run.packKey)}`);
      if (vr.mistRun === run) { run.after = list.open.length; vr.mistBook = list; }
    } catch { /* the counts show on the list anyway */ }
    loadMistakes();
    if (state.screen === 'vr') render();
  }

  function vrMistakesScreen() {
    const m = vr.mist;
    if (!m) return '<div class="center-note"><span class="spinner"></span></div>';
    const total = b => b.open + b.learnt;
    const rows = m.books.map(b => `
      <button class="vr-unit-row vr-mist-book" data-gm-mist="${esc(b.packKey)}">
        <span class="vr-unit-title">📘 ${esc(b.title)}</span>
        <span class="vr-mist-pill ${b.open ? '' : 'is-done'}">${b.open ? b.open : '✓'}</span>
        <span class="vr-unit-count">${esc(GM_UZ.mistBookMeta(b.open, b.learnt))}</span>
        <span class="vr-mist-bar"><i style="width:${total(b) ? Math.round((b.learnt / total(b)) * 100) : 0}%"></i></span>
      </button>`).join('');
    return `<section class="card gm-card">
      <div class="gm-card-head"><span class="gm-icon is-indigo">${icon('flag')}</span><h2>${esc(GM_UZ.mistTitle)}</h2></div>
      ${m.books.length ? `<div class="vr-mist-total"><strong>${m.open}</strong><span>${esc(GM_UZ.mistLeftSub)} · ${m.learnt} ta o‘rganildi</span></div>
        <p class="muted">${esc(GM_UZ.mistIntro)}</p>
        <div class="vr-mist-books">${rows}</div>` : `<p class="muted">${esc(GM_UZ.mistEmpty)}</p>`}
    </section>`;
  }

  function vrMistakeBookScreen() {
    const b = vr.mistBook;
    if (!b || !b.open) return '<div class="center-note"><span class="spinner"></span></div>';
    const streakOf = w => Array.from({ length: b.learnStreak || 2 }, (_, i) => `<i class="${i < w.streak ? 'is-on' : ''}"></i>`).join('');
    const size = Math.min(b.open.length, vr.mist?.reviewSize || 20);
    const all = b.open.length + b.learnt.length;
    const words = b.open.map(w => `
      <div class="vr-mist-word">
        <div class="vr-mist-text"><strong>${esc(w.word)}</strong><span>${esc(w.uz)}</span></div>
        <div class="vr-mist-side">
          <span class="vr-mist-misses">${esc(GM_UZ.mistMisses(w.misses))}</span>
          <span class="vr-mist-streak" title="Takrorlash testida ketma-ket to‘g‘ri">${streakOf(w)}</span>
        </div>
      </div>`).join('');
    const learnt = b.learnt.map(w => `<li><span><strong>${esc(w.word)}</strong> — ${esc(w.uz)}</span><span class="vr-mist-done">✓</span></li>`).join('');
    return `<section class="card gm-card">
      <button class="crumb" data-gm="vr-mist-back">${icon('left')} ${esc(GM_UZ.mistBack)}</button>
      <div class="gm-card-head"><span class="gm-icon is-indigo">${icon('book')}</span><h2>${esc(b.title)}</h2></div>
      <div class="vr-mist-total"><strong>${b.open.length}</strong><span>${esc(GM_UZ.mistLeftSub)} · ${b.learnt.length} ta o‘rganildi</span></div>
      <div class="vr-mist-bar is-big"><i style="width:${all ? Math.round((b.learnt.length / all) * 100) : 0}%"></i></div>
      ${b.open.length ? `
        <button class="btn btn-lg btn-block" data-gm-review="${esc(b.packKey)}" ${vr.busy ? 'disabled' : ''}>🔁 ${esc(GM_UZ.mistReview(size))}</button>
        <p class="muted vr-mist-hint">${esc(GM_UZ.mistReviewHint(size, b.learnStreak || 2))}</p>
        <div class="vr-mist-words">${words}</div>` : `<p class="vr-hw-saved">${esc(GM_UZ.mistAllDone)}</p>`}
      ${b.learnt.length ? `<details class="vr-mist-learntlist"><summary>${esc(GM_UZ.mistLearntList(b.learnt.length))}</summary><ul>${learnt}</ul></details>` : ''}
    </section>`;
  }

  /** Is this account one of the teacher's course students? Only then "Uyga vazifani topshirish" shows. */
  async function loadVocabHomework() {
    try { vr.hw = await api('/games/vocabrace/homework'); }
    catch { vr.hw = { linked: false }; }
    if (state.screen === 'vr') render();
  }

  /** If the "saved" message got lost in a reconnect, look at the units themselves. */
  async function vrCheckHomeworkSaved() {
    const r = vr.hwResult;
    if (!r || r.saved !== null) return;
    await loadVocabHomework();
    if (vr.hwResult !== r || r.saved !== null) return;
    const unit = vr.hwRun?.unit;
    const book = (vr.hw?.books || []).find(b => b.key === vr.hwRun?.book) || vr.hw;
    const row = unit === 'general' ? null : book?.units?.find(u => u.n === unit);
    const now = unit === 'general' ? book?.general?.percent : row?.percent;
    // A weekend resubmission that did not raise the unit leaves the old score: "used" this weekend shows it was saved.
    r.saved = now === r.percent || (r.retake && row?.retake === 'used') ? true : 'unknown';
    if (state.screen === 'vr') render();
  }

  function vrChooseHomework() {
    vr.phase = 'hw-units';
    vr.hwConfirm = null;
    loadVocabHomework();
    render();
  }

  async function vrStartHomework(unit, bookKey = null) {
    if (vr.busy) return;
    vr.busy = true; render();
    try {
      const out = await api('/games/vocabrace/homework/start', { method: 'POST', body: { unit, book: bookKey || undefined, style: vr.style } });
      const book = (vr.hw?.books || []).find(b => b.key === bookKey) || vr.hw?.book;
      vr.host = false; vr.solo = true; vr.code = null; vr.words = out.words;
      vr.packKey = book?.key; vr.packTitle = book?.title || ''; vr.unitIds = []; vr.roster = [];
      vr.style = out.style || vr.style; vr.total = out.question.total; vr.correct = 0; vr.score = 0; vr.missed = [];
      vr.hwRun = { ...out.homework, unit, book: book?.key }; vr.hwResult = null;
      vr.phase = 'question'; vr.q = out.question; vr.myPick = null; vr.reveal = null;
      vr.deadline = Date.now() + out.question.seconds * 1000;
    } catch (error) { state.error = error.message; }
    vr.busy = false; render();
  }

  async function loadVocabRacePacks() {
    try { vr.packsList = await api('/games/vocabrace/packs'); }
    catch { vr.packsList = []; }
    if (state.screen === 'vr') render();
  }

  function openVocabRace() {
    stopVoice(); stopChat();
    const staff = state.user?.role === 'admin' || state.user?.role === 'teacher';
    Object.assign(vr, {
      host: staff, solo: false, phase: staff ? 'setup' : 'choose', pack: null, picked: [], style: 'track',
      code: null, words: 0, packKey: null, packTitle: '', unitIds: [], roster: [], podium: null,
      q: null, myPick: null, reveal: null, score: 0, correct: 0, total: 0, missed: [], busy: false,
      hwRun: null, hwResult: null, mistRun: null, mistBook: null
    });
    go('vr');
    if (!staff) { loadVocabHomework(); loadMistakes(); }
    if (staff && !vr.packsList) loadVocabRacePacks();
    if (!vr.active) {
      vr.active = true;
      (async () => {
        while (vr.active) {
          try { await readEvents('/games/vocabrace/stream', vr, onVocabRaceEvent); }
          catch (error) { if (error.fatal) { vr.active = false; return setState({ error: error.message }); } }
          vr.connected = false;
          if (!vr.active) return;
          await new Promise(r => setTimeout(r, 2000));
        }
      })();
    }
    vrTicker();
  }

  function stopVocabRace() {
    if (!vr.active) return;
    if (['lobby', 'waiting', 'question', 'reveal'].includes(vr.phase)) api('/games/vocabrace/leave', { method: 'POST' }).catch(() => {});
    vr.active = false;
    vr.abort?.abort();
    clearInterval(vr.timer);
    vr.phase = vr.host ? 'setup' : 'choose';
  }

  function vrTicker() {
    clearInterval(vr.timer);
    vr.timer = setInterval(() => {
      if (state.screen !== 'vr') return;
      const bar = document.getElementById('vr-bar');
      if (bar && vr.phase === 'question' && vr.q) {
        bar.style.width = `${Math.max(0, (vr.deadline - Date.now()) / (vr.q.seconds * 10))}%`;
      }
      // Watchdog for solo tests (2026-11-06): if the next word or the reveal
      // doesn't arrive (live stream silently dead, phone just woke up), ask
      // the server where the test is instead of sitting on a stale screen.
      if (!vr.host && vr.solo && !document.hidden) {
        const now = Date.now();
        const stuckQuestion = vr.phase === 'question' && vr.deadline && now > vr.deadline + 3000;
        const stuckReveal = vr.phase === 'reveal' && vr.revealAt && now - vr.revealAt > 4000;
        if (stuckQuestion || stuckReveal) vrResync();
      }
    }, 200);
  }

  /** Where is my solo test? The server answers (and restarts a paused one). */
  async function vrResync() {
    if (vr.resyncing || Date.now() - (vr.lastResync || 0) < 3000) return;
    if (!['question', 'reveal'].includes(vr.phase)) return;
    vr.resyncing = true; vr.lastResync = Date.now();
    try {
      const out = await api('/games/vocabrace/resume', { method: 'POST' });
      if (out?.room && ['question', 'reveal'].includes(vr.phase)) {
        vrApplyRoomView(out.room);
        if (vr.phase === 'finished-you') loadVocabHomework();
        if (state.screen === 'vr') render();
      }
    } catch (error) {
      if (/poyga topilmadi/.test(error.message || '') && ['question', 'reveal'].includes(vr.phase)) {
        vr.phase = vr.hwRun ? 'hw-units' : 'choose';
        state.error = 'Test to‘xtab qoldi — natija saqlanmadi. Iltimos, qaytadan boshlang.';
        if (vr.hwRun) loadVocabHomework();
        if (state.screen === 'vr') render();
      }
    }
    vr.resyncing = false;
  }

  // Going to another app or locking the phone: the test waits after this word.
  document.addEventListener('visibilitychange', () => {
    if (!vr.active || vr.host || !vr.solo || !['question', 'reveal'].includes(vr.phase)) return;
    if (document.hidden) api('/games/vocabrace/away', { method: 'POST' }).catch(() => {});
    else { vr.lastResync = 0; vrResync(); }
  });

  /** A personalized room snapshot from 'hello' — used to pick up where this browser left off after a reconnect. */
  function vrApplyRoomView(r) {
    // Screens the student is on before any room exists (and a finished solo
    // result they are reading) stay put when the stream reconnects.
    if (!vr.host && vr.solo && vr.phase === 'finished-you') return;
    if (!r) {
      if (!vr.host && ['solo-setup', 'hw-units', 'mist', 'mist-book'].includes(vr.phase)) { vr.code = null; return; }
      vr.phase = vr.host ? 'setup' : 'choose'; vr.code = null; return;
    }
    vr.host = r.isHost; vr.solo = Boolean(r.solo); vr.code = r.code; vr.packKey = r.packKey; vr.packTitle = r.packTitle; vr.unitIds = r.unitIds;
    vr.words = r.words; vr.roster = r.roster; vr.style = r.style || 'track';
    if (r.over) { vr.phase = 'podium'; vr.podium = r.podium; return; }
    if (r.isHost) { vr.phase = r.started ? 'live' : 'lobby'; return; }
    if (!r.started || !r.you) { vr.phase = 'waiting'; return; }
    if (r.you.finished) {
      vr.phase = 'finished-you'; vr.score = r.you.score; vr.correct = r.you.correct; vr.total = r.you.total; vr.missed = [];
      return;
    }
    vr.phase = 'question'; vr.q = r.you; vr.myPick = null; vr.reveal = null; vr.deadline = Date.now() + r.you.seconds * 1000;
  }

  function onVocabRaceEvent(event, data) {
    switch (event) {
      case 'hello':
        vr.me = data.you;
        vrApplyRoomView(data.room);
        break;
      case 'roster':
        vr.code = data.code; vr.packKey = data.packKey; vr.packTitle = data.packTitle; vr.unitIds = data.unitIds;
        vr.words = data.words; vr.roster = data.roster; vr.style = data.style || vr.style;
        break;
      case 'started':
        vr.roster = data.roster; vr.style = data.style || vr.style;
        if (vr.host) vr.phase = 'live';
        break;
      case 'start':
        vr.total = data.total; vr.correct = 0; vr.score = 0; vr.missed = [];
        break;
      case 'question':
        vr.phase = 'question'; vr.q = data; vr.myPick = null; vr.reveal = null; vr.deadline = Date.now() + data.seconds * 1000;
        break;
      case 'reveal':
        vr.phase = 'reveal'; vr.reveal = data; vr.score = data.score; vr.revealAt = Date.now();
        break;
      case 'finished-you':
        vr.phase = 'finished-you'; vr.score = data.score; vr.correct = data.correct; vr.total = data.total; vr.missed = data.missed || [];
        if (vr.mistRun) vrAfterReview(); else if (!vr.host) setTimeout(loadMistakes, 800);
        vr.hwResult = data.homework ? { ...data.homework, saved: null } : null;
        if (vr.hwResult) setTimeout(vrCheckHomeworkSaved, 10000);
        break;
      case 'homework-saved':
        if (vr.hwResult) { vr.hwResult.saved = Boolean(data.ok); vr.hwResult.reason = data.reason || ''; vr.hwResult.raised = data.raised; vr.hwResult.before = data.before; }
        if (data.ok) loadVocabHomework();
        break;
      case 'progress': {
        const row = vr.roster.find(r => r.id === data.id);
        if (row) Object.assign(row, {
          correct: data.correct, total: data.total, cursor: data.cursor,
          score: data.score, finished: data.finished, finishedAt: data.finishedAt
        });
        break;
      }
      case 'over':
        vr.phase = 'podium'; vr.roster = data.roster; vr.podium = data.podium;
        loadGamesHub();
        break;
    }
    if (state.screen === 'vr') render();
  }

  async function vrCreateRoom() {
    if (!vr.pack || !vr.picked.length || vr.busy) return;
    vr.busy = true; render();
    try {
      const out = await api('/games/vocabrace/create', { method: 'POST', body: { packKey: vr.pack.key, unitIds: vr.picked, style: vr.style } });
      vr.code = out.code; vr.words = out.words; vr.packKey = vr.pack.key; vr.packTitle = vr.pack.title;
      vr.unitIds = [...vr.picked]; vr.roster = []; vr.phase = 'lobby'; vr.style = out.style || vr.style;
    } catch (error) { state.error = error.message; }
    vr.busy = false; render();
  }

  /** A student picking "join with a code" from the choose screen. */
  function vrChooseJoin() {
    vr.phase = 'join';
    render();
  }

  /** A student picking "practice alone" from the choose screen. */
  function vrChooseSolo() {
    vr.phase = 'solo-setup';
    vr.pack = null; vr.picked = [];
    if (!vr.packsList) loadVocabRacePacks();
    render();
  }

  /** Starts a solo practice race — same pack/unit picker a teacher uses, but
   *  no room code and no one to wait for: the first question comes back in
   *  this response directly, same trick vrCreateRoom() relies on. */
  async function vrStartSolo() {
    if (!vr.pack || !vr.picked.length || vr.busy) return;
    vr.busy = true; render();
    try {
      const out = await api('/games/vocabrace/solo', { method: 'POST', body: { packKey: vr.pack.key, unitIds: vr.picked, style: vr.style } });
      vr.host = false; vr.solo = true; vr.code = null; vr.words = out.words;
      vr.packKey = vr.pack.key; vr.packTitle = vr.pack.title; vr.unitIds = [...vr.picked]; vr.roster = [];
      vr.style = out.style || vr.style; vr.total = out.question.total; vr.correct = 0; vr.score = 0; vr.missed = [];
      vr.phase = 'question'; vr.q = out.question; vr.myPick = null; vr.reveal = null;
      vr.deadline = Date.now() + out.question.seconds * 1000;
    } catch (error) { state.error = error.message; }
    vr.busy = false; render();
  }

  function vrPickPack(key) {
    vr.pack = (vr.packsList || []).find(p => p.key === key) || null;
    vr.picked = [];
    render();
  }

  function vrBackToPacks() {
    vr.pack = null;
    vr.picked = [];
    render();
  }

  async function vrStartRace() {
    if (vr.busy) return;
    vr.busy = true; render();
    try { await api('/games/vocabrace/start', { method: 'POST' }); }
    catch (error) { state.error = error.message; }
    vr.busy = false; render();
  }

  async function vrEndRace() {
    try { await api('/games/vocabrace/end', { method: 'POST' }); } catch (error) { state.error = error.message; }
    render();
  }

  /** The teacher picking a visual race style in the lobby, any time before start. */
  async function vrSetStyle(key) {
    if (!vr.host || vr.busy || vr.style === key) return;
    const prev = vr.style;
    vr.style = key;
    render();
    try { await api('/games/vocabrace/style', { method: 'POST', body: { style: key } }); }
    catch { vr.style = prev; render(); }
  }

  async function vrJoinRoom(input) {
    const code = input.value.trim().toUpperCase();
    if (!code || vr.busy) return;
    vr.busy = true; input.value = ''; render();
    try {
      const out = await api('/games/vocabrace/join', { method: 'POST', body: { code } });
      vr.code = out.code; vr.phase = 'waiting';
    } catch (error) { state.error = error.message; }
    vr.busy = false; render();
  }

  async function vrPick(i) {
    if (vr.myPick !== null || !vr.q) return;
    vr.myPick = i;
    render();
    const asked = vr.q.i;
    try {
      const out = await api('/games/vocabrace/answer', { method: 'POST', body: { i: asked, choice: i } });
      // Same reveal as the stream sends: shown even if the stream is reconnecting.
      if (out?.reveal && vr.q?.i === asked && vr.phase === 'question') {
        vr.phase = 'reveal'; vr.reveal = out.reveal; vr.score = out.reveal.score; vr.revealAt = Date.now();
        if (state.screen === 'vr') render();
      }
    } catch (error) {
      // Too late for this word: the server's timer settles it. Anything else
      // was a refused answer, which used to fail silently (2026-10-31).
      if (!/kech qoldingiz|vaqt tugadi/.test(error.message || '') && vr.q?.i === asked) {
        vr.myPick = null;
        state.error = `Javob qabul qilinmadi: ${error.message}. Qaytadan bosing.`;
        if (state.screen === 'vr') render();
      } else if (vr.solo && !vr.host) {
        // The screen was behind the server (a word passed while away): catch up.
        vr.lastResync = 0;
        vrResync();
      }
    }
  }

  function vrPackListScreen() {
    const list = vr.packsList;
    const rows = (list || []).map(p => {
      const words = p.units.reduce((s, u) => s + u.words, 0);
      return `<button class="vr-unit-row" data-vr-pack="${esc(p.key)}">
        <span class="vr-unit-title">${esc(p.title)}</span>
        <span class="vr-unit-count">${p.units.length} ${GM_UZ.vrUnitsSuffix} · ${words} ${GM_UZ.vrWordsSuffix}</span>
      </button>`;
    }).join('');
    return `<section class="card gm-card">
      <div class="gm-card-head"><span class="gm-icon is-indigo">${icon('flag')}</span><h2>${GM_UZ.vrTitle}</h2></div>
      <p class="muted">${esc(GM_UZ.vrPickPack)}</p>
      <div class="vr-units">${list ? (rows || `<p class="muted">—</p>`) : '<span class="spinner"></span>'}</div>
    </section>`;
  }

  function vrUnitPickScreen() {
    const pack = vr.pack;
    const solo = vr.phase === 'solo-setup';
    const total = pack.units.filter(u => vr.picked.includes(u.id)).reduce((s, u) => s + u.words, 0);
    const rows = pack.units.map(u => `
      <label class="vr-unit-row ${vr.picked.includes(u.id) ? 'is-on' : ''}">
        <input type="checkbox" data-vr-unit="${esc(u.id)}" ${vr.picked.includes(u.id) ? 'checked' : ''}>
        <span class="vr-unit-title">${esc(u.title)}</span>
        <span class="vr-unit-count">${u.words} ${GM_UZ.vrWordsSuffix}</span>
      </label>`).join('');
    return `<section class="card gm-card">
      <div class="gm-card-head">
        <span class="gm-icon is-indigo">${icon('flag')}</span>
        <h2>${esc(pack.title)}</h2>
      </div>
      <button class="link-more" data-gm="vr-pack-back" style="margin:0">${GM_UZ.vrChangePack}</button>
      <p class="muted">${esc(GM_UZ.vrUnitsHint)}</p>
      <div class="vr-units">${rows}</div>
      <p class="gm-today vr-total">${esc(GM_UZ.vrWordsTotal(total))}</p>
      <button class="btn btn-lg btn-block" data-gm="${solo ? 'vr-solo-start' : 'vr-create'}" ${vr.picked.length && !vr.busy ? '' : 'disabled'}>
        ${vr.busy ? (solo ? GM_UZ.vrSoloStarting : GM_UZ.vrCreating) : (solo ? GM_UZ.vrSoloStart : GM_UZ.vrCreate)}</button>
    </section>`;
  }

  function vrSetupScreen() {
    return vr.pack ? vrUnitPickScreen() : vrPackListScreen();
  }

  /** A student's entry point: join a teacher's room, or practice alone. */
  function vrChooseScreen() {
    return `<section class="card gm-card">
      <div class="gm-card-head"><span class="gm-icon is-indigo">${icon('flag')}</span><h2>${GM_UZ.vrTitle}</h2></div>
      <p class="muted">${esc(GM_UZ.vrChooseHint)}</p>
      <div class="vr-units">
        <button class="vr-unit-row" data-gm="vr-mode-solo">
          <span class="vr-unit-title">${esc(GM_UZ.vrSoloOption)}</span>
          <span class="vr-unit-count">${esc(GM_UZ.vrSoloOptionDesc)}</span>
        </button>
        <button class="vr-unit-row" data-gm="vr-mode-join">
          <span class="vr-unit-title">${esc(GM_UZ.vrJoinTile)}</span>
          <span class="vr-unit-count">${esc(GM_UZ.vrJoinOptionDesc)}</span>
        </button>
        <button class="vr-unit-row vr-mist-option" data-gm="vr-mode-mist">
          <span class="vr-unit-title">🔁 ${esc(GM_UZ.mistOption)}${vr.mist?.open ? ` <span class="vr-mist-pill">${vr.mist.open}</span>` : ''}</span>
          <span class="vr-unit-count">${esc(GM_UZ.mistOptionDesc(vr.mist?.open || 0))}</span>
        </button>
        ${vr.hw?.linked ? `<button class="vr-unit-row vr-hw-option" data-gm="vr-mode-hw">
          <span class="vr-unit-title">📘 ${esc(GM_UZ.vrHwOption)}</span>
          <span class="vr-unit-count">${esc(GM_UZ.vrHwOptionDesc((vr.hw.books?.length ? vr.hw.books.map(b => b.title) : [vr.hw.book?.title].filter(Boolean)).join(', ')))}</span>
        </button>` : ''}
      </div>
    </section>`;
  }

  /** "Uyga vazifani topshirish": the units of the student's book, with their current results. */
  function vrHomeworkScreen() {
    const hw = vr.hw;
    if (!hw) return `<section class="card gm-card"><span class="spinner"></span></section>`;
    if (!hw.linked) return `<section class="card gm-card"><p class="muted">${esc(GM_UZ.vrHwNoBook)}</p></section>`;
    if (!hw.book) {
      return `<section class="card gm-card">
        <div class="gm-card-head"><span class="gm-icon is-indigo">${icon('flag')}</span><h2>${esc(GM_UZ.vrHwTitle)}</h2></div>
        <p class="muted">${esc(GM_UZ.vrHwNoBook)}</p></section>`;
    }
    const band = v => (v === null || v === undefined ? '' : v >= 75 ? 'is-good' : v >= 50 ? 'is-mid' : 'is-low');
    // Several books per level: one section each, with its own units and general test.
    const books = hw.books?.length ? hw.books : [{ ...hw.book, units: hw.units, general: hw.general, generalWords: hw.generalWords, average: null }];
    const several = books.length > 1;
    if (vr.hwOpenBook === undefined) vr.hwOpenBook = books[0].key;
    const section = b => {
      const open = !several || vr.hwOpenBook === b.key;
      const done = b.units.filter(u => u.percent !== null).length;
      // Weekend resubmission (2026-12-12): a done unit is offered again on Saturday and Sunday, once that weekend.
      const retakeRow = u => `<button class="vr-unit-row vr-hw-unit vr-hw-retake" data-gm-hw="${u.n}" data-gm-book="${esc(b.key)}" ${vr.busy ? 'disabled' : ''} aria-label="${esc(`${u.n}. ${u.title}: ${u.percent}% — ${GM_UZ.vrHwRetakeGo}`)}">
            <span class="vr-unit-title">${u.n}. ${esc(u.title)}</span>
            <span class="vr-unit-count">🔁 ${esc(GM_UZ.vrHwRetakeGo)}</span>
            <span class="vr-hw-pct ${band(u.percent)}">${u.percent}%</span></button>`;
      const retakeNote = u => (u.retake === 'used' ? ` · ${GM_UZ.vrHwRetakeUsed}` : u.retake === 'closed' ? ` · ${GM_UZ.vrHwRetakeWeekend}` : '');
      // Study plan pilot (2026-12-01): 80% to pass (one mark for all homework, 2026-12-06), Xatolarim, one retake.
      const planRow = u => {
        const last = u.attempts?.length ? `${u.attempts[u.attempts.length - 1]}%` : '';
        if (u.state === 'open' || u.state === 'retake') {
          return `<button class="vr-unit-row vr-hw-unit" data-gm-hw="${u.n}" data-gm-book="${esc(b.key)}" ${vr.busy ? 'disabled' : ''}>
            <span class="vr-unit-title">${u.n}. ${esc(u.title)}</span>
            <span class="vr-unit-count">${u.state === 'retake' ? 'Qayta topshirish (oxirgi)' : `${u.words} ${GM_UZ.vrWordsSuffix}`}</span>
            <span class="vr-hw-pct ${u.state === 'retake' ? 'is-low' : ''}">${u.state === 'retake' ? last : esc(GM_UZ.vrHwNotYet)}</span></button>`;
        }
        if (u.state === 'learn') {
          return `<button class="vr-unit-row vr-hw-unit" data-plan-mist="${esc(b.key)}">
            <span class="vr-unit-title">${u.n}. ${esc(u.title)}</span>
            <span class="vr-unit-count">Avval Xatolarim: ${u.openMistakes} ta so‘z</span>
            <span class="vr-hw-pct is-low">${last}</span></button>`;
        }
        if (u.retake === 'open') return retakeRow(u);
        const label = u.state === 'passed' ? `✓ ${u.teacher ? 'ustoz belgiladi' : 'o‘tdi'}${retakeNote(u)}` : u.state === 'done' ? `✓ ${GM_UZ.vrHwSubmitted}${retakeNote(u)}` : u.state === 'stuck' ? 'Ustozingizga ayting' : '🔒';
        return `<div class="vr-unit-row vr-hw-unit is-done ${u.state === 'locked' ? 'is-locked' : ''}">
          <span class="vr-unit-title">${u.n}. ${esc(u.title)}</span>
          <span class="vr-unit-count">${label}</span>
          <span class="vr-hw-pct ${band(u.percent)}">${u.percent === null ? '' : `${u.percent}%`}</span></div>`;
      };
      // One submission (2026-12-01): a unit with a result is shown, not offered —
      // except at the weekend (2026-12-12), when it can be resubmitted once.
      const rows = hw.pilot ? b.units.map(planRow).join('') : b.units.map(u => (u.retake === 'open' ? retakeRow(u) : u.percent !== null
        ? `<div class="vr-unit-row vr-hw-unit is-done" aria-label="${esc(`${u.n}. ${u.title}: ${u.percent}%`)}">
          <span class="vr-unit-title">${u.n}. ${esc(u.title)}</span>
          <span class="vr-unit-count">✓ ${esc(GM_UZ.vrHwSubmitted)}${esc(retakeNote(u))}</span>
          <span class="vr-hw-pct ${band(u.percent)}">${u.percent}%</span>
        </div>`
        : `<button class="vr-unit-row vr-hw-unit" data-gm-hw="${u.n}" data-gm-book="${esc(b.key)}" ${vr.busy ? 'disabled' : ''}>
          <span class="vr-unit-title">${u.n}. ${esc(u.title)}</span>
          <span class="vr-unit-count">${u.words} ${GM_UZ.vrWordsSuffix}</span>
          <span class="vr-hw-pct">${esc(GM_UZ.vrHwNotYet)}</span>
        </button>`)).join('');
      // Older servers do not send generalOpen: then the test stays open, as before.
      const genOpen = b.generalOpen !== false;
      // All units at once (2026-12-07): open for everyone before the units are done; it fills the empty ones.
      const genNote = b.generalNextDay ? GM_UZ.vrHwGeneralWait(b.generalNextDay)
        : (b.generalMissing > 0 ? GM_UZ.vrHwGeneralDescAnytime : GM_UZ.vrHwGeneralDesc)(b.generalWords || 0);
      return `<div class="vr-hw-book ${open ? 'is-open' : ''}">
        ${several ? `<button class="vr-hw-book-head" data-gm-hwbook="${esc(b.key)}" aria-expanded="${open}">
          <span class="vr-hw-book-title">📘 ${esc(b.title)}${b.previous ? ` <small class="vr-hw-prev">${esc(b.level)} · mashq</small>` : ''}</span>
          <span class="vr-hw-book-meta">${esc(GM_UZ.vrHwBookDone(done, b.units.length))}${b.average !== null && b.average !== undefined ? ` · ${b.average}%` : ''}</span>
          <span class="vr-hw-book-chev">${icon('chevron')}</span>
        </button>` : ''}
        ${open ? `<div class="vr-units vr-hw-units">${rows}
          <button class="vr-unit-row vr-hw-unit vr-hw-general ${genOpen ? '' : 'is-locked'}" data-gm-hw="general" data-gm-book="${esc(b.key)}" ${vr.busy || !genOpen ? 'disabled' : ''}>
            <span class="vr-unit-title">${genOpen ? '🏁' : '🔒'} ${esc(GM_UZ.vrHwGeneral)}</span>
            <span class="vr-unit-count">${esc(genNote)}</span>
            <span class="vr-hw-pct ${band(b.general?.percent)}">${b.general ? `${b.general.percent}%` : esc(GM_UZ.vrHwNotYet)}</span>
          </button>
        </div>` : ''}
      </div>`;
    };
    if (vr.hwConfirm) {
      const c = vr.hwConfirm;
      const bk = books.find(x => x.key === c.book) || books[0];
      const cu = c.unit === 'general' ? null : bk.units.find(u => u.n === c.unit);
      const label = c.unit === 'general' ? GM_UZ.vrHwGeneral : `${c.unit}. ${cu?.title || ''}`;
      const again = cu?.retake === 'open';
      const title = c.unit === 'general' ? GM_UZ.vrHwGeneralBeforeTitle : again ? GM_UZ.vrHwRetakeBeforeTitle : hw.gate ? 'Diqqat: natija ustozingizga yoziladi' : GM_UZ.vrHwBeforeTitle;
      const body = c.unit === 'general' ? GM_UZ.vrHwGeneralBeforeBody : again ? GM_UZ.vrHwRetakeBeforeBody(cu.percent) : hw.gate ? GM_UZ.vrHwBeforeBodyPlan : GM_UZ.vrHwBeforeBody;
      return `<section class="card gm-card vr-hw-before" role="alertdialog" aria-labelledby="vr-hw-before-t">
        <div class="gm-card-head"><span class="gm-icon is-indigo">${again ? '🔁' : '⚠️'}</span><h2 id="vr-hw-before-t">${esc(title)}</h2></div>
        <p class="vr-hw-before-what">📘 ${esc(bk.title)} — <b>${esc(label)}</b>${again ? ` · ${cu.percent}%` : ''}</p>
        <p>${esc(body)}</p>
        <p class="muted">${esc(c.unit === 'general' ? GM_UZ.vrHwBeforeTipGeneral(bk.generalWords || 0) : GM_UZ.vrHwBeforeTip)}</p>
        <div class="row" style="gap:8px;margin-top:14px;flex-wrap:wrap">
          <button class="btn" data-gm-hw-go ${vr.busy ? 'disabled' : ''}>${esc(GM_UZ.vrHwBeforeGo)}</button>
          <button class="btn btn-ghost" data-gm-hw-cancel>${esc(GM_UZ.vrHwBeforeCancel)}</button>
        </div>
      </section>`;
    }
    return `<section class="card gm-card">
      <div class="gm-card-head"><span class="gm-icon is-indigo">${icon('flag')}</span><h2>${esc(several ? GM_UZ.vrHwTitle : books[0].title)}</h2></div>
      <p class="muted">${esc(hw.name)} · ${esc(hw.level)}${hw.average !== null && hw.average !== undefined ? ` · ${esc(GM_UZ.vrHwAvg(hw.average))}` : ''}</p>
      <p class="muted">${esc(hw.gate ? PL_UZ.vocabRule(85) : GM_UZ.vrHwHintAnytime)}</p>
      ${hw.retake ? `<p class="vr-hw-retake-note ${hw.retake.open ? 'is-open' : ''}" role="status">${esc(hw.retake.open ? GM_UZ.vrHwRetakeOpen(Boolean(hw.retake.lastDay)) : GM_UZ.vrHwRetakeClosed(hw.retake.next))}</p>` : ''}
      <p class="vr-hw-note">⚠️ ${esc(hw.gate ? GM_UZ.vrHwBeforeBodyPlan : GM_UZ.vrHwBeforeBody)}</p>
      ${books.map(section).join('')}
    </section>`;
  }

  function vrStylePicker() {
    const cards = VR_STYLES.map(s => `
      <button type="button" class="vr-style-card ${vr.style === s.key ? 'is-on' : ''}" data-vr-style="${s.key}">
        <span class="vr-style-glyph">${s.glyph}</span>
        <b>${esc(s.label)}</b>
      </button>`).join('');
    const active = VR_STYLES.find(s => s.key === vr.style) || VR_STYLES[0];
    return `<h3>${esc(GM_UZ.vrStyleHeading)}</h3>
      <div class="vr-style-picker">${cards}</div>
      <p class="muted vr-style-desc">${esc(active.desc)}</p>`;
  }

  function vrLobbyScreen() {
    const rows = vr.roster.map(p => `
      <div class="vr-roster-row">
        <span class="dl-av${premiumClass(p)}">${picInner(p)}</span>
        <span class="vr-roster-name">${nameMarkup(p)}</span>
      </div>`).join('');
    return `<section class="card gm-card">
      <div class="vr-code-banner">
        <span class="vr-code-label">${esc(GM_UZ.vrCodeLabel)}</span>
        <span class="vr-code">${esc(vr.code || '')}</span>
      </div>
      <p class="muted">${esc(GM_UZ.vrWordsTotal(vr.words))}</p>
      <h3>${esc(GM_UZ.vrRoster(vr.roster.length))}</h3>
      <div class="vr-roster">${rows || `<p class="muted gm-empty">${esc(GM_UZ.vrRoster(0))}</p>`}</div>
      ${vrStylePicker()}
      <button class="btn btn-lg btn-block" data-gm="vr-start" ${vr.roster.length && !vr.busy ? '' : 'disabled'}>
        ${vr.busy ? GM_UZ.vrStarting : GM_UZ.vrStart}</button>
      ${!vr.roster.length ? `<p class="muted" style="text-align:center">${esc(GM_UZ.vrNeedPlayer)}</p>` : ''}
    </section>`;
  }

  const VR_STYLES = [
    { key: 'track', glyph: '🏃', label: "Yugurish yo'lagi", desc: "Yuguruvchilar bitta yo'lakda — chiziqqa birinchi yetgan g'olib." },
    { key: 'kart', glyph: '🏎️', label: 'Go-kart', desc: "Mashinalar bitta yo'lda poyga qiladi, orqasidan tutun chiqadi." },
    { key: 'rocket', glyph: '🚀', label: 'Raketa', desc: 'Yulduzli tungi osmon fonida raketalar poygasi.' },
    { key: 'animal', glyph: '🐇', label: 'Hayvonlar poygasi', desc: 'Maysazorda sakrab boruvchi hayvonlar poygasi.' }
  ];
  const VR_EMOJI = { kart: ['🏎️', '🚙', '🚗', '🚕'], rocket: ['🚀', '🛸'], animal: ['🐇', '🦊', '🐢', '🐿️'] };
  const VR_JITTER_SLOTS = [0, -16, 16, -28, 28, -38, 38];

  /** A stable emoji for this student out of the style's list, so it doesn't
      change from one render to the next (there's no server-side seat for it). */
  function vrEmojiFor(p, style) {
    const list = VR_EMOJI[style] || VR_EMOJI.kart;
    let h = 0;
    const s = String(p.id);
    for (let i = 0; i < s.length; i += 1) h = (h * 31 + s.charCodeAt(i)) >>> 0;
    return list[h % list.length];
  }

  /** Spreads runners bunched at a similar progress % onto different vertical
      slots so they don't sit on top of each other -- the shared track stays
      one fixed height no matter how many students are racing, so nobody has
      to scroll to find their own row. */
  function vrJitterFor(pctList, i) {
    const bucketOf = pct => Math.round(pct / 6);
    const myBucket = bucketOf(pctList[i]);
    let slot = 0;
    for (let j = 0; j < i; j += 1) if (bucketOf(pctList[j]) === myBucket) slot += 1;
    return VR_JITTER_SLOTS[slot % VR_JITTER_SLOTS.length];
  }

  function vrPctOf(p) {
    if (!p.total) return 4;
    return Math.max(4, Math.min(94, Math.round((p.correct / p.total) * 100)));
  }

  function vrRunnerChip(p) {
    if (vr.style === 'track') return `<div class="vr-chip${premiumClass(p)}">${picInner(p)}</div>`;
    return `<div class="vr-chip vr-chip-glyph">${vrEmojiFor(p, vr.style)}</div>`;
  }

  /** One shared lane for the whole class instead of a row per student --
      finishers peel off into the ranked list below instead of staying in it. */
  function vrSharedTrack() {
    const active = vr.roster.filter(p => !p.finished);
    const pctList = active.map(vrPctOf);
    const dots = active.map((p, i) => `
      <div class="vr-runner" style="left:${pctList[i]}%;top:calc(50% + ${vrJitterFor(pctList, i)}px)">
        ${vrRunnerChip(p)}
      </div>`).join('');
    return `<div class="vr-shared-track">${dots}</div>`;
  }

  function vrFinishRow(p, i) {
    const rank = i + 1;
    const medal = rank === 1 ? '🥇' : rank === 2 ? '🥈' : rank === 3 ? '🥉' : null;
    return `<div class="vr-finish-row">
      <span class="vr-finish-rank ${medal ? 'is-medal' : ''}">${medal || rank}</span>
      <span class="vr-finish-chip${premiumClass(p)}">${picInner(p)}</span>
      <span class="vr-finish-name">${nameMarkup(p)}</span>
      <span class="vr-finish-score">${p.score} ball</span>
    </div>`;
  }

  function vrFinishList() {
    const finishers = vr.roster.filter(p => p.finished)
      .sort((a, b) => (a.finishedAt ?? Infinity) - (b.finishedAt ?? Infinity));
    return `<div class="vr-finish-head">${esc(GM_UZ.vrKelishTartibi)}</div>
      <div class="vr-finish-list">${finishers.length
        ? finishers.map(vrFinishRow).join('')
        : `<p class="muted" style="margin:2px 4px">${esc(GM_UZ.vrNoFinishersYet)}</p>`}</div>`;
  }

  function vrTrackBody() {
    const racing = vr.roster.filter(p => !p.finished).length;
    const allDone = vr.roster.length > 0 && racing === 0;
    return `<div class="vr-track-head"><h2>${esc(GM_UZ.vrLive)}</h2><span class="muted">${esc(GM_UZ.vrWordsTotal(vr.words))}</span></div>
      <div class="vr-status-row"><span>${esc(GM_UZ.vrStillRacing(racing))}</span><span>${allDone ? esc(GM_UZ.vrAllFinished) : esc(GM_UZ.vrInProgress)}</span></div>
      ${vrSharedTrack()}
      ${vrFinishList()}`;
  }

  function vrTrackScreen() {
    return `<section class="card gm-card vr-race vr-style-${esc(vr.style)}">
      ${vrTrackBody()}
      <button class="btn btn-ghost" data-gm="vr-end">${GM_UZ.vrEnd}</button>
    </section>`;
  }

  /** The same live race track, shown under a student's own screen so they can see everyone else racing too. */
  function vrMiniTrack() {
    return vr.roster.length ? `<section class="card gm-card vr-mini-track vr-race vr-style-${esc(vr.style)}">${vrTrackBody()}</section>` : '';
  }

  function vrJoinScreen() {
    return `<section class="card gm-card">
      <div class="gm-card-head"><span class="gm-icon is-indigo">${icon('flag')}</span><h2>${GM_UZ.vrTitle}</h2></div>
      <p class="muted">${esc(GM_UZ.vrJoinCode)}</p>
      <form class="vr-join-form" data-vr-join autocomplete="off">
        <input type="text" id="vr-join-input" class="vr-code-input" data-keep maxlength="4" autocapitalize="characters" placeholder="ABCD">
        <button class="btn btn-lg" type="submit" ${vr.busy ? 'disabled' : ''}>${vr.busy ? GM_UZ.vrJoining : GM_UZ.vrJoinBtn}</button>
      </form>
    </section>`;
  }

  function vrWaitingScreen() {
    return `<section class="card gm-summary">
      <span class="gm-icon is-indigo big">${icon('flag')}</span>
      <h2>${esc(GM_UZ.vrWaiting)}</h2>
      <span class="spinner"></span>
      <p class="muted">${esc(GM_UZ.vrWordsTotal(vr.words))}</p>
    </section>`;
  }

  function vrQuestionScreen() {
    const q = vr.q;
    const rv = vr.phase === 'reveal' ? vr.reveal : null;
    const options = q.options.map((o, i) => {
      let cls = '';
      if (rv) { if (i === rv.answer) cls = 'is-right'; else if (i === rv.picked && i !== rv.answer) cls = 'is-wrong'; }
      else if (i === vr.myPick) cls = 'is-picked';
      return `<button class="dl-option ${cls}" data-vr-pick="${i}" ${vr.myPick !== null || rv ? 'disabled' : ''}>${esc(o)}</button>`;
    }).join('');
    return `<div class="gm-bar"><span id="vr-bar" style="width:${rv ? 0 : 100}%"></span></div>
      <section class="card dl-card">
        <p class="muted">${esc(q.kicker)}${q.pos ? ` · ${esc(q.pos)}` : ''}</p>
        <p class="dl-question">${esc(q.prompt)}</p>
        <div class="dl-options">${options}</div>
        <p class="dl-status">${rv ? (rv.gained ? `+${rv.gained}` : '+0') : '&nbsp;'}</p>
      </section>
      ${vrMiniTrack()}`;
  }

  function vrFinishedScreen() {
    const missed = vr.missed.length
      ? `<h3 class="vr-missed-head">${esc(GM_UZ.vrMissed)}</h3>
         <ul class="vr-missed">${vr.missed.map(m => `<li><span>${esc(m.word)}</span><span>${esc(m.uz)}</span></li>`).join('')}</ul>
         ${vr.host || vr.mistRun ? '' : `<p class="muted vr-mist-note">${esc(GM_UZ.mistAddedNote(vr.missed.length))}
           <button class="link-more" data-gm="vr-mode-mist">${esc(GM_UZ.mistOpen)}</button></p>`}`
      : '';
    const run = vr.mistRun;
    if (run) {
      const learntNow = run.after === null || run.before === null ? null : Math.max(0, run.before - run.after);
      return `<section class="card gm-summary">
        <h2>${esc(GM_UZ.mistReviewDone)}</h2>
        <div class="gm-big">${vr.correct}<span> / ${vr.total}</span></div>
        <p class="muted">${run.after === null ? '<span class="spinner"></span>' : esc(GM_UZ.mistReviewResult(learntNow, run.after))}</p>
        ${missed}
        <div class="gm-actions" style="margin-top:16px">
          <button class="btn btn-lg" data-gm="vr-mist-return">${esc(GM_UZ.mistBackToList)}</button>
        </div>
      </section>`;
    }
    const hw = vr.hwResult;
    if (hw) {
      const status = hw.saved === null ? `<p class="muted"><span class="spinner"></span> ${esc(GM_UZ.vrHwSaving)}</p>`
        : hw.saved === 'unknown' ? `<p class="muted">${esc(GM_UZ.vrHwUnknown)}</p>`
        : hw.saved && hw.retake && Number.isFinite(hw.before) && hw.percent < hw.before ? `<p class="muted">${esc(GM_UZ.vrHwRetakeLower(hw.before, hw.percent))}</p>`
        : hw.saved && hw.retake && hw.raised && Number.isFinite(vr.hwRun?.before) ? `<p class="vr-hw-saved">${esc(GM_UZ.vrHwRetakeRaised(vr.hwRun.before, hw.percent))}</p>`
        : hw.saved ? `<p class="vr-hw-saved">${esc(GM_UZ.vrHwSaved)}</p>`
        : `<p class="vr-hw-failed">${esc(GM_UZ.vrHwFailed(hw.reason || ''))}</p>`;
      return `<section class="card gm-summary">
        <h2>${esc(hw.label || GM_UZ.vrHwTitle)}</h2>
        <div class="gm-big">${hw.percent}<span>%</span></div>
        <p class="muted">${esc(GM_UZ.vrCorrectOf(vr.correct, vr.total))}</p>
        ${status}
        ${missed}
        <div class="gm-actions" style="margin-top:16px">
          <button class="btn btn-lg" data-gm="vr-hw-back">${GM_UZ.vrHwBack}</button>
        </div>
      </section>`;
    }
    return `<section class="card gm-summary">
      <h2>${esc(vr.solo ? GM_UZ.vrSoloDone : GM_UZ.vrYouFinished)}</h2>
      <div class="gm-big">${vr.score}<span> ball</span></div>
      <p class="muted">${esc(GM_UZ.vrCorrectOf(vr.correct, vr.total))}</p>
      ${vr.solo ? '' : '<span class="spinner"></span>'}
      ${missed}
      ${vr.solo ? `<div class="gm-actions" style="margin-top:16px">
        <button class="btn btn-lg" data-gm="vr-solo-again">${GM_UZ.vrSoloAgain}</button>
      </div>` : ''}
    </section>
    ${vrMiniTrack()}`;
  }

  function vrPodiumSpot(entry) {
    if (!entry) return '<div class="lb-spot is-empty"></div>';
    const medal = MEDAL[entry.rank];
    const isMe = entry.id === vr.me;
    return `<div class="lb-spot lb-${medal} ${isMe ? 'is-you' : ''}">
      <div class="lb-avatar${premiumClass(entry)}">${picInner(entry)}<b class="lb-medal">${entry.rank}</b></div>
      <div class="lb-name" title="${esc(entry.name)}">${nameMarkup(entry)}${isMe ? ` <span class="lb-you">${LB_UZ.you}</span>` : ''}</div>
      <div class="lb-score">${entry.points}</div>
      <div class="lb-meta">${esc(GM_UZ.vrCorrectOf(entry.correct, entry.total))}</div>
      <div class="lb-step"><span>${entry.rank}</span></div>
    </div>`;
  }

  function vrPodiumScreen() {
    const top = vr.podium || [];
    const byRank = r => top.find(e => e.rank === r);
    const rest = top.filter(e => e.rank > 3);
    const podium = top.length
      ? `<div class="lb-podium">${vrPodiumSpot(byRank(2))}${vrPodiumSpot(byRank(1))}${vrPodiumSpot(byRank(3))}</div>`
      : `<div class="lb-empty">${icon('trophy')}<p>${esc(GM_UZ.vrRoomGone)}</p></div>`;
    const list = rest.length
      ? `<ol class="lb-list" start="4">${rest.map(e => `
          <li class="${e.id === vr.me ? 'is-you' : ''}">
            <span class="lb-rank">${e.rank}</span>
            <span class="lb-mini${premiumClass(e)}">${picInner(e)}</span>
            <span class="lb-row-name">${nameMarkup(e)}${e.id === vr.me ? ` <span class="lb-you">${LB_UZ.you}</span>` : ''}</span>
            <span class="lb-row-meta">${esc(GM_UZ.vrCorrectOf(e.correct, e.total))}</span>
            <span class="lb-row-score">${e.points} ball</span>
          </li>`).join('')}</ol>`
      : '';
    const mine = top.find(e => e.id === vr.me);
    return `<section class="card">
      <h2>${esc(GM_UZ.vrPodium)}</h2>
      ${podium}
      ${list}
      <div class="gm-actions" style="margin-top:16px">
        ${mine ? `<p class="muted" style="width:100%;text-align:center">${esc(GM_UZ.vrYourScore(mine.points))}</p>` : ''}
        ${vr.host ? `<button class="btn btn-lg" data-gm="vr-again">${GM_UZ.vrPlayAgain}</button>` : ''}
        <button class="btn btn-ghost btn-lg" data-gm="back">${GM_UZ.back}</button>
      </div>
    </section>`;
  }

  function vrScreen() {
    const showProgress = !vr.host && vr.q && ['question', 'reveal'].includes(vr.phase);
    const back = `<div class="gm-top"><button class="crumb" data-gm="back">${icon('left')} ${GM_UZ.back}</button>
      ${showProgress ? `<span class="gm-progress">${vr.q.i + 1} / ${vr.q.total}</span>` : '<span></span>'}<span></span></div>`;

    if (vr.phase === 'podium') return `${back}${vrPodiumScreen()}`;
    if (vr.host) {
      if (vr.phase === 'lobby') return `${back}${vrLobbyScreen()}`;
      if (vr.phase === 'live') return `${back}${vrTrackScreen()}`;
      return `${back}${vrSetupScreen()}`;
    }
    if (vr.phase === 'choose') return `${back}${vrChooseScreen()}`;
    if (vr.phase === 'solo-setup') return `${back}${vrSetupScreen()}`;
    if (vr.phase === 'hw-units') return `${back}${vrHomeworkScreen()}`;
    if (vr.phase === 'mist') return `${back}${vrMistakesScreen()}`;
    if (vr.phase === 'mist-book') return `${back}${vrMistakeBookScreen()}`;
    if (vr.phase === 'waiting') return `${back}${vrWaitingScreen()}`;
    if (vr.phase === 'question' || vr.phase === 'reveal') return `${back}${vrQuestionScreen()}`;
    if (vr.phase === 'finished-you') return `${back}${vrFinishedScreen()}`;
    return `${back}${vrJoinScreen()}`;
  }

  // ------------------------------------------------------------- taboo

  function tabooPanel() {
    const room = vc.room;
    if (!room || room.kind !== 'club') return '';
    const t = vc.taboo;
    if (!t) {
      const enough = (room.members || []).length >= 2;
      return `<div class="tb-start">
        <button class="btn btn-ghost" data-tb="start" ${enough ? '' : 'disabled'}>${GM_UZ.tbStart}</button>
        ${enough ? '' : `<span class="muted">${GM_UZ.tbNeed}</span>`}
      </div>`;
    }
    const iDescribe = t.describer?.id === vc.me;
    const card = iDescribe && vc.tabooCard
      ? `<div class="tb-card">
          <span class="tb-label">${GM_UZ.tbYouDescribe}</span>
          <div class="tb-word">${esc(vc.tabooCard.word)}</div>
          <span class="tb-label">${GM_UZ.tbDontSay}</span>
          <div class="tb-taboo">${vc.tabooCard.taboo.map(w => `<span>${esc(w)}</span>`).join('')}</div>
          <button class="btn btn-ghost btn-sm" data-tb="skip" ${vc.tabooCard.skipsLeft > 0 ? '' : 'disabled'}>${esc(GM_UZ.tbSkip(vc.tabooCard.skipsLeft))}</button>
        </div>`
      : `<div class="tb-guess">
          <p><strong>${esc(GM_UZ.tbDescribing(t.describer?.name || ''))}</strong></p>
          <button class="btn tb-buzz" data-tb="buzz">${GM_UZ.tbBuzz}</button>
        </div>
        ${composerMarkup('tb-guess-input', 'call')}`;
    return `<section class="card tb-panel">
      <div class="tb-head">
        <span class="tb-turn">${esc(GM_UZ.tbTurn(t.turn, t.turns))}</span>
        <span class="tb-clock" id="tb-clock">${Math.max(0, Math.ceil((t.deadline - Date.now()) / 1000))}</span>
      </div>
      ${card}
      <div class="tb-scores">${(t.scores || []).map(s => `<span${s.id === vc.me ? ' class="is-me"' : ''}>${esc(s.name)} <strong>${s.points}</strong></span>`).join('')}</div>
      <button class="link-more tb-stop" data-tb="stop">${GM_UZ.tbStop}</button>
    </section>`;
  }

  let sysCount = 0;
  const systemLine = text => {
    vc.chat.push({ id: `sys-${++sysCount}`, system: true, text, at: new Date().toISOString() });
  };

  /** Taboo events arriving on the voice stream. Returns true when handled. */
  function onTabooEvent(event, data) {
    switch (event) {
      case 'taboo-start': systemLine(GM_UZ.tbStarted(data.by)); return true;
      case 'taboo':
        // The server's clock and ours differ a little; keep our own countdown.
        vc.taboo = { ...data, deadline: Date.now() + (data.left ?? data.seconds * 1000) };
        if (vc.taboo.describer?.id !== vc.me) vc.tabooCard = null;
        return true;
      case 'taboo-card': vc.tabooCard = data; return true;
      case 'taboo-correct': systemLine(GM_UZ.tbCorrect(data.by, data.word, data.gained)); return true;
      case 'taboo-skip': systemLine(GM_UZ.tbSkipped(data.word)); return true;
      case 'taboo-buzz': systemLine(GM_UZ.tbBuzzed(data.by, data.word)); return true;
      case 'taboo-end':
        systemLine(`${GM_UZ.tbEnd} ${(data.scores || []).map(s => `${s.name} ${s.points}`).join(', ')}`);
        vc.taboo = null; vc.tabooCard = null;
        return true;
    }
    return false;
  }

  async function tabooAction(action) {
    try {
      await api(`/games/taboo/${action}`, { method: 'POST' });
    } catch (error) {
      vc.notice = error.message;
      render();
    }
  }

  // --------------------------------------------------- games ranking

  const rk = { tab: 'mock', period: 'week', data: null };

  async function loadGameRank() {
    try { rk.data = await api(`/games/leaderboard?period=${rk.period}`); }
    catch (error) { rk.data = { top: [], you: {}, error: error.message }; }
    if (state.screen === 'rank') render();
  }

  function gameRankCard() {
    const d = rk.data;
    const seg = (id, label) => `<button class="seg-btn ${rk.period === id ? 'is-current' : ''}" data-rk-period="${id}">${label}</button>`;
    return `<div class="seg seg-sm">${seg('week', 'Bu hafta')}${seg('all', 'Umumiy')}</div>
      <section class="card list-card">
        <h2>${rk.period === 'week' ? "Bu haftaning eng ko'p ball to'plaganlari" : "Barcha vaqt bo'yicha"}</h2>
        ${!d ? '<div class="center-note"><span class="spinner"></span></div>'
          : d.top.length ? d.top.map(gameRankRow).join('')
          : `<p class="muted gm-empty">Hali hech kim ball to'plamagan — birinchi bo'ling!</p>`}
      </section>
      ${d ? `<p class="muted gm-you">${esc(d.you?.rank ? `Sizning o'rningiz: #${d.you.rank} · ${d.you.points} ball` : "O'ynang va reytingga chiqing — Error Hunter, Word Duel va Taboo ball beradi.")}</p>` : ''}`;
  }

  function wireGames() {
    root.querySelectorAll('[data-gm]').forEach(el => el.addEventListener('click', () => {
      const a = el.dataset.gm;
      if (a === 'eh') return startErrorHunt();
      if (a === 'duel') return openDuel();
      if (a === 'vr') return openVocabRace();
      if (a === 'vr-create') return vrCreateRoom();
      if (a === 'vr-mode-solo') return vrChooseSolo();
      if (a === 'vr-mode-hw') return vrChooseHomework();
      if (a === 'vr-mode-mist' || a === 'vr-mist-back') { vr.phase = 'mist'; vr.mistRun = null; loadMistakes(); return render(); }
      if (a === 'vr-mist-return') { const key = vr.mistRun?.packKey; vr.mistRun = null; return key ? openMistakeBook(key) : (vr.phase = 'mist', render()); }
      if (a === 'vr-hw-back') { vr.hwResult = null; vr.hwRun = null; vr.phase = 'hw-units'; loadVocabHomework(); return render(); }
      if (a === 'vr-mode-join') return vrChooseJoin();
      if (a === 'vr-solo-start') return vrStartSolo();
      if (a === 'vr-solo-again') { vr.phase = 'solo-setup'; return render(); }
      if (a === 'vr-pack-back') return vrBackToPacks();
      if (a === 'vr-start') return vrStartRace();
      if (a === 'vr-end') return vrEndRace();
      if (a === 'vr-again') {
        Object.assign(vr, { phase: 'setup', pack: null, picked: [], code: null, words: 0, packKey: null, packTitle: '', unitIds: [], roster: [], podium: null });
        return render();
      }
      if (a === 'back') { stopDuel(); stopVocabRace(); clearInterval(eh.timer); return openVoice('games'); }
      if (a === 'eh-next') {
        if (eh.result?.done) { eh.phase = 'summary'; return render(); }
        eh.index += 1;
        return beginEhItem();
      }
    }));
    root.querySelectorAll('[data-gm-mist]').forEach(el => el.addEventListener('click', () => openMistakeBook(el.dataset.gmMist)));
    root.querySelectorAll('[data-gm-review]').forEach(el => el.addEventListener('click', () => vrStartReview(el.dataset.gmReview)));
    root.querySelectorAll('[data-gm-hw]').forEach(el => el.addEventListener('click', () => {
      const raw = el.dataset.gmHw;
      // The reminder first; the test starts from "Tushundim, boshlash".
      vr.hwConfirm = { unit: raw === 'general' ? 'general' : Number(raw), book: el.dataset.gmBook || null };
      render();
      window.scrollTo({ top: 0 });
    }));
    root.querySelector('[data-gm-hw-go]')?.addEventListener('click', () => {
      const c = vr.hwConfirm;
      vr.hwConfirm = null;
      if (c) vrStartHomework(c.unit, c.book);
    });
    root.querySelector('[data-gm-hw-cancel]')?.addEventListener('click', () => { vr.hwConfirm = null; render(); });
    root.querySelectorAll('[data-gm-hwbook]').forEach(el => el.addEventListener('click', () => {
      vr.hwOpenBook = vr.hwOpenBook === el.dataset.gmHwbook ? null : el.dataset.gmHwbook;
      render();
    }));
    root.querySelectorAll('[data-eh-word]').forEach(el => el.addEventListener('click', () => {
      eh.tapped = Number(el.dataset.ehWord);
      ehSend('tap', { word: eh.tapped });
    }));
    root.querySelectorAll('[data-eh-fix]').forEach(el => el.addEventListener('click', () => ehSend('fix', { choice: Number(el.dataset.ehFix) })));
    root.querySelectorAll('[data-dl-pick]').forEach(el => el.addEventListener('click', async () => {
      if (dl.myPick !== null || !dl.q) return;
      dl.myPick = Number(el.dataset.dlPick);
      render();
      api('/games/duel/answer', { method: 'POST', body: { i: dl.q.i, choice: dl.myPick } }).catch(() => {});
    }));
    root.querySelectorAll('[data-vr-pack]').forEach(el => el.addEventListener('click', () => vrPickPack(el.dataset.vrPack)));
    root.querySelectorAll('[data-vr-unit]').forEach(el => el.addEventListener('change', () => {
      const id = el.dataset.vrUnit;
      const i = vr.picked.indexOf(id);
      if (el.checked && i < 0) vr.picked.push(id);
      else if (!el.checked && i >= 0) vr.picked.splice(i, 1);
      render();
    }));
    root.querySelectorAll('[data-vr-pick]').forEach(el => el.addEventListener('click', () => vrPick(Number(el.dataset.vrPick))));
    root.querySelectorAll('[data-vr-style]').forEach(el => el.addEventListener('click', () => vrSetStyle(el.dataset.vrStyle)));
    root.querySelectorAll('[data-vr-join]').forEach(form => form.addEventListener('submit', event => {
      event.preventDefault();
      vrJoinRoom(form.querySelector('input'));
    }));
    root.querySelectorAll('[data-gm-open]').forEach(el => el.addEventListener('click', () => openVoice('games')));
    root.querySelectorAll('[data-home-wr]').forEach(el => el.addEventListener('click', () => openWritingResult(el.dataset.homeWr)));
    root.querySelectorAll('[data-tb]').forEach(el => el.addEventListener('click', () => tabooAction(el.dataset.tb)));
    root.querySelectorAll('[data-rank-games]').forEach(el => el.addEventListener('click', () => { rk.tab = 'games'; openRank(); }));
    root.querySelectorAll('[data-rk-tab]').forEach(el => el.addEventListener('click', () => {
      rk.tab = el.dataset.rkTab;
      if (rk.tab === 'games') loadGameRank();
      render();
    }));
    root.querySelectorAll('[data-rk-period]').forEach(el => el.addEventListener('click', () => {
      rk.period = el.dataset.rkPeriod; rk.data = null; render(); loadGameRank();
    }));
    // Leaving the game screens stops their timers and streams.
    if (state.screen !== 'eh') clearInterval(eh.timer);
    if (state.screen !== 'duel' && dl.active) stopDuel();
    if (state.screen !== 'vr' && vr.active) stopVocabRace();
  }

  // ------------------------------------------------------------ rendering

  /**
   * Everything is redrawn from state, which would wipe a half-typed chat
   * message and jump the message list back to the top every time someone
   * else writes. Fields marked data-keep keep their text, cursor and focus;
   * lists marked data-keep-scroll keep their place, or stay at the bottom if
   * they were already there.
   */
  // ------------------------------------------------ "Doing now" for the teacher (2026-12-06)
  //
  // Which part of the site is open — a short label, never what the student types or
  // says — so the Admin panel's "Online now" list can show it. Sent when it changes
  // (at most every 3 s) and once a minute while the tab is visible.

  const doingNow = { last: '', sentAt: 0, timer: null };
  const DOING_NAMES = {
    dashboard: 'Home', mocks: 'Choosing a mock', parts: 'Part practice', results: 'My results', topup: 'Payment page',
    writing: 'Writing · home', 'writing-check': 'Writing check', 'writing-result': 'Looking at a writing result',
    result: 'Looking at a speaking result', submitted: 'Speaking mock · submitted, waiting for the result',
    rank: 'Ranking', profile: 'Profile', eh: 'English Hub page', duel: 'Word duel', inbox: 'Inbox', support: 'Support chat',
    install: 'Installing the app', social: 'Friends', dm: 'Private messages', person: 'Looking at a profile', wall: 'Reviews wall',
    shared: 'A shared result', 'my-results': 'My results', news: 'News', materials: 'Materials', 'delete-account': 'Delete account page',
    kurs: 'Kurs · home', 'kurs-res': 'Kurs · results', 'plan-speak': 'Speaking homework'
  };
  const PLAN_SEC_NAMES = { vocab: 'vocabulary', grammar: 'grammar', listening: 'listening', reading: 'reading', writing: 'writing', speaking: 'speaking' };

  function doingLabel() {
    const s = state.screen;
    if (s === 'exam') {
      const q = currentQuestion();
      const kind = state.mode === 'mock' ? 'Speaking mock' : 'Speaking practice';
      return state.exam ? `${kind} · ${state.exam.title}${q ? ` · Part ${q.part} · question ${state.qIndex + 1} of ${state.questions.length}` : ''}` : `${kind} · starting`;
    }
    if (s === 'briefing') return `Getting ready for ${state.exam?.title || 'a mock'}`;
    if (s === 'writing-exam') return `Writing mock${wr.test?.title ? ` · ${wr.test.title}` : ''}${wr.active ? ` · ${(WR_PARTS.find(p => p.key === wr.active) || {}).name || wr.active}` : ''}`;
    if (s === 'mocks') return `Choosing a mock · ${state.folder || 'speaking'}`;
    if (s === 'parts') return `Part practice${state.partsPart ? ` · Part ${state.partsPart}` : ''}`;
    if (s === 'vr') return `Vocabulary race${vr.packTitle ? ` · ${vr.packTitle}` : ''}${VR_RUN.has(vr.phase) ? ' · playing' : vr.phase === 'mist-book' ? ' · Xatolarim' : ''}`;
    if (s === 'speak') return ch.tab === 'chat' && ch.view === 'room' && ch.room ? 'Speaking club · in a chat room' : `Speaking club${ch.tab ? ` · ${ch.tab}` : ''}`;
    if (s === 'plan' || s === 'kurs-hw') return `Homework · ${PLAN_SEC_NAMES[state.planSec] || 'vocabulary'}`;
    if (s === 'story') return state.story ? `Reading story ${state.story.n}: ${state.story.title}` : 'Reading a story';
    if (s === 'video') return state.video ? `Listening video ${state.video.n}: ${state.video.title}` : 'Listening video';
    if (s === 'grammar-unit') return state.gram ? `Grammar lesson ${state.gram.n}: ${state.gram.title}` : 'Grammar lesson';
    if (s === 'dictation') return state.dict ? `Listen and Write ${state.dict.n}: ${state.dict.title}` : 'Listen and Write';
    if (s === 'kino-part') return state.kino ? `Kino part ${state.kino.n}: ${state.kino.title}` : 'Kino';
    if (s === 'word-games') return 'So‘z o‘yinlari';
    if (s === 'typing') return `Listen & Type${ty.level ? ` · ${ty.level}` : ''}${ty.view === 'play' && ty.lesson ? ` · lesson ${ty.lesson.n}` : ''}`;
    if (s === 'plan-speak') return `Speaking homework${spk.part === 'lesley' ? ' · Lesley' : spk.part ? ` · Part ${spk.part}` : ''}`;
    if (s === 'materials') return `Materials${mt.folder ? ` · ${mt.folder}` : ''}`;
    return DOING_NAMES[s] || '';
  }

  function sendDoing(force = false) {
    if (!state.token || document.hidden) return;
    let label = '';
    try { label = doingLabel(); } catch { return; }
    if (!label) return;
    const now = Date.now();
    if (!force && label === doingNow.last && now - doingNow.sentAt < 60_000) return;
    if (!force && now - doingNow.sentAt < 3000) {
      clearTimeout(doingNow.timer);
      doingNow.timer = setTimeout(() => sendDoing(), 3000 - (now - doingNow.sentAt));
      return;
    }
    doingNow.last = label; doingNow.sentAt = now;
    fetch(`${API}/activity`, { method: 'POST', keepalive: true, headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${state.token}` }, body: JSON.stringify({ label }) }).catch(() => {});
  }
  setInterval(() => sendDoing(), 60_000);
  document.addEventListener('visibilitychange', () => { if (!document.hidden) sendDoing(true); });

  function render() {
    xhTheme();
    navTrack();
    sendDoing();
    const kept = [...root.querySelectorAll('[data-keep][id]')].map(el => ({
      id: el.id,
      value: el.value,
      focused: document.activeElement === el,
      start: el.selectionStart,
      end: el.selectionEnd
    }));
    const scrolls = [...root.querySelectorAll('[data-keep-scroll][id]')].map(el => ({
      id: el.id,
      top: el.scrollTop,
      atEnd: el.scrollHeight - el.scrollTop - el.clientHeight < 40
    }));

    // Elements marked data-persist (her animated face) survive the redraw
    // whole, so the animation never restarts or flickers.
    const persisted = [...root.querySelectorAll('[data-persist][id]')];

    if (state.screen !== ads.lastScreen) { ads.visit += 1; ads.lastScreen = state.screen; }
    root.innerHTML = screenMarkup();

    for (const node of persisted) {
      const fresh = document.getElementById(node.id);
      if (fresh && fresh.dataset.persist === node.dataset.persist) fresh.replaceWith(node);
    }

    for (const k of kept) {
      const el = document.getElementById(k.id);
      if (!el) continue;
      if (!el.value) el.value = k.value;
      if (k.focused) {
        el.focus({ preventScroll: true });
        try { el.setSelectionRange(k.start, k.end); } catch { /* not a text field */ }
      }
    }
    for (const s of scrolls) {
      const el = document.getElementById(s.id);
      if (el) el.scrollTop = s.atEnd ? el.scrollHeight : s.top;
    }
    // A list drawn for the first time starts at the newest message.
    root.querySelectorAll('[data-keep-scroll][id]').forEach(el => {
      if (!scrolls.some(s => s.id === el.id)) el.scrollTop = el.scrollHeight;
    });

    wire();
    fillAds();
    if (state.screen === 'kino-part') kinoMount();
    if (state.screen === 'typing') tyMount();
    if (state.screen === 'word-games') wgMount();
    i18nApply();
  }

  /** Signed in, but still required to enter the code emailed at sign-up. */
  const needsVerification = () =>
    Boolean(state.user) && state.user.role !== 'admin' && state.user.role !== 'teacher' &&
    state.user.emailVerificationRequired && !state.user.isEmailVerified;

  /**
   * May the student navigate away right now?
   *
   * Only a question that is actually running is protected — thinking time,
   * speaking time, and the save that follows. Once the attempt has finished,
   * errored, or is waiting to start, there is nothing left to protect and
   * leaving must be possible. Blocking on the whole exam screen instead used to
   * strand a student with no way back whenever an attempt ended badly.
   *
   * Also false on the verify-email screen while still unverified — nav
   * links, the tab bar and the brand logo all route "leaving" through this
   * one check, so gating it here is what stops any of them from being a
   * side door past a gate that is otherwise enforced.
   */
  // ------------------------------------------------------------ Orqaga (back)
  //
  // One step back, like any app (Jamshid, 2026-11-06). The site is one page,
  // so the phone's Back button (and the browser's) used to leave it — in the
  // Android app that meant straight out to the start. Now every place a
  // student moves to is remembered, Back returns to the place before it, and
  // a round ← arrow at the top does the same on every page that is not one of
  // the five main tabs. Back first closes whatever is open on top (a photo, a
  // menu, a sheet, the emoji panel), and never leaves a running exam.

  const nav = { stack: [], current: null, restoring: null, ignorePops: 0, backIntent: 0, lastResultId: null };
  const NAV_SKIP = new Set(['landing', 'login', 'signup', 'verify-email', 'code-login', 'forgot-password', 'exam', 'submitted', 'writing-exam', 'briefing']);
  const VR_RUN = new Set(['question', 'reveal', 'waiting', 'lobby', 'live', 'setup', 'podium', 'finished-you']);

  function navPlace() {
    const s = state.screen;
    const p = { screen: s };
    if (s === 'mocks') p.folder = state.folder || 'speaking';
    else if (s === 'parts') p.part = state.partsPart ?? null;
    else if (s === 'result') p.id = nav.lastResultId;
    else if (s === 'writing-result') p.id = state.writingResult?.id || nav.writingId || null;
    else if (s === 'speak') { p.tab = ch.tab; if (ch.tab === 'chat' && ch.view === 'room' && ch.room) p.room = ch.room; }
    else if (s === 'vr') { p.phase = VR_RUN.has(vr.phase) ? 'run' : vr.phase; if (vr.phase === 'mist-book') p.book = vr.mistBook; }
    else if (s === 'inbox') p.sel = state.inboxSel || null;
    else if (s === 'materials') { p.folder = mt.folder || null; p.section = mt.section || ''; }
    else if (s === 'exam-hub') p.sec = state.xhSec || null;
    else if (s === 'dm') p.id = so.withId;
    else if (s === 'person') p.id = so.personId;
    else if (s === 'plan' || s === 'kurs-hw') p.sec = state.planSec || 'vocab';
    else if (s === 'story') { p.n = state.story?.n || null; if (state.story?.lr) p.lr = state.story.lr; }
    else if (s === 'lr') { p.level = lr.level || null; p.from = lr.from; }
    else if (s === 'cb') { p.book = cb.book || null; p.from = cb.from; }
    else if (s === 'cb-read') { p.book = cb.item?.book || cb.book || null; p.id = cb.item?.id || null; }
    else if (s === 'plan-speak') p.part = spk.part || null;
    else if (s === 'video') p.n = state.video?.n || null;
    else if (s === 'grammar-unit') p.n = state.gram?.n || null;
    else if (s === 'dictation') p.n = state.dict?.n || null;
    else if (s === 'kino-part') p.n = state.kino?.n || null;
    p.key = JSON.stringify(p);
    return p;
  }

  const navIsRoot = p => ['dashboard', 'social', 'rank', 'profile', 'writing', 'kurs', 'kurs-hw', 'kurs-res', 'fun', 'kurs-att', 'kurs-rank', 'kurs-pay', 'kurs-marks'].includes(p.screen)
    || (p.screen === 'exam-hub' && Boolean(p.sec) && examHubOn())
    || (p.screen === 'materials' && !p.folder)
    || (p.screen === 'mocks' && p.folder === 'speaking')
    || (p.screen === 'speak' && !p.room);
  // The chat screens (a Do'stlar chat, a club chat room) have their own ← in their header.
  const navShowsArrow = () => Boolean(state.user) && isStudentShell() && canLeave()
    && !NAV_SKIP.has(state.screen) && state.screen !== 'dm' && !navIsRoot(navPlace()) && !navPlace().room;

  /** Called on every render: a new place is remembered (and a history entry made for the phone's Back). */
  function navTrack() {
    if (!state.user || !isStudentShell()) { nav.stack = []; nav.current = null; return; }
    const cur = navPlace();
    if (!nav.current) { nav.current = cur; try { history.replaceState({ eh: 0 }, ''); } catch { /* fine */ } return; }
    if (cur.key === nav.current.key) return;
    if (nav.restoring) {
      if (cur.screen === nav.restoring.screen || Date.now() > nav.restoring.until) nav.restoring = null;
      nav.current = cur;
      return;
    }
    // An in-page "← back" link that leads exactly where the student came from counts as Back.
    const top = nav.stack[nav.stack.length - 1];
    if (nav.backIntent && top && top.key === cur.key) {
      nav.backIntent = 0;
      nav.stack.pop();
      nav.current = cur;
      nav.ignorePops += 1;
      try { history.back(); } catch { nav.ignorePops -= 1; }
      return;
    }
    nav.backIntent = 0;
    if (!NAV_SKIP.has(nav.current.screen)) {
      nav.stack.push(nav.current);
      if (nav.stack.length > 60) nav.stack.shift();
      try { history.pushState({ eh: nav.stack.length }, ''); } catch { /* fine */ }
    }
    nav.current = cur;
  }

  /** Whatever is open on top of the page; true if something was closed. */
  function navCloseOverlay() {
    if (emo.el) { closeEmoji(); return true; }
    if (so.viewer || so.zoom || so.compose || so.confirm || so.edit || so.menu || so.msgMenu) {
      Object.assign(so, { viewer: null, zoom: null, compose: null, confirm: null, edit: null, menu: null, msgMenu: null });
      render(); return true;
    }
    if (wl.zoom) { wl.zoom = null; render(); return true; }
    if (state.screen === 'materials' && mt.zoom) { mt.zoom = null; render(); return true; }
    if (state.openAttempt) { setState({ openAttempt: null }); return true; }
    if (state.criteriaOpen) { setState({ criteriaOpen: false }); return true; }
    return false;
  }

  function navRestore(p) {
    nav.restoring = { screen: p.screen, until: Date.now() + 6000 };
    if (state.screen === 'writing-exam') saveWritingNow();
    switch (p.screen) {
      case 'dashboard': return loadDashboard();
      case 'kurs': case 'kurs-res': return openKurs(p.screen);
      case 'kurs-hw': return openKursHw(p.sec);
      case 'mocks': return go('mocks', { folder: p.folder || 'speaking' });
      case 'parts': return openParts(p.part);
      case 'result': return p.id ? openResult(p.id) : go('results');
      case 'writing': return loadWritingHome();
      case 'writing-check': return openWritingCheck();
      case 'writing-result': return p.id ? openWritingResult(p.id) : loadWritingHome();
      case 'speak':
        if (state.screen === 'speak' && ch.view === 'room' && !p.room) { backToRooms(); return render(); }
        if (p.room) { openVoice('chat'); return openChatRoom(p.room); }
        return openVoice(p.tab);
      case 'duel': return openDuel();
      case 'plan': return openPlan(p.sec || 'vocab');
      case 'story': return p.lr ? (p.n ? openLrPassage(p.lr, p.n) : openLevelled(p.lr)) : p.n ? openStory(p.n) : openPlan('reading');
      case 'lr': return openLevelled(p.level || null, p.from || null);
      case 'cb': return openCb(p.book || null, p.from || null);
      case 'cb-read': return p.book && p.id ? openCbReading(p.book, p.id) : openCb(p.book || null);
      case 'goyalar': return openGoya();
      case 'holiday': return openHoliday();
      case 'plan-speak': return openSpeak(p.part);
      case 'video': return p.n ? openVideo(p.n) : openPlan('listening');
      case 'grammar-unit': return p.n ? openGrammar(p.n) : openPlan('grammar');
      case 'dictation': return p.n ? openDictation(p.n) : openPlan('listening');
      case 'kino-part': return p.n ? openKino(p.n) : openPlan('writing');
      case 'typing': return openTyping();
      case 'word-games': return openWordGames();
      case 'vr':
        openVocabRace();
        if (p.phase === 'mist-book' && p.book) return openMistakeBook(p.book);
        if (['hw-units', 'solo-setup', 'mist', 'join'].includes(p.phase)) {
          vr.phase = p.phase;
          if (p.phase === 'solo-setup' && !vr.packsList) loadVocabRacePacks();
          return render();
        }
        return undefined;
      case 'rank': return openRank();
      case 'profile': return openProfile();
      case 'topup': return openTopup();
      case 'install': return openInstall();
      case 'inbox': return openInbox(p.sel || null);
      case 'support': return openSupport();
      case 'wall': return openWall();
      case 'my-results': return openMyResults();
      case 'materials': return openMaterials(p.folder || null, p.section || '');
      case 'exam-hub': return openExamHub(p.sec || null);
      case 'fun': return openFun();
      case 'social': return openSocial();
      case 'dm': return p.id ? openDm(p.id) : openSocial('chats');
      case 'person': return p.id ? openPerson(p.id) : openSocial();
      default: return go(p.screen);
    }
  }

  /** The phone's Back (or the browser's). */
  window.addEventListener('popstate', () => {
    if (nav.ignorePops > 0) { nav.ignorePops -= 1; return; }
    if (!state.user || !isStudentShell()) return;
    const stay = () => { try { history.pushState({ eh: nav.stack.length }, ''); } catch { /* fine */ } };
    if (navCloseOverlay()) return stay();
    if (!canLeave()) { stay(); setState({ notice: 'Imtihon davom etmoqda — javobni tugating.' }); return; }
    const prev = nav.stack.pop();
    if (prev) return navRestore(prev);
    // Nothing remembered (e.g. opened from a notification): Home first, then out.
    if (inKurs() && state.screen !== 'kurs') { nav.restoring = { screen: 'kurs', until: Date.now() + 6000 }; return openKurs('kurs'); }
    if (!inKurs() && state.screen !== 'dashboard') { nav.restoring = { screen: 'dashboard', until: Date.now() + 6000 }; loadDashboard(); }
  });

  /** The ← arrow at the top. */
  function navBack() {
    if (navCloseOverlay()) return;
    if (!canLeave()) return;
    if (nav.stack.length) { try { history.back(); return; } catch { /* below */ } }
    const prev = nav.stack.pop();
    if (prev) return navRestore(prev);
    if (inKurs()) { nav.restoring = { screen: 'kurs', until: Date.now() + 6000 }; return openKurs('kurs'); }
    nav.restoring = { screen: 'dashboard', until: Date.now() + 6000 };
    loadDashboard();
  }

  // In-page "← …" links (Profil, Xabarlar, Orqaga…) are Back when they lead where the student came from.
  root.addEventListener('click', event => {
    const el = event.target.closest('[data-nav-back], .crumb, .cx-back, [data-so="back-chats"], [data-so="back-social"], [data-inbox-back]');
    if (!el || !root.contains(el)) return;
    if (el.hasAttribute('data-nav-back')) { event.preventDefault(); event.stopPropagation(); navBack(); return; }
    nav.backIntent = 1;
    setTimeout(() => { nav.backIntent = 0; }, 3000);
  }, true);

  function canLeave() {
    if (state.screen === 'exam') return !['prep', 'answer', 'saving'].includes(run.phase);
    if (state.screen === 'verify-email') return !needsVerification();
    return true;
  }

  // ------------------------------------------------------------ navigation
  //
  // Students have five places, the same on every device: a bar along the
  // bottom of a phone (where a thumb reaches) and the menu at the top of a
  // computer. Teachers keep their own short menu.

  const TABS = [
    { id: 'home', go: 'dashboard', label: 'Asosiy', icon: 'home', screens: ['dashboard', 'news', 'topup', 'plan', 'story', 'plan-speak', 'video', 'grammar-unit', 'kino-part', 'dictation'] },
    { id: 'tests', go: 'tests', label: 'Testlar', icon: 'tests', screens: ['exam-hub', 'mocks', 'parts', 'writing', 'writing-check', 'goyalar', 'briefing', 'materials', 'lr', 'cb', 'cb-read'] },
    { id: 'club', go: 'speak', label: 'Klub', icon: 'mic', screens: ['speak', 'eh', 'duel', 'typing', 'word-games'] },
    { id: 'friends', go: 'social', label: "Do'stlar", icon: 'message', screens: ['social', 'dm', 'person'] },
    { id: 'rank', go: 'rank', label: 'Reyting', icon: 'trophy', screens: ['rank'] },
    { id: 'profile', go: 'profile', label: 'Profil', icon: 'user', screens: ['profile', 'delete-account', 'results', 'result', 'writing-result', 'install', 'inbox', 'support', 'wall', 'my-results'] }
  ];
  // The Kurs space (2026-12-06) has its own four places; Profil is shared.
  const KTABS = [
    { id: 'k-home', go: 'kurs', label: 'Asosiy', icon: 'home', screens: ['kurs'] },
    { id: 'k-hw', go: 'kurs-hw', label: 'Vazifalar', icon: 'check', screens: ['kurs-hw', 'plan', 'story', 'plan-speak', 'video', 'grammar-unit', 'kino-part', 'dictation', 'word-games'] },
    { id: 'k-res', go: 'kurs-res', label: 'Natijalar', icon: 'chart', screens: ['kurs-res'] },
    { id: 'profile', go: 'profile', label: 'Profil', icon: 'user', screens: TABS[TABS.length - 1].screens }
  ];
  // The teacher's test profile (2026-12-18): seven places. The four exam
  // sections each get their own tab, and Klub, Do'stlar and Reyting move
  // into Ko'ngilochar.
  const TABS_XH = [
    TABS[0],
    { id: 'xs', go: 'xh-speaking', label: 'Speaking', xh: 'speaking', screens: ['mocks', 'parts', 'briefing'] },
    { id: 'xw', go: 'xh-writing', label: 'Writing', xh: 'writing', screens: ['writing', 'writing-check', 'goyalar'] },
    { id: 'xr', go: 'xh-reading', label: 'Reading', xh: 'reading', screens: ['lr', 'cb', 'cb-read'] },
    { id: 'xv', go: 'xh-vocab', label: 'Vocabulary', xh: 'vocab', screens: [] },
    { id: 'fun', go: 'fun', label: 'Ko‘ngilochar', icon: 'game', screens: ['fun', 'speak', 'eh', 'duel', 'typing', 'word-games', 'social', 'dm', 'person', 'rank'] },
    TABS[TABS.length - 1]
  ];
  // Kurs design C (2026-12-18, test profile): Hafta, Natijalar, Profil.
  const KTABS_C = [
    { id: 'k-week', go: 'kurs', label: 'Hafta', icon: 'calendar', screens: ['kurs', 'plan', 'story', 'plan-speak', 'video', 'grammar-unit', 'kino-part', 'dictation', 'word-games'] },
    { id: 'k-res', go: 'kurs-res', label: 'Natijalar', icon: 'chart', screens: ['kurs-res', 'kurs-hw', 'kurs-att', 'kurs-rank', 'kurs-pay', 'kurs-marks'] },
    { id: 'profile', go: 'profile', label: 'Profil', icon: 'user', screens: TABS[TABS.length - 1].screens }
  ];
  const activeTabs = () => (inKurs() ? (examHubOn() ? KTABS_C : KTABS) : examHubOn() ? TABS_XH : TABS);
  const currentTab = () => {
    const tabs = activeTabs();
    if (tabs === TABS_XH && ['exam-hub', 'materials'].includes(state.screen)) return tabs.find(t => t.xh && t.xh === state.xhSec)?.id || '';
    // A Levelled reading passage belongs to Reading (Testlar on the old bar), not to the Kurs pages that share the screen.
    if (state.screen === 'story' && state.story?.lr) return tabs === TABS_XH ? 'xr' : tabs === TABS ? 'tests' : '';
    return tabs.find(t => t.screens.includes(state.screen))?.id || '';
  };
  const tabBadge = t => (t.id === 'friends' || t.id === 'fun') && so.unread.total;
  const isStudentShell = () => Boolean(state.user) && state.user.role !== 'admin';

  /**
   * The tab bar comes off wherever leaving would cost something or the
   * screen needs every pixel: a running question, the writing exam (the
   * keyboard already takes half a phone), a live call, and inside a chat
   * room (it has its own back arrow, like any messenger).
   */
  const showTabs = () =>
    isStudentShell() && canLeave() && !['exam', 'writing-exam', 'eh', 'duel'].includes(state.screen) &&
    state.screen !== 'dm' &&
    !(state.screen === 'speak' && (vc.room || (ch.tab === 'chat' && ch.view === 'room' && ch.room)));

  // ------------------------------------------------------------- the logo
  //
  // English Hub Family: a microphone with a gold tick inside a house — a home
  // for learning English, where your speaking gets checked. Drawn inline so it
  // stays sharp at any size and needs no extra request.

  const LOGO_MARK = `<svg class="logo-mark" viewBox="0 0 100 100" aria-hidden="true"><path d="M10 46L50 12L90 46" fill="none" stroke="currentColor" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/><path d="M20 40V88H80V40" fill="none" stroke="currentColor" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/><g transform="translate(22 34) scale(0.56)"><rect x="33" y="8" width="34" height="54" rx="17" fill="currentColor"/><path d="M41 35L48 42L60 27" fill="none" stroke="#f0b100" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/><path d="M22 44A28 28 0 0 0 78 44" fill="none" stroke="currentColor" stroke-width="6" stroke-linecap="round"/><path d="M50 72V86M38 88H62" fill="none" stroke="currentColor" stroke-width="6" stroke-linecap="round"/></g></svg>`;

  const logoWords = (tagline = false) => `<span class="logo-words">
      <span class="logo-name">English <span>Hub</span></span>
      <span class="logo-family">FAMILY</span>
      ${tagline ? '<span class="logo-tagline">CEFR Speaking &amp; Writing</span>' : ''}
    </span>`;

  /** The full logo, large — landing and sign-in pages. */
  const logoLockup = () => `<div class="logo-lockup" role="img" aria-label="English Hub Family — CEFR Speaking and Writing">${LOGO_MARK}${logoWords(true)}</div>`;

  function brandMarkup() {
    // A real button, so it is reachable by keyboard and announced as a control.
    const inner = `${LOGO_MARK}${logoWords(false)}`;
    return canLeave() && state.user
      ? `<button class="brand brand-btn" data-go="dashboard" title="Asosiy sahifa" aria-label="English Hub Family — Asosiy">${inner}</button>`
      : `<div class="brand" aria-label="English Hub Family">${inner}</div>`;
  }

  // ------------------------------------------------------------ day / night
  //
  // Kunduzi (Pearl) and Kechasi (Midnight Gold), 2026-10-26. theme-boot.js
  // sets the starting theme before the page draws; this switch changes it and
  // remembers the choice. Until a student chooses, the phone's own setting
  // decides (and is followed if it changes).
  const currentTheme = () => (document.documentElement.getAttribute('data-theme') === 'night' ? 'night' : 'day');
  function applyTheme(theme, remember = true) {
    document.documentElement.setAttribute('data-theme', theme);
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', theme === 'night' ? '#0a0d22' : '#f6f7fc');
    if (remember) store.set('theme', theme);
  }
  window.matchMedia?.('(prefers-color-scheme: dark)').addEventListener?.('change', e => {
    if (!store.get('theme')) { applyTheme(e.matches ? 'night' : 'day', false); render(); }
  });
  const themeSwitch = () => `<button type="button" class="theme-switch" data-theme-toggle aria-label="${currentTheme() === 'night' ? 'Kunduzgi rejimga o‘tish' : 'Tungi rejimga o‘tish'}" title="Kunduz / Kecha">
      <span class="is-day">${icon('sun')}</span><span class="is-night">${icon('moon')}</span></button>`;

  // ------------------------------------------------------------ languages
  //
  // O'zbekcha, English, Русский (2026-12-18, the teacher's test profile first).
  // The page is written in Uzbek; i18n.js swaps each piece of text it knows
  // for English or Russian once it is on the screen, and anything it does not
  // know stays Uzbek. Exam questions and what people write are left alone.

  const LANGS = [
    { id: 'uz', name: 'O‘zbekcha', short: 'UZ' },
    { id: 'en', name: 'English', short: 'EN' },
    { id: 'ru', name: 'Русский', short: 'RU' }
  ];
  const lg = { open: false, obs: null, busy: false };
  const langOn = () => examHubOn() && Boolean(window.EH_I18N);
  const curLang = () => {
    const l = langOn() ? store.get('lang') : 'uz';
    return LANGS.some(x => x.id === l) ? l : 'uz';
  };
  const I18N_SKIP = 'script, style, textarea, input, [contenteditable], [data-no-i18n], .wg-word, .exam-q, .dm-bubble, .ch-msg, .so-post-text';

  function i18nNode(node, lang) {
    if (node.nodeType === 3) {
      const p = node.parentElement;
      if (!p || p.closest(I18N_SKIP)) return;
      const v = node.nodeValue;
      const t = window.EH_I18N.translate(v, lang);
      if (t !== v) node.nodeValue = t;
      return;
    }
    if (node.nodeType !== 1 || node.closest(I18N_SKIP)) return;
    const els = [node, ...node.querySelectorAll('[placeholder], [aria-label], [title], [data-l]')];
    for (const el of els) {
      for (const a of ['placeholder', 'aria-label', 'title', 'data-l']) {
        const v = el.getAttribute?.(a);
        if (!v) continue;
        const t = window.EH_I18N.translate(v, lang);
        if (t !== v) el.setAttribute(a, t);
      }
    }
    const walk = document.createTreeWalker(node, NodeFilter.SHOW_TEXT);
    let n;
    while ((n = walk.nextNode())) i18nNode(n, lang);
  }

  function i18nApply() {
    const lang = curLang();
    document.documentElement.lang = lang;
    if (lang === 'uz') { lg.obs?.disconnect(); return; }
    i18nNode(document.body, lang);
    // Text that changes after the page is drawn (a timer, a list that loads) is translated as it arrives.
    if (!lg.obs) {
      lg.obs = new MutationObserver(muts => {
        const l = curLang();
        if (l === 'uz' || lg.busy) return;
        lg.busy = true;
        try {
          for (const m of muts) {
            if (m.type === 'characterData') i18nNode(m.target, l);
            else m.addedNodes.forEach(nd => i18nNode(nd, l));
          }
        } finally { lg.busy = false; }
      });
    }
    lg.obs.observe(document.body, { subtree: true, childList: true, characterData: true });
  }

  function langSwitch() {
    if (!langOn()) return '';
    const cur = LANGS.find(l => l.id === curLang());
    return `<div class="lang-wrap" data-no-i18n>
        <button type="button" class="lang-btn" data-lang-toggle aria-haspopup="true" aria-expanded="${lg.open}" aria-label="Til / Language / Язык">${icon('globe')}<span>${cur.short}</span></button>
        ${lg.open ? `<div class="lang-menu" role="menu">${LANGS.map(l => `
          <button type="button" role="menuitemradio" aria-checked="${l.id === cur.id}" class="lang-item ${l.id === cur.id ? 'is-on' : ''}" data-lang="${l.id}"><b>${l.short}</b>${l.name}${l.id === cur.id ? icon('check') : ''}</button>`).join('')}
        </div>` : ''}
      </div>`;
  }

  document.addEventListener('click', event => {
    const t = event.target.closest?.('[data-lang-toggle], [data-lang]');
    if (t) {
      event.preventDefault();
      if (t.dataset.lang) {
        store.set('lang', t.dataset.lang);
        lg.open = false;
        // Back to Uzbek needs the page drawn again from scratch.
        return render();
      }
      lg.open = !lg.open;
      return render();
    }
    if (lg.open && !event.target.closest?.('.lang-wrap')) { lg.open = false; render(); }
  });

  function navMarkup() {
    if (!state.user) {
      return `<nav class="nav">
        ${brandMarkup()}
        <div class="nav-right">
          ${themeSwitch()}
          <button class="btn btn-ghost btn-sm" data-go="login">Sign in</button>
        </div>
      </nav>`;
    }

    const initials = String(state.user.nickname || state.user.firstName || state.user.email || '?')
      .trim().charAt(0).toUpperCase();

    // Teachers: their own short menu, unchanged.
    if (!isStudentShell()) {
      const link = (screen, label) =>
        `<button class="nav-link ${state.screen === screen ? 'is-current' : ''}" data-go="${screen}">${label}</button>`;
      return `<nav class="nav nav-staff">
        ${brandMarkup()}
        <div class="nav-links">${canLeave() ? `${link('dashboard', 'Dashboard')}<a class="nav-link" href="/admin.html">Questions</a>` : ''}</div>
        <div class="nav-right">
          <span class="avatar" aria-hidden="true">${esc(initials)}</span>
          <button class="btn btn-ghost btn-sm" data-action="signout">Sign out</button>
        </div>
      </nav>`;
    }

    // Mid-exam every link comes off: leaving a running question loses the
    // answer, so canLeave() gates the whole set rather than some of it.
    const tab = currentTab();
    const links = canLeave()
      ? activeTabs().map(t => `<button class="nav-link ${tab === t.id ? 'is-current' : ''}" data-go="${t.go}" ${tab === t.id ? 'aria-current="page"' : ''}>${t.label}${tabBadge(t) ? `<span class="nav-dot">${so.unread.total > 9 ? '9+' : so.unread.total}</span>` : ''}</button>`).join('')
      : '';
    const me = { name: pr.state?.name || state.user.firstName || '', premium: pr.state?.active, avatar: pr.state?.avatar };

    const sw = spaceSwitch();
    const pageTitle = !sw && tab && tab !== 'home' ? activeTabs().find(t => t.id === tab).label : '';
    const back = navShowsArrow();
    const mailN = (state.unread || 0) + newsUnseen();
    return `<nav class="nav nav-student ${pageTitle ? 'has-title' : ''} ${back ? 'has-back' : ''} ${sw ? 'has-switch' : ''}">
      ${back ? `<button class="nav-back" data-nav-back aria-label="Orqaga" title="Orqaga">${icon('left')}</button>` : ''}
      ${brandMarkup()}
      ${pageTitle ? `<span class="nav-title">${pageTitle}</span>` : ''}
      ${sw}
      <div class="nav-links nav-desktop">${links}</div>
      <div class="nav-right">
        ${canLeave() ? themeSwitch() : ''}
        ${canLeave()
          ? `<button class="nav-inbox ${['inbox', 'support'].includes(state.screen) ? 'is-current' : ''}" data-go="inbox" aria-label="Xabarlar${mailN ? ` — ${mailN} ta yangi` : ''}">${icon('mail')}${!mailN ? '' : examHubOn() ? '<span class="nav-red-dot"></span>' : `<span class="nav-badge">${mailN > 9 ? '9+' : mailN}</span>`}</button>`
          : ''}
        ${canLeave() ? langSwitch() : ''}
        ${canLeave()
          ? `<button class="nav-me${premiumClass(me)}" data-go="profile" aria-label="Profil">${safePic(me.avatar) ? picInner(me) : `<span>${esc(initials)}</span>`}</button>`
          : ''}
      </div>
    </nav>`;
  }

  function tabBarMarkup() {
    if (!showTabs()) return '';
    const tab = currentTab();
    const tabs = activeTabs();
    return `<nav class="tabbar ${tabs === KTABS ? 'is-kurs' : ''} ${tabs === TABS_XH ? 'is-flat is-seven' : tabs === KTABS_C ? 'is-flat' : ''}" aria-label="Asosiy menyu">${tabs.map(t => `
      <button class="tab ${tab === t.id ? 'is-current' : ''}" data-go="${t.go}" ${tab === t.id ? 'aria-current="page"' : ''}>
        <span class="tab-icon">${t.xh ? XH_ICON[t.xh] : icon(t.icon)}${tabBadge(t) ? `<span class="tab-badge">${so.unread.total > 9 ? '9+' : so.unread.total}</span>` : ''}</span><span class="tab-label" data-l="${t.label}">${t.label}</span>
      </button>`).join('')}</nav>`;
  }

  function alerts() {
    let html = '';
    const open = state.openAttempt;
    if (open) html += openAttemptDialog(open);
    if (state.error) html += `<div class="alert alert-error">${esc(state.error)}</div>`;
    if (state.notice) html += `<div class="alert alert-warn">${esc(state.notice)}</div>`;
    return html;
  }

  function screenMarkup() {
    const body = {
      landing: landingScreen,
      signup: () => authScreen('signup'),
      login: () => authScreen('login'),
      dashboard: dashboardScreen,
      mocks: mocksScreen,
      parts: partsScreen,
      results: resultsScreen,
      briefing: briefingScreen,
      topup: topupScreen,
      'verify-email': verifyEmailScreen,
      'code-login': codeLoginScreen,
      'forgot-password': forgotPasswordScreen,
      exam: examScreen,
      submitted: submittedScreen,
      result: resultScreen,
      writing: writingHomeScreen,
      'writing-exam': writingExamScreen,
      'writing-check': writingCheckScreen,
      'writing-result': writingResultScreen,
      speak: speakScreen,
      rank: rankScreen,
      profile: profileScreen,
      'switch-account': switchAccountScreen,
      eh: ehScreen,
      duel: duelScreen,
      vr: vrScreen,
      inbox: inboxScreen,
      support: supportScreen,
      install: installScreen,
      social: socialScreen,
      dm: dmScreen,
      person: personScreen,
      wall: wallScreen,
      shared: sharedScreen,
      'my-results': myResultsScreen,
      news: newsScreen,
      materials: materialsScreen,
      'exam-hub': examHubScreen,
      fun: funScreen,
      'delete-account': deleteAccountScreen,
      plan: planScreen,
      story: storyScreen,
      lr: lrScreen,
      cb: cbScreen,
      'cb-read': cbReadScreen,
      goyalar: goyaScreen,
      'plan-speak': planSpeakScreen,
      video: videoScreen,
      'grammar-unit': grammarUnitScreen,
      dictation: dictationScreen,
      'kino-part': kinoScreen,
      typing: typingScreen,
      'word-games': wordGamesScreen,
      kurs: kursScreen,
      holiday: hdScreen,
      'kurs-hw': kursHwScreen,
      'kurs-res': kursResScreen,
      'kurs-marks': kursResScreen,
      'kurs-att': kcAttScreen,
      'kurs-rank': kcRankScreen,
      'kurs-pay': kcPayScreen
    }[state.screen] || landingScreen;

    const tabs = tabBarMarkup();
    return `${testBar()}${navMarkup()}<main class="stack ${tabs ? 'has-tabs' : ''}" data-screen="${esc(state.screen)}">${alerts()}${body()}</main>${tabs}`;
  }

  // The teacher's test profile (2026-11-03): a bar to go back to the teacher panel.
  const inTestMode = () => store.get('testMode') === '1' && Boolean(state.user) && state.user.role === 'student';
  // Any level (2026-12-08): the test profile can look at the site as A1, A2, B1… to check each level.
  const tl = { data: null, loading: false, busy: false };
  // Asked once per tab for any signed-in student: the server answers only for the teacher's test profile
  // (403 for everyone else, remembered for the session so other students ask once).
  function testLevelLoad() {
    if (tl.loading || tl.data || !state.user || state.user.role !== 'student') return;
    const seen = (() => { try { return sessionStorage.getItem('notTest'); } catch { return null; } })();
    if (!inTestMode() && seen === state.user.email) { tl.data = { levels: [] }; return; }
    tl.loading = true;
    api('/plan/test-level').then(d => { tl.data = d; render(); })
      .catch(() => { tl.data = { levels: [] }; if (!inTestMode()) { try { sessionStorage.setItem('notTest', state.user.email); } catch { /* asks again next load */ } } })
      .finally(() => { tl.loading = false; });
  }
  const testLevels = () => {
    const d = tl.data;
    if (!d?.levels?.length) return '';
    return `<span class="test-levels" role="group" aria-label="Test darajasi">Daraja:${d.levels.map(l => `<button type="button" class="${l === d.level ? 'is-on' : ''}" aria-pressed="${l === d.level}" data-test-level="${l}" ${tl.busy ? 'disabled' : ''}>${l}${l === d.real ? '<small>*</small>' : ''}</button>`).join('')}</span>`;
  };
  const testBar = () => {
    testLevelLoad();
    // Opened from the teacher panel (test mode), or signed in to the test profile directly: the level buttons show either way.
    if (!inTestMode() && !tl.data?.levels?.length) return '';
    return `<div class="test-bar" role="status"><span>🧪 Test profil: <b>${esc(state.user.email || '')}</b></span>${testLevels()}${inTestMode() ? '<button type="button" data-test-back>Admin panelga qaytish →</button>' : ''}</div>`;
  };

  function leaveTestMode() {
    stopSocialStream();
    let before = null;
    try { before = JSON.parse(store.get('preTest') || 'null'); } catch { before = null; }
    if (before?.token) store.set('token', before.token); else store.remove('token');
    if (before?.user) store.set('user', before.user); else store.remove('user');
    store.remove('preTest');
    store.remove('testMode');
    location.href = '/admin.html';
  }
  root.addEventListener('click', event => {
    if (event.target.closest('[data-test-back]')) { event.preventDefault(); leaveTestMode(); }
    const lv = event.target.closest('[data-test-level]');
    if (lv && !tl.busy && lv.dataset.testLevel !== tl.data?.level) {
      event.preventDefault();
      tl.busy = true; render();
      // The whole site reloads at the new level (plan, homework, Kino, grammar…).
      api('/plan/test-level', { method: 'POST', body: { level: lv.dataset.testLevel } })
        .then(() => location.reload())
        .catch(error => { tl.busy = false; setState({ error: error.message }); });
    }
  });

  function landingScreen() {
    return `
      <section class="hero">
        ${logoLockup()}
        <h1>Find your real CEFR speaking and writing level</h1>
        <p>Take Multilevel-style speaking and writing mock exams and get your CEFR level on the official 75-point scale — with clear feedback on grammar, vocabulary, fluency, pronunciation, coherence and task response.</p>
        <div class="row">
          <button class="btn" data-go="signup">Get started</button>
          <button class="btn btn-ghost" data-go="login">I have an account</button>
          <button class="btn btn-ghost" data-go="wall">🏆 ${WL_UZ.title}</button>
        </div>
      </section>
      ${landingWall()}
      <div class="grid grid-3">
        <div class="card"><div class="section-title">1 — Speak &amp; write</div><p class="muted" style="margin-top:8px">Record your speaking answers and write your letters and essays right in the browser, on the same timer as the real exam. Nothing to install.</p></div>
        <div class="card"><div class="section-title">2 — Assessed</div><p class="muted" style="margin-top:8px">Every speaking and writing answer is marked against the official CEFR Multilevel criteria.</p></div>
        <div class="card"><div class="section-title">3 — Feedback</div><p class="muted" style="margin-top:8px">See your level in both skills, your strengths, and exactly what to fix next.</p></div>
      </div>`;
  }

  /** On the front page: a few real results and reviews from the wall, once there are some. */
  function landingWall() {
    if (!wl.data && !wl.loadingLanding) {
      wl.loadingLanding = true;
      api('/wall').then(d => { wl.data = d; if (state.screen === 'landing' || !state.screen) render(); }).catch(() => {});
    }
    const d = wl.data;
    if (!d || (!d.results.length && !d.reviews.length)) return '';
    return `<section class="wl" style="max-width:none">
      <h2 class="wl-h2">${WL_UZ.title} <small>${d.counts.results} ${WL_UZ.statResults}</small></h2>
      ${d.results.length ? `<div class="wl-results">${d.results.slice(0, 3).map(wlResultCard).join('')}</div>` : ''}
      ${d.reviews.length ? `<div class="wl-reviews">${d.reviews.slice(0, 3).map(wlReviewCard).join('')}</div>` : ''}
      <button class="btn btn-ghost" data-go="wall">${WL_UZ.seeWall} →</button>
    </section>`;
  }

  function authScreen(mode) {
    const isSignup = mode === 'signup';
    return `
      <div class="card form-card">
        <div class="auth-logo">${logoLockup()}</div>
        <h2 style="margin-bottom:18px">${isSignup ? 'Create your account' : 'Welcome back'}</h2>
        ${isSignup ? '' : savedAccountsOnLogin()}
        ${google.clientId ? `
        <div class="google-sign">
          ${inAppBrowser() ? `<p class="google-inapp">⚠️ Telegram / Instagram ichida Google orqali kirish ishlamaydi. Yuqoridagi <b>⋮</b> menyusidan <b>«Brauzerda ochish»</b> (Chrome) ni tanlang yoki pochta va parol bilan kiring.</p>` : ''}
          <div id="google-btn" class="google-btn" aria-label="Sign in with Google"></div>
          <div class="auth-or"><span>${isSignup ? 'or sign up with email' : 'or sign in with email'}</span></div>
        </div>` : ''}
        <form id="auth-form">
          ${isSignup ? `
          <div class="field">
            <label for="name">Full name</label>
            <input id="name" name="name" autocomplete="name" required />
          </div>` : ''}
          <div class="field">
            <label for="email">Email</label>
            <input id="email" name="email" type="email" autocomplete="email" required
                   value="${esc(state.prefillEmail || '')}" />
          </div>
          <div class="field">
            <label for="password">Password</label>
            <input id="password" name="password" type="password" ${isSignup ? 'minlength="8"' : ''}
                   autocomplete="${isSignup ? 'new-password' : 'current-password'}" required />
            ${isSignup ? '<span class="muted">At least 8 characters.</span>' : `
            <span class="muted" style="display:block;margin-top:6px;font-size:13px">Kurs o‘quvchilari: Gmail va o‘qituvchingiz bergan 6 xonali kod bilan kiring.</span>
            <a href="#" data-action="forgot-password" style="display:inline-block;margin-top:6px;font-size:14px">
              Parolni unutdingizmi? / Forgot password?
            </a>`}
          </div>
          <button class="btn btn-block" type="submit" ${state.loading ? 'disabled' : ''}>
            ${state.loading ? 'Working…' : isSignup ? 'Create account' : 'Sign in'}
          </button>
        </form>
        <p class="muted" style="text-align:center;margin-top:16px">
          ${isSignup ? 'Already registered?' : 'No account yet?'}
          <a href="#" data-go="${isSignup ? 'login' : 'signup'}">${isSignup ? 'Sign in' : 'Create one'}</a>
        </p>
        <a class="parent-link" href="/ota-ona">
          <span class="parent-link-ic" aria-hidden="true"><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="9" cy="7" r="3.2"/><path d="M3 20c0-3.3 2.7-6 6-6s6 2.7 6 6"/><circle cx="17.5" cy="9" r="2.5"/><path d="M16 14.2c2.9.3 5 2.6 5 5.8"/></svg></span>
          <span><strong>Ota-onalar uchun</strong><small>Farzandingiz natijalarini kod bilan ko‘ring</small></span>
          <span aria-hidden="true">→</span>
        </a>
        <p class="muted" style="text-align:center;margin-top:14px;font-size:13px"><a href="/privacy">Maxfiylik siyosati / Privacy policy</a></p>
      </div>`;
  }

  // ---------------------------------------------------------------- icons

  /**
   * One icon family (Lucide), inlined as SVG paths.
   *
   * Inlined rather than loaded: an icon font or sprite is another request that
   * can fail, and these are small. `currentColor` means an icon takes the colour
   * of whatever contains it, so tiles and buttons need no icon-specific colours.
   */
  const ICONS = {
    share: '<circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="m8.6 13.5 6.8 4M15.4 6.5l-6.8 4"/>',
    mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>',
    bag: '<path d="M5 8h14l-1.2 12H6.2L5 8z"/><path d="M9 8V7a3 3 0 0 1 6 0v1"/>',
    copy: '<rect x="9" y="9" width="12" height="12" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/>',
    sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
    moon: '<path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/>',
    flame: '<path d="M12 22c4 0 7-3 7-7 0-5-5-7-5-12-3 2-6 6-6 9-1-1-2-2-2-4-1 2-1 4-1 7 0 4 3 7 7 7z"/>',
    book: '<path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20V3H6.5A2.5 2.5 0 0 0 4 5.5z"/><path d="M8 7h8"/>',
    grid: '<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/>',
    mic: '<path d="M12 19v3"/><path d="M19 10v2a7 7 0 0 1-14 0v-2"/><rect x="9" y="2" width="6" height="13" rx="3"/>',
    pen: '<path d="M12 20h9"/><path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4Z"/>',
    trophy: '<path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6"/><path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18"/><path d="M4 22h16"/><path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22"/><path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22"/><path d="M18 2H6v7a6 6 0 0 0 12 0V2Z"/>',
    target: '<circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/>',
    clock: '<circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>',
    check: '<path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/>',
    chart: '<path d="M3 3v18h18"/><path d="M18 17V9"/><path d="M13 17V5"/><path d="M8 17v-3"/>',
    right: '<path d="M5 12h14"/><path d="m12 5 7 7-7 7"/>',
    chevron: '<path d="m9 18 6-6-6-6"/>',
    left: '<path d="M19 12H5"/><path d="m12 19-7-7 7-7"/>',
    search: '<circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>',
    image: '<rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="9" cy="9" r="2"/><path d="m21 15-3.1-3.1a2 2 0 0 0-2.8 0L6 21"/>',
    message: '<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>',
    users: '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>',
    star: '<polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>',
    home: '<path d="M3 10.5 12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6h-6v6H4a1 1 0 0 1-1-1z"/>',
    tests: '<rect x="5" y="3" width="14" height="18" rx="2"/><path d="M9 8h6M9 12h6M9 16h4"/>',
    user: '<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>',
    logout: '<path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><path d="m16 17 5-5-5-5"/><path d="M21 12H9"/>',
    play: '<path d="M7 5v14l11-7z"/>',
    pause: '<rect x="6" y="5" width="4" height="14" rx="1"/><rect x="14" y="5" width="4" height="14" rx="1"/>',
    lock: '<rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/>',
    download: '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><path d="M12 15V3"/>',
    flag: '<path d="M4 22V4"/><path d="M4 4h13l-2.5 4L17 12H4"/>',
    sparkle: '<path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z"/><path d="M19 15l.8 2.2L22 18l-2.2.8L19 21l-.8-2.2L16 18l2.2-.8z"/>',
    bell: '<path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"/>',
    tick: '<path d="M5 12l5 5 9-10"/>',
    card: '<rect x="2" y="5" width="20" height="14" rx="2"/><path d="M2 10h20M6 15h4"/>',
    calendar: '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/>',
    globe: '<circle cx="12" cy="12" r="10"/><path d="M2 12h20"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/>',
    game: '<rect x="2" y="7" width="20" height="11" rx="5"/><path d="M7 10.5v4M5 12.5h4"/><circle cx="15.5" cy="11.5" r=".8"/><circle cx="18" cy="14" r=".8"/>'
  };

  const icon = name =>
    `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONS[name] || ''}</svg>`;

  const PART_ICON = { '1.1': 'mic', '1.2': 'image', '2': 'message', '3': 'users' };

  // ------------------------------------------------------- derived figures

  /** Completed attempts, newest first. */
  const completedAttempts = () =>
    (state.history || []).filter(h => h.status === 'completed' && typeof h.overallScore === 'number');

  /**
   * Where a score sits between CEFR boundaries, and how far to the next one.
   * The bands come from the server so this can never disagree with the marking.
   */
  function cefrPosition(score) {
    const stats = state.stats || {};
    const bands = (stats.bands || []).slice().sort((a, b) => a.min - b.min);
    const max = stats.maxScore || MAX_SCORE;
    if (!bands.length || typeof score !== 'number') return null;

    const current = [...bands].reverse().find(b => score >= b.min) || bands[0];
    const next = bands.find(b => b.min > score) || null;

    return {
      bands, max, current, next,
      pointsToNext: next ? next.min - score : 0,
      percent: Math.max(0, Math.min(100, (score / max) * 100))
    };
  }

  /** What a student has done on each exam, for the mocks listing. */
  function attemptsByExam() {
    const map = {};
    for (const h of state.history || []) {
      if (!h.examId) continue;
      const entry = map[h.examId] || (map[h.examId] = { best: null, bestLevel: null, bestId: null, inProgress: false, count: 0 });
      if (h.status === 'in_progress') entry.inProgress = true;
      if (h.status === 'completed' && typeof h.overallScore === 'number') {
        entry.count += 1;
        if (entry.best === null || h.overallScore > entry.best) {
          entry.best = h.overallScore;
          entry.bestLevel = h.overallLevel;
          entry.bestId = h.id;
        }
      }
    }
    return map;
  }

  // ------------------------------------------------------------- dashboard

  function statCard(iconName, label, figure, note, noteClass = '') {
    return `<div class="card stat-card">
      <div class="icon-tile">${icon(iconName)}</div>
      <div>
        <div class="stat-label">${esc(label)}</div>
        <div class="stat-figure">${figure}</div>
        ${note ? `<div class="stat-note ${noteClass}">${esc(note)}</div>` : ''}
      </div>
    </div>`;
  }

  function cefrCard(score) {
    const pos = cefrPosition(score);
    if (!pos) return '';

    return `<div class="card">
      <div class="section-head"><h2>Your CEFR progress</h2>
        <p>Where this score sits on the Multilevel scale.</p></div>
      <div class="cefr">
        <div class="cefr-track">
          <div class="cefr-fill" style="width:${pos.percent}%"></div>
          ${pos.bands.filter(b => b.min > 0).map(b =>
            `<div class="cefr-tick" style="left:${(b.min / pos.max) * 100}%"></div>`).join('')}
          <div class="cefr-marker" style="left:${pos.percent}%"></div>
          <div class="cefr-marker-label" style="left:${pos.percent}%">${score}</div>
        </div>
        <div class="cefr-scale">
          ${pos.bands.map(b =>
            `<span class="cefr-band" style="left:${Math.max(2, Math.min(98, (b.min / pos.max) * 100))}%">${esc(b.level)}</span>`).join('')}
        </div>
        <div class="cefr-summary">
          <span class="cefr-level">${esc(pos.current.level)}</span>
          <span class="cefr-score">${score} / ${pos.max}</span>
        </div>
        <p class="cefr-next">${pos.next
          ? `<strong>${pos.pointsToNext} point${pos.pointsToNext === 1 ? '' : 's'}</strong> to reach ${esc(pos.next.level)}.`
          : `You are in the highest band on this scale.`}</p>
      </div>
    </div>`;
  }

  function skillsCard() {
    const skills = state.stats?.skills;
    if (!skills || !Object.keys(skills).length) return '';

    const max = state.stats?.maxScore || MAX_SCORE;
    // Out of ten reads better on a bar than out of seventy-five, and the spec
    // asks for it — but the underlying mark is the same 0-75 as everywhere else.
    const toTen = v => Math.round((v / max) * 10 * 10) / 10;

    const ORDER = ['fluency', 'vocabulary', 'grammar', 'pronunciation', 'coherence', 'taskAchievement'];
    const entries = Object.entries(skills)
      .sort((a, b) => (ORDER.indexOf(a[0]) + 99) % 99 - (ORDER.indexOf(b[0]) + 99) % 99);

    const sorted = [...entries].sort((a, b) => b[1] - a[1]);
    const strongest = sorted[0];
    const weakest = sorted[sorted.length - 1];

    return `<div class="card">
      <div class="section-head"><h2>Speaking skills</h2>
        <p>Averaged across your recent attempts.</p></div>
      ${entries.map(([name, value]) => `
        <div class="skill">
          <div class="skill-head">
            <span class="skill-name">${esc(criterionLabel(name))}</span>
            <span class="skill-score">${toTen(value).toFixed(1)} / 10</span>
          </div>
          <div class="skill-track"><div class="skill-fill" style="width:${Math.max(0, Math.min(100, (value / max) * 100))}%"></div></div>
        </div>`).join('')}
      ${strongest && weakest && strongest[0] !== weakest[0]
        ? `<div class="skill-insights">
             <span>Strongest: <b>${esc(criterionLabel(strongest[0]))}</b></span>
             <span>Needs work: <b>${esc(criterionLabel(weakest[0]))}</b></span>
           </div>`
        : ''}
    </div>`;
  }

  /**
   * The five most recent attempts — including ones still being marked.
   *
   * A student is sent here the moment they hand in, so an attempt that is still
   * being marked has to be visible. Showing only finished ones meant they
   * arrived to find nothing, which reads as "my test disappeared" — a good deal
   * worse than the spinner this replaced.
   */
  function recentCard() {
    const max = state.stats?.maxScore || MAX_SCORE;
    const recent = (state.history || [])
      .filter(h => h.status === 'completed' || h.status === 'evaluating' || h.status === 'submitted')
      .slice(0, 5);
    if (!recent.length) return '';

    const row = item => {
      const pending = item.status !== 'completed';

      // Nothing to open yet, so a pending row is not a button: it would look
      // like something to press and do nothing when pressed.
      if (pending) {
        return `<div class="attempt attempt-pending">
          <span class="attempt-name">${esc(item.examTitle)}</span>
          <span class="chip chip-progress"><span class="pulse"></span> Tekshirilmoqda…</span>
          <span class="attempt-date">${esc(fmtDate(item.startedAt))}</span>
        </div>`;
      }

      return `<button class="attempt" data-result="${esc(item.id)}">
        <span class="attempt-name">${esc(item.examTitle)}</span>
        ${typeof item.overallScore === 'number' ? `<span class="attempt-score">${item.overallScore}/${max}</span>` : ''}
        <span class="chip chip-speaking">${esc(item.overallLevel || '—')}</span>
        <span class="attempt-date">${esc(fmtDate(item.completedAt))}</span>
      </button>`;
    };

    return `<div class="card">
      <div class="section-head"><h2>Recent attempts</h2>
        <p>Tap any attempt to read its feedback.</p></div>
      ${recent.map(row).join('')}
      <button class="link-more" data-go="results">View all results ${icon('chevron')}</button>
    </div>`;
  }

  function firstMockEmptyState() {
    return `<div class="card empty-state">
      <div class="icon-tile">${icon('mic')}</div>
      <h3>Take your first speaking mock</h3>
      <p>Complete one full test to find your estimated CEFR level and get detailed
         feedback on fluency, vocabulary, grammar and pronunciation.</p>
      <button class="btn btn-lg" data-folder="speaking">Start my first mock ${icon('right')}</button>
    </div>`;
  }

  /**
   * Everything the student reads about access, in Uzbek.
   *
   * Money and permission are exactly where a misunderstanding costs the most, so
   * these are the last strings that should be left in English. The teacher's
   * contact details are not here — they come from the server, because they can
   * change without the app changing.
   */
  /**
   * The details panel's own labels. The criterion names, band labels and
   * descriptors are NOT here — those come from the server, in the agency's
   * wording, so there is exactly one copy of them in the system.
   */
  const CRITERIA_UZ = {
    open: "Batafsil — qismlar bo'yicha ballaringiz",
    close: 'Yopish',
    heading: 'Baholash mezonlari',
    intro:
      "Rasmiy imtihon mezonlari. Har bir qism o'zining shkalasi bo'yicha " +
      "yagona ball bilan baholanadi (1.1 va 1.2 — 0 dan 5 gacha, 2-qism — 0 " +
      "dan 5 gacha, 3-qism — 0 dan 6 gacha).",
    next: band => `${band} ball uchun nima kerak`,
    measured: "O'lchangan",
    azure: { accuracy: 'aniqlik', fluency: 'ravonlik', prosody: 'ohang' },
    top: "Bu qism bo'yicha eng yuqori ball."
  };

  /**
   * The correction panel's labels — in English, unlike everything else on this
   * screen. Only the teacher sees this block, and every other admin surface on
   * the site is already English; switching language mid-panel for an audience
   * of one would be worse than consistent.
   */
  const CORRECT_UZ = {
    heading: 'Your marking',
    intro:
      'Set the bands you would have given. This does not change the score the student sees — ' +
      'it becomes a worked example the marker is shown on every future attempt.',
    note: 'Why (optional — the marker reads this)',
    real: 'Confirmed by a real certificate',
    save: 'Save as calibration',
    savedAt: when => `Recorded ${when}.`,
    remarkHeading: 'Check a scoring change',
    remarkIntro: 'Re-run today\'s marker on THIS attempt only — the transcript and recordings are untouched, only the score is recalculated.',
    remark: 'Re-mark this attempt',
    remarking: 'Re-marking…',
    remarkChanged: (beforeScore, beforeLevel, afterScore, afterLevel) =>
      `Re-marked — ${beforeScore ?? '—'}/75 (${beforeLevel || '—'}) → ${afterScore ?? '—'}/75 (${afterLevel || '—'}).`,
    remarkSame: (score, level) => `Re-marked — unchanged (${score ?? '—'}/75, ${level || '—'}).`
  };

  const ACCESS_UZ = {
    remaining: n => `Qolgan speaking mock: ${n}`,
    remainingNone: 'Mock qolmadi',
    free: "Birinchi mock — bepul",

    outTitle: 'Bu bo\'lim uchun mock qolmadi',
    outBody:
      "Har bir mock yozuvni matnga o'girish va tekshirish uchun haqiqiy pul talab qiladi, " +
      "shuning uchun birinchi bepul mockdan keyin ustoz ruxsat beradi.",

    premiumLine: "Premium alohida: 15 000 so'm, 30 kun — toj, o'z rasmingiz, reklamasiz sayt, AI Ustoz kuniga 15 marta va boshqalar.",
    premiumTitle: "Premium olish",
    premiumBody: "Premium — 15 000 so'm, 30 kun. Kartaga to'lang va chekni Yordam markaziga yuboring — tekshirilgach Premium yoqiladi.",

    // Click checkout — shown only once CLICK_* env vars are set on the
    // server (state.clickLive); until then the manual/teacher flow below
    // stays the only path, unchanged.
    onlineTitle: "Click orqali to'lov",
    onlineSub: "Kartangiz bilan darhol to'lang — mocklar hisobingizga shu zahoti qo'shiladi.",
    mocksLabel: n => `${n} ta mock`,
    perMock: n => `${n.toLocaleString('uz-UZ')} so'm / mock`,
    buyNow: "Sotib olish",
    buying: "Yo'naltirilmoqda…",
    orManual: "Yoki ustoz orqali",
    som: n => `${n.toLocaleString('uz-UZ')} so'm`,

    // Manual card-transfer flow.
    cardTitle: "Kartaga to'lov",
    cardSub: "Kerakli summani quyidagi kartaga o'tkazing.",
    copyCard: "Nusxalash",
    copied: "Nusxalandi ✓",
    sendProof: "To'lov chekining rasmini Yordam markaziga yuboring (profil rasmingiz yonidagi ✉️) va nima uchun to'laganingizni yozing — masalan «5 ta speaking mock», «10 ta writing mock» yoki «Premium».",
    orContact: "Yoki shu yerga yozing:",
    writingTitle: 'Writing mock',
    speakingTitle: 'Speaking mock',
    premiumRow: "👑 Premium · 30 kun",

    blockedTitle: 'Ruxsat vaqtincha to\'xtatilgan',
    blockedBody:
      "Ustozingiz hisobingizni vaqtincha to'xtatib qo'ygan. Natijalaringiz saqlanib qoladi — " +
      "ular yo'qolmaydi. Davom etish uchun ustoz bilan bog'laning.",

    how: 'Qanday davom ettirish mumkin',
    step1: "Quyidagi manzil orqali ustoz bilan bog'laning.",
    step2: "To'lovni ustoz aytgan tarzda amalga oshiring — to'lov sayt orqali emas.",
    step3:
      "Ustoz ruxsat berishi bilan shu yerda xabar ko'rinadi va mock imtihon ochiladi. " +
      "Ro'yxatdan o'tgan pochtangizni ayting:",
    noContact:
      "Ustozingizning aloqa ma'lumoti hali kiritilmagan. Iltimos, unga o'zingiz murojaat qiling.",
    later: 'Keyinroq',
    toDashboard: 'Bosh sahifaga qaytish',
    dismiss: 'Tushunarli'
  };

  /**
   * The teacher's notice — normally "your payment landed, here are your mocks".
   *
   * A payment made outside the app has to be confirmed inside it, or the student
   * has paid and has no way to know it worked until they try to start a test.
   * Dismissing it clears it on the server, so it appears once and not on every
   * device forever.
   */
  function accessNotice() {
    const message = state.access?.message;
    if (!message) return '';

    return `<div class="alert alert-ok" style="display:flex;justify-content:space-between;gap:12px;align-items:center">
      <span>${esc(message)}</span>
      <button class="btn btn-ghost btn-sm" data-action="notice-seen">${ACCESS_UZ.dismiss}</button>
    </div>`;
  }

  /**
   * The page a student lands on when they have nothing left to spend.
   *
   * It is not an error page: running out is the normal end of the free sample,
   * and a student who paid last week and is waiting needs to see what happens
   * next rather than a red bar. "Keyinroq" leaves without paying, on purpose —
   * their results are still theirs to read.
   */
  /**
   * "Paket sotib olish" (Jamshid, 2026-11-12): one place to buy everything.
   *
   * Three big choices — Speaking, Writing, Premium — and the packages of the
   * chosen one underneath, each bought through Click in one tap. The old way
   * (card transfer and a receipt) lives in Profil → "Karta orqali to'lash",
   * for anyone who cannot pay by Click.
   */
  const SHOP_UZ = {
    title: "Paket sotib olish",
    sub: "Bo'limni tanlang. To'lov Click orqali — mock yoki Premium darhol hisobingizga qo'shiladi.",
    speaking: 'Speaking', writing: 'Writing', premium: 'Premium',
    speakingHint: 'Ovozli mock imtihon',
    writingHint: 'Yozma mock imtihon',
    premiumHint: '30 kunlik imkoniyatlar',
    from: n => `${n.toLocaleString('uz-UZ')} so'm dan`,
    balance: 'Hisobingizda',
    mocks: n => `${n} ta mock`,
    each: n => `${n.toLocaleString('uz-UZ')} so'm / mock`,
    som: n => `${n.toLocaleString('uz-UZ')} so'm`,
    buy: 'Sotib olish',
    buying: "Click'ga o'tilmoqda…",
    premiumFor: d => `${d} kun`,
    premiumOn: d => `Premium ${d} gacha faol. Sotib olsangiz, yana 30 kun qo'shiladi.`,
    premiumBuy: 'Premium olish',
    secure: "To'lov Click sahifasida amalga oshadi — karta ma'lumotlaringiz bizga kelmaydi.",
    notLive: "Onlayn to'lov hozircha ishlamayapti. Karta orqali to'lash mumkin:",
    manualLink: "Karta orqali to'lash (Profil)",
    manualHint: "Click bilan to'lay olmaysizmi?",
    later: 'Keyinroq',
    checking: "To'lovingiz tekshirilmoqda… Bir necha soniyada hisobingizga qo'shiladi."
  };

  /** Inside the Play app the shop is replaced by the balance alone. */
  function playAppNotice() {
    const access = state.access || {};
    const premium = state.topupReason === 'premium';
    state.topupReason = '';
    const sp = access.credits ?? access.remaining;
    return `
      <div class="card form-card" style="max-width:560px">
        <h2 style="margin-bottom:8px">${premium ? 'Premium imkoniyat' : 'Balans'}</h2>
        <p class="muted">${premium ? 'Bu imkoniyat Premium a’zolar uchun.' : (sp === 0 ? 'Hozircha speaking mock qolmagan.' : '')}</p>
        ${typeof sp === 'number' ? `<p style="margin-top:10px">Speaking: <b>${esc(String(sp))}</b> · Writing: <b>${esc(String(access.writing?.credits ?? 0))}</b></p>` : ''}
        <button class="btn btn-ghost btn-block" style="margin-top:14px" data-go="dashboard">${ACCESS_UZ.toDashboard}</button>
      </div>`;
  }

  function topupScreen() {
    const access = state.access || {};
    if (access.blocked) {
      return `
      <div class="card form-card" style="max-width:560px">
        <h2 style="margin-bottom:8px">${ACCESS_UZ.blockedTitle}</h2>
        <p class="muted">${ACCESS_UZ.blockedBody}</p>
        <button class="btn btn-ghost btn-block" style="margin-top:14px" data-go="dashboard">${ACCESS_UZ.toDashboard}</button>
      </div>`;
    }
    if (PLAY_APP) return playAppNotice();
    state.topupReason = '';
    const d = state.prices || {};
    const speaking = d.packages || [];
    const writing = d.writing || [];
    const prem = d.premium || { price: 15000, days: 30, key: 'premium30' };
    const live = Boolean(state.clickLive);
    const tab = ['speaking', 'writing', 'premium'].includes(state.shopTab) ? state.shopTab : 'speaking';
    const isPrem = Boolean(pr.state?.active);
    const until = pr.state?.until ? (x => `${String(x.getDate()).padStart(2, '0')}.${String(x.getMonth() + 1).padStart(2, '0')}.${x.getFullYear()}`)(new Date(pr.state.until)) : '';
    const minPrice = list => list.length ? Math.min(...list.map(p => Math.round(p.price / p.mocks))) : 0;

    const choice = (key, iconHtml, name, hint, price) => `<button class="shop-choice is-${key}${tab === key ? ' is-on' : ''}" data-shop-tab="${key}" role="tab" aria-selected="${tab === key}">
        <span class="shop-choice-ic">${iconHtml}</span>
        <b>${name}</b><small>${hint}</small><em>${price}</em>
      </button>`;

    const buyBtn = (key, label = SHOP_UZ.buy) => live
      ? `<button class="btn btn-block shop-buy" data-buy-pkg="${esc(key)}" ${state.buyingPkg ? 'disabled' : ''}>${state.buyingPkg === key ? esc(SHOP_UZ.buying) : esc(label)}</button>`
      : '';

    const pkgGrid = (list, kind) => `<div class="shop-grid">
        ${list.map(p => `<div class="shop-pkg is-${kind}${p.badge ? ' is-pop' : ''}">
          ${p.badge ? `<span class="shop-badge">${esc(p.badge)}</span>` : ''}
          <div class="shop-pkg-n">${esc(SHOP_UZ.mocks(p.mocks))}</div>
          <div class="shop-pkg-p">${esc(SHOP_UZ.som(p.price))}</div>
          <div class="shop-pkg-e">${p.mocks > 1 ? esc(SHOP_UZ.each(Math.round(p.price / p.mocks))) : '&nbsp;'}</div>
          ${buyBtn(p.key)}
        </div>`).join('')}
      </div>`;

    const premiumPanel = `<div class="shop-prem">
        <div class="shop-prem-top"><span class="shop-prem-crown">${CROWN}</span>
          <div><b>${SHOP_UZ.premium}</b><span>${esc(SHOP_UZ.som(prem.price))} · ${esc(SHOP_UZ.premiumFor(prem.days))}</span></div></div>
        <ul>${PR_UZ.perks.map(t => `<li>${icon('check')}<span>${esc(t)}</span></li>`).join('')}</ul>
        ${isPrem && until ? `<p class="shop-prem-on">${esc(SHOP_UZ.premiumOn(until))}</p>` : ''}
        ${buyBtn(prem.key || 'premium30', SHOP_UZ.premiumBuy)}
      </div>`;

    const panel = tab === 'premium' ? premiumPanel : pkgGrid(tab === 'writing' ? writing : speaking, tab);
    const sp = access.credits ?? access.remaining;

    return `
      <div class="shop">
        <div class="shop-head">
          <span class="shop-head-ic">${icon('bag')}</span>
          <div><h1>${SHOP_UZ.title}</h1><p>${SHOP_UZ.sub}</p></div>
        </div>
        ${typeof sp === 'number' ? `<p class="shop-bal">${SHOP_UZ.balance}: <b>speaking ${esc(String(sp))}</b> · <b>writing ${esc(String(access.writing?.credits ?? 0))}</b>${isPrem ? ` · <b class="shop-bal-prem">${CROWN} Premium</b>` : ''}</p>` : ''}
        <div class="shop-choices" role="tablist">
          ${choice('speaking', icon('mic'), SHOP_UZ.speaking, SHOP_UZ.speakingHint, SHOP_UZ.from(minPrice(speaking) || 3500))}
          ${choice('writing', icon('pen'), SHOP_UZ.writing, SHOP_UZ.writingHint, SHOP_UZ.from(minPrice(writing) || 1500))}
          ${choice('premium', CROWN, SHOP_UZ.premium, SHOP_UZ.premiumHint, SHOP_UZ.som(prem.price))}
        </div>
        <section class="card shop-panel is-${tab}" role="tabpanel">
          ${live ? '' : `<p class="alert alert-warn" style="margin-bottom:12px">${SHOP_UZ.notLive} <button class="link-more" style="margin:0" data-go="profile">${SHOP_UZ.manualLink}</button></p>`}
          ${panel}
          ${live ? `<p class="shop-secure">${icon('lock')} ${SHOP_UZ.secure}</p>` : ''}
        </section>
        ${live ? `<p class="shop-alt">${SHOP_UZ.manualHint} <button data-go="profile">${SHOP_UZ.manualLink}</button></p>` : ''}
        <button class="btn btn-ghost btn-block" style="margin-top:6px" data-go="dashboard">${SHOP_UZ.later}</button>
      </div>`;
  }

  /**
   * Loads the topup screen and, alongside it, the package price list — kept
   * separate from the generic `go()` because this is the one screen with its
   * own server data to fetch. Silently leaves the list empty on any failure
   * (offline): the screen still works, it just shows the card/contact
   * without a price table.
   */
  async function openTopup(patch = {}) {
    const tab = patch.shopTab || (patch.topupReason === 'premium' ? 'premium' : state.shopTab || 'speaking');
    go('topup', { ...patch, shopTab: tab });
    try {
      const d = await api('/payment/packages');
      const { packages, live } = d;
      state.prices = d;
      state.clickPackages = packages || [];
      state.clickLive = Boolean(live);
    } catch {
      state.clickLive = false;
    }
    if (!pr.state) pr.state = await api('/user/premium').catch(() => null);
    if (state.screen === 'topup') render();
  }

  /**
   * Copies the teacher's card number to the clipboard and flashes the
   * button label to confirm it, the same pattern as a "copy link" button
   * anywhere else. Falls back silently if the browser denies clipboard
   * access (e.g. no HTTPS in some embedded contexts) — the number is still
   * right there to select by hand.
   */
  async function copyCardNumber(number) {
    try {
      await navigator.clipboard.writeText(number);
      setState({ cardCopied: true });
      setTimeout(() => setState({ cardCopied: false }), 1500);
    } catch { /* clipboard unavailable — the number is still shown as text */ }
  }

  /**
   * Starts a Click checkout for one package and hands the browser off to
   * Click's own payment page. There is nothing more to do here afterwards —
   * Click redirects back to return_url once the student finishes there, and
   * the actual crediting happens server-side via the Prepare/Complete
   * webhooks once the charge clears.
   */
  /**
   * Just back from Click: the payment is confirmed to the server by Click
   * itself, usually within seconds. Say so, and refresh the balance until the
   * package shows up (or give up quietly after about half a minute).
   */
  async function watchPayment() {
    const was = JSON.stringify([state.access?.credits ?? state.access?.remaining, state.access?.writing?.credits, state.access?.messageAt, pr.state?.until]);
    if (!state.access?.message) setState({ notice: SHOP_UZ.checking });
    for (let i = 0; i < 8; i++) {
      await new Promise(r => setTimeout(r, 4000));
      const profile = await api('/user/profile').catch(() => null);
      const acc = profile?.access;
      if (!acc) continue;
      if (profile?.premium) pr.state = profile.premium;
      const now = JSON.stringify([acc.credits ?? acc.remaining, acc.writing?.credits, acc.messageAt, pr.state?.until]);
      if (now !== was) {
        setState({ access: acc, notice: state.notice === SHOP_UZ.checking ? '' : state.notice });
        return;
      }
    }
    if (state.notice === SHOP_UZ.checking) setState({ notice: '' });
  }

  async function buyPackage(key) {
    if (state.buyingPkg) return;
    setState({ buyingPkg: key, error: '' });
    try {
      const { url } = await api('/payment/click/checkout', { method: 'POST', body: { packageKey: key } });
      window.location.href = url;
    } catch (error) {
      setState({ buyingPkg: '', error: error.message });
    }
  }

  function verifyEmailScreen() {
    return `
      <div class="card form-card">
        <h2 style="margin-bottom:8px">Pochtangizni tasdiqlang</h2>
        <p class="muted">
          <strong>${esc(state.user?.email || '')}</strong> manziliga 6 xonali kod yubordik.
          Saytdan foydalanish uchun kodni kiriting.
        </p>
        <p class="muted" style="font-size:13px;margin-top:6px">
          Xat kelmadimi? <strong>Spam</strong> papkasini ham tekshiring.
        </p>
        <form id="verify-form" style="margin-top:18px">
          <div class="field">
            <label for="verify-code">Tasdiqlash kodi</label>
            <input id="verify-code" name="code" inputmode="numeric" autocomplete="one-time-code"
                   maxlength="6" placeholder="000000" required autofocus />
          </div>
          <button class="btn btn-block" type="submit" ${state.loading ? 'disabled' : ''}>
            ${state.loading ? 'Tekshirilmoqda…' : 'Tasdiqlash'}
          </button>
        </form>
        <p class="muted" style="text-align:center;margin-top:16px">
          Kod kelmadimi? <a href="#" data-action="resend-code">Qayta yuborish</a>
        </p>
        <button class="btn btn-ghost btn-block" style="margin-top:8px" data-action="signout">
          Chiqish — pochta manzili noto'g'rimi?
        </button>
      </div>`;
  }

  /**
   * "Forgot password": step 1 asks for the email and sends a 6-digit code;
   * step 2 takes that code and a new password and signs the student in.
   * Passwords are stored hashed and cannot be looked up by anyone, the
   * teacher included -- this is the only way back into a forgotten account.
   */
  function forgotPasswordScreen() {
    const email = state.resetEmail || '';
    if (!state.resetSent) {
      return `
        <div class="card form-card">
          <h2 style="margin-bottom:8px">Parolni tiklash</h2>
          <p class="muted">Ro'yxatdan o'tgan pochtangizni kiriting. Unga 6 xonali kod yuboramiz.</p>
          <form id="forgot-form" style="margin-top:18px">
            <div class="field">
              <label for="forgot-email">Email</label>
              <input id="forgot-email" name="email" type="email" autocomplete="email" required
                     value="${esc(email)}" />
            </div>
            <button class="btn btn-block" type="submit" ${state.loading ? 'disabled' : ''}>
              ${state.loading ? 'Yuborilmoqda…' : 'Kod yuborish'}
            </button>
          </form>
          <button class="btn btn-ghost btn-block" style="margin-top:12px" data-go="login">
            Orqaga — kirish sahifasi
          </button>
        </div>`;
    }
    return `
      <div class="card form-card">
        <h2 style="margin-bottom:8px">Yangi parol</h2>
        <p class="muted">
          Agar <strong>${esc(email)}</strong> bilan hisob bo'lsa, unga 6 xonali kod yubordik.
          Kodni va yangi parolni kiriting.
        </p>
        <p class="muted" style="font-size:13px;margin-top:6px">
          Xat kelmadimi? <strong>Spam</strong> papkasini ham tekshiring.
        </p>
        <form id="reset-form" style="margin-top:18px">
          <div class="field">
            <label for="reset-code">Kod</label>
            <input id="reset-code" name="code" inputmode="numeric" autocomplete="one-time-code"
                   maxlength="6" placeholder="000000" required autofocus />
          </div>
          <div class="field">
            <label for="reset-password">Yangi parol</label>
            <input id="reset-password" name="password" type="password" minlength="8"
                   autocomplete="new-password" required />
            <span class="muted">Kamida 8 ta belgi.</span>
          </div>
          <button class="btn btn-block" type="submit" ${state.loading ? 'disabled' : ''}>
            ${state.loading ? 'Saqlanmoqda…' : 'Parolni saqlash va kirish'}
          </button>
        </form>
        <p class="muted" style="text-align:center;margin-top:16px">
          Kod kelmadimi? <a href="#" data-action="forgot-resend">Qayta yuborish</a>
        </p>
        <button class="btn btn-ghost btn-block" style="margin-top:8px" data-action="forgot-change-email">
          Boshqa pochta manzili
        </button>
      </div>`;
  }

  async function sendResetCode(email) {
    setState({ loading: true, error: '', notice: '' });
    try {
      const data = await api('/auth/forgot-password', { method: 'POST', body: { email } });
      setState({
        loading: false,
        resetEmail: email,
        resetSent: true,
        notice: data?.emailConfigured === false
          ? "Hozircha saytdan xat yuborib bo'lmayapti. O'qituvchingizga murojaat qiling."
          : ''
      });
    } catch (error) {
      setState({ loading: false, error: error.message });
    }
  }

  function handleForgotSubmit(event) {
    event.preventDefault();
    const email = event.target.email.value.trim().toLowerCase();
    if (email) sendResetCode(email);
  }

  async function handleResetSubmit(event) {
    event.preventDefault();
    const form = event.target;
    setState({ loading: true, error: '', notice: '' });
    try {
      const data = await api('/auth/reset-password', {
        method: 'POST',
        body: { email: state.resetEmail, code: form.code.value.trim(), newPassword: form.password.value }
      });
      state.loading = false;
      state.resetSent = false;
      state.resetEmail = '';
      state.notice = "Parol o'zgartirildi — xush kelibsiz!";
      signIn(data);
    } catch (error) {
      setState({ loading: false, error: error.message });
    }
  }

  /** Not signed in yet: the emailed code is what signs them in. */
  function codeLoginScreen() {
    if (!state.pendingSignup) return authScreen('signup');
    return `
      <div class="card form-card">
        <h2 style="margin-bottom:8px">Enter your code</h2>
        <p class="muted">
          We sent a 6-digit code to <strong>${esc(state.pendingSignup.email)}</strong>.
          Enter it below to finish signing up.
        </p>
        <form id="code-login-form" style="margin-top:18px">
          <div class="field">
            <label for="code-login-code">Verification code</label>
            <input id="code-login-code" name="code" inputmode="numeric" autocomplete="one-time-code"
                   maxlength="6" placeholder="000000" required autofocus />
          </div>
          <button class="btn btn-block" type="submit" ${state.loading ? 'disabled' : ''}>
            ${state.loading ? 'Checking…' : 'Continue'}
          </button>
        </form>
        <p class="muted" style="text-align:center;margin-top:16px">
          Didn't get it? <a href="#" data-action="resend-signup-code">Resend code</a>
        </p>
        <button class="btn btn-ghost btn-block" style="margin-top:8px" data-go="signup">
          Back — wrong email address?
        </button>
      </div>`;
  }

  const HOME_UZ = {
    hello: name => (name ? `Salom, ${name}` : 'Salom'),
    sub: "Bugun qaysi bo'limni mashq qilamiz?",
    best: 'Eng yaxshi natijalar',
    speaking: 'Speaking',
    writing: 'Writing',
    notYet: 'Hali topshirilmagan',
    toNext: (n, lvl) => `${lvl} gacha ${n} ball`,
    top: 'Eng yuqori daraja',
    first: 'Birinchi mockingizni topshiring',
    firstSub: "Speaking yoki writing mockini topshiring — darajangiz va har bir mezon bo'yicha izohlar tayyor bo'ladi.",
    startSpeaking: 'Speaking mock',
    startWriting: 'Writing mock',
    balance: (sp, wr) => `Balans: speaking ${sp} · writing ${wr}`,
    buy: 'Paket sotib olish',
    parts: 'Qismlar',
    writing: 'Writing',
    club: 'Klub',
    live: 'Jonli',
    rank: r => `Speaking reytingida #${r}`,
    rankSub: (avg, n) => `o'rtacha ${avg} · ${n} ta mock`,
    rankNone: 'Reyting',
    rankNeed: n => `Reytingga chiqish uchun yana ${n} ta to'liq mock`,
    recent: "So'nggi natijalar",
    all: 'Hammasi',
    details: 'Batafsil',
    notYetShort: '—',
    balanceLabel: 'Balans:',
    speakingSub: '4 qism · 8 savol',
    writingSub: '3 qism · 60 daqiqa',
    partsSub: "Har bir qismni alohida",
    vocabSub: "Lug'at mashqi va uyga vazifa",
    rankShort: r => `Speaking #${r}`,
    rankOpen: "O'rningizni ko'ring",
    streak: 'ketma-ket faol'
  };

  function dashboardScreen() {
    if (state.loading && !state.exams.length) {
      return `<div class="center-note"><span class="spinner"></span><p style="margin-top:12px">Loading…</p></div>`;
    }

    // Home, redesigned 2026-10-26 (Kunduzi / Kechasi): greeting, best scores
    // as two rings, the two mocks as big buttons, four shortcuts, latest results.
    const stats = state.stats || {};
    const max = stats.maxScore || MAX_SCORE;
    const best = typeof stats.bestScore === 'number' ? stats.bestScore : null;
    const name = state.user?.nickname || state.user?.firstName || '';
    const writingBest = (state.writingHistory || [])
      .filter(h => h.complete && typeof h.score === 'number')
      .reduce((top, h) => (!top || h.score > top.score ? h : top), null);

    const WEEKDAYS = ['Yakshanba', 'Dushanba', 'Seshanba', 'Chorshanba', 'Payshanba', 'Juma', 'Shanba'];
    const now = new Date();
    const today = `${WEEKDAYS[now.getDay()]}, ${now.getDate()}-${UZ_MONTHS_LOWER[now.getMonth()]}`;

    const ring = (kind, label, score, levelName, target) => {
      const r = 46;
      const c = 2 * Math.PI * r;
      const has = typeof score === 'number';
      const off = c * (1 - (has ? Math.max(0, Math.min(1, score / max)) : 0));
      const lvl = has ? (levelName || cefrPosition(score)?.current?.level || '') : '';
      return `<button class="hx-ring is-${kind}" ${target} aria-label="${esc(label)}: ${has ? `${score} / ${max} ${lvl}` : HOME_UZ.notYet}">
        <svg viewBox="0 0 110 110" aria-hidden="true"><circle cx="55" cy="55" r="${r}" class="hx-ring-bg"/>${has ? `<circle cx="55" cy="55" r="${r}" class="hx-ring-fg" stroke-dasharray="${c.toFixed(1)}" stroke-dashoffset="${off.toFixed(1)}" transform="rotate(-90 55 55)"/>` : ''}</svg>
        <span class="hx-ring-in ${has ? '' : 'is-empty'}">${has ? `<b>${score}</b><span>/${max}</span>` : `<b>${HOME_UZ.notYetShort}</b>`}</span>
        <span class="hx-ring-cap">${label}${lvl ? ` <span class="hx-lvl">${esc(lvl)}</span>` : ''}</span>
      </button>`;
    };

    // One line under the rings: the nearest next level of either skill.
    const nextOf = (label, score) => {
      const p = typeof score === 'number' ? cefrPosition(score) : null;
      return p?.next ? { label, text: HOME_UZ.toNext(p.pointsToNext, p.next.level), gap: p.pointsToNext } : null;
    };
    const nexts = [nextOf(HOME_UZ.speaking, best), nextOf(HOME_UZ.writing, writingBest?.score ?? null)].filter(Boolean).sort((a, b) => a.gap - b.gap);
    const both = best !== null && writingBest && !nexts.length;

    const level = best !== null || writingBest
      ? `<section class="card hx-rings">
          <div class="hx-card-h"><h2>${HOME_UZ.best}</h2><button data-go="results">${HOME_UZ.details}</button></div>
          <div class="hx-ring-row">
            ${ring('speaking', HOME_UZ.speaking, best, null, 'data-folder="speaking"')}
            ${ring('writing', HOME_UZ.writing, writingBest?.score ?? null, writingBest?.level, 'data-go="writing"')}
          </div>
          ${nexts.length ? `<p class="hx-ring-note">${esc(nexts[0].label)}: <b>${esc(nexts[0].text)}</b></p>` : both ? `<p class="hx-ring-note"><b>${HOME_UZ.top}</b></p>` : ''}
        </section>`
      : examHubOn() ? '' : `<section class="card hx-first">
          <div class="icon-tile">${icon('tests')}</div>
          <div><h2>${HOME_UZ.first}</h2><p class="muted">${HOME_UZ.firstSub}</p></div>
        </section>`;

    const acc = state.access || {};
    const balance = typeof acc.remaining === 'number'
      ? `<p class="hx-balance">${acc.blocked
          ? esc(ACCESS_UZ.blockedTitle)
          : `${HOME_UZ.balanceLabel} <b>speaking ${esc(String(acc.credits ?? acc.remaining))}</b> · <b>writing ${esc(String(acc.writing?.credits ?? 0))}</b><button data-go="topup">${HOME_UZ.buy}</button>`}</p>`
      : '';

    const lb = state.leaderboard;
    const me = lb?.you || {};
    const rankSub = lb && me.rank ? HOME_UZ.rankShort(me.rank) : HOME_UZ.rankOpen;

    const tile = (n, target, iconName, label, sub) => `<button class="hx-tile t${n}" ${target}>
        <span class="hx-tile-ic">${icon(iconName)}</span><b>${label}</b><small>${sub}</small></button>`;

    const streak = stats.streak >= 2
      ? `<div class="hx-streak">${icon('flame')}<span><b>${stats.streak} kun</b> ${HOME_UZ.streak}</span></div>` : '';

    return `
      ${accessNotice()}
      ${examHubOn() ? '' : inboxBanner()}
      <div class="hx">
        <div class="hx-desk">
          <div class="hx-col">
            <section class="hx-hello">
              <p class="hx-kicker">${esc(today)}</p>
              <h1>${esc(HOME_UZ.hello(name))} <span aria-hidden="true">👋</span></h1>
              <p>${HOME_UZ.sub}</p>
            </section>
            ${planHome()}
            ${examHubOn() ? '' : newsCard()}
            ${streak}
            ${level}
            ${homeRecent()}
          </div>
          <div class="hx-col">
            <section class="hx-ctas">
              <button class="hx-cta is-gold" data-folder="speaking">
                <span class="hx-cta-ic">${icon('mic')}</span>
                <span><b>${HOME_UZ.startSpeaking}</b><small>${HOME_UZ.speakingSub}</small></span>${icon('chevron')}
              </button>
              <button class="hx-cta is-navy" data-go="writing">
                <span class="hx-cta-ic">${icon('pen')}</span>
                <span><b>${HOME_UZ.startWriting}</b><small>${HOME_UZ.writingSub}</small></span>${icon('chevron')}
              </button>
            </section>
            ${balance}
            ${shopEntry()}
            ${/* Qismlar, Vocabulary test, Klub and Reyting tiles removed (2026-11-03):
                 each is a tab away — Testlar (part practice), Klub (Vocabulary test
                 and games), Klub, Reyting. */ ''}
            ${examHubOn() ? '' : pushBanner()}
            ${examHubOn() ? '' : wlInvite()}
            ${adSlot('home')}
          </div>
        </div>
      </div>`;
  }

  // ------------------------------------------------------------ Sayt yangiliklari
  //
  // News about the site, written by the admin (2026-11-03). The newest is
  // open; every older one is folded into one line and opens on a tap — one at
  // a time — so the card never grows into a long wall of text.

  const NEWS_UZ = {
    title: 'Sayt yangiliklari',
    fresh: 'Yangi',
    older: 'Avvalgi yangiliklar',
    more: n => `Yana ${n} ta yangilik`,
    less: 'Kamroq ko‘rsatish',
    hide: 'Yashirish',
    home: 'Asosiy',
    empty: 'Hozircha yangilik yo‘q.',
    kinds: { news: ['📢', 'Yangilik'], update: ['✨', 'Yangilanish'], event: ['🎉', 'Tadbir'], results: ['🏆', 'Natijalar'] },
    months: ['yanvar', 'fevral', 'mart', 'aprel', 'may', 'iyun', 'iyul', 'avgust', 'sentabr', 'oktabr', 'noyabr', 'dekabr']
  };
  const nw = { open: null, all: false, seenAtLoad: null };
  const newsDate = at => { const d = new Date(at); return `${d.getDate()}-${NEWS_UZ.months[d.getMonth()]}${d.getFullYear() !== new Date().getFullYear() ? ` ${d.getFullYear()}` : ''}`; };
  const newsKind = k => { const [e, l] = NEWS_UZ.kinds[k] || NEWS_UZ.kinds.news; return `<span class="nw-kind is-${esc(k)}">${e} ${l}</span>`; };

  function newsBody(n) {
    return `${n.photo ? `<button class="nw-photo" data-news-zoom="${esc(n.photo)}"><img data-authsrc="${esc(n.photo)}" data-quiet alt="" loading="lazy"></button>` : ''}
      ${n.text ? `<p class="nw-text">${esc(n.text)}</p>` : ''}`;
  }

  /** The news list: the newest open, older ones folded. On Home it carries "Yashirish"; on the news screen it does not. */
  function newsList(list, { home = false } = {}) {
    const [latest, ...older] = list;
    if (nw.seenAtLoad === null) {
      nw.seenAtLoad = store.get('newsSeen') || '';
      store.set('newsSeen', latest.id);
    }
    const isNew = nw.seenAtLoad !== latest.id;
    const shown = nw.all ? older : older.slice(0, 4);
    const row = n => {
      const open = nw.open === n.id;
      return `<div class="nw-old ${open ? 'is-open' : ''}">
        <button class="nw-old-head" data-news-open="${esc(n.id)}" aria-expanded="${open}">
          ${newsKind(n.kind)}<span class="nw-old-title">${esc(n.title)}</span><time>${esc(newsDate(n.at))}</time>
          <span class="nw-chev" aria-hidden="true">${icon('chevron')}</span></button>
        ${open ? `<div class="nw-old-body">${newsBody(n)}</div>` : ''}
      </div>`;
    };
    return `<section class="card nw">
      <div class="nw-head"><h2>📰 ${NEWS_UZ.title}</h2>${isNew && home ? `<span class="nw-new">${NEWS_UZ.fresh}</span>` : ''}
        ${home ? `<button class="nw-hide" data-news-hide="${esc(latest.id)}">${NEWS_UZ.hide} <span aria-hidden="true">✓</span></button>` : ''}</div>
      <article class="nw-latest">
        <div class="nw-meta">${newsKind(latest.kind)}<time>${esc(newsDate(latest.at))}</time>${latest.pinned ? '<span class="nw-pin">📌</span>' : ''}</div>
        <h3>${esc(latest.title)}</h3>
        ${newsBody(latest)}
      </article>
      ${older.length ? `<div class="nw-olders"><p class="nw-older-label">${NEWS_UZ.older}</p>${shown.map(row).join('')}
        ${older.length > 4 ? `<button class="nw-more" data-news-all>${nw.all ? NEWS_UZ.less : NEWS_UZ.more(older.length - 4)}</button>` : ''}</div>` : ''}
    </section>
    ${nw.zoom ? `<div class="so-zoom" data-news-unzoom><img data-authsrc="${esc(nw.zoom)}" data-quiet alt=""></div>` : ''}`;
  }

  /**
   * On Home: the news card — or, once the student has read the newest item
   * and pressed "Yashirish", just one line that opens the news section. A
   * newer item brings the full card back.
   */
  function newsCard() {
    const list = state.news?.visible ? state.news.news || [] : [];
    if (!list.length) return '';
    const latest = list[0];
    if (store.get('newsHidden') === latest.id) {
      return `<button class="nw-bar" data-news-screen>
        <span class="nw-bar-ic">📰</span>
        <span class="nw-bar-text"><b>${NEWS_UZ.title}</b><small>${esc(latest.title)}</small></span>
        <span class="nw-bar-n">${list.length}</span>${icon('chevron')}</button>`;
    }
    return newsList(list, { home: true });
  }

  /** News the student has not opened yet: counted on the message box when news lives there (Testlar C). */
  function newsUnseen() {
    if (!examHubOn() || !state.news?.visible || state.screen === 'news' || state.screen === 'inbox') return 0;
    const list = state.news.news || [];
    if (!list.length) return 0;
    const i = list.findIndex(n => n.id === (store.get('newsSeen') || ''));
    return i === -1 ? list.length : i;
  }

  /** The news section: every item, the newest open. */
  function newsScreen() {
    const list = state.news?.visible ? state.news.news || [] : [];
    return `${examHubOn() ? `<button class="crumb" data-go="inbox">${icon('left')} ${INBOX_UZ.title}</button>` : `<button class="crumb" data-go="dashboard">${icon('left')} ${NEWS_UZ.home}</button>`}
      <div class="page-head"><h1>${NEWS_UZ.title}</h1></div>
      ${list.length ? newsList(list) : `<p class="muted">${NEWS_UZ.empty}</p>`}`;
  }

  root.addEventListener('click', event => {
    const el = event.target.closest('[data-news-open], [data-news-all], [data-news-zoom], [data-news-unzoom], [data-news-hide], [data-news-screen]');
    if (!el || !root.contains(el)) return;
    event.preventDefault();
    if (el.dataset.newsHide) {
      // Read: fold it away — it lives on in the news section, a tap from Home.
      store.set('newsHidden', el.dataset.newsHide);
      nw.open = null;
      const card = el.closest('.nw');
      if (card && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        card.classList.add('is-leaving');
        setTimeout(render, 220);
        return;
      }
    } else if (el.hasAttribute('data-news-screen')) {
      nw.open = null;
      go('news');
      return;
    } else if (el.dataset.newsOpen) nw.open = nw.open === el.dataset.newsOpen ? null : el.dataset.newsOpen;
    else if (el.hasAttribute('data-news-all')) nw.all = !nw.all;
    else if (el.dataset.newsZoom) nw.zoom = el.dataset.newsZoom;
    else nw.zoom = null;
    render();
  });

  // ------------------------------------------------------------ Bildirishnomalar
  //
  // Phone notifications with the red number (2026-11-03). A student turns
  // them on once (Home banner); after that every new Do'stlar message, chat
  // or friend request, Yordam markazi reply and teacher message arrives as a
  // notification under "English Hub" — in the Android app too, which hands
  // notifications to the site — and the app icon shows how many are unread.
  // Reading things here clears those notifications and lowers the number.

  const PUSH_UZ = {
    title: 'Yangi xabarlarni o‘tkazib yubormang 🔔',
    body: 'Do‘stlaringiz yozganda, Yordam markazi javob berganda yoki ustoz xabar yuborganda telefoningizga bildirishnoma keladi — ilova belgisida qizil raqam bilan.',
    on: 'Yoqish',
    later: 'Keyinroq',
    busy: 'Yoqilmoqda…',
    done: 'Bildirishnomalar yoqildi ✓',
    denied: 'Bildirishnomalar telefon sozlamalarida o‘chirilgan. Sozlamalar → Ilovalar → English Hub → Bildirishnomalar orqali yoqing.',
    failed: 'Bildirishnomani yoqib bo‘lmadi',
    dismissed: 'Ruxsat berilmadi. «Yoqish»ni qayta bosing va «Ruxsat berish»ni tanlang.',
    retry: 'Qayta urinish',
    rowTitle: 'Bildirishnomalarni yoqish',
    rowSub: 'Do‘stlar, Yordam markazi va ustoz xabarlari telefoningizga keladi',
    rowOn: 'Bildirishnomalar yoqilgan ✓',
    rowOnSub: 'Yangi xabar kelganda telefoningizga bildirishnoma keladi'
  };

  /** Tell the teacher panel what went wrong on this phone (best effort). */
  function pushReport(stage, error) {
    const browser = (navigator.userAgent.match(/Android [\d.]+|iPhone OS [\d_]+|Chrome\/[\d.]+|Version\/[\d.]+ Mobile|SamsungBrowser\/[\d.]+/g) || []).join(' · ');
    api('/push/problem', { method: 'POST', body: {
      stage, error: error ? `${error.name || 'Error'}: ${error.message || error}` : '',
      permission: 'Notification' in window ? Notification.permission : 'no Notification', agent: pushAgent(), browser
    } }).catch(() => {});
  }

  const pu = { busy: false, note: '', sent: '', retry: false };

  const pushSupported = () => 'serviceWorker' in navigator && 'PushManager' in window && 'Notification' in window;

  const b64ToBytes = s => {
    const pad = '='.repeat((4 - (s.length % 4)) % 4);
    const raw = atob((s + pad).replace(/-/g, '+').replace(/_/g, '/'));
    return Uint8Array.from(raw, c => c.charCodeAt(0));
  };

  const pushAgent = () => (document.referrer.startsWith('android-app://') ? 'Android app'
    : window.matchMedia?.('(display-mode: standalone)').matches ? 'Installed app' : 'Browser');

  /** Subscribe this phone (permission already given) and tell the server. */
  async function pushSubscribe() {
    // The service worker receives the notifications; make sure it is there (10 s at most).
    if (!(await navigator.serviceWorker.getRegistration())) await navigator.serviceWorker.register('/sw.js');
    const reg = await Promise.race([
      navigator.serviceWorker.ready,
      new Promise((_, no) => setTimeout(() => no(new Error('service worker not ready after 10 s')), 10000))
    ]);
    let sub = await reg.pushManager.getSubscription();
    if (!sub) {
      const { key } = await api('/push/key');
      sub = await reg.pushManager.subscribe({ userVisibleOnly: true, applicationServerKey: b64ToBytes(key) });
    }
    const json = sub.toJSON();
    // Once per page load is enough; the server keeps it until the phone drops it.
    if (pu.sent !== json.endpoint + state.user?.id) {
      await api('/push/subscribe', { method: 'POST', body: { subscription: json, agent: pushAgent() } });
      pu.sent = json.endpoint + state.user?.id;
    }
    return true;
  }

  /** On every Home load: phones that already said yes stay signed up. */
  function pushRefresh() {
    if (!isStudentShell()) return;
    if (!pushSupported()) {
      // Report once per phone why the banner never shows here.
      if (!store.get('pushNoSupport')) { store.set('pushNoSupport', '1'); pushReport('this phone/browser has no web push'); }
      return;
    }
    if (Notification.permission !== 'granted') return;
    pushSubscribe().catch(error => { pu.note = `${PUSH_UZ.failed}: ${error?.message || error}`; pu.retry = true; render(); pushReport('sign-up on load failed', error); });
  }

  async function pushEnable() {
    if (pu.busy) return;
    pu.busy = true; pu.note = ''; render();
    pu.retry = false;
    let stage = 'asking permission';
    try {
      const answer = await Notification.requestPermission();
      if (answer === 'granted') {
        stage = 'signing up the phone';
        await pushSubscribe();
        pu.note = PUSH_UZ.done; syncBadge();
      } else if (answer === 'denied') { pu.note = PUSH_UZ.denied; pushReport('permission denied'); }
      else { pu.note = PUSH_UZ.dismissed; pu.retry = true; pushReport('permission prompt closed'); }
    } catch (error) {
      pu.note = `${PUSH_UZ.failed}: ${error?.message || error}`; pu.retry = true;
      pushReport(stage + ' failed', error);
    }
    pu.busy = false;
    render();
    if (pu.note === PUSH_UZ.done) setTimeout(() => { if (pu.note === PUSH_UZ.done) { pu.note = ''; render(); } }, 4000);
  }

  /** Signing out on a shared phone: that phone stops getting this account's notifications. */
  function pushForget(token) {
    if (!pushSupported() || !token) return;
    navigator.serviceWorker.ready
      .then(reg => reg.pushManager.getSubscription())
      .then(sub => sub && fetch('/api/push/unsubscribe', {
        method: 'POST', headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
        body: JSON.stringify({ endpoint: sub.endpoint, agent: pushAgent() })
      }))
      .catch(() => {});
    pu.sent = '';
    try { if (window.matchMedia?.('(display-mode: standalone)').matches) navigator.clearAppBadge?.()?.catch(() => {}); } catch { /* fine */ }
  }

  // On the test profile the Home card is gone (2026-12-18); notifications are turned on from Profil.
  function pushRow(row) {
    if (!examHubOn() || !pushSupported() || !isStudentShell()) return '';
    const perm = Notification.permission;
    const label = pu.busy ? PUSH_UZ.busy : perm === 'granted' ? PUSH_UZ.rowOn : PUSH_UZ.rowTitle;
    const sub = pu.note && pu.note !== PUSH_UZ.done ? pu.note : perm === 'granted' ? PUSH_UZ.rowOnSub : perm === 'denied' ? PUSH_UZ.denied : PUSH_UZ.rowSub;
    return row('data-push="on"', 'bell', label, sub, perm === 'granted' ? 'is-green' : 'is-gold');
  }

  // ------------------------------------------------ Profil → Bildirishnomalar (2026-12-26)
  //
  // Jamshid: "place bildirishnomalar to the profile section it should be on and off switcher with one click they
  // should be able to switch it on and off." One switch for the holiday homework reminders (kept on the account,
  // so it holds on every phone), and the phone's own permission under it.

  const NT_UZ = {
    title: 'Bildirishnomalar',
    hw: 'Uyga vazifa eslatmalari',
    hwOn: 'Bajarilmagan vazifalar haqida telefoningizga eslatma keladi',
    hwOff: 'O‘chirilgan — eslatma kelmaydi',
    hwPhone: 'Eslatma kelishi uchun pastda telefon bildirishnomalarini ham yoqing',
    saved: on => (on ? 'Eslatmalar yoqildi ✓' : 'Eslatmalar o‘chirildi'),
    failed: 'Saqlab bo‘lmadi, qayta urinib ko‘ring'
  };
  const nt = { user: null, homework: null, loading: false, busy: false, note: '' };

  function notifyLoad() {
    if (state.user?.role !== 'student' || nt.loading) return;
    if (nt.user === state.user.id && nt.homework !== null) return;
    nt.loading = true; nt.user = state.user.id;
    api('/user/notifications').then(d => { nt.homework = d.homework !== false; }).catch(() => { nt.homework = true; })
      .finally(() => { nt.loading = false; if (state.screen === 'profile') render(); });
  }

  async function notifyToggle() {
    if (nt.busy || nt.homework === null) return;
    const on = !nt.homework;
    nt.busy = true; nt.homework = on; nt.note = ''; render();
    try {
      const d = await api('/user/notifications', { method: 'PUT', body: { homework: on } });
      nt.homework = d.homework !== false;
      nt.note = NT_UZ.saved(nt.homework);
    } catch { nt.homework = !on; nt.note = NT_UZ.failed; }
    nt.busy = false;
    render();
    // Turned on, but this phone has not said yes to notifications yet: ask now, in the same tap.
    if (nt.homework && pushSupported() && Notification.permission === 'default') pushEnable();
    setTimeout(() => { if (nt.note) { nt.note = ''; if (state.screen === 'profile') render(); } }, 3000);
  }

  function notifyCard(row) {
    if (state.user?.role !== 'student') return pushRow(row) ? `<section class="card menu-card">${pushRow(row)}</section>` : '';
    notifyLoad();
    const on = nt.homework !== false;
    const phoneOff = pushSupported() && Notification.permission !== 'granted';
    const sub = nt.note || (!on ? NT_UZ.hwOff : phoneOff ? NT_UZ.hwPhone : NT_UZ.hwOn);
    return `<section class="card menu-card nt-card">
      <h2 class="nt-title">${icon('bell')} ${NT_UZ.title}</h2>
      <div class="menu-row nt-row">
        <span class="menu-text"><strong>${NT_UZ.hw}</strong><span class="muted" aria-live="polite">${esc(sub)}</span></span>
        <button type="button" class="nt-switch ${on ? 'is-on' : ''}" role="switch" aria-checked="${on}" aria-label="${NT_UZ.hw}" data-nt-hw ${nt.homework === null || nt.busy ? 'disabled' : ''}><span></span></button>
      </div>
      ${pushRow(row)}
    </section>`;
  }

  root.addEventListener('click', event => {
    const el = event.target.closest('[data-nt-hw]');
    if (!el || !root.contains(el)) return;
    event.preventDefault();
    notifyToggle();
  });

  function pushBanner() {
    if (!pushSupported() || !isStudentShell()) return '';
    if (pu.note) return `<div class="card pn-banner is-note" role="status">${esc(pu.note)}${pu.retry ? ` <button class="btn btn-sm" style="margin-top:8px" data-push="on">${PUSH_UZ.retry}</button>` : ''}</div>`;
    if (Notification.permission !== 'default') return '';
    if (Number(store.get('pushLater') || 0) > Date.now()) return '';
    return `<section class="card pn-banner">
      <span class="pn-bell" aria-hidden="true">🔔<i>3</i></span>
      <div class="pn-text"><b>${PUSH_UZ.title}</b><p>${PUSH_UZ.body}</p>
        <div class="pn-acts"><button class="btn btn-sm" data-push="on" ${pu.busy ? 'disabled' : ''}>${pu.busy ? PUSH_UZ.busy : PUSH_UZ.on}</button>
        <button class="btn btn-ghost btn-sm" data-push="later">${PUSH_UZ.later}</button></div></div>
    </section>`;
  }

  root.addEventListener('click', event => {
    const el = event.target.closest('[data-push]');
    if (!el || !root.contains(el)) return;
    event.preventDefault();
    if (el.dataset.push === 'on') return pushEnable();
    store.set('pushLater', String(Date.now() + 7 * 864e5));   // ask again in a week
    render();
  });

  /**
   * The red number on the app icon = everything unread here. Also tells the
   * service worker which notifications are now read, so they leave the
   * phone's notification list.
   */
  let lastBadge = -1;
  function syncBadge({ from = '' } = {}) {
    if (!isStudentShell()) return;
    const inbox = Math.max(0, (state.unread || 0) - (state.supportUnread || 0));
    const support = state.supportUnread || 0;
    const chats = (so.unread.messages || 0) + (so.unread.requests || 0);
    const friends = so.unread.friendRequests || 0;
    const total = inbox + support + chats + friends;
    // Only an installed app has an icon to badge (a browser tab has none).
    const installed = window.matchMedia?.('(display-mode: standalone)').matches || navigator.standalone === true;
    if (installed && navigator.setAppBadge) {
      try {
        if (total > 0) navigator.setAppBadge(total).catch(() => {});
        else navigator.clearAppBadge().catch(() => {});
      } catch { /* not supported here */ }
    }
    const kinds = [!inbox && 'inbox', !support && 'support', !chats && 'dm', !friends && 'friend'].filter(Boolean);
    if (total === lastBadge && !from) return;
    lastBadge = total;
    navigator.serviceWorker?.controller?.postMessage({ type: 'read', kinds, from, badge: total });
  }

  /** ?open=… — where a tapped notification leads. */
  function openFromLink(params) {
    const where = params.get('open');
    if (!where) return false;
    try { history.replaceState(null, '', window.location.pathname); } catch { /* fine */ }
    if (where === 'dm' && params.get('id')) openDm(params.get('id'));
    else if (where === 'friends') openSocial('people');
    else if (where === 'chats') openSocial('chats');
    else if (where === 'support') openSupport();
    else if (where === 'inbox') openInbox(params.get('id') || null);
    else if (where === 'materials') openMaterials();
    else if (where === 'holiday') openHoliday();
    else return false;
    return true;
  }

  if ('serviceWorker' in navigator) {
    navigator.serviceWorker.addEventListener('message', event => {
      const msg = event.data || {};
      if (!state.user || !isStudentShell()) return;
      if (msg.type === 'push') {
        // The site is open: the badges here update instead of a pop-up.
        loadUnread();
        if (state.screen === 'support' && msg.data?.kind === 'support') loadSupport();
      } else if (msg.type === 'open' && msg.url) {
        try { openFromLink(new URL(msg.url).searchParams); } catch { /* ignore */ }
      }
    });
  }

  // ------------------------------------------------------------ Narxlar va Premium
  //
  // On Home (2026-11-03): speaking and writing prices, Premium (15,000 so'm,
  // 30 days) and what it gives, and how to pay — card number with a copy
  // button, then the receipt to the Yordam markazi (the envelope by the
  // profile picture) saying what it was for.

  const PRICE_UZ = {
    title: "Karta orqali to'lash",
    titleSub: "Click ishlamasa: kartaga o'tkazing va chekni yuboring",
    speaking: 'Speaking mock',
    writing: 'Writing mock',
    each: n => `${n.toLocaleString('uz-UZ')} so'm / dona`,
    som: n => `${n.toLocaleString('uz-UZ')} so'm`,
    mocks: n => `${n} ta`,
    premium: 'Premium',
    premiumPrice: (p, d) => `${p.toLocaleString('uz-UZ')} so'm · ${d} kun`,
    premiumFrom: 'Berilgan kundan boshlab 30 kun amal qiladi.',
    yourPremium: d => `Premium ${d} gacha faol 👑`,
    howTitle: 'Qanday to‘lanadi',
    step1: 'Kerakli summani quyidagi kartaga o‘tkazing:',
    step2: 'To‘lov chekining rasmini <b>Yordam markazi</b>ga yuboring — profil rasmingiz yonidagi ✉️ belgisi orqali.',
    step3: 'Xabarda <b>nima uchun to‘laganingizni</b> yozing: masalan «5 ta speaking mock», «10 ta writing mock» yoki «Premium».',
    step4: 'To‘lov tekshirilgach, mocklar yoki Premium hisobingizga qo‘shiladi va sizga xabar keladi.',
    copy: 'Nusxa olish',
    copied: 'Nusxa olindi ✓',
    sendReceipt: '💳 To‘lov chekini yuborish',
    show: 'Narxlarni ko‘rish',
    hide: 'Yig‘ish'
  };

  const pc = { open: null };

  function priceCard() {
    if (PLAY_APP) return '';
    const d = state.prices;
    if (!d || !isStudentShell()) return '';
    const speaking = d.packages || [];
    const writing = d.writing || [];
    const prem = d.premium || { price: 15000, days: 30 };
    const card = state.access?.card || {};
    const isPrem = Boolean(pr.state?.active);
    // Premium students see the card folded; everyone else sees it open (until they fold it).
    const open = pc.open ?? false;
    const table = (title, list, tone) => `<div class="pc-table is-${tone}">
        <h4>${title}</h4>
        ${list.map(p => `<div class="pc-row"><span>${PRICE_UZ.mocks(p.mocks)}${p.badge ? ` <i class="pc-badge">${esc(p.badge)}</i>` : ''}</span>
          <b>${PRICE_UZ.som(p.price)}</b>${p.mocks > 1 ? `<small>${PRICE_UZ.each(Math.round(p.price / p.mocks))}</small>` : '<small></small>'}</div>`).join('')}
      </div>`;
    const until = pr.state?.until ? (d => `${String(d.getDate()).padStart(2, '0')}.${String(d.getMonth() + 1).padStart(2, '0')}.${d.getFullYear()}`)(new Date(pr.state.until)) : '';
    const head = `<button class="pc-head" data-pc-toggle aria-expanded="${open}">
        <span class="pc-head-ic">💳</span><span class="pc-head-t"><b>${PRICE_UZ.title}</b>
        <small>${PRICE_UZ.titleSub}</small></span>
        <span class="pc-chev">${icon('chevron')}</span></button>`;
    if (!open) return `<section class="card pc is-folded">${head}</section>`;
    return `<section class="card pc">
      ${head}
      <div class="pc-grid">${table(PRICE_UZ.speaking, speaking, 'speaking')}${table(PRICE_UZ.writing, writing, 'writing')}</div>
      <div class="pc-premium">
        <div class="pc-premium-top"><span class="pc-crown">👑</span><div><b>${PRICE_UZ.premium}</b><span>${PRICE_UZ.premiumPrice(prem.price, prem.days)}</span></div></div>
        <ul>${PR_UZ.perks.map(t => `<li>${esc(t)}</li>`).join('')}</ul>
        <p class="pc-note">${isPrem && until ? PRICE_UZ.yourPremium(until) : PRICE_UZ.premiumFrom}</p>
      </div>
      <div class="pc-how">
        <h4>${PRICE_UZ.howTitle}</h4>
        <ol>
          <li>${PRICE_UZ.step1}
            ${card.number ? `<div class="pc-cardnum"><div><b>${esc(card.number.replace(/\D/g, '').replace(/(\d{4})(?=\d)/g, '$1 '))}</b>${card.holder ? `<small>${esc(card.holder)}</small>` : ''}</div>
              <button class="btn btn-sm" data-copy-card="${esc(card.number.replace(/\D/g, ''))}">${state.cardCopied ? PRICE_UZ.copied : PRICE_UZ.copy}</button></div>` : ''}</li>
          <li>${PRICE_UZ.step2}</li>
          <li>${PRICE_UZ.step3}</li>
          <li>${PRICE_UZ.step4}</li>
        </ol>
        <button class="btn btn-gold btn-block" data-pc-receipt>${PRICE_UZ.sendReceipt}</button>
      </div>
    </section>`;
  }

  root.addEventListener('click', event => {
    const el = event.target.closest('[data-pc-toggle], [data-pc-receipt]');
    if (!el || !root.contains(el)) return;
    event.preventDefault();
    if (el.hasAttribute('data-pc-toggle')) {
      pc.open = !(pc.open ?? false);
      return render();
    }
    // Straight to the support chat with "To'lov cheki" chosen.
    sp.kind = 'payment';
    openSupport();
  });

  /**
   * "Paket sotib olish" on Home (2026-11-12): the one way in to buying, with
   * the three kinds and their starting prices; a tap on a kind opens the shop
   * on it.
   */
  function shopEntry() {
    if (PLAY_APP || !isStudentShell() || state.access?.blocked) return '';
    const d = state.prices || {};
    const per = list => (list || []).length ? Math.min(...list.map(p => Math.round(p.price / p.mocks))) : 0;
    const prem = d.premium || { price: 15000 };
    const pill = (key, iconHtml, name, price) => `<span class="shop-pill is-${key}" data-shop="${key}" role="button" tabindex="0">
        ${iconHtml}<b>${name}</b><small>${price}</small></span>`;
    return `<section class="card shop-entry" data-go="topup" role="button" tabindex="0">
        <div class="shop-entry-top">
          <span class="shop-entry-ic">${icon('bag')}</span>
          <span class="shop-entry-t"><b>${SHOP_UZ.title}</b><small>Speaking · Writing · Premium — Click orqali</small></span>
          ${icon('chevron')}
        </div>
        <div class="shop-pills">
          ${pill('speaking', icon('mic'), 'Speaking', SHOP_UZ.from(per(d.packages) || 3500))}
          ${pill('writing', icon('pen'), 'Writing', SHOP_UZ.from(per(d.writing) || 1500))}
          ${pill('premium', CROWN, 'Premium', SHOP_UZ.som(prem.price))}
        </div>
      </section>`;
  }

  /** The three latest attempts, as rows — pending ones say they are being marked. */
  function homeRecent() {
    const max = state.stats?.maxScore || MAX_SCORE;
    const speaking = (state.history || [])
      .filter(h => ['completed', 'evaluating', 'submitted'].includes(h.status))
      .map(h => ({ ...h, kind: 'speaking', when: h.completedAt || h.startedAt }));
    const writing = (state.writingHistory || [])
      .filter(h => h.status !== 'in_progress' && h.status !== 'failed')
      .map(h => ({ ...h, kind: 'writing', when: h.date }));
    const recent = [...speaking, ...writing]
      .sort((a, b) => new Date(b.when || 0) - new Date(a.when || 0))
      .slice(0, 3);
    if (!recent.length) return '';
    const pending = `<span class="hx-pending"><span class="pulse"></span> Tekshirilmoqda…</span>`;
    const scoreOf = (score, levelName, kind) => `<span class="hx-row-score">${typeof score === 'number' ? `<b>${score}</b>` : ''}<span class="hx-lvl is-${kind}">${esc(levelName || '—')}</span></span>`;
    const row = h => {
      const kind = h.kind;
      const iconName = kind === 'writing' ? 'pen' : 'mic';
      if (kind === 'writing') {
        if (h.status === 'evaluating') return `<li><div class="hx-row"><span class="hx-row-ic">${icon(iconName)}</span><span class="hx-row-main"><b>${esc(h.title)}</b><small>${esc(fmtDate(h.date))}</small></span>${pending}</div></li>`;
        return `<li><button class="hx-row" data-home-wr="${esc(h.id)}"><span class="hx-row-ic">${icon(iconName)}</span>
          <span class="hx-row-main"><b>${esc(h.title)}</b><small>${esc(fmtDate(h.date))}${h.complete ? '' : ' · qism'}</small></span>
          ${scoreOf(h.complete ? h.score : null, h.level, 'writing')}</button></li>`;
      }
      if (h.status !== 'completed') return `<li><div class="hx-row"><span class="hx-row-ic">${icon(iconName)}</span><span class="hx-row-main"><b>${esc(h.examTitle)}</b><small>${esc(fmtDate(h.startedAt))}</small></span>${pending}</div></li>`;
      return `<li><button class="hx-row" data-result="${esc(h.id)}"><span class="hx-row-ic">${icon(iconName)}</span>
        <span class="hx-row-main"><b>${esc(h.examTitle)}</b><small>${esc(fmtDate(h.completedAt))}${h.mode === 'practice' ? ' · qism' : ''}</small></span>
        ${scoreOf(h.overallScore, h.overallLevel, 'speaking')}</button></li>`;
    };
    void max;
    return `<section class="card hx-recent">
      <div class="hx-card-h"><h2>${HOME_UZ.recent}</h2><button data-go="results">${HOME_UZ.all}</button></div>
      <ul>${recent.map(row).join('')}</ul>
    </section>`;
  }

  // ----------------------------------------------------------- tests hub

  /** Speaking and Writing tests, one switch apart, under the Testlar tab. */
  function openTests(tab = 'speaking') {
    if (examHubOn() && tab !== 'materials') return openExamHub(tab);
    state.testsTab = tab;
    if (tab === 'writing') return loadWritingHome();
    if (tab === 'materials') return openMaterials();
    go('mocks', { folder: 'speaking', mockSearch: '', mockStatus: 'all', mockSort: 'recommended' });
  }

  function testsHeader(active) {
    // With the new hub (design C) the hub is the switch: these pages get a way back to it instead.
    if (examHubOn()) {
      const sec = active === 'materials' ? null : active;
      return `<button class="crumb" data-xh-sec="${sec || ''}">${icon('left')} ${sec ? XH_UZ.names[sec] : XH_UZ.back}</button>
        <div class="page-head"><h1>${active === 'materials' ? XH_UZ.materials : esc(XH_UZ.names[active] || 'Testlar')}</h1></div>`;
    }
    const btn = (id, label) =>
      `<button class="seg-btn ${active === id ? 'is-current' : ''}" data-tests="${id}" aria-pressed="${active === id}">${label}</button>`;
    return `<div class="page-head">
        <h1>Testlar</h1>
      </div>
      <div class="seg" role="group" aria-label="Bo'lim">${btn('speaking', 'Speaking')}${btn('writing', 'Writing')}${btn('materials', 'Materiallar')}</div>`;
  }

  // ----------------------------------------------------- exam hub (design C, 2026-12-18)
  //
  // Jamshid chose design C: one clear next step on top (Tavsiya), four round
  // doors under it (Speaking, Writing, Reading, Lug'at) and this week's goal.
  // Each door opens a short page: the score ring, one main button, chips for
  // the other practice, and the latest results. Open to everyone since 2026-12-23
  // (Jamshid: "new changed interface should be for everyone for all the users"), with everything
  // else examHubOn() turns on: the seven-tab menu, Ko'ngilochar, the Kurs week pages, the language menu.

  const EXAM_HUB_ALL = true;
  const examHubOn = () => EXAM_HUB_ALL || Boolean(tl.data?.levels?.length);
  const XH_GOAL = 5;
  const XH_SECS = ['speaking', 'writing', 'reading', 'vocab'];

  const XH_UZ = {
    title: 'Testlar',
    sub: 'Bugun uchun bitta aniq qadam',
    tip: 'Tavsiya',
    back: 'Testlar',
    week: 'Haftalik maqsad',
    weekLine: (n, goal) => `Bu hafta ${n} / ${goal} ta test`,
    weekDone: 'Bu haftalik maqsad bajarildi.',
    names: { speaking: 'Speaking', writing: 'Writing', reading: 'Reading', vocab: 'Lug‘at' },
    notYet: 'Hali topshirilmagan',
    soon: 'Tez kunda',
    history: 'Tarix',
    noHistory: 'Hali natija yo‘q. Birinchi testdan keyin shu yerda chiqadi.',
    materials: 'Materiallar',
    materialsSub: 'Ustozning PDF, audio va havolalari',
    toNext: (pts, lvl) => `${lvl} gacha ${pts} ball qoldi`,
    top: 'Eng yuqori daraja',
    countMocks: n => `${n} ta mock topshirilgan`,
    countWriting: n => `${n} ta writing topshirilgan`,
    allMocks: 'Barcha mocklar',
    randomMock: '🎲 Tasodifiy speaking mock',
    speakStart: 'Speaking mockni boshlash',
    speakAgain: 'Yangi mock topshirish',
    wrStart: 'Writing mockni boshlash',
    wrResume: 'Writing mockni davom ettirish',
    wrCheck: 'Tayyor ishni tekshirish',
    wrAll: 'Writing bo‘limi',
    rdNext: n => `${n}-matnni o‘qish`,
    rdAll: 'Matnlar',
    rdDone: 'Barcha matnlar o‘tildi',
    rdCount: (a, b) => `${b} ta matndan ${a} tasi o‘tildi`,
    rdAvg: p => `O‘rtacha natija: ${p}%`,
    lrOf: n => `/ ${n} matn`,
    lrHow: 'O‘z darajangizdagi matnni tanlang va 10 ta savolga javob bering.',
    lrPick: 'Matn tanlash',
    rdSoon: 'Reading mashqlari hozircha o‘quv rejasi ichida. Rejangiz ochilganda matnlar shu yerda chiqadi.',
    vcNext: n => `Unit ${n} ni topshirish`,
    vcLearn: 'Xatolarimni o‘rganish',
    vcCount: (a, b) => `${b} ta unitdan ${a} tasi o‘tildi`,
    vcBook: t => `Kitob: ${t}`,
    vcTest: 'Vocabulary test',
    vcGames: 'So‘z o‘yinlari',
    vcMist: 'Xatolarim',
    vcAll: 'Barcha unitlar',
    vcDone: 'Bu kitob tugadi',
    vcOpen: 'So‘z o‘yinlari va Vocabulary test bilan mashq qiling.',
    tipVocab: (n, book) => ({ title: `Lug‘at: Unit ${n}`, why: `${book} kitobidan keyingi unit sizni kutyapti.` }),
    tipLearn: book => ({ title: 'Lug‘at: Xatolarim', why: `${book}: xato so‘zlarni o‘rganib, unitni qayta topshiring.` }),
    tipSpeakFirst: { title: 'Birinchi speaking mock', why: 'Darajangizni bilish uchun to‘liq mockdan boshlang.' },
    tipWriteFirst: { title: 'Birinchi writing mock', why: 'Speaking natijangiz bor. Endi writing darajangizni bilib oling.' },
    tipWriteWeak: { title: 'Writing mock', why: 'Writing natijangiz speakingdan pastroq. Shunga e’tibor bering.' },
    tipRead: n => ({ title: `Reading: ${n}-matn`, why: 'Keyingi matn ochiq. 10 ta savolga javob bering.' }),
    tipSpeak: { title: 'Speaking mock', why: 'Eng yaxshi natijangizni oshirish uchun yangi mock topshiring.' },
    go: 'Boshlash',
    tipGo: 'Mashqni boshlash',
    weekLeft: n => `Yana ${n} ta mashq qilsangiz, hafta yopiladi.`,
    lastOne: (score, day) => `Oxirgi natija: ${score}${day ? ` · ${day}` : ''}`,
    speakParts: 'Qism bo‘yicha mashq',
    wrParts: 'Qism yoki tekshiruv',
    avg: 'o‘rtacha',
    rdRead: n => `${n} ta matn o‘qilgan`,
    rdWeek: t => `Bu hafta: ${t}`,
    rdMock: 'Reading mock tez kunda',
    rdSecs: 'Bo‘limlar',
    vcUnits: n => `/ ${n} unit`,
    vcPass: p => `O‘tish uchun ${p}%`,
    vcAllOpen: 'Barcha unitlar ochiq',
    vcWaiting: n => `${n} ta so‘z takrorlashni kutmoqda`,
    vcOther: 'Boshqa mashqlar',
    vcBooks: 'Kitoblarim'
  };

  const xhColor = key => ({ speaking: '#f5c451', writing: '#8b8ff8', reading: '#c4a7ff', vocab: '#5eead4' }[key] || '#f5c451');
  const xhInk = key => ({ speaking: '#1a1300', writing: '#0a0d22', reading: '#140a2a', vocab: '#032a25' }[key] || '#1a1300');

  /**
   * Design C is drawn in the night colours (Midnight Gold), so the hub shows
   * them whatever the switch says; leaving the hub puts the student's own
   * theme back. The choice saved on the phone is never touched.
   */
  function xhTheme() {
    const html = document.documentElement;
    // Design C's night colours: the exam hub, and the Kurs space's own pages on the test profile (2026-12-18).
    const on = state.screen === 'exam-hub' || (examHubOn() && inKurs() && KURS_SCREENS.includes(state.screen));
    if (on && !html.dataset.xhKeep) {
      html.dataset.xhKeep = currentTheme();
      applyTheme('night', false);
    } else if (!on && html.dataset.xhKeep) {
      const keep = html.dataset.xhKeep;
      delete html.dataset.xhKeep;
      applyTheme(keep, false);
    }
  }

  async function openExamHub(sec = null) {
    const want = XH_SECS.includes(sec) ? sec : null;
    state.testsTab = 'speaking';
    go('exam-hub', { xhSec: want });
    const jobs = [
      state.exams?.length ? null : api('/exam').then(exams => { state.exams = exams; }),
      api('/exam/results').then(history => { state.history = history; }),
      api('/writing/attempts').then(list => { state.writingHistory = list; }),
      api('/plan/me').then(d => { state.plan = d; }),
      loadLr(),
      loadCb(),
      state.writingTests ? null : api('/writing/tests').then(list => { state.writingTests = list; }),
      state.stats ? null : api('/user/profile').then(p => {
        if (p?.stats) state.stats = p.stats;
        if (p?.access) state.access = p.access;
      })
    ].map(p => (p ? p.catch(() => {}) : null));
    await Promise.all(jobs);
    if (state.screen === 'exam-hub') render();
  }

  /** Everything the hub shows, worked out once from what the site already loaded. */
  function xhData() {
    const max = state.stats?.maxScore || MAX_SCORE;
    const best = typeof state.stats?.bestScore === 'number' ? state.stats.bestScore : null;
    const speakDone = (state.history || []).filter(h => h.status === 'completed' && typeof h.overallScore === 'number');
    const speakMocks = speakDone.filter(h => h.mode !== 'practice');
    const wrDone = (state.writingHistory || []).filter(h => h.complete && typeof h.score === 'number');
    const wrBest = wrDone.reduce((top, h) => (!top || h.score > top.score ? h : top), null);

    const attempts = attemptsByExam();
    const byNumber = (a, b) => a.title.localeCompare(b.title, undefined, { numeric: true, sensitivity: 'base' });
    const mocks = (state.exams || []).filter(e => (e.module || 'speaking') === 'speaking').sort(byNumber);
    const rank = e => ({ not_started: 0, in_progress: 1, completed: 2 }[mockStatus(e, attempts)]);
    const nextMock = [...mocks].sort((a, b) => rank(a) - rank(b) || byNumber(a, b))[0] || null;
    const nextMockDone = nextMock ? mockStatus(nextMock, attempts) === 'completed' : false;
    // Writing is dealt at random from the bank (2026-12-20); an open mock is resumed.
    const wrList = state.writingTests || [];
    const wrOpen = wrList.find(t => t.inProgress) || null;
    const wrTest = wrList.length
      ? { id: wrOpen ? wrOpen.id : 'random', title: wrOpen ? wrOpen.title : 'Writing Mock', inProgress: wrOpen ? wrOpen.inProgress : null }
      : null;

    const p = state.plan?.pilot ? state.plan : null;
    const stories = p?.reading?.stories || [];
    const rdPassed = stories.filter(s => s.passed).length;
    const rdScores = stories.map(s => s.best).filter(v => typeof v === 'number');
    const rdAvg = rdScores.length ? Math.round(rdScores.reduce((a, b) => a + b, 0) / rdScores.length) : null;
    const rdNext = stories.find(s => s.state !== 'locked' && !s.passed) || null;

    const book = p?.vocab?.books?.[p.vocab.current] || null;
    const units = book?.units || [];
    const vcPassed = units.filter(u => u.passed).length;
    const vcNext = units.find(u => u.state === 'open' || u.state === 'retake') || null;
    const vcLearn = units.find(u => u.state === 'learn') || null;

    // This week: tests finished since Monday (speaking mocks and parts, writing mocks).
    const now = new Date();
    const monday = new Date(now.getFullYear(), now.getMonth(), now.getDate() - ((now.getDay() + 6) % 7));
    const since = d => d && new Date(d) >= monday;
    const week = speakDone.filter(h => since(h.completedAt)).length + wrDone.filter(h => since(h.date)).length;

    return { max, best, speakDone, speakMocks, wrDone, wrBest, nextMock, nextMockDone, wrTest, plan: p, speakList: mocks,
      stories, rdPassed, rdAvg, rdNext, book, units, vcPassed, vcNext, vcLearn, week };
  }

  /** The one next step: homework first, then whatever skill has no result or is weaker. */
  function xhTip(d) {
    if (d.vcNext && d.book) return { sec: 'vocab', ...XH_UZ.tipVocab(d.vcNext.n, d.book.title), attrs: `data-plan-unit="${esc(d.book.key)}|${d.vcNext.n}"` };
    if (d.vcLearn && d.book) return { sec: 'vocab', ...XH_UZ.tipLearn(d.book.title), attrs: `data-plan-mist="${esc(d.book.key)}"` };
    if (d.best === null && d.nextMock) return { sec: 'speaking', ...XH_UZ.tipSpeakFirst, attrs: `data-start="${esc(d.nextMock.id)}" data-mode="mock"` };
    if (d.wrTest && (!d.wrBest || (d.best !== null && d.wrBest.score < d.best))) {
      return { sec: 'writing', ...(d.wrBest ? XH_UZ.tipWriteWeak : XH_UZ.tipWriteFirst), attrs: `data-xh-wr-start="${esc(d.wrTest.id)}"` };
    }
    if (d.rdNext) return { sec: 'reading', ...XH_UZ.tipRead(d.rdNext.n), attrs: `data-plan-story="${d.rdNext.n}"` };
    if (d.nextMock) return { sec: 'speaking', ...XH_UZ.tipSpeak, attrs: `data-start="${esc(d.nextMock.id)}" data-mode="mock"` };
    return null;
  }

  // The design C mockup, drawn as it is: its own icons, colours and sizes.
  const XH_ICON = {
    speaking: '<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/></svg>',
    writing: '<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 20l4-1L19 8l-3-3L5 16z"/><path d="M14 7l3 3"/></svg>',
    reading: '<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2 5h6a4 4 0 0 1 4 4v11a3 3 0 0 0-3-3H2z"/><path d="M22 5h-6a4 4 0 0 0-4 4v11a3 3 0 0 1 3-3h7z"/></svg>',
    vocab: '<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="5" width="13" height="16" rx="2"/><path d="M8 2h11a2 2 0 0 1 2 2v13"/><path d="M7 15l2.5-6 2.5 6M8 13h3"/></svg>',
    tip: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5L18 18M18 6l-2.5 2.5M8.5 15.5L6 18"/></svg>',
    back: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 18l-6-6 6-6"/></svg>'
  };
  const xhDay = at => { const d = new Date(at); return Number.isNaN(d.getTime()) ? '' : `${d.getDate()}-${UZ_MONTHS_LOWER[d.getMonth()]}`; };

  /** The mockup's 112 px ring: track, coloured arc, the number and a small line under it. */
  function xhRing(pct, big, small) {
    const c = 2 * Math.PI * 44;
    const has = typeof pct === 'number';
    const off = c * (1 - (has ? Math.max(0, Math.min(100, pct)) / 100 : 0));
    return `<span class="xh-ring"><svg width="112" height="112" viewBox="0 0 100 100" aria-hidden="true">
      <circle cx="50" cy="50" r="44" fill="none" stroke="rgba(255,255,255,.09)" stroke-width="7"/>
      ${has ? `<circle cx="50" cy="50" r="44" fill="none" stroke="var(--xh)" stroke-width="7" stroke-linecap="round" stroke-dasharray="${c.toFixed(1)}" stroke-dashoffset="${off.toFixed(1)}" transform="rotate(-90 50 50)"/>` : ''}
    </svg><span class="xh-ring-in"><b>${big}</b>${small ? `<small>${small}</small>` : ''}</span></span>`;
  }

  function examHubScreen() {
    if (!state.exams?.length && !state.plan && !state.stats) {
      return `<div class="center-note"><span class="spinner"></span></div>`;
    }
    const d = xhData();
    if (state.xhSec) return xhSection(d, state.xhSec);

    const tip = xhTip(d);
    const tipCard = tip ? `<section class="xh-tip">
        <small>${XH_ICON.tip} ${XH_UZ.tip}</small>
        <b>${esc(tip.title)}</b>
        <p>${esc(tip.why)}</p>
        <button type="button" ${tip.attrs}>${XH_UZ.tipGo}</button>
      </section>` : '';

    const door = (sec, score) => `<button type="button" class="xh-door" data-xh-sec="${sec}" style="--xh:${xhColor(sec)}">
        <span class="xh-door-ic">${XH_ICON[sec]}</span>
        <b>${esc(XH_UZ.names[sec])}</b><small>${esc(score)}</small>
      </button>`;
    const doors = `<div class="xh-doors">
      ${door('speaking', d.best === null ? '—' : `${d.best}/${d.max}`)}
      ${door('writing', d.wrBest ? `${d.wrBest.score}/${d.max}` : '—')}
      ${door('reading', d.rdAvg === null ? '—' : `${d.rdAvg}%`)}
      ${door('vocab', d.units.length ? `${d.vcPassed}/${d.units.length}` : '—')}
    </div>`;

    const left = Math.max(0, XH_GOAL - d.week);
    const weekCard = `<section class="xh-card xh-week">
      <div class="xh-week-h"><b>${XH_UZ.week}</b><small>${Math.min(d.week, XH_GOAL)} / ${XH_GOAL} mashq</small></div>
      <span class="xh-week-bar"><span style="width:${Math.round((Math.min(d.week, XH_GOAL) / XH_GOAL) * 100)}%"></span></span>
      <small>${left ? esc(XH_UZ.weekLeft(left)) : XH_UZ.weekDone}</small>
    </section>`;

    return `<div class="xh">
      <div class="xh-head"><h1>${XH_UZ.title}</h1><p>${XH_UZ.sub}</p></div>
      ${tipCard}${doors}${weekCard}
      <button type="button" class="xh-mat" data-xh-mat="1">${XH_UZ.materials}</button>
    </div>`;
  }

  /** One door's page, as in the mockup: ring card, one coloured button, chips, Tarix. */
  function xhSection(d, sec) {
    // With the seven-tab bar each section is a place of its own, so no way back to the hub.
    const back = activeTabs() === TABS_XH ? '' : `<button type="button" class="xh-back" data-xh-sec="" aria-label="Testlar sahifasiga qaytish">${XH_ICON.back}${XH_UZ.back}</button>`;
    const head = `${back}
      <h1 class="xh-h1">${esc(XH_UZ.names[sec])}</h1>`;
    const stat = (pct, big, small, lines) => `<section class="xh-stat">
        ${xhRing(pct, big, small)}
        <div>${lines.filter(Boolean).map((l, i) => `<small>${i ? l : `<b>${l}</b>`}</small>`).join('')}</div>
      </section>`;
    const cta = (attrs, label) => `<button type="button" class="xh-cta" ${attrs}>${esc(label)}</button>`;
    const label = text => `<h2 class="xh-label">${esc(text)}</h2>`;
    const chips = list => `<div class="xh-chips">${list.map(c => `<button type="button" class="xh-chip" ${c.attrs}>${esc(c.text)}</button>`).join('')}</div>`;
    const hist = rows => `${label(XH_UZ.history)}<section class="xh-card xh-list">
        ${rows.length ? rows.join('') : `<p class="xh-empty">${XH_UZ.noHistory}</p>`}</section>`;
    const row = (attrs, title, sub, right) => `<button type="button" class="xh-row" ${attrs}><span><b>${esc(title)}</b><small>${esc(sub)}</small></span><span class="xh-row-r">${esc(right)}</span></button>`;
    const byDate = key => (a, b) => new Date(b[key] || 0) - new Date(a[key] || 0);
    // The seven-tab menu has no Testlar page, where Materiallar used to be: each section leads there (2026-12-23).
    const mat = activeTabs() === TABS_XH ? `<button type="button" class="xh-mat" data-xh-mat="1">${XH_UZ.materials}</button>` : '';
    const wrap = body => `<div class="xh" style="--xh:${xhColor(sec)};--xh-ink:${xhInk(sec)}">${head}${body}${mat}</div>`;

    if (sec === 'speaking') {
      const pos = d.best === null ? null : cefrPosition(d.best);
      const last = d.speakDone.slice().sort(byDate('completedAt'))[0];
      const rows = d.speakDone.slice().sort(byDate('completedAt')).slice(0, 5)
        .map(h => row(`data-result="${esc(h.id)}"`, h.examTitle || 'Speaking',
          `${xhDay(h.completedAt)}${h.mode === 'practice' ? ` · ${attemptLabel(h.mode, h.part)}` : ''}`,
          `${h.overallScore}${h.overallLevel ? ` · ${h.overallLevel}` : ''}`));
      return wrap(`
        ${stat(d.best === null ? null : (d.best / d.max) * 100, d.best === null ? '—' : d.best, d.best === null ? `/ ${d.max}` : `/ ${d.max}${pos?.current?.level ? ` · ${esc(pos.current.level)}` : ''}`, [
          pos ? esc(pos.next ? XH_UZ.toNext(pos.pointsToNext, pos.next.level) : XH_UZ.top) : XH_UZ.notYet,
          last ? esc(XH_UZ.lastOne(last.overallScore, xhDay(last.completedAt))) : '',
          esc(XH_UZ.countMocks(d.speakMocks.length))
        ])}
        ${d.speakList.length ? cta('data-xh-random="1"', XH_UZ.randomMock) : `<p class="xh-empty">${TESTS_UZ.none}</p>`}
        ${label(XH_UZ.speakParts)}
        ${chips([...SPEAKING_PART_KEYS.map(p => ({ attrs: `data-parts="${p}"`, text: `Part ${p}` })), { attrs: 'data-folder="speaking"', text: XH_UZ.allMocks }])}
        ${hist(rows)}`);
    }

    if (sec === 'writing') {
      const t = d.wrTest;
      const pos = d.wrBest ? cefrPosition(d.wrBest.score) : null;
      const last = d.wrDone.slice().sort(byDate('date'))[0];
      const rows = d.wrDone.slice().sort(byDate('date')).slice(0, 5)
        .map(h => row(`data-home-wr="${esc(h.id)}"`, h.title || 'Writing', xhDay(h.date), `${h.score}${h.level ? ` · ${h.level}` : ''}`));
      return wrap(`
        ${stat(d.wrBest ? (d.wrBest.score / d.max) * 100 : null, d.wrBest ? d.wrBest.score : '—', d.wrBest ? `/ ${d.max}${d.wrBest.level ? ` · ${esc(d.wrBest.level)}` : ''}` : `/ ${d.max}`, [
          pos ? esc(pos.next ? XH_UZ.toNext(pos.pointsToNext, pos.next.level) : XH_UZ.top) : XH_UZ.notYet,
          last ? esc(XH_UZ.lastOne(last.score, xhDay(last.date))) : '',
          esc(XH_UZ.countWriting(d.wrDone.length))
        ])}
        ${t ? cta(`data-xh-wr-start="${esc(t.id)}"`, t.inProgress ? `${t.title} · davom ettirish` : `${t.title} · 60 daqiqa`) : ''}
        ${label(XH_UZ.wrParts)}
        ${chips([
          ...['1.1', '1.2', '2'].map(p => ({ attrs: 'data-xh-wr-check="1"', text: `Part ${p}` })),
          { attrs: 'data-xh-wr-check="1"', text: XH_UZ.wrCheck },
          ...((state.writingTests || []).length > 1 ? [{ attrs: 'data-go="writing"', text: XH_UZ.wrAll }] : [])
        ])}
        ${wrBookCards()}
        ${label(GOYA_UZ.title)}
        ${goyaFolderCard()}
        ${hist(rows)}`);
    }

    if (sec === 'reading') {
      // Levelled reading (2026-12-19): the Kurs passages by level, a folder of its own in Reading.
      const levelled = lrOn() || cbOn() ? `${label('Papkalar')}${lrFolderCard()}` : '';
      if (!d.stories.length) {
        // No reading in their plan: Levelled reading is their reading practice (2026-12-23).
        if (lrOn()) {
          const sum = k => (lr.data.levels || []).reduce((n, l) => n + (l[k] || 0), 0);
          const all = sum('count'), read = sum('done');
          return wrap(`${stat(all ? (read / all) * 100 : null, read, XH_UZ.lrOf(all), [LR_UZ.title, esc(XH_UZ.lrHow)])}
            ${cta('data-lr-go=""', XH_UZ.lrPick)}${cbOn() ? levelled : ''}`);
        }
        return wrap(`${stat(null, '—', XH_UZ.avg, [XH_UZ.soon, esc(XH_UZ.rdSoon)])}${levelled}`);
      }
      const read = d.stories.filter(s => typeof s.best === 'number');
      const rows = read.slice(-5).reverse().map(s => row(`data-plan-story="${s.n}"`, s.title, `${s.week}-hafta`, `${s.best}%`));
      return wrap(`
        ${stat(d.rdAvg, d.rdAvg === null ? '—' : `${d.rdAvg}%`, XH_UZ.avg, [
          esc(XH_UZ.rdRead(read.length)),
          d.rdNext ? esc(XH_UZ.rdWeek(d.rdNext.title)) : XH_UZ.rdDone,
          XH_UZ.rdMock
        ])}
        ${d.rdNext ? cta(`data-plan-story="${d.rdNext.n}"`, `${d.rdNext.title} · 10 savol`) : ''}
        ${label(XH_UZ.rdSecs)}
        ${chips([{ attrs: 'data-plan-sec="reading"', text: XH_UZ.rdAll }])}
        ${levelled}
        ${hist(rows)}`);
    }

    // Lug'at
    if (!d.book) {
      return wrap(`
        ${stat(null, '—', XH_UZ.vcUnits(0), [XH_UZ.vcTest, esc(XH_UZ.vcOpen)])}
        ${cta('data-xh-vr="1"', XH_UZ.vcTest)}
        ${label(XH_UZ.vcOther)}
        ${chips([{ attrs: 'data-wg-open="1"', text: XH_UZ.vcGames }])}`);
    }
    const b = d.book;
    const waiting = d.units.reduce((n, u) => n + (u.openMistakes || 0), 0);
    const rows = d.units.filter(u => typeof u.current === 'number').slice(-5).reverse()
      .map(u => row(u.state === 'retake' ? `data-plan-unit="${esc(b.key)}|${u.n}"` : 'data-plan-sec="vocab"', `Unit ${u.n}`, `${u.words} ta so‘z${PL_UZ.state[u.state] ? ` · ${PL_UZ.state[u.state]}` : ''}`, `${u.current}%`));
    const mainBtn = d.vcNext ? cta(`data-plan-unit="${esc(b.key)}|${d.vcNext.n}"`, `Unit ${d.vcNext.n} testini boshlash`)
      : d.vcLearn ? cta(`data-plan-mist="${esc(b.key)}"`, XH_UZ.vcLearn) : '';
    return wrap(`
      ${stat((d.vcPassed / d.units.length) * 100, d.vcPassed, XH_UZ.vcUnits(d.units.length), [
        esc(b.title),
        state.plan?.vocab?.gate === false ? XH_UZ.vcAllOpen : esc(XH_UZ.vcPass(state.plan?.vocab?.pass || 80)),
        waiting ? esc(XH_UZ.vcWaiting(waiting)) : d.vcNext ? '' : XH_UZ.vcDone
      ])}
      ${mainBtn}
      ${label(XH_UZ.vcOther)}
      ${chips([
        { attrs: 'data-xh-vr="1"', text: XH_UZ.vcTest },
        { attrs: `data-wg-open="1" data-wg-book="${esc(b.key)}"`, text: XH_UZ.vcGames },
        { attrs: `data-plan-mist="${esc(b.key)}"`, text: XH_UZ.vcMist },
        { attrs: 'data-plan-sec="vocab"', text: XH_UZ.vcBooks }
      ])}
      ${hist(rows)}`);
  }

  root.addEventListener('click', event => {
    const el = event.target.closest('[data-xh-sec], [data-xh-wr-start], [data-xh-wr-check], [data-xh-vr], [data-xh-mat], [data-xh-random]');
    if (!el || !root.contains(el)) return;
    event.preventDefault();
    if (el.dataset.xhSec !== undefined) {
      const sec = XH_SECS.includes(el.dataset.xhSec) ? el.dataset.xhSec : null;
      if (state.screen === 'exam-hub') { state.xhSec = sec; window.scrollTo(0, 0); return render(); }
      return openExamHub(sec);
    }
    // Random speaking mock (2026-12-18): any one of the site's speaking mocks, picked at the moment of the tap.
    if (el.dataset.xhRandom) {
      const list = xhData().speakList;
      if (!list.length) return undefined;
      const pick = list[Math.floor(Math.random() * list.length)];
      return startExam(pick.id, 'mock', null);
    }
    if (el.dataset.xhWrStart) return startWritingMock(el.dataset.xhWrStart);
    if (el.dataset.xhWrCheck) return openWritingCheck();
    if (el.dataset.xhVr) return openVocabRace();
    if (el.dataset.xhMat) { state.testsTab = 'materials'; return openMaterials(); }
  });

  // ------------------------------------------------------------ Materiallar
  //
  // Study materials (2026-11-07): the teacher's PDFs, Word files, pictures,
  // audio and links, in folders by skill and sub-folders inside. Opening a
  // file uses a signed link the server hands out with the list, so the
  // phone's own PDF viewer, player and downloads work.

  const MT_UZ = {
    lead: 'Imtihonga tayyorlanish uchun foydali materiallar — bo‘limlar bo‘yicha.',
    empty: 'Bu yerda hali material yo‘q. Tez orada qo‘shiladi!',
    emptyFolder: 'Bu bo‘limda hali material yo‘q.',
    all: 'Barchasi',
    allLevels: 'Barcha darajalar',
    search: 'Material qidirish…',
    noMatch: 'Hech narsa topilmadi.',
    items: n => `${n} ta material`,
    fresh: n => `${n} ta yangi`,
    open: 'Ochish', play: 'Tinglash', watch: 'Ko‘rish', download: 'Yuklab olish', visit: 'Havolani ochish',
    isNew: 'Yangi', premium: 'Premium',
    locked: PLAY_APP ? 'Bu material faqat Premium a’zolar uchun.' : 'Bu material faqat Premium a’zolar uchun. Premium — 15 000 so‘m, 30 kun.',
    getPremium: 'Premium olish',
    back: 'Materiallar'
  };
  const MT_KIND = {
    pdf: ['📄', 'PDF'], word: ['📝', 'Word'], slides: ['📊', 'PowerPoint'], sheet: ['📈', 'Excel'],
    image: ['🖼', 'Rasm'], audio: ['🎧', 'Audio'], video: ['🎬', 'Video'], link: ['🔗', 'Havola']
  };
  const mt = { data: null, loading: false, error: '', folder: null, section: '', level: 'all', q: '', play: null, zoom: null };

  async function openMaterials(folder = null, section = '') {
    state.testsTab = 'materials';
    Object.assign(mt, { folder, section, play: null, zoom: null });
    if (!folder) mt.q = '';
    go('materials');
    loadLr();
    loadCb();
    if (!mt.data || Date.now() - (mt.loadedAt || 0) > 30 * 60 * 1000) await loadMaterials();
  }

  async function loadMaterials() {
    mt.loading = true; mt.error = '';
    if (state.screen === 'materials') render();
    try { mt.data = await api('/materials'); mt.loadedAt = Date.now(); }
    catch (error) { mt.error = error.message; }
    mt.loading = false;
    if (state.screen === 'materials') render();
  }

  const mtSize = b => (!b ? '' : b > 1048576 ? `${(b / 1048576).toFixed(1)} MB` : `${Math.max(1, Math.round(b / 1024))} KB`);

  function mtItem(i) {
    const [ic, label] = MT_KIND[i.kind] || ['📄', i.kind];
    const meta = [label + (i.ext && i.kind !== 'link' && i.ext.toUpperCase() !== label.toUpperCase() ? ` · ${i.ext.toUpperCase()}` : ''), mtSize(i.size), i.level !== 'all' ? i.level : ''].filter(Boolean).join(' · ');
    const tags = `${i.isNew ? `<span class="mt-tag is-new">${MT_UZ.isNew}</span>` : ''}${i.premium ? `<span class="mt-tag is-prem">👑 ${MT_UZ.premium}</span>` : ''}`;
    let acts;
    if (i.locked) acts = `<button class="btn btn-sm btn-gold" data-mt-locked>${MT_UZ.getPremium}</button>`;
    else if (i.kind === 'link') acts = `<a class="btn btn-sm" href="${esc(i.href)}" target="_blank" rel="noopener" data-mt-open="${esc(i.id)}">${MT_UZ.visit}</a>`;
    else if (i.kind === 'audio' || i.kind === 'video') acts = `<button class="btn btn-sm" data-mt-play="${esc(i.id)}">${i.kind === 'audio' ? MT_UZ.play : MT_UZ.watch}</button>
        <a class="btn btn-ghost btn-sm" href="${esc(i.download)}" data-mt-open="${esc(i.id)}">${MT_UZ.download}</a>`;
    else if (i.kind === 'image') acts = `<button class="btn btn-sm" data-mt-zoom="${esc(i.id)}">${MT_UZ.open}</button>
        <a class="btn btn-ghost btn-sm" href="${esc(i.download)}" data-mt-open="${esc(i.id)}">${MT_UZ.download}</a>`;
    else if (i.kind === 'pdf') acts = `<a class="btn btn-sm" href="${esc(i.href)}" target="_blank" rel="noopener" data-mt-open="${esc(i.id)}">${MT_UZ.open}</a>
        <a class="btn btn-ghost btn-sm" href="${esc(i.download)}" data-mt-open="${esc(i.id)}">${MT_UZ.download}</a>`;
    else acts = `<a class="btn btn-sm" href="${esc(i.download)}" data-mt-open="${esc(i.id)}">${MT_UZ.download}</a>`;
    const player = mt.play === i.id && !i.locked
      ? (i.kind === 'audio'
        ? `<audio class="mt-player" controls autoplay preload="metadata" src="${esc(i.href)}"></audio>`
        : `<video class="mt-player" controls autoplay playsinline preload="metadata" src="${esc(i.href)}"></video>`)
      : '';
    return `<article class="mt-item ${i.locked ? 'is-locked' : ''}">
      <div class="mt-ic is-${esc(i.kind)}" aria-hidden="true">${i.locked ? '🔒' : ic}</div>
      <div class="mt-body">
        <div class="mt-title">${esc(i.title)} ${tags}</div>
        ${i.description ? `<p class="mt-desc">${esc(i.description)}</p>` : ''}
        <div class="mt-meta">${esc(meta)}</div>
        ${player}
      </div>
      <div class="mt-acts">${acts}</div>
    </article>`;
  }

  function materialsScreen() {
    const d = mt.data;
    const head = testsHeader('materials');
    if (!d) return `${head}${mt.error ? `<div class="alert alert-error">${esc(mt.error)}</div>` : '<div class="center-note"><span class="spinner"></span></div>'}`;
    const zoom = mt.zoom ? (d.items.find(i => i.id === mt.zoom) || null) : null;
    const zoomHtml = zoom ? `<div class="so-zoom" data-mt-unzoom><img src="${esc(zoom.href)}" alt="${esc(zoom.title)}"></div>` : '';
    const q = mt.q.trim().toLowerCase();
    const matches = i => (!q || `${i.title} ${i.description} ${i.section}`.toLowerCase().includes(q))
      && (mt.level === 'all' || i.level === 'all' || i.level === mt.level);
    const search = `<div class="mt-tools">
        <input id="mt-q" class="mt-search" type="search" data-keep placeholder="${esc(MT_UZ.search)}" value="${esc(mt.q)}" autocomplete="off">
        <div class="mt-levels">${['all', 'B1', 'B2', 'C1'].map(l => `<button class="mt-chip ${mt.level === l ? 'is-on' : ''}" data-mt-level="${l}">${l === 'all' ? MT_UZ.allLevels : l}</button>`).join('')}</div>
      </div>`;

    if (!mt.folder) {
      const folders = d.folders.filter(f => f.count > 0 || ['speaking', 'writing', 'reading', 'listening'].includes(f.key));
      if (!d.items.length) return `${head}<p class="muted mt-lead">${MT_UZ.lead}</p><div class="card empty-state"><div class="mt-empty-ic">📚</div><p>${MT_UZ.empty}</p></div>`;
      const found = q || mt.level !== 'all' ? d.items.filter(matches) : null;
      return `${head}
        <p class="muted mt-lead">${MT_UZ.lead}</p>
        ${search}
        ${found ? `<div class="mt-list">${found.map(mtItem).join('') || `<p class="muted">${MT_UZ.noMatch}</p>`}</div>`
          : `<div class="mt-folders">${folders.map(f => `<button class="mt-folder is-${esc(f.key)}" data-mt-folder="${esc(f.key)}">
              <span class="mt-folder-ic">${f.icon}</span>
              <span class="mt-folder-t"><b>${esc(f.title)}</b><small>${MT_UZ.items(f.count)}${f.fresh ? ` · <em>${MT_UZ.fresh(f.fresh)}</em>` : ''}</small></span>
              <span class="mt-folder-go">${icon('chevron')}</span></button>`).join('')}</div>`}
        ${zoomHtml}`;
    }

    const f = d.folders.find(x => x.key === mt.folder) || { title: '', sections: [] };
    const inFolder = d.items.filter(i => i.folder === mt.folder);
    const shown = inFolder.filter(i => (!mt.section || i.section === mt.section) && matches(i));
    const chips = f.sections.length > 1 || (f.sections.length === 1 && inFolder.some(i => !i.section))
      ? `<div class="mt-sections">${[['', MT_UZ.all], ...f.sections.map(s => [s, s])].map(([s, l]) => `<button class="mt-chip ${mt.section === s ? 'is-on' : ''}" data-mt-section="${esc(s)}">${esc(l)}</button>`).join('')}</div>`
      : '';
    // Grouped by sub-folder when showing everything; one list when a sub-folder is picked.
    const groups = mt.section ? [[mt.section, shown]] : [...f.sections, ''].map(s => [s, shown.filter(i => i.section === s)]).filter(([, l]) => l.length);
    return `<button class="crumb" data-mt-back>${icon('left')} ${MT_UZ.back}</button>
      <div class="page-head"><h1>${f.icon || ''} ${esc(f.title)}</h1></div>
      ${mt.folder === 'reading' ? lrFolderCard() : ''}
      ${search}${chips}
      ${shown.length ? groups.map(([s, list]) => `${!mt.section && s ? `<h3 class="mt-group">${esc(s)}</h3>` : ''}<div class="mt-list">${list.map(mtItem).join('')}</div>`).join('')
        : `<div class="card empty-state"><p>${inFolder.length ? MT_UZ.noMatch : MT_UZ.emptyFolder}</p></div>`}
      ${zoomHtml}`;
  }

  root.addEventListener('click', event => {
    const el = event.target.closest('[data-mt-folder], [data-mt-section], [data-mt-level], [data-mt-back], [data-mt-open], [data-mt-play], [data-mt-zoom], [data-mt-unzoom], [data-mt-locked]');
    if (!el || !root.contains(el)) return;
    const d = el.dataset;
    if (d.mtOpen !== undefined) { api(`/materials/${encodeURIComponent(d.mtOpen)}/open`, { method: 'POST' }).catch(() => {}); return; }   // the link itself opens
    event.preventDefault();
    if (d.mtFolder !== undefined) return openMaterials(d.mtFolder);
    if (d.mtBack !== undefined) return openMaterials();
    if (d.mtSection !== undefined) { mt.section = d.mtSection; return render(); }
    if (d.mtLevel !== undefined) { mt.level = d.mtLevel; return render(); }
    if (d.mtPlay !== undefined) {
      mt.play = mt.play === d.mtPlay ? null : d.mtPlay;
      if (mt.play) api(`/materials/${encodeURIComponent(mt.play)}/open`, { method: 'POST' }).catch(() => {});
      return render();
    }
    if (d.mtZoom !== undefined) { mt.zoom = d.mtZoom; api(`/materials/${encodeURIComponent(d.mtZoom)}/open`, { method: 'POST' }).catch(() => {}); return render(); }
    if (d.mtUnzoom !== undefined) { mt.zoom = null; return render(); }
    if (d.mtLocked !== undefined) return openTopup({ topupReason: 'premium', notice: MT_UZ.locked });
  });
  root.addEventListener('input', event => {
    if (event.target.id !== 'mt-q') return;
    mt.q = event.target.value;
    clearTimeout(mt.qTimer);
    mt.qTimer = setTimeout(() => { if (state.screen === 'materials') render(); }, 250);
  });

  // ---------------------------------------------------------------- rank

  async function openRank() {
    go('rank');
    await loadLeaderboard();
    if (state.screen === 'rank') render();
  }

  function rankScreen() {
    const seg = (id, label) => `<button class="seg-btn ${rk.tab === id ? 'is-current' : ''}" data-rk-tab="${id}" aria-pressed="${rk.tab === id}">${label}</button>`;
    if (rk.tab === 'games' && !rk.data) loadGameRank();
    return `${funCrumb()}
      <div class="page-head"><h1>${LB_UZ.title}</h1><p class="muted">${rk.tab === 'games' ? "O'yinlardagi ballar: Error Hunter, Word Duel va Taboo" : LB_UZ.sub}</p></div>
      <div class="seg" role="group" aria-label="Reyting turi">${seg('mock', 'Mock')}${seg('games', "O'yinlar")}</div>
      ${rk.tab === 'games'
        ? gameRankCard()
        : state.leaderboard ? leaderboardCard() : '<div class="center-note"><span class="spinner"></span></div>'}
      ${adSlot('rank')}`;
  }

  // ---------------------------------------------------------- Ko'ngilochar
  //
  // The test profile's seventh place (2026-12-18): Klub, Do'stlar and Reyting
  // live here, each part in its own box. The club chat rooms open from
  // Do'stlar, since both are for writing to other students.

  const FUN_UZ = {
    title: 'Ko‘ngilochar',
    sub: 'Gaplashing, yozishing, o‘ynang va reytingda o‘rningizni ko‘ring.',
    back: 'Ko‘ngilochar',
    typingSub: 'Gapni tinglang va so‘zma-so‘z yozing.',
    clubChat: 'Klub chat xonalari',
    clubChatSub: 'Hamma uchun ochiq xonalarda ingliz tilida yozishing.',
    items: [
      { id: 'ai', title: 'AI Ustoz', sub: 'AI bilan ovozli suhbat, mock savollari va o‘zbekcha izoh.', icon: 'sparkle', tone: 'gold' },
      { id: 'voice', title: 'Ovozli xonalar', sub: 'Boshqa o‘quvchilar bilan jonli ingliz tilida gaplashing.', icon: 'mic', tone: 'indigo' },
      { id: 'friends', title: 'Do‘stlar', sub: 'Suhbatlar, lenta va Klub chat xonalari bir joyda.', icon: 'message', tone: 'teal' },
      { id: 'games', title: 'O‘yinlar', sub: 'Error Hunter, Word Duel va boshqa o‘yinlar.', icon: 'target', tone: 'coral' },
      { id: 'rank', title: 'Reyting', sub: 'Mock va o‘yinlardagi o‘rningiz.', icon: 'trophy', tone: 'gold' }
    ]
  };

  function openFun() { go('fun'); }

  /**
   * Eshit va yoz has its own place in Ko'ngilochar, out of O'yinlar (Jamshid, 2026-12-23). Students without
   * Ko'ngilochar have it at the top of Klub. Only for those the game is open to.
   */
  function typingBox(extra = '') {
    tyLoadMe();
    if (!ty.me?.allowed) return '';
    return `<button class="fun-box is-teal ${extra}" data-fun="typing">
          <span class="fun-ic">${icon('pen')}</span>
          <span class="fun-text"><strong>Eshit va yoz</strong><span>${FUN_UZ.typingSub}</span></span>
          <span class="fun-go">${icon('chevron')}</span>
        </button>`;
  }

  function funScreen() {
    const n = so.unread.total;
    return `<div class="page-head"><h1>${FUN_UZ.title}</h1><p class="muted">${FUN_UZ.sub}</p></div>
      <div class="fun-grid">${FUN_UZ.items.map(it => `
        <button class="fun-box is-${it.tone}" data-fun="${it.id}">
          <span class="fun-ic">${icon(it.icon)}</span>
          <span class="fun-text"><strong>${it.title}</strong><span>${it.sub}</span></span>
          ${it.id === 'friends' && n ? `<span class="fun-badge">${n > 99 ? '99+' : n}</span>` : ''}
          <span class="fun-go">${icon('chevron')}</span>
        </button>${it.id === 'voice' ? typingBox() : ''}`).join('')}
      </div>`;
  }

  /** "‹ Ko'ngilochar" over Klub, Do'stlar and Reyting on the test profile. */
  const funCrumb = (to = 'fun', label = FUN_UZ.back) =>
    (examHubOn() ? `<button class="crumb fun-crumb" data-go="${to}">${icon('left')} ${label}</button>` : '');

  root.addEventListener('click', event => {
    const el = event.target.closest('[data-fun]');
    if (!el || !root.contains(el)) return;
    event.preventDefault();
    const id = el.dataset.fun;
    if (id === 'friends') return openSocial('chats');
    if (id === 'rank') return openRank();
    if (id === 'typing') return openTyping();
    if (id === 'club-chat') return openVoice('chat');
    if (['ai', 'voice', 'games'].includes(id)) return openVoice(id);
    return undefined;
  });

  // ------------------------------------------------------------- profile

  const PROF_UZ = {
    title: 'Profil',
    balance: 'Balans',
    speaking: 'Speaking',
    writing: 'Writing',
    buy: 'Paket sotib olish',
    results: 'Natijalarim',
    resultsSub: n => (n ? `${n} ta urinish` : "Hali natija yo'q"),
    writingResults: 'Writing natijalari',
    writingResultsSub: 'Writing mock va tekshiruvlar',
    skills: "Ko'nikmalarim",
    signout: 'Chiqish',
    emailLabel: "Ro'yxatdan o'tgan email",
    copy: 'Nusxa olish',
    copied: 'Nusxalandi'
  };

  /** The address the account was registered with, shown in full and copyable. */
  function accountCard() {
    const email = state.user?.email || '';
    if (!email) return '';
    const copied = state.emailCopied;
    return `<section class="card prof-account">
      <span class="prof-account-icon">${icon('mail')}</span>
      <div class="prof-account-text">
        <span class="prof-account-label">${PROF_UZ.emailLabel}</span>
        <strong class="prof-account-email" id="prof-email">${esc(email)}</strong>
      </div>
      <button class="btn btn-ghost btn-sm prof-copy ${copied ? 'is-done' : ''}" data-copy-email aria-live="polite">
        ${icon(copied ? 'check' : 'copy')} ${copied ? PROF_UZ.copied : PROF_UZ.copy}
      </button>
    </section>`;
  }

  /** Copy the email; where the clipboard is refused, select it so a long-press copies it. */
  async function copyEmail() {
    const email = state.user?.email || '';
    if (!email) return;
    let ok = false;
    try { await navigator.clipboard.writeText(email); ok = true; } catch { /* fall through */ }
    if (!ok) {
      const ta = document.createElement('textarea');
      ta.value = email; ta.setAttribute('readonly', ''); ta.style.cssText = 'position:fixed;opacity:0;top:0;left:0';
      document.body.appendChild(ta); ta.select();
      try { ok = document.execCommand('copy'); } catch { ok = false; }
      ta.remove();
    }
    if (!ok) {
      const el = document.getElementById('prof-email');
      if (el) { const r = document.createRange(); r.selectNodeContents(el); const sel = getSelection(); sel.removeAllRanges(); sel.addRange(r); }
      return;
    }
    clearTimeout(copyEmail.t);
    setState({ emailCopied: true });
    copyEmail.t = setTimeout(() => setState({ emailCopied: false }), 1800);
  }

  async function openProfile() {
    go('profile');
    try {
      pr.state = await api('/user/premium');
    } catch { /* the strip simply does not show */ }
    if (!state.prices) await api('/payment/packages').then(d => { state.prices = d; }).catch(() => {});
    if (state.screen === 'profile') render();
  }

  function profileScreen() {
    switchInfoLoad();
    const acc = state.access || {};
    const done = (state.history || []).length;
    const row = (target, iconName, label, sub, tone = '') =>
      `<button class="menu-row" ${target}>
        <span class="menu-icon ${tone}">${icon(iconName)}</span>
        <span class="menu-text"><strong>${label}</strong>${sub ? `<span class="muted">${esc(sub)}</span>` : ''}</span>
        ${icon('chevron')}
      </button>`;

    const balance = typeof acc.remaining === 'number'
      ? `<section class="card prof-balance">
          <h2>${PROF_UZ.balance}</h2>
          <div class="prof-balance-grid">
            <div class="prof-bal is-indigo"><span>${PROF_UZ.speaking}</span><strong>${esc(String(acc.credits ?? acc.remaining))}</strong></div>
            <div class="prof-bal is-green"><span>${PROF_UZ.writing}</span><strong>${esc(String(acc.writing?.credits ?? 0))}</strong></div>
          </div>
          <button class="btn btn-gold btn-block" data-go="topup">${esc(PROF_UZ.buy)}</button>
        </section>`
      : '';

    const skills = (state.history || []).some(h => h.status === 'completed') ? skillsCard() : '';

    return `
      <div class="page-head"><h1>${PROF_UZ.title}</h1></div>
      ${accountCard()}
      ${premiumStrip()}
      ${balance}
      ${examHubOn() ? wlInvite() : ''}
      ${priceCard()}
      <section class="card menu-card">
        ${row('data-go="results"', 'chart', PROF_UZ.results, PROF_UZ.resultsSub(done))}
        ${row('data-go="writing"', 'pen', PROF_UZ.writingResults, PROF_UZ.writingResultsSub, 'is-green')}
        ${row('data-go="my-results"', 'trophy', WL_UZ.upload, WL_UZ.inviteSub, 'is-gold')}
        ${row('data-go="wall"', 'star', WL_UZ.title, WL_UZ.reviews)}
        ${isStandalone() ? '' : row('data-install="open"', 'download', IN_UZ.menu, IN_UZ.menuSub)}
      </section>
      ${notifyCard(row)}
      ${skills}
      ${state.user?.role === 'student' ? `<section class="card prof-nick">${nicknameRow()}</section>` : ''}
      ${switchShown() ? `<section class="card menu-card">${row('data-switch-open', 'users', 'Hisobni almashtirish', 'Aka-uka, opa-singil bir Gmail bilan — kod bir marta', 'is-green')}</section>` : ''}
      <button class="btn btn-ghost btn-block prof-signout" data-action="signout">${icon('logout')} ${PROF_UZ.signout}</button>
      ${state.user?.role === 'student' ? `<button class="prof-delete-link" data-go="delete-account">${DEL_UZ.link}</button>` : ''}`;
  }

  // ------------------------------------------------------------ Kurs (course students' own space)
  //
  // 2026-12-06, COURSE-DASHBOARD.md: a course student opens on "Kurs" — their
  // homework, results, attendance and payment, nothing else — and reaches the
  // rest of the site (mocks, Klub, Do'stlar, Reyting) through the "Imtihon"
  // switch at the top. Only accounts the server turns it on for see any of it
  // (GET /api/plan/course → enabled: Jamshid's test profile until roll-out).

  const KS_UZ = {
    kurs: 'Kurs', imtihon: 'Imtihon', switchLabel: 'Bo‘lim',
    hello: name => (name ? `Salom, ${name}` : 'Salom'),
    today: 'Bugungi vazifalar', todayDone: 'Bugungi vazifalar bajarildi — barakalla!',
    overall: 'Umumiy natija', month: m => `${m} o‘rtacha`, rank: 'Reyting', rankOf: (r, n) => `${r} / ${n}`,
    sections: 'Bo‘limlar', all: 'Hammasi', attendance: m => `Davomat · ${m}`, noLessons: 'Bu oy hali dars belgilanmagan.',
    counts: (p, l, a) => `<b>${p}</b> keldi · <b>${l}</b> kechikdi · <b>${a}</b> kelmadi`,
    paid: m => `${m} to‘langan`, partial: m => `${m}: qisman to‘langan`, due: m => `${m} uchun to‘lov 10-gacha`, overdue: m => `${m} uchun to‘lov qilinmagan`,
    hwTitle: 'Vazifalar', resTitle: 'Natijalar', homework: 'Uy vazifalari', byTeacher: 'ustoz kiritgan', noHomework: 'Bu oyda hali natija yo‘q.',
    units: 'Lug‘at unitlari', unitsAvg: v => `o‘rtacha ${v}%`, repeat: list => `Qayta takrorlang: ${list}`,
    payments: 'To‘lovlar', ranking: 'Daraja reytingi', you: 'siz',
    noPlan: 'Vazifalar ro‘yxati tez orada shu yerda bo‘ladi. Hozircha ustozingiz bergan vazifalarni bajaring.',
    skills: { vocabulary: 'Lug‘at', grammar: 'Grammar', listening: 'Listening', reading: 'Reading', speaking: 'Speaking', writing: 'Writing' },
    weekdays: ['yakshanba', 'dushanba', 'seshanba', 'chorshanba', 'payshanba', 'juma', 'shanba'],
    attPrev: 'Oldingi oylar'
  };
  const KS_PASS = 80;   // one pass mark for every homework (2026-12-06)

  // Red below 50%, yellow up to the pass mark, green from it — blending (Jamshid, 2026-12-06).
  const KS_STOPS = [[0, [229, 72, 77]], [42, [229, 72, 77]], [55, [240, 140, 26]], [68, [240, 180, 0]], [80, [88, 184, 74]], [90, [34, 168, 97]], [100, [34, 168, 97]]];
  function pctRgb(p) {
    const v = Math.max(0, Math.min(100, Number(p) || 0));
    for (let i = 0; i < KS_STOPS.length - 1; i += 1) {
      const [a, ca] = KS_STOPS[i]; const [b, cb] = KS_STOPS[i + 1];
      if (v >= a && v <= b) { const k = b > a ? (v - a) / (b - a) : 0; return ca.map((x, j) => Math.round(x + (cb[j] - x) * k)); }
    }
    return KS_STOPS[KS_STOPS.length - 1][1];
  }
  const pctColor = p => `rgb(${pctRgb(p).join(',')})`;
  const pctTint = (p, a = 0.16) => `rgba(${pctRgb(p).join(',')},${a})`;
  /** The same colour as text: darker on the day theme, lighter on the night one. */
  const ksInk = p => (currentTheme() === 'night' ? `rgb(${pctRgb(p).map(x => Math.round(x + (255 - x) * 0.25)).join(',')})` : `rgb(${pctRgb(p).map(x => Math.round(x * 0.62)).join(',')})`);
  const ksPct = p => (p === null || p === undefined ? '—' : `${Math.round(p)}%`);
  /** A bar that fills along the red → green scale, so its end is the colour of its %. */
  const ksBar = p => {
    const v = Math.max(0, Math.min(100, Math.round(Number(p) || 0)));
    return `<span class="ks-bar" role="img" aria-label="${v}%"><span style="width:${v}%;background-size:${v ? (10000 / v).toFixed(1) : 100}% 100%"></span></span>`;
  };
  const ksRing = (p, size = 86) => {
    const r = 44, c = 2 * Math.PI * r, v = p === null || p === undefined ? 0 : Math.max(0, Math.min(100, p));
    return `<svg class="ks-ring" width="${size}" height="${size}" viewBox="0 0 104 104" role="img" aria-label="${KS_UZ.overall}: ${ksPct(p)}">
      <circle cx="52" cy="52" r="${r}" class="ks-ring-bg"/>${p === null || p === undefined ? '' : `<circle cx="52" cy="52" r="${r}" fill="none" stroke="${pctColor(v)}" stroke-width="10" stroke-linecap="round" stroke-dasharray="${((c * v) / 100).toFixed(1)} ${c.toFixed(1)}" transform="rotate(-90 52 52)"/>`}
      <text x="52" y="59" text-anchor="middle" style="fill:${p === null || p === undefined ? 'var(--ink-faint)' : ksInk(v)}">${ksPct(p)}</text></svg>`;
  };
  const ksMonthName = m => { const [y, mo] = String(m || '').split('-').map(Number); return mo ? UZ_MONTHS_LOWER[mo - 1] : ''; };
  const ksCap = t => (t ? t.charAt(0).toUpperCase() + t.slice(1) : t);

  const courseOn = () => Boolean(state.course?.enabled) && isStudentShell();
  const currentSpace = () => (store.get('space') === 'imtihon' ? 'imtihon' : 'kurs');
  const inKurs = () => courseOn() && currentSpace() === 'kurs';
  const KURS_SCREENS = ['kurs', 'kurs-hw', 'kurs-res', 'kurs-att', 'kurs-rank', 'kurs-pay', 'kurs-marks'];
  /** The fresher of the two copies of the plan (a finished story or video refreshes state.plan). */
  const ksPlan = () => (state.plan?.pilot ? state.plan : state.course?.plan || null);

  /** The switch at the top: dark "Kurs", gold "Imtihon". */
  const spaceSwitch = () => (courseOn() && canLeave()
    ? `<div class="ks-switch" role="tablist" aria-label="${KS_UZ.switchLabel}">
        <button type="button" role="tab" aria-selected="${inKurs()}" class="${inKurs() ? 'is-on' : ''}" data-space="kurs">${KS_UZ.kurs}</button>
        <button type="button" role="tab" aria-selected="${!inKurs()}" class="${inKurs() ? '' : 'is-on is-gold'}" data-space="imtihon">${KS_UZ.imtihon}</button>
      </div>`
    : '');

  async function loadCourse() {
    try {
      const d = await api('/plan/course');
      state.course = d;
      store.set('kursHint', d?.enabled ? '1' : '0');
      if (d?.plan) state.plan = d.plan;
    } catch { /* keep what we had */ }
  }

  async function openKurs(screen = 'kurs', patch = {}) {
    go(screen, patch);
    await loadCourse();
    if (!inKurs()) return loadDashboard();
    if (KURS_SCREENS.includes(state.screen)) render();
  }
  const openKursHw = sec => openKurs('kurs-hw', { planSec: sec || state.planSec || 'vocab' });

  function ksTasks(p) {
    const list = p?.today || [];
    // The teacher's book homework (info, 2026-12-19) is there to read: it is not counted as a task to tick off.
    const counted = list.filter(t => !t.info);
    const done = counted.filter(t => t.done).length;
    if (!list.length) return `<section class="card ks-card"><div class="ks-h"><h2>${KS_UZ.today}</h2></div><p class="muted">${KS_UZ.todayDone}</p></section>`;
    return `<section class="card ks-card ks-today">
      ${done < counted.length ? '<img class="ks-nudge" src="/uyga-vazifa.webp" width="488" height="308" alt="Uyga vazifangni qil!" />' : ''}
      <div class="ks-h"><h2>${KS_UZ.today}</h2><span>${done} / ${counted.length}</span></div>
      ${list.map((t, i) => `<div class="ks-task ${t.done ? 'is-done' : ''}">
        <span class="ks-dot" aria-hidden="true">${t.done ? icon('check') : ''}</span>
        <span class="ks-task-t"><small>${esc(plSecName(t.section))}</small><b>${esc(t.title)}</b>${t.sub ? `<span>${esc(t.sub)}</span>` : ''}</span>
        ${t.done ? '' : t.action && t.cta ? `<button class="btn btn-sm ${i === list.findIndex(x => !x.done) ? '' : 'btn-soft'}" data-plan-task="${i}">${esc(t.cta)}</button>` : ''}
      </div>`).join('')}
    </section>`;
  }

  /** The six sections: from the plan when there is one, else the teacher's latest mark of each skill. */
  function ksSections(c) {
    const p = ksPlan();
    const rows = p?.sections?.length
      ? p.sections.map(s => ({ key: s.key, name: s.name, pct: s.pct, sub: s.now || (s.coming || []).join(', ') || (s.active ? PL_UZ.noMarks : PL_UZ.soon) }))
      : (c.skills || []).map(k => ({ key: null, name: KS_UZ.skills[k] || k, pct: c.latest?.[k] ?? null, sub: c.latest?.[k] === null || c.latest?.[k] === undefined ? PL_UZ.noMarks : KS_UZ.byTeacher }));
    return `<section class="ks-block">
      <div class="ks-h"><h2>${KS_UZ.sections}</h2>${p ? `<button class="ks-link" data-go="kurs-hw">${KS_UZ.all}</button>` : ''}</div>
      <div class="ks-secs">${rows.map(r => `<${r.key ? 'button' : 'div'} class="ks-sec" ${r.key ? `data-kurs-sec="${esc(r.key)}"` : ''}>
          <span class="ks-sec-top"><b>${esc(r.name)}</b><b style="color:${r.pct === null || r.pct === undefined ? 'var(--ink-faint)' : ksInk(r.pct)}">${ksPct(r.pct)}</b></span>
          ${ksBar(r.pct)}<small>${esc(r.sub || '')}</small></${r.key ? 'button' : 'div'}>`).join('')}</div>
    </section>`;
  }

  function ksAttendanceStrip(a) {
    const m = ksMonthName(a?.month);
    if (!a?.lessons) return `<section class="card ks-card"><div class="ks-h"><h2>${KS_UZ.attendance(m)}</h2></div><p class="muted">${KS_UZ.noLessons}</p></section>`;
    return `<button class="card ks-card ks-att" data-go="kurs-res">
      <div class="ks-h"><h2>${KS_UZ.attendance(m)}</h2><b style="color:${ksInk(a.percent)}">${ksPct(a.percent)}</b></div>
      <div class="ks-att-dots" aria-hidden="true">${a.days.map(d => `<span class="is-${esc(d.status)}"></span>`).join('')}</div>
      <p>${KS_UZ.counts(a.present, a.late, a.absent)}</p></button>`;
  }

  function ksPayLine(pay) {
    if (!pay || pay.status === 'free') return '';   // studies for free (2026-12-28): no payment line
    const m = ksCap(ksMonthName(pay.month));
    const [cls, text] = pay.status === 'paid' || pay.status === 'advance' ? ['is-ok', KS_UZ.paid(m)]
      : pay.status === 'partial' ? ['is-mid', KS_UZ.partial(m)]
        : pay.overdue ? ['is-bad', KS_UZ.overdue(m)] : ['is-mid', KS_UZ.due(m)];
    return `<div class="card ks-pay ${cls}"><span class="ks-pay-ic">${cls === 'is-ok' ? icon('check') : icon('clock')}</span><span><b>${esc(text)}</b>${pay.fee ? `<small>${esc(String(pay.fee.toLocaleString('ru-RU')))} so‘m${pay.paid && pay.status !== 'paid' ? ` · to‘langan ${esc(pay.paid.toLocaleString('ru-RU'))}` : ''}</small>` : ''}</span></div>`;
  }

  function kursScreen() {
    if (examHubOn()) return kcWeekScreen();
    const c = state.course;
    if (!c?.enabled) return `<div class="center-note"><span class="spinner"></span></div>`;
    const p = ksPlan();
    const name = state.user?.nickname || state.user?.firstName || String(c.name || '').split(' ')[0];
    const now = new Date();
    const today = `${ksCap(KS_UZ.weekdays[now.getDay()])}, ${now.getDate()}-${UZ_MONTHS_LOWER[now.getMonth()]}`;
    const me = c.leaderboard?.rows?.find(r => r.self);
    const ranked = (c.leaderboard?.rows || []).filter(r => r.rank).length;
    // Room beside the greeting for the "Uyga vazifangni qil!" picture ksTasks puts on the card (2026-12-16).
    const nudge = (p?.today || []).some(t => !t.done && !t.info);
    const overall = p ? p.overall : c.month?.percent ?? null;
    return `<div class="ks">
      <section class="ks-hello ${nudge ? 'has-nudge' : ''} ${String(name || '').length > 9 ? 'is-long' : ''}">
        <p>${esc(today)}</p>
        <h1>${esc(KS_UZ.hello(name))}</h1>
        <div class="ks-chips"><span class="ks-chip is-ind">${esc(c.level)}${p ? ` · ${esc(String(p.month))}-oy / ${esc(String(p.months))}` : ''}</span>
          ${p?.paused ? `<span class="ks-chip is-ind">${PL_UZ.paused}</span>` : p && p.onPlan !== null && p.onPlan !== undefined ? `<span class="ks-chip ${p.onPlan ? 'is-ok' : 'is-bad'}">${p.onPlan ? PL_UZ.onPlan : PL_UZ.behind}</span>` : ''}</div>
      </section>
      ${hdBanner(c.holiday)}
      <div class="ks-grid">
        ${p ? ksTasks(p) : `<section class="card ks-card"><p class="muted">${KS_UZ.noPlan}</p></section>`}
        <button class="card ks-card ks-overall" data-go="kurs-res">
          ${ksRing(overall)}
          <span class="ks-overall-t"><b>${KS_UZ.overall}</b>
            <span class="ks-stats">
              <span><small>${esc(ksCap(KS_UZ.month(ksMonthName(c.attendance?.month || new Date().toISOString().slice(0, 7)))))}</small><b style="color:${c.month?.percent === null || c.month?.percent === undefined ? 'inherit' : ksInk(c.month.percent)}">${ksPct(c.month?.percent)}</b></span>
              <span class="is-gold"><small>${KS_UZ.rank}</small><b>${me?.rank ? KS_UZ.rankOf(me.rank, ranked) : '—'}</b></span>
            </span></span>
        </button>
      </div>
      ${ksSections(c)}
      <div class="ks-grid">
        ${ksAttendanceStrip(c.attendance)}
        ${ksPayLine(c.payment)}
      </div>
    </div>`;
  }

  // ------------------------------------------------------------ Kurs, design C (2026-12-18)
  //
  // Jamshid picked design C for the Kurs space (test profile first): "Hafta" is this calendar week, Monday to
  // Sunday, with a dot on each day (green: all done, red: something missed), and the chosen day's tasks under
  // it; a missed task can be done from its day. "Natijalar" holds the sections and leads to Davomat, Reyting,
  // To'lov and the teacher's own marks. Night colours, like the exam hub.

  const KC_UZ = {
    week: 'Bu hafta', results: 'Natijalar', back: 'Natijalar', marks: 'Ustoz baholari', marksSub: 'Uy vazifalari va lug‘at unitlari',
    days: ['Du', 'Se', 'Ch', 'Pa', 'Ju', 'Sh', 'Ya'],
    dayNames: ['Dushanba', 'Seshanba', 'Chorshanba', 'Payshanba', 'Juma', 'Shanba', 'Yakshanba'],
    legendDone: 'hammasi', legendMissed: 'qolib ketgan', legendToday: 'bugun',
    count: (a, b) => `${a} / ${b}`, nextGo: 'Keyingisini boshlash',
    missedNote: 'Bajarilmagan vazifa 0% hisoblanadi. Hozir bajarsangiz, natijangiz yangilanadi.',
    missedBanner: (d, n) => `${d}: ${n} ta vazifa qolib ketgan`,
    missedTag: 'qolib ketgan', soon: 'shu kuni ochiladi', doIt: 'Bajarish', noTasks: 'Bu kunga vazifa yo‘q.',
    paused: 'Guruh hozir dam olishda: yangi vazifa berilmaydi.',
    pausedHoliday: 'Ta’til: oddiy uyga vazifa to‘xtatilgan. Hozir faqat ta’til vazifasini bajaring.',
    sections: 'Bo‘limlar', avg: 'O‘rtacha', att: 'Davomat', rank: 'Reyting', pay: 'To‘lov',
    lessons: (a, b) => `${a} / ${b} dars`, ofN: n => `${n} nafardan`, place: r => `${r}-o‘rin`,
    attDays: list => `dars kunlari: ${list}`, came: 'Keldi', late: 'Kechikdi', absent: 'Kelmadi', lessonWord: 'dars',
    rankBy: plan => (plan ? 'O‘quv reja natijasi bo‘yicha' : 'Oylik uy vazifalari bo‘yicha'),
    gap: (place, pts) => `${place}-o‘ringa ${pts}% qoldi`, first: 'Guruhda birinchisiz!',
    group: lvl => `${lvl} guruhi`, people: n => `${n} nafar`, payEvery: d => `Har oy ${d}-sanagacha`,
    paid: m => `${m} uchun to‘langan`, partial: m => `${m}: qisman to‘langan`, due: m => `${m} uchun to‘lov`, overdue: m => `${m} uchun to‘lov qilinmagan`,
    history: 'Tarix', nextPay: (m, d) => `Keyingi to‘lov: ${m}, ${d}-sanagacha`
  };
  const kcCrumb = () => `<button type="button" class="crumb kc-crumb" data-go="kurs-res">${icon('left')} ${KC_UZ.back}</button>`;
  const kcDate = iso => { const d = new Date(`${iso}T12:00:00`); return `${d.getDate()}-${UZ_MONTHS_LOWER[d.getMonth()]}`; };
  const kcTone = p => (p === null || p === undefined ? 'is-none' : p >= KS_PASS ? 'is-ok' : p >= 60 ? 'is-mid' : 'is-bad');

  function kcRow({ sec, title, sub, mark, btn = '' }) {
    return `<div class="kc-row is-${mark}">
      <span class="kc-mark" aria-hidden="true">${mark === 'done' ? icon('tick') : mark === 'soon' ? icon('lock') : ''}</span>
      <span class="kc-row-t"><small>${esc(sec)}</small><b>${esc(title)}</b>${sub ? `<span>${esc(sub)}</span>` : ''}</span>${btn}</div>`;
  }

  function kcWeekScreen() {
    const c = state.course;
    if (!c?.enabled) return `<div class="center-note"><span class="spinner"></span></div>`;
    const p = ksPlan();
    const w = c.week;
    if (!p || !w) return `<div class="kc"><h1 class="kc-h1">${KC_UZ.week}</h1>${hdBanner(c.holiday)}<section class="kc-card kc-pad"><p class="kc-muted">${KS_UZ.noPlan}</p></section></div>`;
    // Paused for the holiday (2026-12-26): no regular homework, only the holiday set.
    if (w.paused) {
      return `<div class="kc"><div class="kc-head"><h1 class="kc-h1">${KC_UZ.week}</h1><div class="kc-sub"><span>${esc(c.level)}</span></div></div>
        <p class="kc-note is-mid">${(c.holiday || []).length ? KC_UZ.pausedHoliday : KC_UZ.paused}</p>
        ${hdBanner(c.holiday)}</div>`;
    }
    const all = w.days.filter(d => !d.today).flatMap(d => (d.past ? d.items : []));
    const todayList = p.today || [];
    const todayCounted = todayList.filter(t => !t.info);
    const weekDone = all.filter(i => i.done).length + todayCounted.filter(t => t.done).length;
    const weekTotal = w.days.filter(d => !d.today).flatMap(d => d.items).length + todayCounted.length;
    const sel = Number.isInteger(state.kcDay) && w.days[state.kcDay] ? state.kcDay : w.today;
    const day = w.days[sel];
    const missedOf = d => (d.past ? d.items.filter(i => !i.done).length : 0);
    const strip = w.days.map((d, i) => {
      const dot = d.today ? 'is-today' : !d.items.length ? '' : d.past ? (missedOf(d) ? 'is-bad' : 'is-ok') : 'is-soon';
      return `<button type="button" class="kc-day ${i === sel ? 'is-sel' : ''} ${d.today ? 'is-now' : ''}" data-kc-day="${i}" aria-pressed="${i === sel}" aria-label="${KC_UZ.dayNames[i]}, ${kcDate(d.date)}">
        <small>${KC_UZ.days[i]}</small><b>${new Date(`${d.date}T12:00:00`).getDate()}</b><span class="kc-dot ${dot}"></span></button>`;
    }).join('');

    let list;
    let done;
    let total;
    let cta = '';
    if (day.today) {
      total = todayCounted.length;
      done = todayCounted.filter(t => t.done).length;
      const first = todayList.findIndex(t => !t.done && t.action && t.cta);
      list = todayList.map((t, i) => kcRow({ sec: plSecName(t.section), title: t.title, sub: t.sub, mark: t.done ? 'done' : i === first ? 'now' : 'todo',
        btn: !t.done && t.action && t.cta ? `<button type="button" class="kc-btn ${i === first ? '' : 'is-soft'}" data-plan-task="${i}">${esc(t.cta)}</button>` : '' })).join('');
      if (first >= 0) cta = `<button type="button" class="kc-cta" data-plan-task="${first}">${KC_UZ.nextGo}</button>`;
    } else {
      total = day.items.length;
      done = day.items.filter(i => i.done).length;
      list = day.items.map((it, j) => kcRow({ sec: day.past && !it.done ? `${plSecName(it.section)} · ${KC_UZ.missedTag}` : plSecName(it.section), title: it.title,
        sub: !day.past ? KC_UZ.soon : '', mark: it.done ? 'done' : day.past ? 'miss' : 'soon',
        btn: day.past && !it.done && it.action ? `<button type="button" class="kc-btn" data-kc-item="${sel}|${j}">${KC_UZ.doIt}</button>` : '' })).join('');
    }
    const missedHere = missedOf(day);
    const other = w.days.findIndex((d, i) => i !== sel && missedOf(d));
    const pct = weekTotal ? Math.round((weekDone / weekTotal) * 100) : 0;
    return `<div class="kc">
      <div class="kc-head">
        <h1 class="kc-h1">${KC_UZ.week}</h1>
        <div class="kc-sub"><span>${esc(c.level)} · ${esc(String(p.month))}-oy / ${esc(String(p.months))} · ${esc(kcDate(w.from))} – ${esc(kcDate(w.to))}</span><b>${KC_UZ.count(weekDone, weekTotal)}</b></div>
        <span class="kc-bar" role="img" aria-label="${pct}%"><span style="width:${pct}%"></span></span>
      </div>
      ${w.paused ? `<p class="kc-note is-mid">${KC_UZ.paused}</p>` : ''}
      ${hdBanner(c.holiday)}
      <section class="kc-card kc-strip">${strip}</section>
      <div class="kc-legend"><span><i class="is-ok"></i>${KC_UZ.legendDone}</span><span><i class="is-bad"></i>${KC_UZ.legendMissed}</span><span><i class="is-today"></i>${KC_UZ.legendToday}</span></div>
      ${missedHere ? `<p class="kc-note is-bad">${KC_UZ.missedNote}</p>` : ''}
      <section class="kc-card">
        <div class="kc-card-h"><b>${KC_UZ.dayNames[sel]}, ${esc(kcDate(day.date))}</b><span>${total ? KC_UZ.count(done, total) : ''}</span></div>
        ${list || `<p class="kc-muted kc-pad">${day.today ? KS_UZ.todayDone : KC_UZ.noTasks}</p>`}
        ${cta ? `<div class="kc-pad">${cta}</div>` : ''}
      </section>
      ${other >= 0 ? `<button type="button" class="kc-banner is-bad" data-kc-day="${other}"><span>${esc(KC_UZ.missedBanner(KC_UZ.dayNames[other], missedOf(w.days[other])))}</span>${icon('chevron')}</button>` : ''}
    </div>`;
  }

  function kcStat(label, value, sub, tone, go = '') {
    const tag = go ? 'button' : 'div';
    return `<${tag} ${go ? `type="button" data-go="${go}"` : ''} class="kc-card kc-stat"><small>${label}</small><b class="${tone}">${value}</b><small>${sub}</small></${tag}>`;
  }

  function kcLink(go, iconName, title, sub, value, tone) {
    return `<button type="button" class="kc-link" data-go="${go}"><span class="kc-link-ic ${tone}">${icon(iconName)}</span>
      <span class="kc-link-t"><b>${title}</b><small>${esc(sub)}</small></span><b class="${tone}">${value}</b>${icon('chevron')}</button>`;
  }

  function kcResScreen() {
    const c = state.course;
    if (!c?.enabled) return `<div class="center-note"><span class="spinner"></span></div>`;
    const p = ksPlan();
    const month = ksMonthName(c.attendance?.month || new Date().toISOString().slice(0, 7));
    const overall = p ? p.overall : c.month?.percent ?? null;
    const a = c.attendance;
    const me = c.leaderboard?.rows?.find(r => r.self);
    const ranked = (c.leaderboard?.rows || []).filter(r => r.rank).length;
    const rows = p?.sections?.length
      ? p.sections.map(s => ({ key: s.key, name: s.name, pct: s.pct }))
      : (c.skills || []).map(k => ({ key: null, name: KS_UZ.skills[k] || k, pct: c.latest?.[k] ?? null }));
    const pay = c.payment;
    const payTone = !pay ? 'is-none' : pay.status === 'paid' || pay.status === 'advance' || pay.status === 'free' ? 'is-ok' : pay.status === 'partial' ? 'is-mid' : 'is-bad';
    return `<div class="kc">
      <div class="kc-head"><h1 class="kc-h1">${KC_UZ.results}</h1><p class="kc-muted">${esc(ksCap(month))}</p></div>
      <div class="kc-stats">
        ${kcStat(KC_UZ.avg, ksPct(overall), esc(ksCap(month)), kcTone(overall))}
        ${kcStat(KC_UZ.att, ksPct(a?.percent), a?.lessons ? KC_UZ.lessons(a.attended, a.lessons) : '—', kcTone(a?.percent), 'kurs-att')}
        ${kcStat(KC_UZ.rank, me?.rank ? String(me.rank) : '—', ranked ? KC_UZ.ofN(ranked) : '', 'is-gold', 'kurs-rank')}
      </div>
      <p class="kc-label">${KC_UZ.sections}</p>
      <section class="kc-card">${rows.map(r => `<${r.key ? 'button type="button"' : 'div'} class="kc-sec" ${r.key ? `data-kurs-sec="${esc(r.key)}"` : ''}>
          <span><b>${esc(r.name)}</b><b class="${kcTone(r.pct)}">${ksPct(r.pct)}</b></span>
          <span class="kc-bar ${kcTone(r.pct)}"><span style="width:${Math.max(0, Math.min(100, Math.round(r.pct || 0)))}%"></span></span></${r.key ? 'button' : 'div'}>`).join('')}</section>
      <section class="kc-card">
        ${kcLink('kurs-att', 'calendar', KC_UZ.att, `${ksCap(month)}${a?.lessons ? ` · ${KC_UZ.lessons(a.attended, a.lessons)}` : ''}`, ksPct(a?.percent), kcTone(a?.percent))}
        ${kcLink('kurs-rank', 'trophy', KC_UZ.rank, KC_UZ.group(c.level), me?.rank ? KC_UZ.place(me.rank) : '—', 'is-gold')}
        ${kcLink('kurs-pay', 'card', KC_UZ.pay, ksCap(ksMonthName(pay?.month)) || ksCap(month), pay ? (payTone === 'is-ok' ? '✓' : payTone === 'is-mid' ? '½' : '!') : '—', payTone)}
        ${kcLink('kurs-marks', 'pen', KC_UZ.marks, KC_UZ.marksSub, '', '')}
      </section>
    </div>`;
  }

  function kcAttScreen() {
    const c = state.course;
    if (!c?.enabled) return `<div class="center-note"><span class="spinner"></span></div>`;
    const a = c.attendance;
    const m = ksMonthName(a?.month);
    // The lesson days, from the days the teacher marked (Monday first).
    const wd = [...new Set((a?.days || []).map(d => (new Date(`${d.date}T12:00:00`).getDay() + 6) % 7))].sort();
    let cal = `<p class="kc-muted">${KS_UZ.noLessons}</p>`;
    if (a?.lessons) {
      const [y, mo] = a.month.split('-').map(Number);
      const days = new Date(y, mo, 0).getDate(); const lead = (new Date(y, mo - 1, 1).getDay() + 6) % 7;
      const marks = Object.fromEntries(a.days.map(d => [d.date, d.status]));
      const cells = Array.from({ length: lead }, () => '<span></span>');
      for (let d = 1; d <= days; d += 1) { const st = marks[`${a.month}-${String(d).padStart(2, '0')}`]; cells.push(`<span class="${st ? `is-${st}` : ''}">${d}</span>`); }
      cal = `<div class="kc-cal">${KC_UZ.days.map(d => `<i>${d}</i>`).join('')}${cells.join('')}</div>
        <div class="kc-legend"><span><i class="is-ok"></i>keldi</span><span><i class="is-mid"></i>kechikdi</span><span><i class="is-bad"></i>kelmadi</span></div>`;
    }
    return `<div class="kc">
      ${kcCrumb()}
      <div class="kc-head"><h1 class="kc-h1">${KC_UZ.att}</h1><p class="kc-muted">${esc(ksCap(m))}${wd.length ? ` · ${esc(KC_UZ.attDays(wd.map(i => KC_UZ.days[i]).join(', ')))}` : ''}</p></div>
      ${a?.lessons ? `<div class="kc-stats">${kcStat(KC_UZ.came, String(a.present), KC_UZ.lessonWord, 'is-ok')}${kcStat(KC_UZ.late, String(a.late), KC_UZ.lessonWord, 'is-mid')}${kcStat(KC_UZ.absent, String(a.absent), KC_UZ.lessonWord, 'is-bad')}</div>` : ''}
      <section class="kc-card kc-pad">
        <div class="kc-card-h is-flat"><b>${esc(ksCap(m))}</b><b class="${kcTone(a?.percent)}">${ksPct(a?.percent)}</b></div>
        ${cal}
      </section>
      ${(c.attendanceHistory || []).length ? `<section class="kc-card">${c.attendanceHistory.map(h => `<div class="kc-line"><span>${esc(ksCap(ksMonthName(h.month)))}</span><b class="${kcTone(h.percent)}">${h.attended} / ${h.lessons} · ${ksPct(h.percent)}</b></div>`).join('')}</section>` : ''}
    </div>`;
  }

  function kcRankScreen() {
    const c = state.course;
    if (!c?.enabled) return `<div class="center-note"><span class="spinner"></span></div>`;
    const board = (c.leaderboard?.rows || []).filter(r => r.rank);
    const me = board.find(r => r.self);
    const above = me ? [...board].reverse().find(r => r.rank < me.rank) : null;
    const gap = above ? Math.max(1, Math.round(above.percent - me.percent)) : 0;
    const byPlan = board.some(r => r.plan);
    return `<div class="kc">
      ${kcCrumb()}
      <div class="kc-head"><h1 class="kc-h1">${KC_UZ.rank} · ${esc(c.level)}</h1><p class="kc-muted">${esc(ksCap(ksMonthName(c.leaderboard?.month)))} · ${KC_UZ.rankBy(byPlan)}</p></div>
      ${me ? `<section class="kc-gold"><span class="kc-gold-ic">${icon('trophy')}</span><span><b>${KC_UZ.place(me.rank)}</b><small>${above ? esc(KC_UZ.gap(above.rank, gap)) : KC_UZ.first}</small></span></section>` : ''}
      <section class="kc-card">
        <div class="kc-card-h"><b>${esc(KC_UZ.group(c.level))}</b><span>${KC_UZ.people(board.length)}</span></div>
        ${board.map(r => `<div class="kc-rank ${r.self ? 'is-me' : ''}"><b class="kc-rank-n is-${r.rank <= 3 ? `m${r.rank}` : 'n'}">${r.rank}</b><span>${esc(r.name)}${r.self ? ` <small>(${KS_UZ.you})</small>` : ''}</span><b class="${kcTone(r.percent)}">${ksPct(r.percent)}</b></div>`).join('') || `<p class="kc-muted kc-pad">—</p>`}
      </section>
    </div>`;
  }

  function kcPayScreen() {
    const c = state.course;
    if (!c?.enabled) return `<div class="center-note"><span class="spinner"></span></div>`;
    const pay = c.payment;
    const money = n => `${Number(n || 0).toLocaleString('ru-RU')} so‘m`;
    const toneOf = x => (x.status === 'paid' || x.status === 'advance' || x.status === 'free' ? 'is-ok' : x.status === 'partial' ? 'is-mid' : x.status === 'upcoming' ? 'is-none' : 'is-bad');
    const word = x => ({ paid: '✓ to‘langan', advance: '✓ oldindan', partial: 'qisman', due: 'to‘lanmagan', overdue: 'to‘lanmagan', upcoming: '—', free: 'bepul' }[x.status] || x.status);
    const dueDay = pay?.dueDay || 10;
    const head = pay ? (() => {
      const m = ksCap(ksMonthName(pay.month));
      const tone = toneOf(pay);
      const text = pay.status === 'free' ? `${m}: bepul o‘qiysiz` : tone === 'is-ok' ? KC_UZ.paid(m) : pay.status === 'partial' ? KC_UZ.partial(m) : pay.overdue ? KC_UZ.overdue(m) : KC_UZ.due(m);
      const sub = [pay.fee ? money(pay.fee) : '', pay.paid && tone !== 'is-ok' ? `to‘langan ${money(pay.paid)}` : '', pay.lastPaidAt && tone === 'is-ok' ? kcDate(String(pay.lastPaidAt).slice(0, 10)) : ''].filter(Boolean).join(' · ');
      return `<section class="kc-card kc-pay"><span class="kc-pay-ic ${tone}">${tone === 'is-ok' ? icon('tick') : icon('clock')}</span><span><b>${esc(text)}</b>${sub ? `<small>${esc(sub)}</small>` : ''}</span></section>`;
    })() : '';
    const nextMonth = pay?.month ? (() => { const [y, mo] = pay.month.split('-').map(Number); return ksMonthName(`${mo === 12 ? y + 1 : y}-${String(mo === 12 ? 1 : mo + 1).padStart(2, '0')}`); })() : '';
    const list = [pay, ...(c.paymentHistory || [])].filter(Boolean);
    return `<div class="kc">
      ${kcCrumb()}
      <div class="kc-head"><h1 class="kc-h1">${KC_UZ.pay}</h1><p class="kc-muted">${esc(KC_UZ.payEvery(dueDay))}</p></div>
      ${head}
      ${pay && (pay.status === 'paid' || pay.status === 'advance') && !pay.free && nextMonth ? `<p class="kc-note is-mid">${esc(KC_UZ.nextPay(nextMonth, dueDay))}</p>` : ''}
      ${list.length ? `<p class="kc-label">${KC_UZ.history}</p><section class="kc-card">${list.map(x => `<div class="kc-line"><span>${esc(ksCap(ksMonthName(x.month)))}</span><b class="${toneOf(x)}">${x.paid && x.status !== 'paid' ? `${esc(money(x.paid))} · ` : ''}${esc(word(x))}</b></div>`).join('')}</section>` : `<section class="kc-card kc-pad"><p class="kc-muted">—</p></section>`}
    </div>`;
  }

  root.addEventListener('click', event => {
    const el = event.target.closest('[data-kc-day], [data-kc-item]');
    if (!el || !root.contains(el)) return;
    event.preventDefault();
    if (el.dataset.kcDay !== undefined) { state.kcDay = Number(el.dataset.kcDay); return render(); }
    const [d, j] = el.dataset.kcItem.split('|').map(Number);
    return runPlanAction(state.course?.week?.days?.[d]?.items?.[j]?.action);
  });

  function kursHwScreen() {
    const c = state.course;
    if (!c?.enabled) return `<div class="center-note"><span class="spinner"></span></div>`;
    const p = ksPlan();
    if (!p?.pilot || !p.sections?.length) return `<div class="ks"><div class="ks-page-h"><h1>${KS_UZ.hwTitle}</h1></div><section class="card ks-card"><p class="muted">${KS_UZ.noPlan}</p></section></div>`;
    const sec = p.sections.find(s => s.key === state.planSec) || p.sections[0];
    return `<div class="ks">
      ${examHubOn() ? kcCrumb() : ''}
      <div class="ks-page-h"><h1>${KS_UZ.hwTitle}</h1><span>${esc(p.level)} · ${esc(String(p.month))}-oy</span></div>
      <div class="ks-pills" role="tablist" aria-label="${KS_UZ.sections}">${p.sections.map(s => `<button role="tab" aria-selected="${s.key === sec.key}" class="${s.key === sec.key ? 'is-on' : ''}" data-kurs-sec="${esc(s.key)}">${esc(s.name)}</button>`).join('')}</div>
      <section class="card ks-card ks-sec-head">
        <div class="ks-h"><h2>${esc(sec.now || sec.name)}</h2><b style="color:${sec.pct === null || sec.pct === undefined ? 'var(--ink-faint)' : ksInk(sec.pct)}">${ksPct(sec.pct)}</b></div>
        ${ksBar(sec.pct)}${plState(sec) ? `<div>${plState(sec)}</div>` : ''}
      </section>
      <div class="ks-plan">${planBody(p, sec)}</div>
    </div>`;
  }

  /** The months that have a homework result, newest first (and this month always). */
  function ksMonths(c) {
    const set = new Set([c.attendance?.month || new Date().toISOString().slice(0, 7)]);
    (c.results || []).forEach(r => set.add(String(r.date).slice(0, 7)));
    return [...set].filter(Boolean).sort().reverse();
  }

  function kursResScreen() {
    if (examHubOn() && state.screen === 'kurs-res') return kcResScreen();
    const c = state.course;
    if (!c?.enabled) return `<div class="center-note"><span class="spinner"></span></div>`;
    const months = ksMonths(c);
    const month = months.includes(state.kursMonth) ? state.kursMonth : months[0];
    const thisMonth = month === (c.attendance?.month || new Date().toISOString().slice(0, 7));
    const inMonth = (c.results || []).filter(r => String(r.date).startsWith(month)).reverse();
    const vals = inMonth.flatMap(r => (c.skills || []).map(k => r.skills?.[k])).filter(v => v !== null && v !== undefined);
    const avg = vals.length ? Math.round((vals.reduce((a, b) => a + b, 0) / vals.length) * 10) / 10 : null;
    const me = c.leaderboard?.rows?.find(r => r.self);
    const ranked = (c.leaderboard?.rows || []).filter(r => r.rank).length;
    const att = thisMonth ? c.attendance : (c.attendanceHistory || []).find(h => h.month === month);
    const dayName = d => { const dt = new Date(`${d}T12:00:00`); return `${dt.getDate()}-${UZ_MONTHS_LOWER[dt.getMonth()]}, ${KS_UZ.weekdays[dt.getDay()]}`; };

    const hw = inMonth.length ? inMonth.map(r => {
      const sk = (c.skills || []).filter(k => r.skills?.[k] !== null && r.skills?.[k] !== undefined);
      const dayAvg = sk.length ? Math.round(sk.reduce((a, k) => a + r.skills[k], 0) / sk.length) : null;
      return `<div class="ks-hw"><div class="ks-hw-top"><b>${esc(dayName(r.date))}</b><b style="color:${dayAvg === null ? 'inherit' : ksInk(dayAvg)}">${ksPct(dayAvg)}</b></div>
        ${r.title || r.note ? `<small>${esc([r.title, r.note].filter(Boolean).join(' · '))}</small>` : ''}
        <div class="ks-hw-chips">${sk.map(k => `<span style="color:${ksInk(r.skills[k])};border-color:${pctColor(r.skills[k])}">${esc(KS_UZ.skills[k] || k)} ${Math.round(r.skills[k])}</span>`).join('')}</div></div>`;
    }).join('') : `<p class="muted">${KS_UZ.noHomework}</p>`;

    // Books with results only (a book not started yet would be a wall of empty boxes).
    const tracks = (c.vocab?.tracks || []).filter(t => t.list?.some(u => u.percent !== null));
    const units = tracks.map(t => {
      const weak = t.list.filter(u => u.percent !== null && u.percent < KS_PASS).map(u => `Unit ${u.unit}`);
      return `<div class="ks-units-book">${tracks.length > 1 || t.book ? `<p class="ks-sub">${esc(t.book?.title || '')}${t.average !== null && t.average !== undefined ? ` · ${KS_UZ.unitsAvg(Math.round(t.average))}` : ''}</p>` : ''}
        <div class="ks-units">${t.list.map(u => `<span class="ks-unit ${u.percent === null ? 'is-empty' : ''}" ${u.percent === null ? '' : `style="background:${pctTint(u.percent)};color:${ksInk(u.percent)}"`}>U${u.unit}<b>${u.percent === null ? '—' : Math.round(u.percent)}</b></span>`).join('')}</div>
        ${weak.length ? `<p class="ks-weak">${esc(KS_UZ.repeat(weak.join(', ')))}</p>` : ''}</div>`;
    }).join('');

    let cal = '';
    if (thisMonth && c.attendance?.lessons) {
      const a = c.attendance; const [y, mo] = a.month.split('-').map(Number);
      const days = new Date(y, mo, 0).getDate(); const lead = (new Date(y, mo - 1, 1).getDay() + 6) % 7;
      const marks = Object.fromEntries(a.days.map(d => [d.date, d.status]));
      const cells = Array.from({ length: lead }, () => '<span></span>');
      for (let d = 1; d <= days; d += 1) { const st = marks[`${a.month}-${String(d).padStart(2, '0')}`]; cells.push(`<span class="${st ? `is-${st}` : ''}">${d}</span>`); }
      cal = `<section class="card ks-card"><div class="ks-h"><h2>${KS_UZ.attendance(ksMonthName(a.month))}</h2><b style="color:${ksInk(a.percent)}">${ksPct(a.percent)}</b></div>
        <div class="ks-cal">${['Du', 'Se', 'Ch', 'Pa', 'Ju', 'Sh', 'Ya'].map(d => `<i>${d}</i>`).join('')}${cells.join('')}</div>
        <p class="ks-legend"><span class="is-present"></span>keldi <span class="is-late"></span>kechikdi <span class="is-absent"></span>kelmadi</p>
        ${(c.attendanceHistory || []).length ? `<div class="ks-rows"><p class="ks-sub">${KS_UZ.attPrev}</p>${c.attendanceHistory.map(h => `<div><span>${esc(ksCap(ksMonthName(h.month)))}</span><b style="color:${ksInk(h.percent)}">${h.attended} / ${h.lessons} · ${ksPct(h.percent)}</b></div>`).join('')}</div>` : ''}
      </section>`;
    }

    const money = n => `${Number(n || 0).toLocaleString('ru-RU')} so‘m`;
    const payWord = st => ({ paid: '✓', advance: '✓', partial: 'qisman', due: 'to‘lanmagan', overdue: 'to‘lanmagan', upcoming: '—', free: 'bepul' }[st] || st);
    const pays = [c.payment, ...(c.paymentHistory || [])].filter(Boolean);
    const payCard = pays.length ? `<section class="card ks-card"><div class="ks-h"><h2>${KS_UZ.payments}</h2></div>
      <div class="ks-rows">${pays.map(x => `<div class="${x.status === 'paid' || x.status === 'advance' || x.status === 'free' ? 'is-ok' : x.status === 'partial' ? 'is-mid' : 'is-bad'}"><span>${esc(ksCap(ksMonthName(x.month)))}</span><b>${x.paid ? money(x.paid) : ''} ${payWord(x.status)}</b></div>`).join('')}</div></section>` : '';

    const board = (c.leaderboard?.rows || []).filter(r => r.rank);
    const rankCard = board.length ? `<details class="card ks-card ks-board"><summary><span>${KS_UZ.ranking} · ${esc(c.level)}</span><b>${me?.rank ? `${me.rank}-o‘rin` : ''}</b></summary>
      <ol>${board.map(r => `<li class="${r.self ? 'is-me' : ''}"><span>${r.rank}</span><span>${esc(r.name)}${r.self ? ` <small>(${KS_UZ.you})</small>` : ''}</span><b style="color:${ksInk(r.percent)}">${ksPct(r.percent)}</b></li>`).join('')}</ol></details>` : '';

    return `<div class="ks">
      ${examHubOn() ? kcCrumb() : ''}
      <div class="ks-page-h"><h1>${examHubOn() ? KC_UZ.marks : KS_UZ.resTitle}</h1>
        ${months.length > 1 ? `<label class="ks-month"><span class="sr-only">Oy</span><select data-kurs-month>${months.map(m => `<option value="${m}" ${m === month ? 'selected' : ''}>${esc(ksCap(ksMonthName(m)))} ${m.slice(0, 4)}</option>`).join('')}</select></label>` : `<span>${esc(ksCap(ksMonthName(month)))}</span>`}</div>
      <div class="ks-stat3">
        <span><small>O‘rtacha</small><b style="color:${avg === null ? 'inherit' : ksInk(avg)}">${ksPct(avg)}</b><small>${inMonth.length} ta vazifa</small></span>
        <span class="is-gold"><small>${KS_UZ.rank} · ${esc(c.level)}</small><b>${thisMonth && me?.rank ? `${me.rank}-o‘rin` : '—'}</b><small>${thisMonth && ranked ? `${ranked} nafardan` : ''}</small></span>
        <span><small>Davomat</small><b style="color:${att?.percent === null || att?.percent === undefined ? 'inherit' : ksInk(att.percent)}">${ksPct(att?.percent)}</b><small>${att?.lessons ? `${att.attended} / ${att.lessons} dars` : ''}</small></span>
      </div>
      <div class="ks-grid">
        <section class="card ks-card"><div class="ks-h"><h2>${KS_UZ.homework}</h2><span>${KS_UZ.byTeacher}</span></div><div class="ks-hws">${hw}</div></section>
        <div class="ks-col">
          ${units ? `<section class="card ks-card"><div class="ks-h"><h2>${KS_UZ.units}</h2>${c.vocab?.overall?.average !== null && c.vocab?.overall?.average !== undefined ? `<b style="color:${ksInk(c.vocab.overall.average)}">${KS_UZ.unitsAvg(Math.round(c.vocab.overall.average))}</b>` : ''}</div>${units}</section>` : ''}
          ${cal}
          ${rankCard}
          ${payCard}
        </div>
      </div>
    </div>`;
  }

  root.addEventListener('click', event => {
    const sw = event.target.closest('[data-space]');
    if (sw && root.contains(sw)) {
      event.preventDefault();
      store.set('space', sw.dataset.space === 'imtihon' ? 'imtihon' : 'kurs');
      if (sw.dataset.space === 'imtihon') return loadDashboard();
      return openKurs('kurs');
    }
    const sec = event.target.closest('[data-kurs-sec]');
    if (sec && root.contains(sec)) {
      event.preventDefault();
      if (state.screen === 'kurs-hw') { state.planSec = sec.dataset.kursSec; return render(); }
      return openKursHw(sec.dataset.kursSec);
    }
  });
  root.addEventListener('change', event => {
    const sel = event.target.closest('[data-kurs-month]');
    if (sel && root.contains(sel)) setState({ kursMonth: sel.value });
  });

  // ------------------------------------------------------------ study plan
  //
  // "Mening rejam" (2026-12-01, STUDY-PLAN.md): for students in the pilot, Home
  // opens with their level's plan — the overall %, today's tasks and the six
  // sections; a section opens its own page. Everyone else never sees it.

  const PL_UZ = {
    title: 'Mening rejam',
    overall: 'Umumiy o‘zlashtirish',
    overallSub: 'Bo‘limlar o‘rtachasi. Bugungacha bajarilishi kerak bo‘lgan, ammo qilinmagan vazifa 0% hisoblanadi.',
    onPlan: 'Reja bo‘yicha',
    // A group's homework paused by the teacher (holidays, 2026-12-17).
    paused: '⏸ Ta’til: vazifalar to‘xtatilgan',
    behind: 'Orqada',
    month: (m, n) => `${m}-oy · ${n} oydan`,
    today: 'Bugungi vazifalar',
    todayDone: (d, n) => `${d} / ${n} bajarildi`,
    todayEmpty: 'Bugungi vazifalar bajarildi — barakalla!',
    sections: 'Bo‘limlar',
    soon: 'Tez orada',
    noMarks: 'Hali baho yo‘q',
    back: 'Rejam',
    marked: 'Ustoz baholagan vazifalar',
    teacherMarks: 'Bu bo‘limni ustozingiz har bir uyga vazifadan keyin foizda baholaydi.',
    vocabRule: pass => `Har bir unitdan keyin natija chiqadi. Keyingi unit ${pass}% dan keyin ochiladi. ${pass}% dan past bo‘lsa — avval xato so‘zlarni Xatolarimda o‘rganasiz, keyin bir marta qayta topshirasiz.`,
    state: { passed: 'o‘tdi', done: 'topshirildi', learn: 'Xatolarim', retake: 'qayta topshirish', stuck: 'ustozga ayting', open: 'topshirish', locked: '' },
    vocabRuleOpen: 'Barcha unitlar ochiq. Har bir unit bir marta topshiriladi — natija qanday bo‘lishidan qat’i nazar ustozingizga yoziladi. Natijani umumiy test bilan oshirishingiz mumkin.',
    teacherPassed: 'ustoz belgiladi'
  };
  const plColor = key => ({ vocab: '#4f46e5', grammar: '#0f766e', listening: '#c2410c', reading: '#7c3aed', writing: '#0369a1', speaking: '#8a5a00', xatolarim: '#b91c1c' }[key] || '#4f46e5');
  const plSecName = key => ({ vocab: 'Lug‘at', grammar: 'Grammar', listening: 'Listening', reading: 'Reading', writing: 'Writing', speaking: 'Speaking', xatolarim: 'Xatolarim' }[key] || key);

  function plRing(pct) {
    const r = 44, c = 2 * Math.PI * r, v = Math.max(0, Math.min(100, pct || 0));
    return `<div class="pl-ring" role="img" aria-label="${PL_UZ.overall}: ${pct ?? 0}%">
      <svg viewBox="0 0 104 104" aria-hidden="true"><circle cx="52" cy="52" r="${r}" class="pl-ring-bg"/><circle cx="52" cy="52" r="${r}" class="pl-ring-fg" stroke-dasharray="${((c * v) / 100).toFixed(1)} ${c.toFixed(1)}" transform="rotate(-90 52 52)"/></svg>
      <b>${pct === null || pct === undefined ? '—' : `${pct}%`}</b></div>`;
  }
  const plState = s => (s.state === 'behind' ? `<span class="pl-state is-behind">${esc(s.behind || PL_UZ.behind)}</span>`
    : s.state === 'on' ? `<span class="pl-state is-on">${PL_UZ.onPlan}</span>` : '');

  function plSectionCard(s) {
    const pct = s.pct === null || s.pct === undefined ? null : s.pct;
    return `<button class="pl-sec" data-plan-sec="${esc(s.key)}" style="--sec:${plColor(s.key)}">
      <span class="pl-sec-top"><span class="pl-sec-name">${esc(s.name)}</span><b>${pct === null ? '—' : `${pct}%`}</b></span>
      <span class="pl-bar"><span style="width:${pct || 0}%"></span></span>
      <span class="pl-sec-now">${esc(s.now || (s.coming || []).join(', '))}</span>
      ${plState(s) || (pct === null ? `<span class="pl-state">${s.active ? PL_UZ.noMarks : PL_UZ.soon}</span>` : '')}
    </button>`;
  }

  function plTasks(p) {
    const list = p.today || [];
    const counted = list.filter(t => !t.info);
    const done = counted.filter(t => t.done).length;
    const rows = list.map((t, i) => `<div class="pl-task ${t.done ? 'is-done' : ''}" style="--sec:${plColor(t.section)}">
        <span class="pl-dot" aria-hidden="true">${t.done ? icon('check') : ''}</span>
        <span class="pl-task-t"><small>${esc(plSecName(t.section))}</small><b>${esc(t.title)}</b><span>${esc(t.sub)}</span></span>
        ${t.action && t.cta ? `<button class="btn btn-sm" data-plan-task="${i}">${esc(t.cta)}</button>` : ''}
      </div>`).join('');
    return `<section class="pl-block">
      <div class="pl-h"><h2>${PL_UZ.today}</h2>${counted.length ? `<span>${PL_UZ.todayDone(done, counted.length)}</span>` : ''}</div>
      ${list.length ? `<div class="pl-tasks">${rows}</div>` : `<p class="muted">${PL_UZ.todayEmpty}</p>`}
    </section>`;
  }

  function planHome() {
    const p = state.plan;
    if (!p?.pilot || courseOn()) return '';   // Kurs students have the plan in their Kurs space
    return `<section class="card pl-card">
      <div class="pl-head">
        <div><p class="pl-kicker">${esc(p.level)} · ${esc(PL_UZ.month(p.month, p.months))}</p><h2>${PL_UZ.title}</h2></div>
        ${p.paused ? `<span class="pl-state is-on">${PL_UZ.paused}</span>` : p.onPlan === null || p.onPlan === undefined ? '' : `<span class="pl-state ${p.onPlan ? 'is-on' : 'is-behind'}">${p.onPlan ? PL_UZ.onPlan : PL_UZ.behind}</span>`}
      </div>
      <div class="pl-overall">${plRing(p.overall)}<p><b>${PL_UZ.overall}</b><span>${PL_UZ.overallSub}</span></p></div>
      ${plTasks(p)}
      <section class="pl-block">
        <div class="pl-h"><h2>${PL_UZ.sections}</h2></div>
        <div class="pl-grid">${(p.sections || []).map(plSectionCard).join('')}</div>
      </section>
    </section>`;
  }

  async function openPlan(sec = 'vocab') {
    if (inKurs()) return openKursHw(sec);
    go('plan', { planSec: sec });
    try { state.plan = await api('/plan/me'); } catch (error) { state.error = error.message; }
    if (state.screen === 'plan') render();
  }

  function planScreen() {
    const p = state.plan;
    if (!p) return `<div class="center-note"><span class="spinner"></span></div>`;
    if (!p.pilot) return `<p class="muted">${PL_UZ.soon}</p>`;
    const sec = (p.sections || []).find(s => s.key === state.planSec) || p.sections?.[0];
    if (!sec) return '';
    const head = `<button class="crumb" data-go="dashboard">${icon('left')} ${PL_UZ.back}</button>
      <section class="pl-page-head" style="--sec:${plColor(sec.key)}">
        <div><p class="pl-kicker">${esc(sec.name)} · ${esc(p.level)}</p><h1>${esc(sec.now || sec.name)}</h1></div>
        <div class="pl-page-pct"><b>${sec.pct === null || sec.pct === undefined ? '—' : `${sec.pct}%`}</b>${plState(sec)}</div>
      </section>
      <div class="pl-tabs" role="tablist">${(p.sections || []).map(s => `<button role="tab" aria-selected="${s.key === sec.key}" class="${s.key === sec.key ? 'is-on' : ''}" data-plan-sec="${esc(s.key)}" style="--sec:${plColor(s.key)}">${esc(s.name)}</button>`).join('')}</div>`;
    return head + planBody(p, sec);
  }

  /** One section's homework: the vocabulary books, the stories, the videos, the speaking questions, the teacher's marks. Shared by "Rejam" and the Kurs space's Vazifalar. */
  function planBody(p, sec) {
    const coming = (sec.coming || []).map(c => `<div class="pl-soon">${icon('lock')}<span><b>${esc(c)}</b><small>${PL_UZ.soon}</small></span></div>`).join('');
    if (sec.key === 'vocab') return planVocab(p) + coming;
    if (sec.key === 'reading' && p.reading?.stories?.length) return planReading(p) + coming;
    const marks = sec.marks || [];
    return `
      ${sec.key === 'speaking' && (p.speaking?.tracks?.length || p.speaking?.lesley) ? planSpeaking(p) : ''}
      ${sec.key === 'listening' && p.listening?.videos?.length ? planListening(p) : ''}
      ${sec.key === 'listening' && p.listening?.dictation?.length ? planDictation(p) : ''}
      ${sec.key === 'listening' && p.listening?.typing ? planTyping(p) : ''}
      ${sec.key === 'grammar' && p.grammar?.units?.length ? planGrammar(p) : ''}
      ${sec.key === 'writing' && p.kino?.parts?.length ? planKino(p) : ''}
      ${sec.active ? `<section class="card pl-block"><div class="pl-h"><h2>${PL_UZ.marked}</h2></div>
        <p class="muted" style="margin-bottom:10px">${PL_UZ.teacherMarks}</p>
        ${marks.length ? `<div class="pl-marks">${marks.map(m => `<div class="pl-mark"><span><b>${esc(m.label || sec.name)}</b><small>${esc(m.date.split('-').reverse().join('.'))}${m.note ? ` · ${esc(m.note)}` : ''}</small></span><b class="${m.percent >= 80 ? 'is-good' : m.percent >= 60 ? 'is-mid' : 'is-low'}">${m.percent === 0 ? 'qilinmadi' : `${m.percent}%`}</b></div>`).join('')}</div>` : `<p class="muted">${PL_UZ.noMarks}</p>`}
      </section>` : ''}
      ${coming}`;
  }

  function planVocab(p) {
    const v = p.vocab || { books: [] };
    const books = v.books.map((b, i) => {
      const status = i < v.current ? 'is-past' : i === v.current ? 'is-now' : 'is-next';
      const passed = b.units.filter(u => u.passed).length;
      // Only the first few locked units are listed; the rest are counted.
      const firstLocked = b.units.findIndex(u => u.state === 'locked');
      const shown = firstLocked < 0 ? b.units : b.units.slice(0, firstLocked + 3);
      const hidden = b.units.length - shown.length;
      const units = shown.map(u => {
        const right = u.state === 'passed' || u.state === 'done' ? `${u.current ?? v.pass}%` : u.state === 'locked' ? icon('lock')
          : u.attempts?.length ? `${u.attempts[u.attempts.length - 1]}%` : '';
        const note = u.state === 'learn' ? `Xatolarim: ${u.openMistakes} ta so‘z` : u.teacher ? PL_UZ.teacherPassed : PL_UZ.state[u.state] || '';
        const can = u.state === 'open' || u.state === 'retake';
        const learn = u.state === 'learn';
        return `<${can || learn ? 'button' : 'div'} class="pl-unit is-${u.state}" ${can ? `data-plan-unit="${esc(b.key)}|${u.n}"` : learn ? `data-plan-mist="${esc(b.key)}"` : ''}>
          <span class="pl-unit-n">${u.n}</span>
          <span class="pl-unit-t"><b>Unit ${u.n}</b><small>${esc(note)}${note ? ' · ' : ''}${u.words} ta so‘z</small></span>
          <span class="pl-unit-r">${right}</span>
        </${can || learn ? 'button' : 'div'}>`;
      }).join('');
      return `<details class="pl-book ${status}" ${i === v.current ? 'open' : ''}>
        <summary><span><small>${i + 1}-oy</small><b>${esc(b.title)}</b></span><span>${passed} / ${b.units.length}</span></summary>
        <div class="pl-units">${wgBookLink(b.key)}${units}${hidden > 0 ? `<p class="muted" style="padding:4px 12px;font-size:13px">+ ${hidden} ta unit qulflangan</p>` : ''}</div>
      </details>`;
    }).join('');
    return `${wgEntry()}<section class="pl-rule">${esc(v.gate === false ? PL_UZ.vocabRuleOpen : PL_UZ.vocabRule(v.pass || 80))}</section>${books}${planVocabPrevious(v)}`;
  }

  /** The plan's books of the earlier levels (2026-12-15): kept with their results, for practice; not counted in the %. */
  function planVocabPrevious(v) {
    const prev = v.previous || [];
    if (!prev.length) return '';
    const levels = [...new Set(prev.map(b => b.level))];
    return `<section class="pl-prev">
      <div class="pl-h"><h2>Oldingi daraja kitoblari</h2><span>${esc(levels.join(', '))} · mashq uchun</span></div>
      <p class="muted" style="font-size:13px;margin:0 4px 8px">Bu kitoblar natijalari saqlanadi. Topshirilmagan unitlarni istalgan vaqtda topshirishingiz mumkin — bu darajaning foiziga qo‘shilmaydi.</p>
      ${prev.map(b => {
        const done = b.units.filter(u => u.state !== 'open').length;
        const units = b.units.map(u => {
          const open = u.state === 'open';
          return `<${open ? 'button' : 'div'} class="pl-unit is-${open ? 'open' : u.state}" ${open ? `data-plan-unit="${esc(b.key)}|${u.n}"` : ''}>
            <span class="pl-unit-n">${u.n}</span>
            <span class="pl-unit-t"><b>Unit ${u.n}</b><small>${open ? 'topshirish mumkin · ' : u.teacher ? `${PL_UZ.teacherPassed} · ` : ''}${u.words} ta so‘z</small></span>
            <span class="pl-unit-r">${u.current === null || u.current === undefined ? '' : `${u.current}%`}</span>
          </${open ? 'button' : 'div'}>`;
        }).join('');
        return `<details class="pl-book is-past"><summary><span><small>${esc(b.level)}</small><b>${esc(b.title)}</b></span><span>${done} / ${b.units.length}</span></summary>
          <div class="pl-units">${wgBookLink(b.key)}${units}</div></details>`;
      }).join('')}
    </section>`;
  }

  // ------------------------------------------------ word games (2026-12-14, public/word-games.js)
  // Every student since 2026-12-17: on the homework page (Vazifalar → Lug'at, and on each book) and in Klub → O'yinlar.
  const wgOk = () => Boolean(state.user);
  const wgEntry = () => (wgOk() ? `<button type="button" class="card wg-entry" data-wg-open>
      <span class="wg-entry-ic" aria-hidden="true">🎮</span><span><b>So‘z o‘yinlari</b><small>12 ta o‘yin va kunlik so‘z · so‘zlarni o‘ynab yodlang · amerikacha talaffuz</small></span><span class="wg-go">›</span></button>` : '');
  /** On a book of the homework page: its words in the games. */
  const wgBookLink = key => (wgOk() ? `<button type="button" class="wg-book-link" data-wg-open data-wg-book="${esc(key)}">🎮 Shu kitob so‘zlarini o‘yinda takrorlash</button>` : '');
  const wordGamesScreen = () => (state.wgFrom === 'speak'
    ? `<button class="crumb" data-wg-back>${icon('left')} O‘yinlar</button>`
    : `<button class="crumb" data-plan-sec="vocab">${icon('left')} Lug‘at</button>`) + '<div id="wg" data-persist="wg"></div>';
  function wgMount() {
    const el = document.getElementById('wg');
    if (!el || !window.WordGames) return;
    const book = state.wgBook || null;
    state.wgBook = null;
    window.WordGames.mount(el, { api, token: () => state.token, book });
  }
  function openWordGames(book = null) {
    state.wgBook = book;
    // Back to where the student came from: Klub's games, or the vocabulary homework.
    state.wgFrom = state.screen === 'speak' ? 'speak' : 'plan';
    go('word-games');
  }
  root.addEventListener('click', event => {
    if (event.target.closest('[data-wg-back]')) { event.preventDefault(); ch.tab = 'games'; go('speak'); return; }
    const open = event.target.closest('[data-wg-open]');
    if (!open) return;
    event.preventDefault();
    event.stopPropagation();
    openWordGames(open.dataset.wgBook || null);
  });

  // ------------------------------------------------ reading stories (2026-12-02)

  function planReading(p) {
    const r = p.reading;
    const rows = r.stories.map(st => {
      const can = st.state !== 'locked';
      const right = st.passed ? `${st.teacher && (st.best ?? 0) < r.pass ? '✓' : `${st.best}%`}` : st.best !== null ? `${st.best}%` : st.state === 'locked' ? icon('lock') : '';
      const note = st.passed ? (st.teacher ? PL_UZ.teacherPassed : 'o‘tdi') : st.attempts.length ? `${st.attempts.length} ta urinish · ${r.pass}% kerak` : st.state === 'open' ? 'o‘qish' : '';
      return `<${can ? 'button' : 'div'} class="pl-unit is-${st.passed ? 'passed' : st.attempts.length ? 'retake' : st.state}" ${can ? `data-plan-story="${st.n}"` : ''}>
        <span class="pl-unit-n">${st.n}</span>
        <span class="pl-unit-t"><b>${esc(st.title)}</b><small>${st.topic ? `<span class="rd-topic rd-t-${esc(st.topic.toLowerCase())}">${esc(RD_TOPIC[st.topic] || st.topic)}</span> ` : ''}${st.week}-hafta${note ? ` · ${esc(note)}` : ''}</small></span>
        <span class="pl-unit-r">${right}</span></${can ? 'button' : 'div'}>`;
    });
    const firstLocked = r.stories.findIndex(st => st.state === 'locked');
    if (r.stories.some(st => st.topic)) {
      return `<section class="pl-rule">IELTS uslubidagi matnlar: ta’lim, texnologiya, ekologiya, sog‘liq, ish, jinoyat va boshqa foydali mavzular. Matnni o‘qing — notanish so‘zga bossangiz, tarjimasi chiqadi. Keyin 10 ta savolga javob bering: ${r.pass}% (10 tadan 8 ta) bo‘lsa, keyingi matn ochiladi. Qayta urinish mumkin.</section>
      <div class="pl-units">${(firstLocked < 0 ? rows : rows.slice(0, firstLocked + 3)).join('')}${rows.length > (firstLocked < 0 ? rows.length : firstLocked + 3) ? `<p class="muted" style="padding:4px 12px;font-size:13px">+ ${rows.length - firstLocked - 3} ta matn qulflangan</p>` : ''}</div>`;
    }
    const shown = firstLocked < 0 ? rows : rows.slice(0, firstLocked + 3);
    return `<section class="pl-rule">Hikoyani o‘qing, keyin 10 ta savolga javob bering. ${r.pass}% (10 tadan 8 ta) to‘g‘ri bo‘lsa, keyingi hikoya ochiladi. Qayta urinish mumkin.</section>
      <div class="pl-units">${shown.join('')}${rows.length > shown.length ? `<p class="muted" style="padding:4px 12px;font-size:13px">+ ${rows.length - shown.length} ta hikoya qulflangan</p>` : ''}</div>`;
  }

  async function openStory(n) {
    go('story', { story: null, storyResult: null, storyAnswers: {} });
    try { setState({ story: await api(`/plan/story/${n}`) }); }
    catch (error) { setState({ error: error.message, screen: 'plan', planSec: 'reading' }); }
  }

  function storyScreen() {
    const st = state.story;
    if (!st) return `<div class="center-note"><span class="spinner"></span></div>`;
    if (st.gloss) return passageScreen(st);
    const res = state.storyResult;
    const ans = state.storyAnswers || {};
    const mark = i => (res ? (res.correct[i] ? '<span class="st-ok" aria-label="to‘g‘ri">✓</span>' : '<span class="st-no" aria-label="noto‘g‘ri">✗</span>') : '');
    const qs = st.questions.map(q => {
      const right = res?.answers ? `<small class="st-right">To‘g‘ri javob: <b>${esc(res.answers[q.i])}</b></small>` : '';
      if (q.type === 'mc') {
        return `<fieldset class="st-q ${res ? (res.correct[q.i] ? 'is-ok' : 'is-no') : ''}"><legend>${q.i + 1}. ${esc(q.q)} ${mark(q.i)}</legend>
          <div class="st-opts">${q.options.map(o => `<label class="st-opt"><input type="radio" name="sq${q.i}" value="${o.id}" ${String(ans[q.i]) === String(o.id) ? 'checked' : ''} ${res ? 'disabled' : ''}><span>${esc(o.text)}</span></label>`).join('')}</div>${right}</fieldset>`;
      }
      return `<div class="st-q ${res ? (res.correct[q.i] ? 'is-ok' : 'is-no') : ''}"><label for="sq${q.i}">${q.i + 1}. ${esc(q.q)} ${mark(q.i)}</label>
        <input id="sq${q.i}" name="sq${q.i}" class="st-gap" autocomplete="off" autocapitalize="off" spellcheck="false" value="${esc(ans[q.i] ?? '')}" ${res ? 'disabled' : ''} placeholder="so‘zni yozing">${right}</div>`;
    }).join('');
    const next = st.lr ? lrNextOf(st) : (list => { const i = list.findIndex(x => x.n === st.n); return i >= 0 ? list[i + 1] || null : null; })(state.plan?.reading?.stories || []);   // the next in the list (numbers can skip after a removal)
    const nextAttr = n => (st.lr ? `data-lr-open="${esc(st.lr)}|${n}"` : `data-plan-story="${n}"`);
    const retryAttr = st.lr ? `data-lr-open="${esc(st.lr)}|${st.n}"` : `data-story-retry="${st.n}"`;
    const listAttr = st.lr ? `data-lr-level="${esc(st.lr)}"` : 'data-plan-sec="reading"';
    const result = res ? `<section class="card st-result ${res.passed ? 'is-pass' : 'is-fail'}" role="status">
        <b>${res.right} / ${res.total} · ${res.percent}%</b>
        <span>${res.passed ? 'Barakalla! Hikoya o‘tildi.' : `O‘tish uchun ${res.pass}% kerak. Hikoyani yana bir bor o‘qing va qayta urinib ko‘ring.`}</span>
        <div class="row" style="gap:8px;flex-wrap:wrap;margin-top:10px">
          ${res.passed && next ? `<button class="btn" ${nextAttr(next.n)}>Keyingi hikoya</button>` : ''}
          ${res.passed ? '' : `<button class="btn" ${retryAttr}>Qayta urinish</button>`}
          <button class="btn btn-ghost" ${listAttr}>Hikoyalar</button>
        </div></section>` : '';
    return `<button class="crumb" ${listAttr}>${icon('left')} ${st.lr ? `${LR_UZ.title} · ${esc(st.lr)}` : 'Hikoyalar'}</button>
      ${result}
      <article class="st">
        <p class="pl-kicker" style="color:#7c3aed">Reading · ${st.lr ? `${LR_UZ.title} ${esc(st.lr)} · ` : ''}Hikoya ${st.n}${st.week ? ` · ${st.week}-hafta` : ''}${st.best !== null && st.best !== undefined ? ` · eng yaxshi natija ${st.best}%` : ''}</p>
        <h1>${esc(st.title)}</h1>
        <div class="st-text">${st.text.map(t => `<p>${esc(t)}</p>`).join('')}</div>
        <details class="st-words"><summary>So‘zlar (${st.words.length})</summary><table>${st.words.map(w => `<tr><td>${esc(w.en)}</td><td>${esc(w.uz)}</td></tr>`).join('')}</table></details>
      </article>
      <form id="story-form" class="st-test">
        <h2>Test · 10 ta savol</h2>
        ${qs}
        ${res ? '' : `<button class="btn btn-block" type="submit" ${state.storyBusy ? 'disabled' : ''}>${state.storyBusy ? 'Tekshirilmoqda…' : 'Tekshirish'}</button>`}
      </form>`;
  }

  // ------------------------------------------------ reading: IELTS Passage 1 style (2026-12-13)
  //
  // Jamshid: readings that teach about the world (Education, Technology, Environment, Health, Work,
  // Crime…) and give ideas for essays; tap any word for its Uzbek meaning; topic words highlighted;
  // a professional, easy-to-read page. Paragraphs are lettered A, B, C… as in IELTS.

  const RD_TOPIC = { Health: 'Sog‘liq', Education: 'Ta’lim', Environment: 'Ekologiya', Technology: 'Texnologiya', Work: 'Ish', Crime: 'Jinoyat' };
  const RD_WORD = /[\p{L}]+(?:['’][\p{L}]+)?/gu;
  const rdKey = w => w.toLowerCase().replace(/’/g, "'");

  /** One paragraph as HTML: each word tappable, the topic words (and phrases) highlighted. */
  function rdParagraph(text, marks, seen = new Set()) {
    const low = text.toLowerCase();
    const taken = [];
    marks.forEach((m, mi) => {
      if (seen.has(m.en)) return;   // each topic word is highlighted once, where it first appears
      const re = new RegExp(`(?<![\\p{L}])${m.f.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}(?![\\p{L}])`, 'gu');
      let x;
      while ((x = re.exec(low))) {
        const a = x.index, b = a + m.f.length;
        if (!taken.some(t => a < t.b && b > t.a)) { taken.push({ a, b, mi }); break; }
      }
    });
    taken.sort((p, q) => p.a - q.a);
    // only the first place of each word in this paragraph, and not again in later ones
    const first = taken.filter((t, k) => taken.findIndex(u => marks[u.mi].en === marks[t.mi].en) === k);
    taken.length = 0; taken.push(...first);
    first.forEach(t => seen.add(marks[t.mi].en));
    const words = (from, to) => esc(text.slice(from, to)).replace(RD_WORD, w => `<span class="rd-w" data-w="${esc(rdKey(w))}">${w}</span>`);
    let out = '', at = 0;
    for (const t of taken) {
      out += words(at, t.a) + `<mark class="rd-v" data-v="${t.mi}">${words(t.a, t.b)}</mark>`;
      at = t.b;
    }
    return out + words(at, text.length);
  }

  function passageScreen(st) {
    const res = state.storyResult;
    const ans = state.storyAnswers || {};
    const topic = st.topic || '';
    const minutes = Math.max(1, Math.round((st.length || 180) / ({ 1: 110, 2: 130, 3: 150 }[st.gapWords] || 120)));
    const tick = i => (res ? (res.correct[i] ? '<span class="st-ok" aria-label="to‘g‘ri">✓</span>' : '<span class="st-no" aria-label="noto‘g‘ri">✗</span>') : '');
    const right = i => (res?.answers ? `<small class="st-right">To‘g‘ri javob: <b>${esc(res.answers[i])}</b></small>` : '');
    const state_ = i => (res ? (res.correct[i] ? 'is-ok' : 'is-no') : '');
    // Questions in runs of one kind, each with the IELTS instruction.
    const groups = [];
    for (const q of st.questions) (groups.length && groups[groups.length - 1].type === q.type ? groups[groups.length - 1].qs.push(q) : groups.push({ type: q.type, qs: [q] }));
    const HEAD = {
      tfng: ['Do the following statements agree with the information in the passage?', 'Matnga ko‘ra: TRUE — to‘g‘ri, FALSE — noto‘g‘ri, NOT GIVEN — matnda aytilmagan.'],
      mc: ['Choose the correct answer, A, B or C.', 'To‘g‘ri javobni tanlang.'],
      gap: st.gapWords >= 3 ? ['Complete the sentences. Write NO MORE THAN THREE WORDS AND/OR A NUMBER from the passage.', 'Matndan ko‘pi bilan uch so‘z yoki raqam yozing.']
        : st.gapWords === 2 ? ['Complete the sentences. Write NO MORE THAN TWO WORDS AND/OR A NUMBER from the passage.', 'Matndan ko‘pi bilan ikki so‘z yoki raqam yozing.']
          : ['Complete the sentences. Write ONE WORD AND/OR A NUMBER from the passage.', 'Matndan bitta so‘z yoki raqam yozing.']
    };
    const body = g => g.qs.map(q => {
      if (q.type === 'tfng') {
        return `<fieldset class="rd-q ${state_(q.i)}"><legend><b class="rd-qn">${q.i + 1}</b><span>${esc(q.q)}</span>${tick(q.i)}</legend>
          <div class="rd-tfng">${[['T', 'TRUE'], ['F', 'FALSE'], ['NG', 'NOT GIVEN']].map(([v, l]) => `<label><input type="radio" name="sq${q.i}" value="${v}" ${ans[q.i] === v ? 'checked' : ''} ${res ? 'disabled' : ''}><span>${l}</span></label>`).join('')}</div>${right(q.i)}</fieldset>`;
      }
      if (q.type === 'mc') {
        return `<fieldset class="rd-q ${state_(q.i)}"><legend><b class="rd-qn">${q.i + 1}</b><span>${esc(q.q)}</span>${tick(q.i)}</legend>
          <div class="rd-mc">${q.options.map((o, k) => `<label><input type="radio" name="sq${q.i}" value="${o.id}" ${String(ans[q.i]) === String(o.id) ? 'checked' : ''} ${res ? 'disabled' : ''}><b>${'ABCD'[k]}</b><span>${esc(o.text)}</span></label>`).join('')}</div>${right(q.i)}</fieldset>`;
      }
      const [a, b = ''] = q.q.split('___');
      return `<div class="rd-q rd-gapq ${state_(q.i)}"><b class="rd-qn">${q.i + 1}</b><label for="sq${q.i}" class="rd-gapline">${esc(a)}<input id="sq${q.i}" name="sq${q.i}" class="rd-gap" autocomplete="off" autocapitalize="off" spellcheck="false" value="${esc(ans[q.i] ?? '')}" ${res ? 'disabled' : ''} aria-label="${q.i + 1}-savol javobi">${esc(b)}</label>${tick(q.i)}${right(q.i)}</div>`;
    }).join('');
    const qhtml = groups.map(g => `<section class="rd-group"><h3>Questions ${g.qs[0].i + 1}${g.qs.length > 1 ? `–${g.qs[g.qs.length - 1].i + 1}` : ''}</h3>
        <p class="rd-instr">${HEAD[g.type][0]}<small>${HEAD[g.type][1]}</small></p>${body(g)}</section>`).join('');
    const next = st.lr ? lrNextOf(st) : (list => { const i = list.findIndex(x => x.n === st.n); return i >= 0 ? list[i + 1] || null : null; })(state.plan?.reading?.stories || state.course?.plan?.reading?.stories || []);
    // Levelled reading (2026-12-19) uses the same page; its buttons lead back to its own list.
    const nextAttr = n => (st.lr ? `data-lr-open="${esc(st.lr)}|${n}"` : `data-plan-story="${n}"`);
    const retryAttr = st.lr ? `data-lr-open="${esc(st.lr)}|${st.n}"` : `data-story-retry="${st.n}"`;
    const listAttr = st.lr ? `data-lr-level="${esc(st.lr)}"` : 'data-plan-sec="reading"';
    const result = res ? `<section class="card st-result rd-result ${res.passed ? 'is-pass' : 'is-fail'}" role="status">
        <b>${res.right} / ${res.total} · ${res.percent}%</b>
        <span>${res.passed ? 'Barakalla! Matn o‘tildi. Pastda — insho uchun g‘oyalar.' : `O‘tish uchun ${res.pass}% kerak. Matnni yana bir bor o‘qing va qayta urinib ko‘ring.`}</span>
        <div class="row" style="gap:8px;flex-wrap:wrap;margin-top:10px">
          ${res.passed && next ? `<button class="btn" ${nextAttr(next.n)}>Keyingi matn</button>` : ''}
          ${res.passed ? '' : `<button class="btn" ${retryAttr}>Qayta urinish</button>`}
          <button class="btn btn-ghost" ${listAttr}>Barcha matnlar</button>
        </div></section>` : '';
    const ideas = (st.ideas || []).length ? `<section class="rd-card rd-ideas">
        <h2>Insho uchun g‘oyalar</h2>
        ${res ? `<dl>${st.ideas.map(x => `<div><dt>${esc(x.label)}</dt><dd>${esc(x.text)}</dd></div>`).join('')}</dl>` : '<p class="muted">Testni topshirgandan keyin ochiladi — matndagi asosiy fikrlar, insho yozishda ishlatish uchun.</p>'}
      </section>` : '';
    return `<button class="crumb" ${listAttr}>${icon('left')} ${st.lr ? `${LR_UZ.title} · ${esc(st.lr)}` : 'Barcha matnlar'}</button>
      ${result}
      <div class="rd-switch" role="tablist" aria-label="Matn yoki savollar">
        <button type="button" role="tab" aria-selected="true" class="is-on" data-rd-view="text">Matn</button>
        <button type="button" role="tab" aria-selected="false" data-rd-view="q">Savollar (10)</button>
      </div>
      <div class="rd" id="rd">
        <article class="rd-passage" id="rd-passage">
          <header class="rd-head">
            <p class="rd-kicker">Reading · ${st.lr ? `${LR_UZ.title} ${esc(st.lr)} · ` : ''}Passage ${st.n}${st.week ? ` · ${st.week}-hafta` : ''}${topic ? ` <span class="rd-topic rd-t-${esc(topic.toLowerCase())}">${esc(RD_TOPIC[topic] || topic)}</span>` : ''}</p>
            <h1>${esc(st.title)}</h1>
            <p class="rd-meta">${st.length ? `${st.length} so‘z · ` : ''}~${minutes} daqiqa o‘qish · 10 ta savol${st.best !== null && st.best !== undefined ? ` · eng yaxshi natija ${st.best}%` : ''}</p>
            <p class="rd-hint">${icon('sparkle')}<span>Istalgan so‘zga bosing — o‘zbekcha ma’nosi chiqadi. <mark class="rd-v rd-v-demo">Belgilangan</mark> so‘zlar — mavzu lug‘ati.</span></p>
          </header>
          <div class="rd-text" data-no-i18n>${(seen => st.text.map((t, i) => `<p><b class="rd-par" aria-hidden="true">${'ABCDEFGHIJ'[i] || ''}</b>${rdParagraph(t, st.marks || [], seen)}</p>`).join(''))(new Set())}</div>
          <div class="rd-pop" id="rd-pop" role="status" aria-live="polite" hidden></div>
          <section class="rd-card rd-vocab">
            <h2>Mavzu lug‘ati</h2>
            <ul>${(st.words || []).map(w => `<li><b>${esc(w.en)}</b><span>${esc(w.uz)}</span></li>`).join('')}</ul>
          </section>
          ${ideas}
          <button type="button" class="btn btn-block rd-toq" data-rd-view="q">Savollarga o‘tish →</button>
        </article>
        <form id="story-form" class="rd-test">
          <h2>Savollar</h2>
          ${qhtml}
          ${res ? '' : `<button class="btn btn-block" type="submit" ${state.storyBusy ? 'disabled' : ''}>${state.storyBusy ? 'Tekshirilmoqda…' : 'Javoblarni tekshirish'}</button>`}
        </form>
      </div>`;
  }

  // On a phone: switch between the passage and the questions without losing the answers (no redraw).
  root.addEventListener('click', event => {
    const b = event.target.closest('[data-rd-view]');
    if (!b || state.screen !== 'story') return;
    const q = b.dataset.rdView === 'q';
    root.querySelector('#rd')?.classList.toggle('rd-show-q', q);
    root.querySelectorAll('[data-rd-view]').forEach(x => { const on = (x.dataset.rdView === 'q') === q; x.classList.toggle('is-on', on); x.setAttribute('aria-selected', String(on)); });
    root.querySelector('#rd-pop')?.setAttribute('hidden', '');
    root.querySelector('.rd-switch')?.scrollIntoView({ block: 'start', behavior: 'smooth' });
  });

  /**
   * The word bubble closes when the student taps anywhere that is not a word (2026-12-14): pointerdown on the
   * whole page, because phones send no "click" for a tap on empty space; Escape closes it too.
   */
  const rdClosePop = () => {
    const open = ['rd-pop', 'cb-pop'].map(id => document.getElementById(id)).filter(p => p && !p.hidden);
    if (!open.length) return;
    open.forEach(p => { p.hidden = true; });
    document.querySelectorAll('.rd-w.is-on').forEach(x => x.classList.remove('is-on'));
  };
  document.addEventListener('pointerdown', event => {
    if (state.screen !== 'story' && state.screen !== 'cb-read') return;
    if (event.target.closest?.('.rd-w')) return;
    rdClosePop();          // anywhere else, the bubble itself too
  }, true);
  document.addEventListener('keydown', event => { if (event.key === 'Escape' && (state.screen === 'story' || state.screen === 'cb-read')) rdClosePop(); });

  /** Tap a word: its Uzbek meaning (a highlighted topic phrase: the phrase's meaning) in a bubble by the word. */
  root.addEventListener('click', event => {
    if (state.screen !== 'story' || !state.story?.gloss) return;
    const pop = root.querySelector('#rd-pop');
    if (!pop) return;
    const w = event.target.closest('.rd-w');
    if (!w || !root.querySelector('#rd-passage')?.contains(w)) { rdClosePop(); return; }
    const st = state.story;
    const mark = w.closest('.rd-v');
    const m = mark && !mark.classList.contains('rd-v-demo') ? st.marks[Number(mark.dataset.v)] : null;
    const word = m ? m.en : w.textContent;
    const uz = m ? m.uz : st.gloss[w.dataset.w];
    if (!uz) { rdClosePop(); return; }
    // The same word tapped again closes its bubble (2026-12-15).
    if (!pop.hidden && w.classList.contains('is-on')) { rdClosePop(); return; }
    root.querySelectorAll('.rd-w.is-on').forEach(x => x.classList.remove('is-on'));
    w.classList.add('is-on');
    pop.innerHTML = `<b>${esc(word)}</b><span>${esc(uz)}</span>`;
    pop.hidden = false;
    const box = root.querySelector('#rd-passage').getBoundingClientRect(), r = w.getBoundingClientRect();
    const left = Math.max(8, Math.min(r.left - box.left + r.width / 2 - pop.offsetWidth / 2, box.width - pop.offsetWidth - 8));
    pop.style.left = `${left}px`;
    pop.style.top = `${r.bottom - box.top + 8}px`;
  });

  root.addEventListener('submit', async event => {
    if (event.target.id !== 'story-form') return;
    event.preventDefault();
    const st = state.story;
    if (!st || state.storyBusy) return;
    const form = event.target;
    const answers = st.questions.map(q => (q.type === 'mc' || q.type === 'tfng' ? (form.querySelector(`input[name="sq${q.i}"]:checked`)?.value ?? null) : (form.querySelector(`#sq${q.i}`)?.value || '')));
    const missing = answers.filter(a => a === null || a === '').length;
    state.storyAnswers = Object.fromEntries(answers.map((a, i) => [i, a]));
    if (missing) return setState({ error: `${missing} ta savolga javob berilmagan.` });
    setState({ storyBusy: true, error: '' });
    try {
      const url = st.lr ? `/reading/levelled/${encodeURIComponent(st.lr)}/${st.n}` : `/plan/story/${st.n}`;
      const res = await api(url, { method: 'POST', body: { answers: answers.map((a, i) => (st.questions[i].type === 'mc' ? Number(a) : a)) } });
      setState({ storyBusy: false, storyResult: res, story: { ...st, best: res.best } });
      window.scrollTo({ top: 0, behavior: 'smooth' });
      if (st.lr) loadLr(true);
      else api('/plan/me').then(d => { state.plan = d; }).catch(() => {});
    } catch (error) { setState({ storyBusy: false, error: error.message }); }
  });

  root.addEventListener('click', event => {
    const el = event.target.closest('[data-plan-story], [data-story-retry]');
    if (!el || !root.contains(el)) return;
    event.preventDefault();
    openStory(Number(el.dataset.planStory || el.dataset.storyRetry));
  });

  root.addEventListener('click', event => {
    const el = event.target.closest('[data-plan-sec], [data-plan-task], [data-plan-unit], [data-plan-mist]');
    if (!el || !root.contains(el)) return;
    event.preventDefault();
    if (el.dataset.planSec) {
      if (state.screen === 'plan') { state.planSec = el.dataset.planSec; return render(); }
      return openPlan(el.dataset.planSec);
    }
    const startUnit = (book, unit) => { openVocabRace(); vrChooseHomework(); vr.hwConfirm = { unit, book }; vr.hwOpenBook = book; render(); };
    if (el.dataset.planUnit) {
      const [book, n] = el.dataset.planUnit.split('|');
      return startUnit(book, Number(n));
    }
    if (el.dataset.planMist) { openVocabRace(); return openMistakeBook(el.dataset.planMist); }
    const t = state.plan?.today?.[Number(el.dataset.planTask)];
    return runPlanAction(t?.action);
  });

  /** Opens the page for one piece of plan work: today's tasks and the Kurs week share it. */
  function runPlanAction(a) {
    if (!a) return undefined;
    const startUnit = (book, unit) => { openVocabRace(); vrChooseHomework(); vr.hwConfirm = { unit, book }; vr.hwOpenBook = book; render(); };
    if (a.type === 'vocab-unit') return startUnit(a.book, a.unit);
    if (a.type === 'xatolarim') { openVocabRace(); return openMistakeBook(a.book); }
    if (a.type === 'story') return openStory(a.n);
    if (a.type === 'speaking') return openSpeak(a.part);
    if (a.type === 'video') return openVideo(a.n);
    if (a.type === 'grammar') return openGrammar(a.n);
    if (a.type === 'kino') return openKino(a.n);
    if (a.type === 'typing') return openTypingLesson(a.level, a.n);
    return undefined;
  }

  // ------------------------------------------------ Ta'til vazifasi (2026-12-26)
  //
  // Jamshid: "allow me set homework for my students during the holiday. Let me put deadline and the set of homework
  // for this deadline … So I set homework for certain period and they do." The teacher's holiday set: what is done,
  // what is not, the days left, a button for each task. A tapped reminder on the phone opens it (?open=holiday).

  const HD_UZ = {
    title: 'Ta’til vazifasi', back: 'Orqaga', web: 'Saytdagi vazifalar', book: 'Kitobdan', bookSub: 'Daftaringizda bajaring — darsda ustoz tekshiradi',
    count: n => `${n} ta vazifa qoldi`, left: n => `${n} kun qoldi`, lastDay: 'Bugun oxirgi kun!', over: 'Muddat tugadi',
    when: (a, b) => `${a} – ${b}`, doIt: 'Bajarish', again: 'Qayta', tried: p => `Eng yaxshi natija ${p}% — o‘tish uchun qayta urinib ko‘ring`,
    doneSub: p => (p === null || p === undefined ? 'Bajarildi' : `Bajarildi · ${p}%`), todo: 'Hali bajarilmagan',
    allDone: 'Barakalla! Hammasi bajarildi 🎉', allDoneSub: 'Ta’til vazifasini to‘liq bajardingiz. Ustozingiz natijangizni ko‘radi.',
    none: 'Hozircha ta’til vazifasi yo‘q.', banner: 'Ta’til vazifasi', bannerSub: (n, left) => (n ? `${n} ta vazifa qoldi · ${left}` : 'Hammasi bajarildi 🎉'),
    motivation: ['CEFR sertifikatingiz sizni kutmoqda! 🎓', 'Har kuni ozgina — muddatgacha hammasi tayyor bo‘ladi 💪', 'Kichik qadamlar katta natija beradi 📈', 'Siz buni uddalaysiz! ✨'],
    remind: 'Bajarilmagan vazifalar haqida telefoningizga eslatma keladi. O‘chirish: Profil → Bildirishnomalar.'
  };
  const hd = { data: null, races: [], at: 0, loading: false };
  // The homework race (2026-12-26): each racer an animal, running as far as their holiday homework is done. Shown as
  // a still picture (Jamshid, 2026-12-26: "the animation is too large … lets just go back to image form"): drawn
  // once in the browser by public/race.js, which loads only when a race is there, after the homework list is shown.
  const HR_UZ = {
    title: '🏁 Tatil poygasi', place: p => `Siz ${p}-oʻrindasiz`, alt: 'Tatil poygasi: har bir oʻquvchining hayvoni va bajargan vazifalari',
    sub: 'Har bir bajarilgan vazifa hayvoningizni marraga yaqinlashtiradi. Rasm kuniga bir necha marta yangilanadi.'
  };
  const hrImg = new Map();   // race stamp → { src, h }
  const hrBusy = new Set();
  let hrScript = null;
  const hrStamp = r => `${r.id}-${r.today}-${r.racers.map(x => `${x.animal}${x.done}.${x.today ?? ''}`).join('-')}`;
  function hrLib() {
    if (window.HubRace) return Promise.resolve(window.HubRace);
    if (!hrScript) {
      hrScript = new Promise((res, rej) => {
        const el = document.createElement('script');
        el.src = '/race.js'; el.async = true;
        el.onload = () => res(window.HubRace); el.onerror = () => { hrScript = null; rej(new Error('race.js')); };
        document.head.appendChild(el);
      });
    }
    return hrScript;
  }
  async function hrMake(race, key) {
    if (hrBusy.has(key)) return;
    hrBusy.add(key);
    try {
      const lib = await hrLib();
      // HD (2026-12-26, "the quality of the image is low. how can we make it hd"): PNG, 2× or 3× the size it shows at.
      const blob = await lib.image(race, { type: 'image/png', scale: Math.max(2, Math.min(3, Math.ceil(window.devicePixelRatio || 1))) });
      for (const [k, v] of hrImg) if (k.startsWith(`${race.id}-`)) { URL.revokeObjectURL(v.src); hrImg.delete(k); }
      hrImg.set(key, { src: URL.createObjectURL(blob), h: lib.height(race) });
      if (state.screen === 'holiday') render();
    } catch { /* no picture: the homework list stays as it is */ }
    hrBusy.delete(key);
  }
  function hrCard(race) {
    if (!race || !race.racers?.length) return '';
    const key = hrStamp(race);
    const pic = hrImg.get(key);
    if (!pic) setTimeout(() => hrMake(race, key), 0);
    const me = race.racers.find(x => x.me);
    return `<section class="kc-card hr-card">
      <div class="kc-card-h"><b>${HR_UZ.title}</b>${me ? `<span>${esc(HR_UZ.place(me.place))}</span>` : ''}</div>
      ${pic ? `<a href="${pic.src}" target="_blank" rel="noopener"><img class="hr-img" src="${pic.src}" width="1080" height="${pic.h}" alt="${esc(HR_UZ.alt)}" decoding="async"></a>` : '<div class="hr-ph"><span class="spinner"></span></div>'}
      <p class="kc-muted hr-sub">${HR_UZ.sub}</p>
    </section>`;
  }

  const hdSec = sec => plSecName({ video: 'listening', typing: 'listening', lesley: 'speaking' }[sec] || sec);
  const hdDate = iso => { const d = new Date(`${iso}T12:00:00`); return `${d.getDate()}-${UZ_MONTHS_LOWER[d.getMonth()]}`; };
  const hdLeft = set => (set.over ? HD_UZ.over : set.daysLeft === 0 ? HD_UZ.lastDay : HD_UZ.left(set.daysLeft));

  async function hdLoad() {
    if (hd.loading) return;
    hd.loading = true;
    try { hd.data = (await api('/plan/holiday')).sets || []; hd.at = Date.now(); } catch { hd.data = hd.data || []; }
    hrLoad();
    hd.loading = false;
    if (state.screen === 'holiday') render();
  }
  /** The race comes after the homework list and never holds it up; one not worked out yet is asked for again soon. */
  async function hrLoad(tries = 0) {
    if (hd.racesLoading) return;
    hd.racesLoading = true;
    let pending = 0;
    try { const d = await api('/plan/holiday/race'); hd.races = d.races || []; pending = d.pending || 0; } catch { /* keep what was there */ }
    hd.racesLoading = false;
    if (state.screen === 'holiday') render();
    if (pending && tries < 3 && state.screen === 'holiday') setTimeout(() => hrLoad(tries + 1), 20000);
  }
  function openHoliday() {
    go('holiday');
    hdLoad();
  }

  /** The card on the Kurs page that leads to the holiday homework (one line per set). */
  function hdBanner(sets) {
    const list = (sets || []).filter(x => x.total || x.tasks.length);
    if (!list.length) return '';
    return list.map(set => {
      const all = set.total > 0 && !set.left && !set.tasks.length;
      return `<button type="button" class="hd-banner ${all ? 'is-ok' : set.over ? 'is-over' : ''}" data-hd-open>
        <span class="hd-banner-ic" aria-hidden="true">${all ? '🎉' : '🎄'}</span>
        <span class="hd-banner-t"><b>${esc(set.title || HD_UZ.banner)}</b><small>${esc(HD_UZ.bannerSub(set.left + set.tasks.length, hdLeft(set)))}</small></span>${icon('chevron')}</button>`;
    }).join('');
  }

  function hdScreen() {
    if (!hd.data) { if (!hd.loading) hdLoad(); return `<div class="center-note"><span class="spinner"></span></div>`; }
    if (Date.now() - hd.at > 20000 && !hd.loading) setTimeout(hdLoad, 0);   // came back from a task: fresh ticks
    const back = `<button type="button" class="crumb kc-crumb" data-go="dashboard">${icon('left')} ${HD_UZ.back}</button>`;
    if (!hd.data.length) return `<div class="kc">${back}<h1 class="kc-h1">${HD_UZ.title}</h1><section class="kc-card kc-pad"><p class="kc-muted">${HD_UZ.none}</p></section></div>`;
    const day = Math.floor(Date.now() / 864e5);
    return `<div class="kc">${back}${hd.data.map((set, si) => {
      // Only what is still to do (2026-12-26): done homework, from before the set or since, is not listed.
      const all = set.total > 0 && !set.left;
      const first = set.items.findIndex(it => !it.done && it.action);
      const rows = set.items.map((it, i) => kcRow({
        sec: hdSec(it.section), title: it.title ? `${it.label}: ${it.title}` : it.label,
        sub: it.done ? HD_UZ.doneSub(it.pct) : it.pct !== null && it.pct !== undefined ? HD_UZ.tried(it.pct) : HD_UZ.todo,
        mark: it.done ? 'done' : set.over ? 'miss' : i === first ? 'now' : 'todo',
        btn: !it.done && it.action ? `<button type="button" class="kc-btn ${i === first ? '' : 'is-soft'}" data-hd-item="${si}|${i}">${it.pct !== null && it.pct !== undefined ? HD_UZ.again : HD_UZ.doIt}</button>` : ''
      })).join('');
      const tasks = (set.tasks || []).map(t => kcRow({ sec: HD_UZ.book, title: t, sub: HD_UZ.bookSub, mark: 'soon' })).join('');
      return `<div class="kc-head">
          <h1 class="kc-h1">🎄 ${esc(set.title || HD_UZ.title)}</h1>
          <div class="kc-sub"><span>${esc(HD_UZ.when(hdDate(set.from), hdDate(set.deadline)))} · ${esc(hdLeft(set))}</span><b>${set.left ? esc(HD_UZ.count(set.left)) : ''}</b></div>
        </div>
        ${all ? `<div class="kc-gold"><span class="kc-gold-ic">${icon('check')}</span><span><b>${HD_UZ.allDone}</b><small>${HD_UZ.allDoneSub}</small></span></div>`
          : set.over ? '' : `<p class="kc-note is-mid">${esc(HD_UZ.motivation[(day + si) % HD_UZ.motivation.length])}</p>`}
        ${hrCard(hd.races.find(r => r.id === set.id))}
        ${rows ? `<section class="kc-card"><div class="kc-card-h"><b>${HD_UZ.web}</b><span>${esc(HD_UZ.count(set.left))}</span></div>${rows}
          ${first >= 0 && !set.over ? `<div class="kc-pad"><button type="button" class="kc-cta" data-hd-item="${si}|${first}">${KC_UZ.nextGo}</button></div>` : ''}</section>` : ''}
        ${tasks ? `<section class="kc-card"><div class="kc-card-h"><b>${HD_UZ.book}</b></div>${tasks}</section>` : ''}`;
    }).join('')}
      ${hd.data.some(x => x.running && x.left) ? `<p class="kc-muted" style="font-size:12.5px">${HD_UZ.remind}</p>` : ''}
    </div>`;
  }

  root.addEventListener('click', event => {
    const el = event.target.closest('[data-hd-open], [data-hd-item]');
    if (!el || !root.contains(el)) return;
    event.preventDefault();
    if (el.hasAttribute('data-hd-open')) return openHoliday();
    const [si, i] = el.dataset.hdItem.split('|').map(Number);
    const it = hd.data?.[si]?.items?.[i];
    hd.at = 0;   // the ticks are read again on the way back
    return runPlanAction(it?.action);
  });

  // ------------------------------------------------ Levelled reading (2026-12-19)
  //
  // Jamshid: "transfer all the reading tests in the Kurs to the reading section of the main website…
  // Reading › Levelled reading › A1 / A2 / B1". The Kurs passages as free practice: any level, any
  // passage, in any order. Results are kept apart from the Kurs homework. Open to
  // every signed-in student since 2026-12-23.

  const LR_UZ = {
    title: 'Levelled reading',
    sub: 'Kursdagi barcha reading matnlari darajalar bo‘yicha. Istalgan matnni tanlab, 10 ta savolga javob bering.',
    folderSub: 'A1, A2, B1 · darajalar bo‘yicha matnlar',
    count: n => `${n} ta matn`,
    done: n => `${n} tasi o‘tildi`,
    empty: 'Bu darajada hali matn yo‘q.',
    rule: 'Matnni o‘qing — notanish so‘zga bossangiz, tarjimasi chiqadi. Keyin 10 ta savolga javob bering. 80% (10 tadan 8 ta) bo‘lsa, matn o‘tildi. Bu mashq Kurs vazifasiga hisoblanmaydi.',
    allTexts: 'Barcha matnlar',
    next: 'Keyingi matn'
  };
  const LR_NAME = { A1: 'Beginner', A2: 'Elementary', B1: 'Intermediate', B2: 'Upper-Intermediate' };
  const lr = { data: null, loading: false, error: '', level: null, from: 'reading', at: 0 };
  const lrOn = () => Boolean(lr.data?.enabled);

  async function loadLr(force = false) {
    if (lr.loading || (!force && lr.data && Date.now() - lr.at < 5 * 60 * 1000)) return;
    lr.loading = true; lr.error = '';
    try { lr.data = await api('/reading/levelled'); lr.at = Date.now(); }
    catch (error) { lr.error = error.message; if (!lr.data) lr.data = { enabled: false }; }
    lr.loading = false;
    if (['lr', 'exam-hub', 'materials'].includes(state.screen)) render();
  }

  async function openLevelled(level = null, from = null) {
    if (from) lr.from = from;
    lr.level = level && /^[A-C][12]$/.test(level) ? level : null;
    go('lr');
    await loadLr(true);
  }

  /** The folder card the Reading section and Materiallar › Reading show. */
  function lrFolderCard() {
    // CEFR books analysis (2026-12-19) sits beside it, in the same row.
    const cbBtn = typeof cbFolderBtn === 'function' ? cbFolderBtn() : '';
    if (!lrOn() && !cbBtn) return '';
    const total = lrOn() ? (lr.data.levels || []).reduce((n, l) => n + l.count, 0) : 0;
    const lrBtn = lrOn() ? `<button class="mt-folder is-reading" data-lr-go="">
        <span class="mt-folder-ic">📚</span>
        <span class="mt-folder-t"><b>${LR_UZ.title}</b><small>${esc((lr.data.levels || []).map(l => l.level).join(', '))} · ${LR_UZ.count(total)}</small></span>
        <span class="mt-folder-go">${icon('chevron')}</span></button>` : '';
    return `<div class="mt-folders lr-entry">${lrBtn}${cbBtn}</div>`;
  }

  function lrScreen() {
    const back = lr.from === 'materials'
      ? `<button class="crumb" data-lr-back="materials">${icon('left')} Reading</button>`
      : `<button class="crumb" data-lr-back="reading">${icon('left')} Reading</button>`;
    if (!lr.data) return `${back}<div class="center-note"><span class="spinner"></span></div>`;
    if (!lrOn()) return `${back}<div class="card empty-state"><p>${esc(lr.error || 'Bu bo‘lim hali siz uchun ochilmagan')}</p></div>`;
    const levels = lr.data.levels || [];
    const lv = lr.level ? levels.find(l => l.level === lr.level) : null;
    if (!lv) {
      return `${back}
        <div class="page-head"><h1>📚 ${LR_UZ.title}</h1><p class="muted">${LR_UZ.sub}</p></div>
        <div class="mt-folders">${levels.map(l => `<button class="mt-folder is-reading" data-lr-level="${esc(l.level)}">
            <span class="mt-folder-ic"><b style="font-size:18px">${esc(l.level)}</b></span>
            <span class="mt-folder-t"><b>${esc(l.level)}${LR_NAME[l.level] ? ` · ${LR_NAME[l.level]}` : ''}</b><small>${LR_UZ.count(l.count)}${l.done ? ` · <em>${LR_UZ.done(l.done)}</em>` : ''}</small></span>
            <span class="mt-folder-go">${icon('chevron')}</span></button>`).join('')}</div>`;
    }
    const rows = lv.items.map(st => `<button class="pl-unit is-${st.passed ? 'passed' : st.best !== null ? 'retake' : 'open'}" data-lr-open="${esc(lv.level)}|${st.n}">
        <span class="pl-unit-n">${st.n}</span>
        <span class="pl-unit-t"><b>${esc(st.title)}</b><small>${st.topic ? `<span class="rd-topic rd-t-${esc(st.topic.toLowerCase())}">${esc(RD_TOPIC[st.topic] || st.topic)}</span> ` : ''}${st.length ? `${st.length} so‘z · ` : ''}10 ta savol</small></span>
        <span class="pl-unit-r">${st.best !== null ? `${st.best}%` : ''}</span></button>`).join('');
    return `<button class="crumb" data-lr-level="">${icon('left')} ${LR_UZ.title}</button>
      <div class="page-head"><h1>${LR_UZ.title} · ${esc(lv.level)}</h1><p class="muted">${LR_UZ.count(lv.count)}${lv.done ? ` · ${LR_UZ.done(lv.done)}` : ''}</p></div>
      <section class="pl-rule">${LR_UZ.rule}</section>
      ${lv.items.length ? `<div class="card"><div class="pl-units">${rows}</div></div>` : `<div class="card empty-state"><p>${LR_UZ.empty}</p></div>`}`;
  }

  async function openLrPassage(level, n) {
    lr.level = level;
    go('story', { story: null, storyResult: null, storyAnswers: {} });
    try { setState({ story: await api(`/reading/levelled/${encodeURIComponent(level)}/${n}`) }); }
    catch (error) { lr.level = level; go('lr', { error: error.message }); loadLr(true); }
  }

  /** A Levelled reading passage's next one in its level (null at the end). */
  function lrNextOf(st) {
    const list = (lr.data?.levels || []).find(l => l.level === st.lr)?.items || [];
    const i = list.findIndex(x => x.n === st.n);
    return i >= 0 ? list[i + 1] || null : null;
  }

  root.addEventListener('click', event => {
    const el = event.target.closest('[data-lr-go], [data-lr-level], [data-lr-open], [data-lr-back]');
    if (!el || !root.contains(el)) return;
    event.preventDefault();
    const d = el.dataset;
    if (d.lrGo !== undefined) return openLevelled(d.lrGo || null, state.screen === 'materials' ? 'materials' : 'reading');
    if (d.lrLevel !== undefined) {
      if (state.screen === 'lr') { lr.level = d.lrLevel || null; window.scrollTo(0, 0); return render(); }
      return openLevelled(d.lrLevel || null);
    }
    if (d.lrOpen !== undefined) { const [level, n] = d.lrOpen.split('|'); return openLrPassage(level, Number(n)); }
    if (d.lrBack === 'materials') return openMaterials('reading');
    return examHubOn() ? openExamHub('reading') : openTests('materials');
  });

  // ------------------------------------------------ G‘oyalar: IELTS idea maps (2026-12-25)
  //
  // Jamshid: "Men hozirgina obsidia korinishida goyalar yaratdim uni websitening writing bo`limi ichiga
  // g`oyalar bo`limiga yuklab ber". Six IELTS Writing Task 2 topics as clickable linked idea maps, one page
  // of their own (/goya-xaritasi.html), shown inside Writing › G‘oyalar for every student. The page sits in
  // an iframe kept across redraws (data-persist), so a student's open topic and card survive a re-render.

  const GOYA_UZ = {
    title: 'G‘oyalar',
    folder: 'IELTS g‘oya xaritalari',
    folderSub: 'Task 2 · 6 mavzu',
    sub: 'IELTS Writing Task 2 uchun 6 mavzuning bog‘langan g‘oyalari. G‘oyani bosing va izohini o‘qing.',
    back: 'Writing'
  };
  const GOYA_TOPICS = [['education', 'Education'], ['technology', 'Technology'], ['environment', 'Environment'], ['health', 'Health'], ['work', 'Work'], ['crime', 'Crime']];
  const goya = { topic: 'education' };

  function goyaFolderCard() {
    return `<div class="mt-folders"><button class="mt-folder is-writing" data-goya-go="">
        <span class="mt-folder-ic">💡</span>
        <span class="mt-folder-t"><b>${GOYA_UZ.folder}</b><small>${GOYA_UZ.folderSub}</small></span>
        <span class="mt-folder-go">${icon('chevron')}</span></button></div>`;
  }

  function openGoya(topic = null) {
    if (topic && GOYA_TOPICS.some(([k]) => k === topic)) goya.topic = topic;
    go('goyalar');
    window.scrollTo(0, 0);
  }

  function goyaScreen() {
    const night = document.documentElement.getAttribute('data-theme') === 'night';
    const src = `/goya-xaritasi.html${night ? '?fon=toq' : ''}#${goya.topic}`;
    return `<button class="crumb" data-goya-back>${icon('left')} ${GOYA_UZ.back}</button>
      <div class="page-head"><h1>💡 ${GOYA_UZ.title}</h1><p class="muted">${GOYA_UZ.sub}</p></div>
      <div class="goya-wrap"><iframe id="goya-frame" data-persist="goya-${night ? 'n' : 'd'}" class="goya-frame" src="${src}"
        title="${GOYA_UZ.folder}" loading="lazy"></iframe></div>`;
  }

  // The map page reports its height, so the frame grows with it and the page scrolls as one.
  window.addEventListener('message', event => {
    const f = document.getElementById('goya-frame');
    if (!f || event.source !== f.contentWindow || event.origin !== location.origin) return;
    const h = Number(event.data?.goyaHeight);
    if (h > 200 && h < 20000) f.style.height = `${h}px`;
  });

  root.addEventListener('click', event => {
    const el = event.target.closest('[data-goya-go], [data-goya-back]');
    if (!el || !root.contains(el)) return;
    event.preventDefault();
    if (el.dataset.goyaGo !== undefined) return openGoya(el.dataset.goyaGo || null);
    return examHubOn() ? openExamHub('writing') : loadWritingHome();
  });

  // ------------------------------------------------ CEFR books analysis (2026-12-19)
  //
  // Jamshid: the readings of the CEFR (Multilevel) books (Part 4 and Part 5; all five parts in Multilevel
  // Master 3, 2027-01-01), "every word can be translated into
  // Uzbek… during the testing phase students should highlight the sentence that they find the answer and when
  // they finish the site gives another colored highlight of the answers so that student can check whether they
  // get the answer from the correct spot". So: each question has a highlighter button; the student marks the
  // sentence that gave the answer; after checking, their sentence is yellow, the right one green, and every
  // answer has its explanation. Same students as Levelled reading.

  const CB_UZ = {
    title: 'CEFR books analysis',
    sub: 'CEFR (Multilevel) kitoblaridagi reading matnlari. Har bir javob uchun uni topgan gapingizni belgilang — tekshirgach, to‘g‘ri joy va izoh ko‘rinadi.',
    books: n => `${n} ta kitob`,
    readings: n => `${n} ta matn`,
    done: n => `${n} tasi ishlangan`,
    sample: 'Sinov',
    chooseOne: 'Javobni tanlang',
    peek: 'Matnini ko‘rish',
    empty: 'Hali kitob yo‘q.',
    rule: 'Matnni o‘qing — notanish so‘zga bossangiz, o‘zbekcha ma’nosi chiqadi. Har bir savolga javob bering. Xohlasangiz, “Javob joyini belgilash” tugmasi bilan javobni qaysi gapdan topganingizni ham belgilang. Tekshirgandan keyin to‘g‘ri joy yashil rangda ko‘rinadi va har bir javobga izoh beriladi.',
    hint: 'Istalgan so‘zga bosing — o‘zbekcha ma’nosi chiqadi.',
    markBtn: 'Javob joyini belgilash',
    markSet: 'Belgilangan gap',
    change: 'o‘zgartirish',
    clear: 'Belgini olib tashlash',
    marking: q => `${q}-savol: javobni topgan gapingizga bosing`,
    cancel: 'Bekor qilish',
    check: 'Javoblarni tekshirish',
    checking: 'Tekshirilmoqda…',
    notAnswered: n => `${n} ta savolga javob berilmagan.`,
    notMarked: list => `Javob joyi belgilanmagan savollar: ${list}. Har bir javob uchun uni topgan gapni belgilang (NOT GIVEN / NO INFORMATION javobidan tashqari).`,
    score: 'Javoblar',
    spotScore: 'To‘g‘ri joy',
    key: 'To‘g‘ri javob',
    spotOk: 'Joy to‘g‘ri topildi',
    spotNo: 'Joy boshqa — to‘g‘ri gap yashil rangda',
    spotNone: 'To‘g‘ri gap matnda yashil rangda',
    spotNg: 'Matnda bu haqida ma’lumot yo‘q, shuning uchun joy yo‘q',
    why: 'Izoh',
    show: 'Matnda ko‘rsatish',
    showAll: 'Hammasini ko‘rsatish',
    legendYou: 'siz belgilagan gap',
    legendKey: 'to‘g‘ri joy',
    focus: q => `${q}-savol`,
    retry: 'Qayta ishlash',
    next: 'Keyingi matn',
    list: 'Barcha matnlar',
    best: p => `eng yaxshi natija ${p}%`,
    questions: n => `${n} ta savol`,
    part: p => `Part ${p}`
  };
  const cb = { data: null, loading: false, at: 0, from: 'reading', book: null, item: null, ans: {}, spots: {}, marking: null, res: null, busy: false, focus: null, pane: 'text', error: '' };
  const cbOn = () => Boolean(cb.data?.enabled);
  const cbNarrow = () => window.matchMedia?.('(max-width: 999px)').matches;

  async function loadCb(force = false) {
    if (cb.loading || (!force && cb.data && Date.now() - cb.at < 5 * 60 * 1000)) return;
    cb.loading = true;
    try { cb.data = await api('/reading/cefr-books'); cb.at = Date.now(); }
    catch { if (!cb.data) cb.data = { enabled: false }; }
    cb.loading = false;
    if (['cb', 'exam-hub', 'materials'].includes(state.screen)) render();
  }

  function cbFolderBtn() {
    if (!cbOn()) return '';
    const books = cb.data.books || [];
    const n = books.reduce((s, b) => s + b.count, 0);
    return `<button class="mt-folder is-reading" data-cb-go="">
        <span class="mt-folder-ic">🔎</span>
        <span class="mt-folder-t"><b>${CB_UZ.title}</b><small>${esc(books.map(b => b.title).join(' · '))} · ${CB_UZ.readings(n)}</small></span>
        <span class="mt-folder-go">${icon('chevron')}</span></button>`;
  }

  async function openCb(book = null, from = null) {
    if (from) cb.from = from;
    cb.book = book || null;
    go('cb');
    await loadCb(true);
  }

  function cbScreen() {
    const back = `<button class="crumb" data-cb-back>${icon('left')} Reading</button>`;
    if (!cb.data) return `${back}<div class="center-note"><span class="spinner"></span></div>`;
    if (!cbOn()) return `${back}<div class="card empty-state"><p>${CB_UZ.empty}</p></div>`;
    const books = cb.data.books || [];
    const bk = cb.book ? books.find(b => b.key === cb.book) : null;
    if (!bk) {
      return `${back}
        <div class="page-head"><h1>🔎 ${CB_UZ.title}</h1><p class="muted">${CB_UZ.sub}</p></div>
        <div class="mt-folders">${books.map(b => `<button class="mt-folder is-reading" data-cb-book="${esc(b.key)}">
            <span class="mt-folder-ic">📘</span>
            <span class="mt-folder-t"><b>${esc(b.title)}${b.sample ? ` <em class="cb-sample">${CB_UZ.sample}</em>` : ''}</b><small>${b.sub ? `${esc(b.sub)} · ` : ''}${CB_UZ.readings(b.count)}${b.done ? ` · ${CB_UZ.done(b.done)}` : ''}</small></span>
            <span class="mt-folder-go">${icon('chevron')}</span></button>`).join('')}</div>`;
    }
    const tests = bk.tests.map(t => `<section class="card cb-test"><h2>Test ${t.test}</h2><div class="pl-units">${t.parts.map(p => `
        <button class="pl-unit is-${p.best !== null ? 'passed' : 'open'}" data-cb-open="${esc(bk.key)}|${esc(p.id)}">
          <span class="pl-unit-n">P${p.part}</span>
          <span class="pl-unit-t"><b>${esc(p.title)}</b><small>${CB_UZ.part(p.part)} · ${p.from}–${p.to} · ${CB_UZ.questions(p.count)}</small></span>
          <span class="pl-unit-r">${p.best !== null ? `${p.best}%${p.spot !== null ? `<small>🖍 ${p.spot}%</small>` : ''}` : ''}</span></button>`).join('')}</div></section>`).join('');
    return `<button class="crumb" data-cb-book="">${icon('left')} ${CB_UZ.title}</button>
      <div class="page-head"><h1>${esc(bk.title)}</h1><p class="muted">${bk.sub ? `${esc(bk.sub)} · ` : ''}${CB_UZ.readings(bk.count)}</p></div>
      <section class="pl-rule">${CB_UZ.rule}</section>
      ${tests || `<div class="card empty-state"><p>${CB_UZ.empty}</p></div>`}`;
  }

  async function openCbReading(book, id) {
    Object.assign(cb, { book, item: null, ans: {}, spots: {}, marking: null, res: null, busy: false, focus: null, pane: 'text', error: '' });
    go('cb-read');
    try { cb.item = await api(`/reading/cefr-books/${encodeURIComponent(book)}/${encodeURIComponent(id)}`); render(); }
    catch (error) { go('cb', { error: error.message }); loadCb(true); }
  }

  /** The question numbers (as in the book) whose answer was found in sentence k: theirs, and the right ones. */
  function cbTags(k) {
    const it = cb.item, res = cb.res, f = cb.focus;
    const you = [], key = [];
    it.questions.forEach(q => {
      if (f !== null && f !== q.i) return;
      if (cb.spots[q.i] === k) you.push(q.i);
      if (res && res.review[q.i].spot.includes(k)) key.push(q.i);
    });
    return { you, key };
  }

  function cbSentence(s, k, seen) {
    const { you, key } = cbTags(k);
    const n = i => cb.item.from + i;
    const res = cb.res;
    let cls = '';
    if (res) cls = key.length && you.some(i => key.includes(i)) ? 'is-both' : key.length ? 'is-key' : you.length ? 'is-you' : '';
    else cls = you.length ? 'is-you' : '';
    const tags = res
      ? [...new Set([...you, ...key])].sort((a, b) => a - b).map(i => `<sup class="cb-tag ${key.includes(i) && you.includes(i) ? 'is-both' : key.includes(i) ? 'is-key' : 'is-you'}">${n(i)}</sup>`).join('')
      : you.map(i => `<sup class="cb-tag is-you">${n(i)}</sup>`).join('');
    return `<span class="cb-s ${cls}" data-s="${k}">${tags}${cbHoles(rdParagraph(s, [], seen))}</span>`;
  }

  /** Part 1 (2027-01-01): the numbered gaps in the passage; after checking, each shows its right word. */
  const cbHoles = html => html.replace(/\((\d+)\) _{3,}/g, (_, k) => {
    const r = cb.res?.review[Number(k) - cb.item.from];
    return `<span class="cb-hole${r ? ' is-done' : ''}"><b>${k}</b>${r ? esc(r.key) : '<i aria-label="bo‘sh joy"></i>'}</span>`;
  });
  const CB_ROMAN = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII'];
  /** The name of a paragraph: its own name in Part 2, a Roman number in Part 3, a letter elsewhere (none in Part 1). */
  const cbParLabel = (it, pi) => (it.heads?.[pi] ? '' : it.part === 1 ? '' : it.part === 3 ? CB_ROMAN[pi] || '' : 'ABCDEFGHIJKLMNOP'[pi] || '');

  function cbReadScreen() {
    const it = cb.item;
    const back = `<button class="crumb" data-cb-book="${esc(cb.book || '')}">${icon('left')} ${CB_UZ.title}</button>`;
    if (!it) return `${back}<div class="center-note"><span class="spinner"></span></div>`;
    const res = cb.res, ans = cb.ans;
    const n = i => it.from + i;
    const tick = i => (res ? (res.correct[i] ? '<span class="st-ok" aria-label="to‘g‘ri">✓</span>' : '<span class="st-no" aria-label="noto‘g‘ri">✗</span>') : '');
    const st_ = i => (res ? (res.correct[i] ? 'is-ok' : 'is-no') : '');
    const dis = res ? 'disabled' : '';
    const snippet = k => { const s = it.text.flat()[k] || ''; const w = s.split(/\s+/); return w.length > 7 ? `${w.slice(0, 7).join(' ')}…` : s; };
    const spotLine = q => {
      const i = q.i;
      if (!res) {
        const set = cb.spots[i] !== undefined && cb.spots[i] !== null;
        return `<div class="cb-spot${cb.marking === i ? ' is-marking' : ''}">
          <button type="button" class="cb-mark${set ? ' is-set' : ''}" data-cb-mark="${i}">🖍 ${set ? `${CB_UZ.markSet}: <i data-no-i18n>“${esc(snippet(cb.spots[i]))}”</i> · ${CB_UZ.change}` : CB_UZ.markBtn}</button>
          ${set ? `<button type="button" class="cb-clear" data-cb-clear="${i}" aria-label="${CB_UZ.clear}">×</button>` : ''}</div>`;
      }
      const r = res.review[i];
      const spot = r.spotOk === null ? `<span class="cb-sp is-ng">${CB_UZ.spotNg}</span>`
        : r.spotOk ? `<span class="cb-sp is-ok">✓ ${CB_UZ.spotOk}</span>`
          : r.yours === null ? `<span class="cb-sp is-ng">${CB_UZ.spotNone}</span>` : `<span class="cb-sp is-no">✗ ${CB_UZ.spotNo}</span>`;
      return `<div class="cb-review">
          ${res.correct[i] ? '' : `<small class="st-right">${CB_UZ.key}: <b>${esc(r.key)}</b></small>`}
          <div class="cb-spotres">${spot}${r.spot.length || r.yours !== null ? `<button type="button" class="cb-show" data-cb-focus="${i}">${CB_UZ.show}</button>` : ''}</div>
          <div class="cb-why"><b>${CB_UZ.why}</b><p data-no-i18n>${esc(r.why)}</p></div></div>`;
    };
    const body = q => {
      const i = q.i;
      if (q.type === 'tfng') {
        return `<fieldset class="rd-q cb-q ${st_(i)}" id="cbq${i}"><legend><b class="rd-qn">${n(i)}</b><span data-no-i18n>${esc(q.q)}</span>${tick(i)}</legend>
          <div class="rd-tfng">${[['T', 'TRUE'], ['F', 'FALSE'], ['NG', q.ni ? 'NO INFORMATION' : 'NOT GIVEN']].map(([v, l]) => `<label><input type="radio" name="cb${i}" value="${v}" ${ans[i] === v ? 'checked' : ''} ${dis}><span>${l}</span></label>`).join('')}</div>${spotLine(q)}</fieldset>`;
      }
      if (q.type === 'mc') {
        return `<fieldset class="rd-q cb-q ${st_(i)}" id="cbq${i}"><legend><b class="rd-qn">${n(i)}</b><span data-no-i18n>${esc(q.q)}</span>${tick(i)}</legend>
          <div class="rd-mc">${q.options.map((o, k) => `<label><input type="radio" name="cb${i}" value="${o.id}" ${String(ans[i]) === String(o.id) ? 'checked' : ''} ${dis}><b>${'ABCDEFG'[k]}</b><span data-no-i18n>${esc(o.text)}</span></label>`).join('')}</div>${spotLine(q)}</fieldset>`;
      }
      if (q.type === 'match') {
        // Part 2 and Part 3 (2027-01-01): a letter of the group's list. A letter already given elsewhere is pale.
        const g = it.groups.find(x => i >= x.from && i <= x.to);
        const taken = k => it.questions.some(o => o.i !== i && o.i >= g.from && o.i <= g.to && ans[o.i] !== undefined && ans[o.i] !== null && ans[o.i] !== '' && Number(ans[o.i]) === k);
        const on = ans[i] !== undefined && ans[i] !== null && ans[i] !== '' ? Number(ans[i]) : null;
        return `<fieldset class="rd-q cb-q ${st_(i)}" id="cbq${i}"><legend><b class="rd-qn">${n(i)}</b><span data-no-i18n>${esc(q.q)}</span>${tick(i)}</legend>
          <details class="cb-peek"><summary>${CB_UZ.peek}</summary><p data-no-i18n>${it.text[i].map(s => rdParagraph(s, [])).join(' ')}</p></details>
          <div class="cb-letters${g.list.length > 8 ? ' is-ten' : ''}" role="radiogroup" aria-label="${CB_UZ.chooseOne}">${g.list.map((x, k) => `<label class="${res ? (res.review[i].key.startsWith(`${x.k})`) ? 'is-right' : '') : taken(k) ? 'is-taken' : ''}" title="${esc(x.text)}"><input type="radio" name="cb${i}" value="${k}" ${on === k ? 'checked' : ''} ${dis}><span>${x.k}</span></label>`).join('')}</div>
          <p class="cb-picked" data-no-i18n>${on === null ? '' : esc(g.list[on].text)}</p>${spotLine(q)}</fieldset>`;
      }
      const [a, b = ''] = q.q.split('___');
      return `<div class="rd-q rd-gapq cb-q ${st_(i)}" id="cbq${i}"><b class="rd-qn">${n(i)}</b><label for="cbg${i}" class="rd-gapline" data-no-i18n>${esc(a)}<input id="cbg${i}" name="cb${i}" class="rd-gap" autocomplete="off" autocapitalize="off" spellcheck="false" value="${esc(ans[i] ?? '')}" ${dis} aria-label="${n(i)}-savol javobi">${esc(b)}</label>${tick(i)}${spotLine(q)}</div>`;
    };
    // A summary (Part 5): one paragraph with the gaps in it, then each gap's mark / review line under it.
    const summary = qs => `<p class="cb-summary" data-no-i18n>${qs.map(q => {
      const [a, b = ''] = q.q.split('___');
      return `${esc(a)}<b class="rd-qn cb-inq ${st_(q.i)}">${n(q.i)}</b><input id="cbg${q.i}" name="cb${q.i}" class="rd-gap" autocomplete="off" autocapitalize="off" spellcheck="false" value="${esc(ans[q.i] ?? '')}" ${dis} aria-label="${n(q.i)}-savol javobi">${tick(q.i)}${esc(b)}`;
    }).join(' ')}</p>
      ${qs.map(q => `<div class="rd-q cb-q cb-sumq ${st_(q.i)}" id="cbq${q.i}"><b class="rd-qn">${n(q.i)}</b><div class="cb-sumbody">${spotLine(q)}</div></div>`).join('')}`;
    const qhtml = it.groups.map(g => {
      const qs = it.questions.slice(g.from, g.to + 1);
      return `<section class="rd-group"><h3>Questions ${n(g.from)}${g.to > g.from ? `–${n(g.to)}` : ''}</h3>
        <p class="rd-instr">${esc(g.head)}${g.help ? `<small>${esc(g.help)}</small>` : ''}</p>${g.list ? `<ol class="cb-list" data-no-i18n>${g.list.map(x => `<li><b>${x.k}</b><span>${rdParagraph(x.text, [])}</span></li>`).join('')}</ol>` : ''}${g.summary ? summary(qs) : qs.map(body).join('')}</section>`;
    }).join('');
    const result = res ? `<section class="card st-result rd-result cb-result ${res.percent >= 80 ? 'is-pass' : 'is-fail'}" role="status">
        <div class="cb-scores"><div><small>${CB_UZ.score}</small><b>${res.right} / ${res.total} · ${res.percent}%</b></div>
          ${res.spotTotal ? `<div><small>🖍 ${CB_UZ.spotScore}</small><b>${res.spotRight} / ${res.spotTotal} · ${res.spotPercent}%</b></div>` : ''}</div>
        <p class="cb-legend"><mark class="cb-s is-you">${CB_UZ.legendYou}</mark> <mark class="cb-s is-key">${CB_UZ.legendKey}</mark></p>
        <div class="row" style="gap:8px;flex-wrap:wrap;margin-top:10px">
          ${it.next ? `<button class="btn" data-cb-open="${esc(it.book)}|${esc(it.next)}">${CB_UZ.next}</button>` : ''}
          <button class="btn btn-ghost" data-cb-retry>${CB_UZ.retry}</button>
          <button class="btn btn-ghost" data-cb-book="${esc(it.book)}">${CB_UZ.list}</button>
        </div></section>` : '';
    const bar = cb.marking !== null && !res
      ? `<div class="cb-bar" role="status"><span>🖍 <b>${CB_UZ.marking(n(cb.marking))}</b></span><button type="button" class="btn btn-ghost btn-sm" data-cb-cancel>${CB_UZ.cancel}</button></div>`
      : res && cb.focus !== null
        ? `<div class="cb-bar is-focus" role="status"><span><b>${CB_UZ.focus(n(cb.focus))}</b> · <mark class="cb-s is-you">${CB_UZ.legendYou}</mark> <mark class="cb-s is-key">${CB_UZ.legendKey}</mark></span><button type="button" class="btn btn-ghost btn-sm" data-cb-focus="">${CB_UZ.showAll}</button></div>` : '';
    let k = 0;
    const seen = new Set();
    const textHtml = it.text.map((p, pi) => `${it.heads?.[pi] ? `<h3 class="cb-phead"><b>${n(pi)}</b><span>${rdParagraph(it.heads[pi], [])}</span></h3>` : ''}<p>${cbParLabel(it, pi) ? `<b class="rd-par" aria-hidden="true">${cbParLabel(it, pi)}</b>` : ''}${p.map(s => cbSentence(s, k++, seen)).join(' ')}</p>`).join('');
    const q = cb.pane === 'q';
    return `${back}
      ${result}
      <div class="rd-switch" role="tablist" aria-label="Matn yoki savollar">
        <button type="button" role="tab" aria-selected="${!q}" class="${q ? '' : 'is-on'}" data-cb-pane="text">Matn</button>
        <button type="button" role="tab" aria-selected="${q}" class="${q ? 'is-on' : ''}" data-cb-pane="q">Savollar (${it.questions.length})</button>
      </div>
      <div class="rd cb${q ? ' rd-show-q' : ''}" id="rd">
        <article class="rd-passage${cb.marking !== null && !res ? ' cb-marking' : ''}" id="rd-passage">
          <header class="rd-head">
            <p class="rd-kicker">Reading · ${esc(it.bookTitle)} · Test ${it.test} · Part ${it.part}</p>
            <h1 data-no-i18n>${esc(it.title)}</h1>
            <p class="rd-meta">${it.length ? `${it.length} so‘z · ` : ''}${CB_UZ.questions(it.questions.length)} (${n(0)}–${n(it.questions.length - 1)})${it.best !== null && it.best !== undefined ? ` · ${CB_UZ.best(it.best)}` : ''}</p>
            <p class="rd-hint">${icon('sparkle')}<span>${CB_UZ.hint} 🖍 ${CB_UZ.markBtn}: javobni topgan gapingizni belgilang.</span></p>
          </header>
          ${bar}
          <div class="rd-text cb-text" data-no-i18n>${textHtml}</div>
          <div class="rd-pop" id="rd-pop" role="status" aria-live="polite" data-no-i18n hidden></div>
          <button type="button" class="btn btn-block rd-toq" data-cb-pane="q">Savollarga o‘tish →</button>
        </article>
        <form id="cb-form" class="rd-test" data-keep-scroll>
          <h2>Questions ${n(0)}–${n(it.questions.length - 1)}</h2>
          ${qhtml}
          <div class="rd-pop" id="cb-pop" role="status" aria-live="polite" data-no-i18n hidden></div>
          ${cb.error ? `<div class="alert alert-error" role="alert">${esc(cb.error)}</div>` : ''}
          ${res ? '' : `<button class="btn btn-block" type="submit" ${cb.busy ? 'disabled' : ''}>${cb.busy ? CB_UZ.checking : CB_UZ.check}</button>`}
        </form>
      </div>`;
  }

  /** Redraws the reading page and, on a phone, shows the pane asked for; then brings an element into view. */
  function cbShow(pane, target, { phoneOnly = false, block = 'center' } = {}) {
    if (pane && cbNarrow()) cb.pane = pane;
    render();
    // Marking never moves the page on a computer (2026-12-19, Jamshid: the button "is directing me to some
    // parts of the text"): the text sits beside the questions there. On a phone it only flips to the text.
    if (phoneOnly && !cbNarrow()) return;
    const el = target && root.querySelector(target);
    if (el) requestAnimationFrame(() => el.scrollIntoView({ block, behavior: 'smooth' }));
  }

  // Answers are kept as they are chosen, so the page can redraw (marking a sentence) without losing them.
  root.addEventListener('input', event => {
    if (state.screen !== 'cb-read' || !event.target.closest?.('#cb-form')) return;
    const m = /^cb(\d+)$/.exec(event.target.name || '');
    if (m) { cb.ans[Number(m[1])] = event.target.value; cb.error = ''; }
  });
  root.addEventListener('change', event => {
    if (state.screen !== 'cb-read' || !event.target.closest?.('#cb-form')) return;
    const m = /^cb(\d+)$/.exec(event.target.name || '');
    if (m) cb.ans[Number(m[1])] = event.target.value;
    // Part 2 / Part 3: show the chosen statement, and make letters used in another question pale.
    const box = event.target.closest('.cb-letters');
    if (!box || !cb.item) return;
    const i = Number(m[1]);
    const g = cb.item.groups.find(x => i >= x.from && i <= x.to);
    const line = box.parentElement.querySelector('.cb-picked');
    if (line) line.textContent = g.list[Number(event.target.value)]?.text || '';
    for (let j = g.from; j <= g.to; j += 1) {
      root.querySelectorAll(`#cbq${j} .cb-letters input`).forEach(el => {
        const used = cb.item.questions.some(o => o.i !== j && o.i >= g.from && o.i <= g.to && String(cb.ans[o.i] ?? '') === el.value);
        el.parentElement.classList.toggle('is-taken', used);
      });
    }
  });

  root.addEventListener('click', event => {
    const el = event.target.closest('[data-cb-go], [data-cb-book], [data-cb-open], [data-cb-back], [data-cb-mark], [data-cb-clear], [data-cb-cancel], [data-cb-pane], [data-cb-focus], [data-cb-retry]');
    if (!el || !root.contains(el)) return;
    event.preventDefault();
    const d = el.dataset;
    if (d.cbGo !== undefined) return openCb(null, state.screen === 'materials' ? 'materials' : 'reading');
    if (d.cbBook !== undefined) {
      if (state.screen === 'cb') { cb.book = d.cbBook || null; window.scrollTo(0, 0); return render(); }
      return openCb(d.cbBook || null);
    }
    if (d.cbOpen !== undefined) { const [book, id] = d.cbOpen.split('|'); return openCbReading(book, id); }
    if (d.cbBack !== undefined) return cb.from === 'materials' ? openMaterials('reading') : examHubOn() ? openExamHub('reading') : openTests('materials');
    if (d.cbMark !== undefined) {
      const i = Number(d.cbMark);
      cb.marking = cb.marking === i ? null : i;
      rdClosePop();
      // The page does not move to any sentence (that would hint where the answer is); a phone shows the text from its top.
      return cb.marking === null ? cbShow('q', null) : cbShow('text', '.rd-switch', { phoneOnly: true, block: 'start' });
    }
    if (d.cbClear !== undefined) { delete cb.spots[Number(d.cbClear)]; return render(); }
    if (d.cbCancel !== undefined) { const i = cb.marking; cb.marking = null; return cbShow('q', i === null ? null : `#cbq${i}`, { phoneOnly: true }); }
    if (d.cbPane !== undefined) { cb.pane = d.cbPane; render(); return root.querySelector('.rd-switch')?.scrollIntoView({ block: 'start', behavior: 'smooth' }); }
    if (d.cbFocus !== undefined) {
      cb.focus = d.cbFocus === '' ? null : Number(d.cbFocus);
      if (cb.focus === null) return cbShow(null, null);
      const r = cb.res?.review[cb.focus];
      const k = r?.spot.length ? r.spot[0] : r?.yours;
      return cbShow('text', k !== undefined && k !== null ? `.cb-s[data-s="${k}"]` : '#rd-passage');
    }
    if (d.cbRetry !== undefined) { Object.assign(cb, { ans: {}, spots: {}, marking: null, res: null, focus: null, pane: 'text', error: '' }); window.scrollTo(0, 0); return render(); }
    return undefined;
  });

  /** In the passage: while marking, a tap on a sentence marks it for that question; otherwise a word shows its meaning. */
  root.addEventListener('click', event => {
    if (state.screen !== 'cb-read' || !cb.item) return;
    // Words tap in the passage, and in the questions' lists (statements, headings) and peeked texts (2027-01-01).
    const host = event.target.closest('#rd-passage, #cb-form');
    const passage = root.querySelector('#rd-passage');
    if (!passage || !host || !root.contains(host)) return;
    if (host !== passage && !event.target.closest('.rd-w')) return;
    if (host === passage && cb.marking !== null && !cb.res) {
      const s = event.target.closest('.cb-s');
      if (!s) return;
      const i = cb.marking;
      cb.spots[i] = Number(s.dataset.s);
      cb.marking = null;
      cb.error = '';
      return cbShow('q', `#cbq${i}`, { phoneOnly: true });
    }
    const pop = host.querySelector('.rd-pop');
    const w = event.target.closest('.rd-w');
    if (!pop || !w) { rdClosePop(); return undefined; }
    const uz = cb.item.gloss[w.dataset.w];
    if (!uz) { rdClosePop(); return undefined; }
    if (!pop.hidden && w.classList.contains('is-on')) { rdClosePop(); return undefined; }
    rdClosePop();
    w.classList.add('is-on');
    pop.innerHTML = `<b>${esc(w.textContent)}</b><span>${esc(uz)}</span>`;
    pop.hidden = false;
    const box = host.getBoundingClientRect(), r = w.getBoundingClientRect();
    pop.style.left = `${Math.max(8, Math.min(r.left - box.left + r.width / 2 - pop.offsetWidth / 2, box.width - pop.offsetWidth - 8))}px`;
    pop.style.top = `${r.bottom - box.top + (host === passage ? 0 : host.scrollTop) + 8}px`;
    return undefined;
  });

  root.addEventListener('submit', async event => {
    if (event.target.id !== 'cb-form') return;
    event.preventDefault();
    const it = cb.item;
    if (!it || cb.busy || cb.res) return;
    const form = event.target;
    const answers = it.questions.map(q => (q.type === 'gap' ? (form.querySelector(`#cbg${q.i}`)?.value || '').trim() : (form.querySelector(`input[name="cb${q.i}"]:checked`)?.value ?? null)));
    answers.forEach((a, i) => { cb.ans[i] = a; });
    const missing = answers.filter(a => a === null || a === '').length;
    if (missing) { cb.error = CB_UZ.notAnswered(missing); return render(); }
    // Marking the sentence is optional (Jamshid, 2026-12-19): answers alone can be checked.
    cb.busy = true; cb.error = ''; cb.marking = null; render();
    try {
      const res = await api(`/reading/cefr-books/${encodeURIComponent(it.book)}/${encodeURIComponent(it.id)}`, {
        method: 'POST', body: { answers: answers.map((a, i) => (['mc', 'match'].includes(it.questions[i].type) ? Number(a) : a)), spots: it.questions.map(q => cb.spots[q.i] ?? null) }
      });
      Object.assign(cb, { busy: false, res, focus: null, pane: 'text' });
      cb.item = { ...it, best: res.best };
      render();
      window.scrollTo({ top: 0, behavior: 'smooth' });
      loadCb(true);
    } catch (error) { cb.busy = false; cb.error = error.message; render(); }
  });

  // ------------------------------------------------ listening: short videos (2026-12-03)
  //
  // Watch a short YouTube video (Teen Drama English for A2, BBC Learning English for B1/B2), then answer 5
  // questions; 4 of 5 opens the next video. Retakes allowed, like the stories.

  function planListening(p) {
    const l = p.listening;
    const rows = l.videos.map(v => {
      const can = v.state !== 'locked';
      const right = v.passed ? (v.teacher && (v.best ?? 0) < l.pass ? '✓' : `${v.best}%`) : v.best !== null ? `${v.best}%` : v.state === 'locked' ? icon('lock') : '';
      const note = v.passed ? (v.teacher ? PL_UZ.teacherPassed : 'o‘tdi') : v.attempts.length ? `${v.attempts.length} ta urinish · 4 / 5 kerak` : v.state === 'open' ? 'ko‘rish' : '';
      return `<${can ? 'button' : 'div'} class="pl-unit is-${v.passed ? 'passed' : v.attempts.length ? 'retake' : v.state}" ${can ? `data-plan-video="${v.n}"` : ''}>
        <span class="pl-unit-n">${v.n}</span>
        <span class="pl-unit-t"><b>${esc(v.title)}</b><small>${v.week}-hafta${note ? ` · ${esc(note)}` : ''}</small></span>
        <span class="pl-unit-r">${right}</span></${can ? 'button' : 'div'}>`;
    });
    const firstLocked = l.videos.findIndex(v => v.state === 'locked');
    const shown = firstLocked < 0 ? rows : rows.slice(0, firstLocked + 3);
    return `<section class="pl-rule">Qisqa videoni ko‘ring, keyin 5 ta savolga javob bering. 5 tadan 4 tasi to‘g‘ri bo‘lsa, keyingi video ochiladi. Videoni qayta ko‘rish va qayta urinish mumkin. Inglizcha subtitrlarni videoning “CC” tugmasi bilan yoqishingiz mumkin.</section>
      <div class="pl-units" style="padding:0;margin-bottom:12px">${shown.join('')}${rows.length > shown.length ? `<p class="muted" style="padding:4px 12px;font-size:13px">+ ${rows.length - shown.length} ta video qulflangan</p>` : ''}</div>`;
  }

  // ------------------------------------------------ Listen and Write audio (2026-12-13)
  //
  // The lesson's audio of the printed Listen and Write book, cut into its sentences. Students play each
  // sentence as often as they need (0.75×–1.5×, pitch kept) and write it in the book; nothing is checked
  // here and nothing plays on by itself.

  const DICT_SPEEDS = [0.75, 1, 1.25, 1.5];
  let dictAudio = null;

  function planDictation(p) {
    const rows = p.listening.dictation.map(l => `<button class="pl-unit is-open" data-plan-dict="${l.n}">
        <span class="pl-unit-n">${l.n}</span>
        <span class="pl-unit-t"><b>${esc(l.title)}</b><small>${l.sentences} ta gap · tinglash</small></span>
        <span class="pl-unit-r">${icon('play')}</span></button>`).join('');
    return `<div class="pl-h" style="margin:6px 0 8px"><h2>Listen and Write</h2><span class="muted">${p.listening.dictation.length} ta dars</span></div>
      <section class="pl-rule">Kitobingizdagi darsni oching. Har bir gapni alohida tinglang va kitobga yozing. Gapni xohlagancha qayta eshitishingiz va tezligini o‘zgartirishingiz mumkin.</section>
      <div class="pl-units" style="padding:0;margin-bottom:12px">${rows}</div>`;
  }

  async function openDictation(n) {
    go('dictation', { dict: null });
    try { setState({ dict: { ...(await api(`/plan/dictation/${n}`)), playing: null, paused: false, heard: [] } }); }
    catch (error) { setState({ error: error.message, screen: 'plan', planSec: 'listening' }); }
  }

  const dictSpeed = () => { const v = Number(store.get('dictSpeed')); return DICT_SPEEDS.includes(v) ? v : 1; };

  function dictStop() {
    if (!dictAudio) return;
    dictAudio.pause();
    dictAudio.removeAttribute('src');
    dictAudio.load();
    if (state.dict) Object.assign(state.dict, { playing: null, paused: false });
  }

  function dictPaint() {
    const d = state.dict;
    if (!d || state.screen !== 'dictation') return;
    const count = root.querySelector('.dc-count');
    if (count) count.textContent = `${d.heard.length} / ${d.sentences.length} tinglandi`;
    root.querySelectorAll('[data-dict-card]').forEach(card => {
      const i = Number(card.dataset.dictCard);
      const on = d.playing === i, live = on && !d.paused;
      card.classList.toggle('is-playing', live);
      card.classList.toggle('is-heard', d.heard.includes(i));
      const btn = card.querySelector('[data-dict-play]');
      if (btn) { btn.innerHTML = icon(live ? 'pause' : 'play'); btn.setAttribute('aria-label', `${i}-gap: ${live ? 'to‘xtatish' : on ? 'davom ettirish' : 'tinglash'}`); btn.setAttribute('aria-pressed', String(live)); }
      if (!on) { const bar = card.querySelector('.dc-bar span'); if (bar) bar.style.width = d.heard.includes(i) ? '100%' : '0%'; }
    });
  }

  function dictPlay(i, { restart = false } = {}) {
    const d = state.dict;
    const s = d?.sentences.find(x => x.i === i);
    if (!s) return;
    if (!dictAudio) {
      dictAudio = new Audio();
      dictAudio.preload = 'auto';
      dictAudio.addEventListener('timeupdate', () => {
        const dd = state.dict;
        if (!dd || dd.playing === null || !dictAudio.duration) return;
        const bar = root.querySelector(`[data-dict-card="${dd.playing}"] .dc-bar span`);
        if (bar) bar.style.width = `${Math.min(100, (dictAudio.currentTime / dictAudio.duration) * 100)}%`;
      });
      dictAudio.addEventListener('ended', () => {
        const dd = state.dict;
        if (!dd) return;
        if (dd.playing !== null && !dd.heard.includes(dd.playing)) dd.heard.push(dd.playing);
        Object.assign(dd, { playing: null, paused: false });
        dictPaint();
      });
      dictAudio.addEventListener('error', () => { if (state.dict?.playing !== null) { Object.assign(state.dict, { playing: null, paused: false }); setState({ error: 'Audio ochilmadi — sahifani yangilang.' }); } });
    }
    if (d.playing === i && !restart) {
      if (dictAudio.paused) { dictAudio.play().catch(() => {}); d.paused = false; } else { dictAudio.pause(); d.paused = true; }
      return dictPaint();
    }
    if (d.playing !== i) { dictAudio.src = s.url; d.playing = i; }
    dictAudio.currentTime = 0;
    dictAudio.playbackRate = dictSpeed();
    if ('preservesPitch' in dictAudio) dictAudio.preservesPitch = true;
    d.paused = false;
    dictAudio.play().catch(() => { d.playing = null; dictPaint(); });
    dictPaint();
  }

  function dictationScreen() {
    const d = state.dict;
    if (!d) return `<div class="center-note"><span class="spinner"></span></div>`;
    const speed = dictSpeed();
    const cards = d.sentences.map(s => `<div class="dc-card ${d.heard.includes(s.i) ? 'is-heard' : ''} ${d.playing === s.i && !d.paused ? 'is-playing' : ''}" data-dict-card="${s.i}">
        <span class="dc-n">${s.i}</span>
        <button type="button" class="dc-play" data-dict-play="${s.i}" aria-label="${s.i}-gap: tinglash" aria-pressed="false">${icon('play')}</button>
        <span class="dc-bar" aria-hidden="true"><span></span></span>
        <button type="button" class="dc-again" data-dict-again="${s.i}" aria-label="${s.i}-gapni boshidan">↺</button>
      </div>`).join('');
    return `<button class="crumb" data-plan-sec="listening">${icon('left')} Listening</button>
      <article class="st dc">
        <p class="pl-kicker" style="color:#c2410c">Listen and Write · ${esc(d.level || '')} · ${d.n}-dars</p>
        <h1>${esc(d.title)}</h1>
        <p class="muted">Kitobingizdagi ${d.n}-darsni oching. Gapni tinglang, kitobga yozing, keyin keyingisiga o‘ting. ${d.sentences.length} ta gap.</p>
        <div class="dc-tools">
          <div class="dc-speed" role="group" aria-label="Tezlik">${DICT_SPEEDS.map(v => `<button type="button" class="dc-sp ${v === speed ? 'is-on' : ''}" aria-pressed="${v === speed}" data-dict-speed="${v}">${v}×</button>`).join('')}</div>
          <span class="muted dc-count">${d.heard.length} / ${d.sentences.length} tinglandi</span>
        </div>
        <div class="dc-list">${cards}</div>
      </article>`;
  }

  root.addEventListener('click', event => {
    if (state.screen === 'dictation') {
      const play = event.target.closest('[data-dict-play]');
      if (play) { event.preventDefault(); return dictPlay(Number(play.dataset.dictPlay)); }
      const again = event.target.closest('[data-dict-again]');
      if (again) { event.preventDefault(); return dictPlay(Number(again.dataset.dictAgain), { restart: true }); }
      const sp = event.target.closest('[data-dict-speed]');
      if (sp) {
        store.set('dictSpeed', sp.dataset.dictSpeed);
        if (dictAudio) dictAudio.playbackRate = dictSpeed();
        const keep = state.dict ? { playing: state.dict.playing, paused: state.dict.paused } : null;
        render();
        if (keep && state.dict) { Object.assign(state.dict, keep); dictPaint(); }
        return;
      }
    }
    const open = event.target.closest('[data-plan-dict]');
    if (open && root.contains(open)) { event.preventDefault(); openDictation(Number(open.dataset.planDict)); }
  });

  // Eshit va yoz in Listening (2026-12-13): the level's lessons, 3 a week, with the best run's % (2026-12-21: sentences done without revealing the answer).
  function planTyping(p) {
    const t = p.listening.typing;
    const rows = t.lessons.map(l => {
      const can = l.state !== 'locked';
      const right = l.done ? `${l.pct}%` : l.saved ? `${l.saved}/${l.total}` : l.state === 'locked' ? icon('lock') : '';
      const note = l.saved && !l.done ? `davom ettirish · ${l.saved} / ${l.total} gap saqlangan` : l.done ? 'yozildi' : l.state === 'open' ? (l.plays ? 'davom etish' : 'boshlash') : '';
      return `<${can ? 'button' : 'div'} class="pl-unit is-${l.done ? (l.pct >= 80 ? 'passed' : 'retake') : l.state}" ${can ? `data-plan-typing="${l.n}"` : ''}>
        <span class="pl-unit-n">${l.n}</span>
        <span class="pl-unit-t"><b>${esc(l.title)}</b><small>${l.week}-hafta${note ? ` · ${esc(note)}` : ''}</small></span>
        <span class="pl-unit-r">${right}</span></${can ? 'button' : 'div'}>`;
    });
    const firstLocked = t.lessons.findIndex(l => l.state === 'locked');
    const shown = firstLocked < 0 ? rows : rows.slice(0, firstLocked + 3);
    return `<div class="pl-h" style="margin:6px 0 8px"><h2>Eshit va yoz</h2><span class="muted">${t.done} / ${t.total} dars</span></div>
      <section class="pl-rule">Gapni eshiting va har bir so‘zni yozing. Haftasiga 3 ta dars. Har bir gap darhol saqlanadi: darsni yarmida qoldirib, keyin davom ettirishingiz mumkin. Foiz — javobini ochmasdan yozilgan gaplar: 20 tadan 15 tasi — 75%. Har bir darsda 10 ta so‘zni ko‘rish mumkin, bu foizga ta’sir qilmaydi. Butun gapni ochsangiz, o‘sha gap hisoblanmaydi. Darsni qayta o‘ynab natijani oshirish mumkin.</section>
      <div class="pl-units" style="padding:0;margin-bottom:12px">${shown.join('')}${rows.length > shown.length ? `<p class="muted" style="padding:4px 12px;font-size:13px">+ ${rows.length - shown.length} ta dars qulflangan</p>` : ''}</div>`;
  }

  /** Straight into a lesson of Eshit va yoz from the plan. */
  async function openTypingLesson(level, n) {
    tyStopAudio();
    clearInterval(ty.tick);
    Object.assign(ty, { view: 'lessons', level, list: null, lesson: null, result: null, msg: '' });
    go('typing');
    tyLoadMe(true);
    await tyOpenLevel(level);
    const item = (ty.list || []).find(l => l.n === Number(n));
    if (item?.open) await tyOpenLesson(item.n);
  }

  async function openVideo(n) {
    go('video', { video: null, videoResult: null, videoAnswers: {} });
    try { setState({ video: await api(`/plan/video/${n}`) }); }
    catch (error) { setState({ error: error.message, screen: 'plan', planSec: 'listening' }); }
  }

  function videoScreen() {
    const v = state.video;
    if (!v) return `<div class="center-note"><span class="spinner"></span></div>`;
    const res = state.videoResult;
    const ans = state.videoAnswers || {};
    const qs = v.questions.map(q => {
      const mark = res ? (res.correct[q.i] ? '<span class="st-ok" aria-label="to‘g‘ri">✓</span>' : '<span class="st-no" aria-label="noto‘g‘ri">✗</span>') : '';
      const right = res?.answers ? `<small class="st-right">To‘g‘ri javob: <b>${esc(res.answers[q.i])}</b></small>` : '';
      return `<fieldset class="st-q ${res ? (res.correct[q.i] ? 'is-ok' : 'is-no') : ''}"><legend>${q.i + 1}. ${esc(q.q)} ${mark}</legend>
        <div class="st-opts">${q.options.map(o => `<label class="st-opt"><input type="radio" name="vq${q.i}" value="${o.id}" ${String(ans[q.i]) === String(o.id) ? 'checked' : ''} ${res ? 'disabled' : ''}><span>${esc(o.text)}</span></label>`).join('')}</div>${right}</fieldset>`;
    }).join('');
    const next = (list => { const i = list.findIndex(x => x.n === v.n); return i >= 0 ? list[i + 1] || null : null; })(state.plan?.listening?.videos || []);
    const result = res ? `<section class="card st-result ${res.passed ? 'is-pass' : 'is-fail'}" role="status">
        <b>${res.right} / ${res.total}</b>
        <span>${res.passed ? 'Barakalla! Video o‘tildi.' : 'O‘tish uchun 5 tadan 4 ta to‘g‘ri javob kerak. Videoni yana bir bor ko‘ring va qayta urinib ko‘ring.'}</span>
        <div class="row" style="gap:8px;flex-wrap:wrap;margin-top:10px">
          ${res.passed && next ? `<button class="btn" data-plan-video="${next.n}">Keyingi video</button>` : ''}
          ${res.passed ? '' : `<button class="btn" data-video-retry="${v.n}">Qayta urinish</button>`}
          <button class="btn btn-ghost" data-plan-sec="listening">Videolar</button>
        </div></section>` : '';
    return `<button class="crumb" data-plan-sec="listening">${icon('left')} Videolar</button>
      ${result}
      <article class="st vd">
        <p class="pl-kicker" style="color:#c2410c">Listening · Video ${v.n} · ${v.week}-hafta${v.best !== null && v.best !== undefined ? ` · eng yaxshi natija ${v.best}%` : ''}</p>
        <h1>${esc(v.title)}</h1>
        <div class="vd-frame" id="vd-frame" data-persist="${esc(v.youtube)}"><iframe src="https://www.youtube-nocookie.com/embed/${encodeURIComponent(v.youtube)}?rel=0&modestbranding=1&cc_load_policy=0" title="${esc(v.title)}" allow="accelerometer; encrypted-media; gyroscope; picture-in-picture; fullscreen" allowfullscreen loading="lazy" referrerpolicy="strict-origin-when-cross-origin"></iframe></div>
        ${v.source ? `<p class="muted vd-src">Video: ${esc(v.source)}</p>` : ''}
        ${v.note ? `<p class="muted vd-src"><b>${esc(v.note)}</b></p>` : ''}
      </article>
      <form id="video-form" class="st-test">
        <h2>Test · 5 ta savol</h2>
        ${qs}
        ${res ? '' : `<button class="btn btn-block" type="submit" ${state.videoBusy ? 'disabled' : ''}>${state.videoBusy ? 'Tekshirilmoqda…' : 'Tekshirish'}</button>`}
      </form>`;
  }

  // A redraw (a new message, the error line) must not lose the chosen answers; the player itself survives via data-persist.
  root.addEventListener('change', event => {
    const m = event.target.name?.match(/^vq(\d+)$/);
    if (m && state.screen === 'video') state.videoAnswers = { ...(state.videoAnswers || {}), [m[1]]: event.target.value };
  });

  root.addEventListener('submit', async event => {
    if (event.target.id !== 'video-form') return;
    event.preventDefault();
    const v = state.video;
    if (!v || state.videoBusy) return;
    const form = event.target;
    const answers = v.questions.map(q => form.querySelector(`input[name="vq${q.i}"]:checked`)?.value ?? null);
    state.videoAnswers = Object.fromEntries(answers.map((a, i) => [i, a]));
    const missing = answers.filter(a => a === null).length;
    if (missing) return setState({ error: `${missing} ta savolga javob berilmagan.` });
    setState({ videoBusy: true, error: '' });
    try {
      const res = await api(`/plan/video/${v.n}`, { method: 'POST', body: { answers: answers.map(Number) } });
      setState({ videoBusy: false, videoResult: res, video: { ...v, best: res.best } });
      window.scrollTo({ top: 0, behavior: 'smooth' });
      api('/plan/me').then(d => { state.plan = d; }).catch(() => {});
    } catch (error) { setState({ videoBusy: false, error: error.message }); }
  });

  root.addEventListener('click', event => {
    const el = event.target.closest('[data-plan-typing]');
    const t = (state.plan?.listening?.typing ? state.plan : state.course?.plan)?.listening?.typing;
    if (!el || !root.contains(el) || !t) return;
    event.preventDefault();
    openTypingLesson(t.level, Number(el.dataset.planTyping));
  });

  root.addEventListener('click', event => {
    const el = event.target.closest('[data-plan-video], [data-video-retry]');
    if (!el || !root.contains(el)) return;
    event.preventDefault();
    openVideo(Number(el.dataset.planVideo || el.dataset.videoRetry));
  });

  // ------------------------------------------------ grammar video lessons (2026-12-06)
  //
  // The teacher's own grammar videos, uploaded in the Admin panel: watch, then 5 questions;
  // 4 of 5 opens the next lesson. Only in the Kurs space (the test profile for now).

  function planGrammar(p) {
    const g = p.grammar;
    const rows = g.units.map(u => {
      const can = u.state !== 'locked';
      const right = u.passed ? (u.teacher && (u.best ?? 0) < g.pass ? '✓' : `${u.best}%`) : u.best !== null ? `${u.best}%` : u.state === 'locked' ? icon('lock') : '';
      const note = u.passed ? (u.teacher ? PL_UZ.teacherPassed : 'o‘tdi') : u.attempts.length ? `${u.attempts.length} ta urinish · 4 / 5 kerak` : u.state === 'open' ? 'ko‘rish' : '';
      return `<${can ? 'button' : 'div'} class="pl-unit is-${u.passed ? 'passed' : u.attempts.length ? 'retake' : u.state}" ${can ? `data-plan-grammar="${u.n}"` : ''}>
        <span class="pl-unit-n">${u.n}</span>
        <span class="pl-unit-t"><b>${esc(u.title)}</b><small>${note ? esc(note) : 'Video dars'}</small></span>
        <span class="pl-unit-r">${right}</span></${can ? 'button' : 'div'}>`;
    });
    return `<section class="pl-rule">Video darsni ko‘ring, keyin 5 ta savolga javob bering. 5 tadan 4 tasi to‘g‘ri bo‘lsa, keyingi dars ochiladi. Videoni qayta ko‘rish va qayta urinish mumkin.</section>
      <div class="pl-units" style="padding:0;margin-bottom:12px">${rows.join('')}</div>`;
  }

  async function openGrammar(n) {
    go('grammar-unit', { gram: null, gramResult: null, gramAnswers: {} });
    try { setState({ gram: await api(`/plan/grammar/${n}`) }); }
    catch (error) { setState({ error: error.message, screen: 'plan', planSec: 'grammar' }); }
  }

  function grammarUnitScreen() {
    const v = state.gram;
    if (!v) return `<div class="center-note"><span class="spinner"></span></div>`;
    const res = state.gramResult;
    const ans = state.gramAnswers || {};
    const qs = v.questions.map(q => {
      const mark = res ? (res.correct[q.i] ? '<span class="st-ok" aria-label="to‘g‘ri">✓</span>' : '<span class="st-no" aria-label="noto‘g‘ri">✗</span>') : '';
      const right = res?.answers ? `<small class="st-right">To‘g‘ri javob: <b>${esc(res.answers[q.i])}</b></small>` : '';
      return `<fieldset class="st-q ${res ? (res.correct[q.i] ? 'is-ok' : 'is-no') : ''}"><legend>${q.i + 1}. ${esc(q.q)} ${mark}</legend>
        <div class="st-opts">${q.options.map(o => `<label class="st-opt"><input type="radio" name="gq${q.i}" value="${o.id}" ${String(ans[q.i]) === String(o.id) ? 'checked' : ''} ${res ? 'disabled' : ''}><span>${esc(o.text)}</span></label>`).join('')}</div>${right}</fieldset>`;
    }).join('');
    const next = (list => { const i = list.findIndex(x => x.n === v.n); return i >= 0 ? list[i + 1] || null : null; })(state.plan?.grammar?.units || []);
    const result = res ? `<section class="card st-result ${res.passed ? 'is-pass' : 'is-fail'}" role="status">
        <b>${res.right} / ${res.total}</b>
        <span>${res.passed ? 'Barakalla! Dars o‘tildi.' : 'O‘tish uchun 5 tadan 4 ta to‘g‘ri javob kerak. Videoni yana bir bor ko‘ring va qayta urinib ko‘ring.'}</span>
        <div class="row" style="gap:8px;flex-wrap:wrap;margin-top:10px">
          ${res.passed && next ? `<button class="btn" data-plan-grammar="${next.n}">Keyingi dars</button>` : ''}
          ${res.passed ? '' : `<button class="btn" data-grammar-retry="${v.n}">Qayta urinish</button>`}
          <button class="btn btn-ghost" data-plan-sec="grammar">Grammar darslari</button>
        </div></section>` : '';
    return `<button class="crumb" data-plan-sec="grammar">${icon('left')} Grammar darslari</button>
      ${result}
      <article class="st vd">
        <p class="pl-kicker" style="color:#0f766e">Grammar · ${v.n}-dars${v.best !== null && v.best !== undefined ? ` · eng yaxshi natija ${v.best}%` : ''}</p>
        <h1>${esc(v.title)}</h1>
        <div class="vd-frame" id="gv-frame" data-persist="gv-${v.n}"><video src="${esc(v.video)}" controls playsinline preload="metadata" title="${esc(v.title)}"></video></div>
      </article>
      <form id="grammar-form" class="st-test">
        <h2>Test · 5 ta savol</h2>
        ${qs}
        ${res ? '' : `<button class="btn btn-block" type="submit" ${state.gramBusy ? 'disabled' : ''}>${state.gramBusy ? 'Tekshirilmoqda…' : 'Tekshirish'}</button>`}
      </form>`;
  }

  root.addEventListener('change', event => {
    const m = event.target.name?.match(/^gq(\d+)$/);
    if (m && state.screen === 'grammar-unit') state.gramAnswers = { ...(state.gramAnswers || {}), [m[1]]: event.target.value };
  });

  root.addEventListener('submit', async event => {
    if (event.target.id !== 'grammar-form') return;
    event.preventDefault();
    const v = state.gram;
    if (!v || state.gramBusy) return;
    const form = event.target;
    const answers = v.questions.map(q => form.querySelector(`input[name="gq${q.i}"]:checked`)?.value ?? null);
    state.gramAnswers = Object.fromEntries(answers.map((a, i) => [i, a]));
    const missing = answers.filter(a => a === null).length;
    if (missing) return setState({ error: `${missing} ta savolga javob berilmagan.` });
    setState({ gramBusy: true, error: '' });
    try {
      const res = await api(`/plan/grammar/${v.n}`, { method: 'POST', body: { answers: answers.map(Number) } });
      setState({ gramBusy: false, gramResult: res, gram: { ...v, best: res.best } });
      window.scrollTo({ top: 0, behavior: 'smooth' });
      api('/plan/me').then(d => { state.plan = d; }).catch(() => {});
    } catch (error) { setState({ gramBusy: false, error: error.message }); }
  });

  root.addEventListener('click', event => {
    const el = event.target.closest('[data-plan-grammar], [data-grammar-retry]');
    if (!el || !root.contains(el)) return;
    event.preventDefault();
    openGrammar(Number(el.dataset.planGrammar || el.dataset.grammarRetry));
  });

  // ---------------- Eshit va yoz: listen & type (2026-12-08)
  //
  // Jamshid: students choose a level (36 lessons × 20 sentences); a clear AI voice reads each
  // sentence, the first letters show as hints, and the student types each word in its own blank
  // (Space = next word, the last Space or Enter checks; punctuation is optional). A right sentence
  // shows its words with pronunciation, word type and sentence part. 100 points a sentence right at
  // once, +20 for each one in a row. Finishing every lesson of a level reaches that level.
  // The whole game draws into one persisted node (#ty), so a redraw of the page never touches it.
  // Each student sees only their own level (2026-12-11, Jamshid); with one ready level the game opens
  // straight on its lessons. Admins still choose any level.

  const TY_ROLE = {
    S: ['Ega', 'Subject', 'r-s'], V: ['Kesim', 'Verb', 'r-v'], O: ['To‘ldiruvchi', 'Object', 'r-o'],
    C: ['Kesim qismi', 'Complement', 'r-c'], A: ['Hol', 'Adverbial', 'r-a'], P: ['Predlogli birikma', 'Prepositional phrase', 'r-p'],
    Q: ['So‘roq so‘zi', 'Question word', 'r-q'], X: ['Boshqa', 'Other', 'r-x']
  };
  const TY_POS = {
    n: ['noun', 'ot', 'p-n'], pr: ['name', 'atoqli ot', 'p-n'], pn: ['pronoun', 'olmosh', 'p-pn'], v: ['verb', 'fe’l', 'p-v'],
    aux: ['auxiliary verb', 'yordamchi fe’l', 'p-aux'], m: ['modal verb', 'modal fe’l', 'p-aux'], adj: ['adjective', 'sifat', 'p-adj'],
    adv: ['adverb', 'ravish', 'p-adv'], p: ['preposition', 'predlog', 'p-p'], d: ['determiner', 'aniqlovchi', 'p-d'],
    c: ['conjunction', 'bog‘lovchi', 'p-c'], num: ['number', 'son', 'p-num'], q: ['question word', 'so‘roq so‘zi', 'p-q'],
    neg: ['negative', 'inkor', 'p-neg'], to: ['to (infinitive)', 'yuklama', 'p-to'], i: ['interjection', 'undov', 'p-i'],
    prt: ['particle', 'ko‘makchi', 'p-p'], ex: ['there', 'there', 'p-d']
  };
  const tyPosLabel = pos => pos.split('+').map(p => (TY_POS[p] || [p])[0]).join(' + ');
  const tyPosUz = pos => pos.split('+').map(p => (TY_POS[p] || [, p])[1]).join(' + ');
  const tyPosClass = pos => (TY_POS[pos.split('+')[0]] || [, , 'p-x'])[2];
  const tyNorm = w => String(w ?? '').toLowerCase().normalize('NFKD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9\s-]/g, '').replace(/-/g, '').trim();
  const TY_PRAISE = ['Yaxshi', 'Zo‘r', 'Ajoyib', 'Juda zo‘r', 'Mukammal'];
  const TY_RATES = [1, 0.8, 0.6];

  // Keyboard sounds (2026-12-08, Jamshid: "give the most likeable keyboard sound options; they can choose one
  // or none, and change it mid practice"). Made in the browser with Web Audio (no sound files), so they
  // cost nothing to load; the choice is remembered on this device.
  const TY_SOUNDS = [
    { id: 'thock', name: 'Yumshoq mexanik', note: 'chuqur «thock»' },
    { id: 'clicky', name: 'Mexanik click', note: 'aniq, jarangdor' },
    { id: 'typewriter', name: 'Yozuv mashinkasi', note: 'oxirida qo‘ng‘iroqcha' },
    { id: 'pop', name: 'Pufakcha', note: 'yengil «pop»' },
    { id: 'soft', name: 'Sokin', note: 'juda past' },
    { id: 'off', name: 'Ovozsiz', note: '' }
  ];
  const tyKeyAudio = { ctx: null, noise: null };
  function tySoundId() {
    try { const v = localStorage.getItem('tySound'); return TY_SOUNDS.some(x => x.id === v) ? v : 'thock'; } catch { return 'thock'; }
  }
  function tySetSound(id) { try { localStorage.setItem('tySound', id); } catch { /* this tab only */ } ty.sound = id; }
  function tyCtx() {
    if (!tyKeyAudio.ctx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return null;
      const ctx = new AC();
      const buf = ctx.createBuffer(1, Math.floor(ctx.sampleRate * 0.25), ctx.sampleRate);
      const d = buf.getChannelData(0);
      for (let i = 0; i < d.length; i += 1) d[i] = Math.random() * 2 - 1;
      Object.assign(tyKeyAudio, { ctx, noise: buf });
    }
    if (tyKeyAudio.ctx.state === 'suspended') tyKeyAudio.ctx.resume().catch(() => {});
    return tyKeyAudio.ctx;
  }
  // One short burst of filtered noise.
  function tyBurst(ctx, t, { type = 'bandpass', freq = 2000, q = 1, gain = 0.3, decay = 0.03 }) {
    const src = ctx.createBufferSource(); src.buffer = tyKeyAudio.noise;
    const f = ctx.createBiquadFilter(); f.type = type; f.frequency.value = freq; f.Q.value = q;
    const g = ctx.createGain(); g.gain.setValueAtTime(gain, t); g.gain.exponentialRampToValueAtTime(0.0001, t + decay);
    src.connect(f).connect(g).connect(ctx.destination); src.start(t); src.stop(t + decay + 0.02);
  }
  // One short tone (sine unless told), optionally gliding.
  function tyTone(ctx, t, { freq = 200, to = null, gain = 0.2, decay = 0.05, type = 'sine' }) {
    const o = ctx.createOscillator(); o.type = type; o.frequency.setValueAtTime(freq, t);
    if (to) o.frequency.exponentialRampToValueAtTime(to, t + decay);
    const g = ctx.createGain(); g.gain.setValueAtTime(gain, t); g.gain.exponentialRampToValueAtTime(0.0001, t + decay);
    o.connect(g).connect(ctx.destination); o.start(t); o.stop(t + decay + 0.02);
  }
  /** kind: key | space | back | enter */
  function tyKeySound(kind = 'key', id = ty.sound || tySoundId()) {
    if (id === 'off') return;
    const ctx = tyCtx();
    if (!ctx) return;
    const t = ctx.currentTime + 0.001;
    const r = 0.92 + Math.random() * 0.16;            // every key a little different
    const big = kind === 'space' || kind === 'enter';
    if (id === 'thock') {
      tyBurst(ctx, t, { type: 'lowpass', freq: (big ? 700 : 1100) * r, q: 0.7, gain: big ? 0.5 : 0.38, decay: big ? 0.07 : 0.045 });
      tyTone(ctx, t, { freq: (big ? 95 : 150) * r, gain: big ? 0.28 : 0.18, decay: big ? 0.08 : 0.05 });
      tyBurst(ctx, t + 0.045, { type: 'bandpass', freq: 1800 * r, q: 1.2, gain: 0.06, decay: 0.02 });
    } else if (id === 'clicky') {
      tyBurst(ctx, t, { type: 'highpass', freq: 3200 * r, q: 0.8, gain: big ? 0.32 : 0.26, decay: 0.012 });
      tyBurst(ctx, t + 0.018, { type: 'bandpass', freq: 2400 * r, q: 2, gain: big ? 0.2 : 0.14, decay: 0.02 });
      if (big) tyTone(ctx, t, { freq: 180, gain: 0.12, decay: 0.05 });
    } else if (id === 'typewriter') {
      tyBurst(ctx, t, { type: 'bandpass', freq: 2600 * r, q: 1.5, gain: 0.35, decay: 0.025 });
      tyTone(ctx, t, { freq: 1900 * r, gain: 0.03, decay: 0.06, type: 'triangle' });
      tyBurst(ctx, t + 0.03, { type: 'lowpass', freq: 600, q: 1, gain: big ? 0.3 : 0.15, decay: big ? 0.08 : 0.04 });
      if (kind === 'enter') { tyTone(ctx, t + 0.05, { freq: 2637, gain: 0.12, decay: 0.7 }); tyTone(ctx, t + 0.05, { freq: 5274, gain: 0.04, decay: 0.5 }); }
    } else if (id === 'pop') {
      tyTone(ctx, t, { freq: (big ? 380 : 520) * r, to: (big ? 700 : 1050) * r, gain: 0.22, decay: big ? 0.09 : 0.06 });
    } else if (id === 'soft') {
      tyBurst(ctx, t, { type: 'lowpass', freq: 1600 * r, q: 0.5, gain: big ? 0.16 : 0.1, decay: 0.025 });
    }
    if (kind === 'back' && id !== 'pop') tyTone(ctx, t, { freq: 420 * r, to: 300, gain: 0.03, decay: 0.04 });
  }
  function tySoundPreview(id) {
    ['key', 'key', 'key', 'space', 'key', 'key', 'enter'].forEach((k, i) => setTimeout(() => tyKeySound(k, id), i * 120));
  }
  const tySoundChip = () => {
    const cur = TY_SOUNDS.find(x => x.id === (ty.sound || tySoundId()));
    return `<button class="ty-chip" data-ty="sound" title="Klaviatura ovozi" aria-haspopup="true">${cur.id === 'off' ? '🔇' : '🔊'} ${esc(cur.name)}</button>`;
  };
  function tySoundMenu(open) {
    const stage = ty.el?.querySelector('.ty-stage');
    stage?.querySelector('.ty-sounds')?.remove();
    if (!open || !stage) return;
    const cur = ty.sound || tySoundId();
    const menu = document.createElement('div');
    menu.className = 'ty-sounds';
    menu.setAttribute('role', 'menu');
    menu.innerHTML = `<b>Klaviatura ovozi</b>${TY_SOUNDS.map(x => `<button role="menuitemradio" aria-checked="${x.id === cur}" class="${x.id === cur ? 'is-on' : ''}" data-ty-sound="${x.id}"><span>${x.id === 'off' ? '🔇' : '🔊'} ${esc(x.name)}</span>${x.note ? `<small>${esc(x.note)}</small>` : ''}</button>`).join('')}`;
    stage.appendChild(menu);
  }

  const ty = { sound: null, el: null, me: null, meLoading: false, view: 'levels', level: null, list: null, lesson: null, idx: 0, typed: [], cur: 0, marks: null, phase: 'type', runs: [], reveals: 10, mistakes: 0, start: 0, seconds: 0, tick: null, rate: 0, audio: new Map(), player: null, result: null, busy: false, msg: '' };

  /** Where ‹ leads from the game: the homework in Kurs, else the page it stands on. */
  const tyHubName = () => (inKurs() ? 'Listening' : examHubOn() ? FUN_UZ.back : 'Klub');

  function tyLoadMe(force = false) {
    if (!state.user || state.user.role === 'teacher' || ty.meLoading || (ty.me && !force)) return;
    ty.meLoading = true;
    api('/typing/me').then(d => {
      ty.me = d;
      // The game is open on a level that is no longer the student's (the test profile switched level): back to theirs.
      if (state.screen === 'typing' && ty.view === 'lessons' && !(d.levels || []).some(l => l.level === ty.level)) Object.assign(ty, { view: 'levels', level: null, list: null, msg: '' });
      if (state.screen === 'typing' && ty.view === 'levels') tyDraw();
      if (['speak', 'fun', 'typing'].includes(state.screen)) render();
    })
      .catch(() => { ty.me = { allowed: false }; }).finally(() => { ty.meLoading = false; });
  }

  function openTyping(level = null) {
    tyStopAudio();
    clearInterval(ty.tick);
    Object.assign(ty, { view: level ? 'lessons' : 'levels', level, list: null, lesson: null, result: null, msg: '' });
    go('typing');
    tyLoadMe(true);
    if (level) tyOpenLevel(level);
  }

  const typingScreen = () => `<div id="ty" class="ty" data-persist="ty"></div>`;

  function tyMount() {
    const el = document.getElementById('ty');
    if (!el) return;
    if (ty.el !== el) {
      ty.el = el;
      el.addEventListener('click', tyClick);
      // A tap on a button must not take the cursor out of the word: the phone's keyboard would close and open again.
      el.addEventListener('mousedown', e => { if (ty.view === 'play' && ty.phase === 'type' && !e.target.closest('.ty-ghost')) e.preventDefault(); });
      tyDraw();
    }
    if (ty.view === 'play' && ty.phase === 'type') tyFocus();
  }

  const tyFocus = () => ty.el?.querySelector('.ty-ghost')?.focus({ preventScroll: true });

  /*
   * On a phone a lesson fills exactly the part of the screen above the keyboard (Jamshid, 2026-12-27: "when the
   * keyboard comes up some parts of the screen can't be seen"): the page can't slide, the buttons sit right on
   * the keyboard, and a long sentence scrolls by itself to the word being written.
   */
  const tyPhone = window.matchMedia?.('(max-width: 760px), (max-height: 520px) and (pointer: coarse)');
  function tyFit() {
    const el = ty.el;
    if (!el?.isConnected) return;
    const full = ty.view === 'play' && Boolean(tyPhone?.matches);
    el.classList.toggle('is-full', full);
    if (!full) return;
    const vv = window.visualViewport;
    const h = Math.round(vv && vv.scale < 1.05 ? vv.height : window.innerHeight);
    if (ty.fitW !== window.innerWidth) Object.assign(ty, { fitW: window.innerWidth, fitMax: 0 });
    ty.fitMax = Math.max(ty.fitMax, h);
    ty.kbOpen = h < ty.fitMax - 120;
    el.style.setProperty('--ty-h', `${h}px`);
    el.style.setProperty('--ty-top', `${Math.round(vv && vv.scale < 1.05 ? vv.offsetTop : 0)}px`);
    el.classList.toggle('is-tall', h >= 480);
    tyReveal();
  }
  /** The word being written, in sight. */
  function tyReveal() {
    const board = ty.el?.querySelector('.ty-board'), cur = board?.querySelector('.ty-blank.is-cur');
    if (!cur || !ty.el.classList.contains('is-full')) return;
    const b = board.getBoundingClientRect(), c = cur.getBoundingClientRect();
    if (c.top < b.top + 6) board.scrollTop -= b.top + 6 - c.top;
    else if (c.bottom > b.bottom - 8) board.scrollTop += c.bottom - b.bottom + 8;
  }
  /** Tapped to write again after the keyboard was put away: the cursor is still there, so it has to leave first. */
  const tyWake = () => { if (ty.el?.classList.contains('is-full') && !ty.kbOpen) ty.el.querySelector('.ty-ghost')?.blur(); tyFocus(); };
  window.visualViewport?.addEventListener('resize', tyFit);
  window.visualViewport?.addEventListener('scroll', tyFit);
  window.addEventListener('resize', tyFit);

  /** The student's one level, when the game shows only that one and it has lessons. */
  const tyOnlyLevel = () => (ty.me?.allowed && ty.me.levels?.length === 1 && ty.me.levels[0].ready ? ty.me.levels[0].level : null);

  function tyDraw() {
    if (!ty.el) return;
    if (ty.view === 'levels' && tyOnlyLevel()) { tyOpenLevel(tyOnlyLevel()); return; }
    if (ty.view === 'levels') ty.el.innerHTML = tyLevelsView();
    else if (ty.view === 'lessons') ty.el.innerHTML = tyLessonsView();
    else if (ty.view === 'summary') ty.el.innerHTML = tySummaryView();
    else tyPlayDraw();
    tyFit();
  }

  // ---- levels and lessons

  function tyLevelsView() {
    const me = ty.me;
    if (!me) return '<div class="center-note"><span class="spinner"></span></div>';
    if (!me.allowed) return `<section class="card"><p>${esc('Bu o‘yin hali siz uchun ochilmagan.')}</p></section>`;
    if (!me.levels?.length) {
      return `<button class="crumb" data-ty="hub">${icon('left')} ${tyHubName()}</button>
      <header class="ty-head"><h1>Eshit va yoz</h1></header>
      <section class="card"><p>${esc(me.own ? `${me.own} darajasi uchun bu o‘yin hali yo‘q.` : 'Darajangiz hali belgilanmagan. Ustozingizdan darajangizni belgilashni so‘rang.')}</p></section>`;
    }
    const single = me.levels.length === 1;
    const cards = me.levels.map(l => `<button class="ty-level ${l.ready ? '' : 'is-soon'} ${l.finished ? 'is-done' : ''}" ${l.ready ? `data-ty-level="${l.level}"` : 'disabled'}>
        <span class="ty-level-name">${l.level}</span>
        <span class="ty-level-meta">${l.ready ? `${l.total} dars · ${l.total * 20} gap` : 'Tez orada'}</span>
        ${l.ready ? `<span class="ty-bar"><i style="width:${l.total ? Math.round((l.done / l.total) * 100) : 0}%"></i></span><span class="ty-level-meta">${l.done} / ${l.total} dars${l.finished ? ' · ✓ tugatildi' : ''}</span>` : ''}
      </button>`).join('');
    return `<button class="crumb" data-ty="hub">${icon('left')} ${tyHubName()}</button>
      <header class="ty-head"><h1>Eshit va yoz</h1>
        <p class="muted">Gapni tinglang va har bir so‘zni yozing. Bosh harflar yordam beradi. ${single ? `Sizning darajangiz: ${esc(me.levels[0].level)}. Bu daraja uchun darslar tez orada qo‘shiladi.` : 'Darajani tanlang — barcha darslarni tugatsangiz, shu darajaga erishasiz.'}</p>
        ${me.reached ? `<p class="ty-reached">🏅 Sizning darajangiz: <b>${me.reached}</b></p>` : ''}</header>
      <div class="ty-levels">${cards}</div>`;
  }

  async function tyOpenLevel(level) {
    Object.assign(ty, { view: 'lessons', level, list: null });
    tyDraw();
    try { const d = await api(`/typing/level/${level}`); ty.list = d.lessons; ty.me = { ...(ty.me || {}), allowed: true, own: d.own, levels: d.levels, reached: d.reached }; }
    catch (error) { ty.msg = error.message; }
    tyDraw();
  }

  function tyLessonsView() {
    const lv = ty.me?.levels?.find(l => l.level === ty.level);
    const tiles = (ty.list || []).map(l => `<button class="ty-lesson ${l.done ? 'is-done' : l.open ? 'is-open' : 'is-locked'}" ${l.open ? `data-ty-lesson="${l.n}"` : 'disabled'}>
        <span class="ty-lesson-n">${l.n}</span>
        <span class="ty-lesson-t">${esc(l.title)}<small>${l.saved ? `davom ettirish · ${l.saved} / ${l.sentences} gap` : esc(l.en)}</small></span>
        <span class="ty-lesson-r">${l.saved && l.open ? `${l.saved}/${l.sentences}` : l.done ? `✓ ${l.pct ?? 0}%` : l.open ? '▶' : icon('lock')}</span>
      </button>`).join('');
    return `${tyOnlyLevel() ? `<button class="crumb" data-ty="hub">${icon('left')} ${tyHubName()}</button>` : `<button class="crumb" data-ty="levels">${icon('left')} Darajalar</button>`}
      <header class="ty-head"><h1>${esc(ty.level)} · Eshit va yoz</h1>
        <p class="muted">${lv ? `${lv.done} / ${lv.total} dars tugatildi` : ''}${ty.msg ? ` · ${esc(ty.msg)}` : ''}</p></header>
      ${ty.list ? `<div class="ty-lessons">${tiles}</div>` : '<div class="center-note"><span class="spinner"></span></div>'}`;
  }

  // ---- playing a lesson

  async function tyOpenLesson(n) {
    ty.msg = '';
    try {
      const d = await api(`/typing/level/${ty.level}/${n}`);
      // A lesson left half-way (2026-12-17): carry on from the next sentence, with the sentences and word reveals so far.
      const runs = (d.draft || []).slice(0, d.sentences.length);
      Object.assign(ty, { view: 'play', lesson: d, idx: Math.min(runs.length, d.sentences.length - 1), runs, reveals: d.wordReveals || 10, mistakes: 0, start: Date.now() - (d.draftSeconds || 0) * 1000, seconds: 0, result: null, resumed: runs.length });
      clearInterval(ty.tick);
      if (runs.length >= d.sentences.length) return tyFinish();   // all saved, only the finish was lost
      ty.tick = setInterval(tyTick, 1000);
      tyStartSentence();
    } catch (error) { ty.msg = error.message; tyDraw(); }
  }

  const tySentence = () => ty.lesson?.sentences[ty.idx];
  // The result (2026-12-21): sentences done without revealing the answer / all. 10 word reveals a lesson, free.
  const tyRight = () => ty.runs.filter(r => r && !r.shown).length;
  const tyRevealsLeft = () => Math.max(0, (ty.reveals || 10) - ty.runs.reduce((n, r, k) => n + (k === ty.idx ? 0 : (r?.words || 0)), 0) - (ty.run?.words || 0));

  function tyStartSentence() {
    const s = tySentence();
    Object.assign(ty, { typed: s.words.map(() => ''), cur: 0, marks: null, phase: 'type', run: { firstTry: true, hint: false, shown: false, words: 0, checks: 0 } });
    tyDraw();
    tySay();
    tyPrefetch(ty.idx + 1);
  }

  function tyTick() {
    if (!ty.el || !document.body.contains(ty.el) || ty.view !== 'play') { if (ty.view !== 'play') clearInterval(ty.tick); return; }
    const t = ty.el.querySelector('.ty-time');
    if (t) { const s = Math.round((Date.now() - ty.start) / 1000); t.textContent = `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`; }
  }

  function tyPlayDraw() {
    const L = ty.lesson, s = tySentence();
    const total = L.sentences.length;
    const top = `<div class="ty-top">
        <button class="ty-back" data-ty="lessons">${icon('left')} <span class="ty-l">Darslar</span></button>
        <span class="ty-title"><span class="ty-name">${esc(L.title)}</span> <small>${ty.idx + 1} / ${total}${ty.resumed ? ' · davom' : ''}</small>${ty.resumed ? ' <button class="ty-restart" data-ty="restart" title="Darsni birinchi gapdan boshlash">↺ Boshidan</button>' : ''}</span>
        <span class="ty-stats"><span title="Mashq vaqti">⏱ <b class="ty-time">00:00</b></span><span title="Javobi ochilmagan gaplar — natija shundan">✓ <b>${tyRight()}</b> / ${total}</span><span title="Qolgan so‘z yordami (darsga 10 ta)">💡 <b>${tyRevealsLeft()}</b></span></span>
      </div>
      <div class="ty-progress"><i style="width:${Math.round(((ty.idx + (ty.phase === 'result' ? 1 : 0)) / total) * 100)}%"></i></div>`;
    // Long words for a computer, short ones for the row above a phone's keyboard.
    const tx = (long, short) => `<span class="ty-l">${long}</span><span class="ty-s" aria-hidden="true">${short}</span>`;
    const speed = `<button class="ty-chip" data-ty="rate" title="Tezlik">${TY_RATES[ty.rate]}×</button>`;
    if (ty.phase === 'result') {
      ty.el.innerHTML = `<div class="ty-stage">${top}<div class="ty-board">${tyResultView(s)}</div>
        <div class="ty-keys">
          <button data-ty="replay" aria-label="Qayta tinglash">${tx('<kbd>Tab</kbd> Qayta tinglash', '🔊')}</button>${speed}${tySoundChip()}
          <button class="is-main" data-ty="next"><kbd>Enter</kbd> ${ty.idx + 1 < total ? 'Keyingi gap' : 'Darsni yakunlash'}</button>
          <button data-ty="again" aria-label="Shu gapni qayta yozish">${tx('⟲ Shu gapni qayta yozish', '⟲ Qayta')}</button>
        </div></div>`;
      if (document.activeElement && ty.el.contains(document.activeElement)) document.activeElement.blur();
      tyFit();
      return;
    }
    const initials = s.words.map((w, i) => `<span class="ty-ini ${i === ty.cur ? 'is-cur' : ''}">${esc(w.w[0])}${esc(w.after || '').replace(/,/g, '')}</span>`).join('');
    const blanks = s.words.map((w, i) => {
      const m = ty.marks ? (ty.marks[i] ? 'is-ok' : 'is-no') : '';
      const width = Math.max(3, Math.min(14, w.w.length + 1));
      return `<span class="ty-blank ${i === ty.cur ? 'is-cur' : ''} ${m}" data-ty-word="${i}" data-ini="${esc(w.w[0])}" style="min-width:${width}ch">${esc(ty.typed[i])}${i === ty.cur ? '<i class="ty-caret"></i>' : ''}</span>${/[?!.]/.test(w.after || '') && i === s.words.length - 1 ? `<span class="ty-punct">${esc((w.after || '').replace(/[,;:]/g, ''))}</span>` : ''}`;
    }).join('');
    const stage = `<div class="ty-stage">${top}
      <div class="ty-board">
        <div class="ty-initials" aria-label="Bosh harflar">${initials}</div>
        <p class="ty-help">Bosh harflar yordamida eshitganingizni yozing.</p>
        <div class="ty-blanks">${blanks}</div>
        <p class="ty-note ${ty.marks ? 'is-warn' : ''}">${ty.marks ? 'Qizil so‘zlarni tuzating — qolganlari saqlanadi.' : 'Probel — keyingi so‘z. Oxirgi so‘zdan keyin Probel yoki Enter — tekshirish. Tekshirish va so‘zni ko‘rish foizni kamaytirmaydi; javobni ochsangiz, gap hisoblanmaydi.'}</p>
      </div>
      <div class="ty-keys">
        <button data-ty="replay" aria-label="Qayta tinglash">${tx('<kbd>Tab</kbd> Qayta tinglash', '🔊')}</button>${speed}${tySoundChip()}
        <button data-ty="hint" title="So‘zni ko‘rsatadi. Darsga 10 ta, foizga ta’sir qilmaydi." aria-label="So‘zni ko‘rish, ${tyRevealsLeft()} ta qoldi" ${tyRevealsLeft() ? '' : 'disabled'}>${tx(`💡 So‘zni ko‘rish · ${tyRevealsLeft()}`, `💡 ${tyRevealsLeft()}`)}</button>
        <button class="is-main" data-ty="check"><kbd>Enter</kbd> Tekshirish</button>
        <button data-ty="show" title="Butun gapni ochadi — bu gap natijada hisoblanmaydi." aria-label="Javobni ko‘rish">${tx('<kbd>Ctrl</kbd>+<kbd>Enter</kbd> Javobni ko‘rish', 'Javob')}</button>
      </div></div>`;
    // The box that takes the typing stays in place while its sentence is redrawn, so the keyboard stays up.
    let ghost = ty.el.querySelector(':scope > .ty-ghost');
    const old = ty.el.querySelector(':scope > .ty-stage');
    if (ghost && old) old.outerHTML = stage;
    else {
      ty.el.innerHTML = `${stage}<input class="ty-ghost" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" enterkeyhint="go" aria-label="Eshitgan so‘zingizni yozing">`;
      ghost = ty.el.querySelector('.ty-ghost');
      ghost.addEventListener('input', tyInput);
      ghost.addEventListener('keydown', tyKey);
    }
    ghost.value = ty.typed[ty.cur];
    tyTick();
    tyFit();
    tyFocus();
  }

  // The hidden box holds the word being typed; a space in it moves to the next blank (works with phone keyboards too).
  function tyInput(e) {
    const s = tySentence();
    const v = e.target.value.slice(0, 40);
    const before = ty.typed[ty.cur] || '';
    tyKeySound(/\s/.test(v) ? 'space' : v.length < before.length ? 'back' : 'key');
    if (/\s/.test(v)) {
      const word = v.replace(/\s+/g, '');
      ty.typed[ty.cur] = word;
      if (ty.marks) ty.marks[ty.cur] = null;
      if (!word) { e.target.value = ''; return tyDrawBlanks(); }
      if (ty.cur < s.words.length - 1) {
        ty.cur += 1;
        e.target.value = ty.typed[ty.cur];
        if (ty.marks && ty.marks[ty.cur] === false) e.target.select();
        return tyDrawBlanks();
      }
      e.target.value = word;
      tyDrawBlanks();
      return tyCheck();
    }
    ty.typed[ty.cur] = v;
    if (ty.marks) ty.marks[ty.cur] = null;
    return tyDrawBlanks();
  }

  function tyKey(e) {
    e.stopPropagation();   // the page's own Enter handler (result card) must not see this key too
    if (e.key === 'Tab') { e.preventDefault(); return tySay(); }
    if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) { e.preventDefault(); return tyShow(); }
    if (e.key === 'Enter') { e.preventDefault(); tyKeySound('enter'); return tyCheck(); }
    if (e.key === 'Backspace' && !e.target.value && ty.cur > 0) { e.preventDefault(); tyKeySound('back'); ty.cur -= 1; e.target.value = ty.typed[ty.cur]; return tyDrawBlanks(); }
    if (e.key === 'ArrowLeft' && e.target.selectionStart === 0 && ty.cur > 0) { e.preventDefault(); ty.cur -= 1; e.target.value = ty.typed[ty.cur]; return tyDrawBlanks(); }
    if (e.key === 'ArrowRight' && e.target.selectionStart === e.target.value.length && ty.cur < tySentence().words.length - 1) { e.preventDefault(); ty.cur += 1; e.target.value = ty.typed[ty.cur]; return tyDrawBlanks(); }
    return undefined;
  }

  // Only the blanks and initials change while typing.
  function tyDrawBlanks() {
    ty.el.querySelectorAll('.ty-blank').forEach((b, i) => {
      b.className = `ty-blank ${i === ty.cur ? 'is-cur' : ''} ${ty.marks && ty.marks[i] !== null && ty.marks[i] !== undefined ? (ty.marks[i] ? 'is-ok' : 'is-no') : ''}`;
      b.innerHTML = `${esc(ty.typed[i])}${i === ty.cur ? '<i class="ty-caret"></i>' : ''}`;
    });
    ty.el.querySelectorAll('.ty-ini').forEach((x, i) => x.classList.toggle('is-cur', i === ty.cur));
    if (ty.marks && ty.marks.every(m => m === null || m)) { const n = ty.el.querySelector('.ty-note'); if (n) n.classList.remove('is-warn'); }
    tyReveal();
  }

  function tyCheck() {
    const s = tySentence();
    if (ty.phase !== 'type') return;
    const empty = ty.typed.findIndex(t => !tyNorm(t));
    if (empty >= 0) { ty.cur = empty; const g = ty.el.querySelector('.ty-ghost'); g.value = ty.typed[empty]; tyDrawBlanks(); tyFocus(); return; }
    ty.run.checks += 1;
    const marks = s.words.map((w, i) => tyNorm(ty.typed[i]) === tyNorm(w.w));
    if (marks.every(Boolean)) return tyDone();
    // A wrong check costs nothing (2026-12-21): the student fixes the red words and checks again.
    ty.run.firstTry = false;
    ty.mistakes += 1;
    ty.marks = marks;
    ty.cur = marks.findIndex(m => !m);
    tyPlayDraw();
    const g = ty.el.querySelector('.ty-ghost');
    g.value = ty.typed[ty.cur];
    g.select();
  }

  function tyDone() {
    const counts = !ty.run.shown;
    ty.runs[ty.idx] = { firstTry: ty.run.firstTry, hint: ty.run.words > 0, shown: ty.run.shown, words: ty.run.words };
    tySaveStep(ty.idx);
    let streak = 0;
    for (let k = ty.idx; k >= 0 && ty.runs[k] && !ty.runs[k].shown; k -= 1) streak += 1;
    ty.result = { counts, streak, words: ty.run.words };
    ty.phase = 'result';
    tyPlayDraw();
  }

  function tyShow() {
    const s = tySentence();
    if (ty.phase !== 'type') return;
    ty.run.shown = true; ty.run.firstTry = false;
    ty.typed = s.words.map(w => w.w);
    tyDone();
  }

  // Word reveal (2026-12-21): shows the whole word being typed. 10 a lesson; it does not lower the result.
  function tyHint() {
    const s = tySentence();
    if (ty.phase !== 'type' || !tyRevealsLeft()) return;
    const want = s.words[ty.cur].w.replace(/[^\w'’-]/g, '');
    if (tyNorm(ty.typed[ty.cur]) === tyNorm(want)) { tyFocus(); return; }   // already right: nothing to spend
    ty.run.words += 1; ty.run.hint = true;
    ty.typed[ty.cur] = want;
    if (ty.marks) ty.marks[ty.cur] = true;
    // On to the next word still empty or wrong.
    const next = ty.typed.findIndex((t, i) => i > ty.cur && (!tyNorm(t) || (ty.marks && ty.marks[i] === false)));
    if (next >= 0) ty.cur = next;
    tyPlayDraw();
    const g = ty.el.querySelector('.ty-ghost');
    g.value = ty.typed[ty.cur];
  }

  function tyResultView(s) {
    const r = ty.result;
    const total = ty.lesson.sentences.length;
    const head = r.counts
      ? `<div class="ty-praise">${TY_PRAISE[Math.min(TY_PRAISE.length - 1, Math.max(0, r.streak - 1))]}${r.streak > 1 ? ` · ${r.streak}` : ''}</div><div class="ty-points">✓ Gap hisoblandi · ${tyRight()} / ${total}${r.words ? ` · ${r.words} ta so‘z yordami bilan` : ''}</div>`
      : `<div class="ty-praise is-soft">Javob</div><div class="ty-points">Javobni ko‘rdingiz — bu gap natijada hisoblanmaydi · ${tyRight()} / ${total}</div>`;
    const chunks = s.chunks.map(c => {
      const [uz, en, cls] = TY_ROLE[c.role] || TY_ROLE.X;
      const words = s.words.slice(c.from, c.to + 1).map(w => `<span class="ty-w">
          <small class="ty-ipa">${w.ipa ? `/${esc(w.ipa)}/` : '&nbsp;'}</small>
          <b>${esc(w.w)}${esc((w.after || '').replace(/,/g, ','))}</b>
          <i class="ty-pos-line ${tyPosClass(w.pos)}"></i>
          <small class="ty-pos" title="${esc(tyPosUz(w.pos))}">${esc(tyPosLabel(w.pos))}</small>
        </span>`).join('');
      return `<div class="ty-chunk ${cls}"><span class="ty-role" title="${esc(en)}">${esc(uz)}</span><div class="ty-chunk-words">${words}</div></div>`;
    }).join('');
    return `${head}<div class="ty-chunks">${chunks}</div>`;
  }

  /** Save a done sentence at once (2026-12-17), so the lesson can be left and carried on later. */
  function tySaveStep(i) {
    const L = ty.lesson, r = ty.runs[i];
    if (!L || !r) return;
    const seconds = Math.round((Date.now() - ty.start) / 1000);
    api(`/typing/level/${ty.level}/${L.n}/step`, { method: 'POST', body: { i, ...r, seconds } }).catch(() => { /* the finish still sends every sentence */ });
  }

  function tyNext() {
    if (ty.idx + 1 < ty.lesson.sentences.length) { ty.idx += 1; return tyStartSentence(); }
    return tyFinish();
  }

  async function tyFinish() {
    clearInterval(ty.tick);
    ty.seconds = Math.round((Date.now() - ty.start) / 1000);
    ty.view = 'summary'; ty.summary = null; ty.msg = '';
    tyDraw();
    try {
      ty.summary = await api(`/typing/level/${ty.level}/${ty.lesson.n}/finish`, { method: 'POST', body: { sentences: ty.runs, seconds: ty.seconds } });
      ty.me = { ...(ty.me || {}), allowed: true, levels: ty.summary.levels, reached: ty.summary.reached };
      ty.list = null;
      if (state.plan?.listening?.typing || state.course?.plan) loadCourse();   // the Listening % in the plan follows
    } catch (error) { ty.msg = error.message; }
    tyDraw();
  }

  function tySummaryView() {
    const d = ty.summary, L = ty.lesson;
    if (!d) return ty.msg ? `<section class="card"><p>${esc(ty.msg)}</p><button class="btn" data-ty="retry-finish">Qayta yuborish</button></section>` : '<div class="center-note"><span class="spinner"></span></div>';
    const mm = `${Math.floor(ty.seconds / 60)}:${String(ty.seconds % 60).padStart(2, '0')}`;
    const shown = ty.runs.filter(r => r.shown).length;
    return `<div class="ty-stage ty-sum">
      ${d.levelFinished ? `<div class="ty-levelup">🏅 Tabriklaymiz! Siz <b>${esc(ty.level)}</b> darajasini tugatdingiz.</div>` : ''}
      <h1>${L.n}-dars tugadi</h1><p class="muted">${esc(L.title)} · ${esc(L.en)}</p>
      <div class="ty-sum-grid">
        <div><b>${d.pct}%</b><small>Natija${d.newBest ? ' · yangi rekord!' : d.best > d.pct ? ` · eng yaxshisi ${d.best}%` : ''}</small></div>
        <div><b>${d.right} / ${d.total}</b><small>Hisoblangan gaplar</small></div>
        <div><b>${shown}</b><small>Javobi ochilgan</small></div>
        <div><b>${d.words} / ${d.wordReveals || 10}</b><small>So‘z yordami</small></div>
        <div><b>${mm}</b><small>Vaqt</small></div>
        <div><b>${ty.mistakes}</b><small>Tekshiruvlar (xato)</small></div>
      </div>
      <div class="row" style="gap:8px;flex-wrap:wrap;justify-content:center;margin-top:16px">
        ${L.last ? '' : `<button class="btn" data-ty-lesson="${L.n + 1}">Keyingi dars →</button>`}
        <button class="btn btn-ghost" data-ty-lesson="${L.n}">Darsni qayta o‘tish</button>
        <button class="btn btn-ghost" data-ty="lessons">Darslar</button>
      </div></div>`;
  }

  // ---- the voice: the server's AI voice (mp3, kept), or the browser's own voice

  function tyStopAudio() {
    try { ty.player?.pause(); } catch { /* none */ }
    try { window.speechSynthesis?.cancel(); } catch { /* none */ }
  }

  async function tyFetchAudio(i) {
    const key = `${ty.level}/${ty.lesson.n}/${i}`;
    if (ty.audio.has(key)) return ty.audio.get(key);
    const p = fetch(`${API}/typing/audio/${key}`, { headers: state.token ? { Authorization: `Bearer ${state.token}` } : {} })
      .then(async r => (r.status === 200 ? URL.createObjectURL(await r.blob()) : null)).catch(() => null);
    ty.audio.set(key, p);
    const url = await p;
    if (!url) ty.audio.delete(key);
    return url;
  }
  function tyPrefetch(i) { if (ty.lesson && i < ty.lesson.sentences.length) tyFetchAudio(i); }

  async function tySay() {
    const s = tySentence();
    if (!s) return;
    tyStopAudio();
    const rate = TY_RATES[ty.rate];
    const url = await tyFetchAudio(ty.idx);
    if (url) {
      ty.player = ty.player || new Audio();
      ty.player.src = url;
      ty.player.playbackRate = rate;
      ty.player.preservesPitch = true;
      ty.player.play().catch(() => {});
      return;
    }
    try {
      const u = new SpeechSynthesisUtterance(s.text);
      u.lang = 'en-US'; u.rate = rate * 0.95;
      const v = speechSynthesis.getVoices().find(x => /en(-|_)(US|GB)/i.test(x.lang) && /Google|Natural|Samantha|Aria|Jenny/i.test(x.name)) || speechSynthesis.getVoices().find(x => /^en/i.test(x.lang));
      if (v) u.voice = v;
      speechSynthesis.speak(u);
    } catch { /* no voice at all */ }
  }

  // ---- clicks

  function tyClick(e) {
    const snd = e.target.closest('[data-ty-sound]');
    if (snd) {
      tySetSound(snd.dataset.tySound);
      tySoundMenu(false);
      const chip = ty.el.querySelector('[data-ty="sound"]');
      if (chip) chip.outerHTML = tySoundChip();
      tySoundPreview(ty.sound);
      if (ty.view === 'play' && ty.phase === 'type') tyFocus();
      return undefined;
    }
    if (!e.target.closest('.ty-sounds, [data-ty="sound"]')) tySoundMenu(false);
    const word = e.target.closest('[data-ty-word]');
    if (word && ty.phase === 'type') {
      ty.cur = Number(word.dataset.tyWord);
      const g = ty.el.querySelector('.ty-ghost'); g.value = ty.typed[ty.cur];
      tyDrawBlanks(); tyWake(); g.select();
      return;
    }
    const lv = e.target.closest('[data-ty-level]');
    if (lv) return tyOpenLevel(lv.dataset.tyLevel);
    const ls = e.target.closest('[data-ty-lesson]');
    if (ls) return tyOpenLesson(Number(ls.dataset.tyLesson));
    const b = e.target.closest('[data-ty]');
    if (!b) { if (ty.view === 'play' && ty.phase === 'type') tyWake(); return undefined; }
    const a = b.dataset.ty;
    if (a === 'hub') { tyStopAudio(); return inKurs() ? openPlan('listening') : examHubOn() ? openFun() : openVoice(); }
    if (a === 'levels') { Object.assign(ty, { view: 'levels', level: null }); tyLoadMe(true); return tyDraw(); }
    if (a === 'lessons') {
      // Every finished sentence is saved, so leaving needs no warning; the next visit carries on.
      if (ty.view === 'play' && ty.runs.length) ty.msg = `${ty.lesson.n}-dars: ${ty.runs.filter(Boolean).length} / ${ty.lesson.sentences.length} gap saqlandi — keyin davom ettirasiz.`;
      tyStopAudio(); clearInterval(ty.tick);
      return tyOpenLevel(ty.level);
    }
    if (a === 'restart') {
      if (!confirm('Darsni birinchi gapdan boshlaysizmi? Saqlangan gaplar o‘chadi.')) return undefined;
      tyStopAudio(); clearInterval(ty.tick);
      const n = ty.lesson.n;
      return api(`/typing/level/${ty.level}/${n}/draft`, { method: 'DELETE' }).then(() => tyOpenLesson(n)).catch(error => { ty.msg = error.message; tyDraw(); });
    }
    if (a === 'replay') { tySay(); return ty.phase === 'type' ? tyFocus() : undefined; }
    if (a === 'sound') { tySoundMenu(!ty.el.querySelector('.ty-sounds')); return undefined; }
    if (a === 'rate') { ty.rate = (ty.rate + 1) % TY_RATES.length; b.textContent = `${TY_RATES[ty.rate]}×`; tySay(); return ty.phase === 'type' ? tyFocus() : undefined; }
    if (a === 'hint') return tyHint();
    if (a === 'check') return tyCheck();
    if (a === 'show') return tyShow();
    if (a === 'next') return tyNext();
    if (a === 'again') {
      // Typing it again is practice: a sentence whose answer was revealed stays not counted, and its reveals stay spent.
      const prev = ty.runs[ty.idx];
      tyStartSentence(); ty.run.firstTry = false;
      if (prev) { ty.run.shown = prev.shown; ty.run.words = prev.words || 0; ty.run.hint = ty.run.words > 0; tyPlayDraw(); }
      return undefined;
    }
    if (a === 'retry-finish') return tyFinish();
    return undefined;
  }

  // Enter / Tab on the result card (the hidden box is gone there).
  document.addEventListener('keydown', e => {
    if (state.screen !== 'typing' || ty.view !== 'play' || ty.phase !== 'result') return;
    if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); tyKeySound(e.key === 'Enter' ? 'enter' : 'space'); tyNext(); }
    else if (e.key === 'Tab') { e.preventDefault(); tySay(); }
  });


  // ------------------------------------------------ Kino: the level's film in parts (2026-12-06)
  //
  // The level's film, cut into parts. One player: the part plays and stops at the end of each
  // sentence to write; the student types right on the picture, like subtitles (faint lines and
  // first letters show the words still missing). A correct sentence lets the film go on. ↺ plays
  // the sentence again (also at 0.75× and 0.5×). After the part, the plot questions; 80% opens the
  // next part and plays its first seconds as a teaser. Works with an uploaded video or a stretch
  // of a YouTube film (YouTube's player steered by messages; no YouTube script on our page).

  const KN_UZ = {
    rule: 'Video har bir gap oxirida to‘xtaydi: eshitganingizni yozing — so‘zlar videoning ustida chiqadi. To‘g‘ri bo‘lsa, kino davom etadi. Xato so‘zni bosib, faqat o‘shani tuzating. ↺ gapni qayta (sekinroq ham) eshittiradi. To‘g‘ri yozilgan gaplar saqlanadi: keyingi safar kino ularda to‘xtamaydi (✎ bosib, qayta yozish mumkin).',
    start: 'Boshlash', check: 'Tekshirish', show: 'Javob', finish: 'Yakunlash', checking: 'Tekshirilmoqda…',
    next: 'Keyingi qism', parts: 'Kino qismlari', teaser: 'Keyingi qismda…',
    typeHere: 'Eshitganingizni yozing', ended: 'Qism tugadi', toQuestions: 'Savollarga o‘tish ↓', cont: 'Davom etish ▶',
    rewrite: 'Qayta yozish', watchAgain: 'Qayta ko‘rish ↺'
  };

  function planKino(p) {
    const k = p.kino;
    const tiles = k.parts.map(x => {
      const can = x.state !== 'locked';
      const right = x.passed ? `${x.best ?? k.pass}%` : x.best !== null ? `${x.best}%` : x.state === 'locked' ? icon('lock') : '';
      return `<${can ? 'button' : 'div'} class="kn-tile is-${x.passed ? 'passed' : x.attempts.length ? 'retake' : x.state}" ${can ? `data-plan-kino="${x.n}"` : ''}>
        <span class="kn-tile-n">${x.n}</span><span class="kn-tile-t">${esc(x.title)}</span><span class="kn-tile-r">${right}</span></${can ? 'button' : 'div'}>`;
    }).join('');
    return `<section class="card pl-block"><div class="pl-h"><h2>Kino · ${k.parts.filter(x => x.passed).length} / ${k.parts.length} qism</h2></div>
      <p class="pl-rule" style="margin:0 0 10px">${KN_UZ.rule}</p>
      <div class="kn-tiles">${tiles}</div></section>`;
  }

  async function openKino(n) {
    kpStop();
    go('kino-part', { kino: null, kinoTyped: {}, kinoLine: {}, kinoShown: {}, kinoAns: {}, kinoResult: null, kinoAttempt: Date.now() });
    try { setState({ kino: await api(`/plan/kino/${n}`) }); }
    catch (error) { setState({ error: error.message, screen: 'plan', planSec: 'writing' }); }
  }

  function kinoScreen() {
    const v = state.kino;
    if (!v) return `<div class="center-note"><span class="spinner"></span></div>`;
    const res = state.kinoResult, ans = state.kinoAns || {};
    const qs = v.questions.map(q => {
      const mark = res ? (res.questions[q.i] ? '<span class="st-ok" aria-label="to‘g‘ri">✓</span>' : '<span class="st-no" aria-label="noto‘g‘ri">✗</span>') : '';
      const right = res?.answers ? `<small class="st-right">To‘g‘ri javob: <b>${esc(res.answers[q.i])}</b></small>` : '';
      return `<fieldset class="st-q ${res ? (res.questions[q.i] ? 'is-ok' : 'is-no') : ''}"><legend>${q.i + 1}. ${esc(q.q)} ${mark}</legend>
        <div class="st-opts">${q.options.map(o => `<label class="st-opt"><input type="radio" name="kq${q.i}" value="${o.id}" ${String(ans[q.i]) === String(o.id) ? 'checked' : ''} ${res ? 'disabled' : ''}><span>${esc(o.text)}</span></label>`).join('')}</div>${right}</fieldset>`;
    }).join('');
    const result = res ? `<section class="card st-result ${res.passed ? 'is-pass' : 'is-fail'}" role="status">
        <b>${res.percent}%</b>
        <span>${res.passed ? `Barakalla! ${v.n}-qism o‘tildi. So‘zlar: ${res.words.right} / ${res.words.total}.` : `O‘tish uchun ${res.pass}% kerak. So‘zlar: ${res.words.right} / ${res.words.total}. Qismni qayta ko‘rib, yana urinib ko‘ring.`}</span>
        ${res.teaser ? `<div class="kn-teaser"><small>${KN_UZ.teaser}</small><b>${res.teaser.n}-qism: ${esc(res.teaser.title)}</b>
          ${res.teaser.video ? `<div class="vd-frame" id="kn-teaser" data-persist="kt-${res.teaser.n}"><video id="kino-teaser" src="${esc(res.teaser.video)}" playsinline preload="auto" muted></video></div>` : ''}</div>` : ''}
        <div class="row" style="gap:8px;flex-wrap:wrap;margin-top:10px">
          ${res.teaser ? `<button class="btn" data-plan-kino="${res.teaser.n}">${KN_UZ.next} →</button>` : ''}
          ${res.passed ? '' : `<button class="btn" data-plan-kino="${v.n}">Qayta urinish</button>`}
          <button class="btn btn-ghost" data-plan-sec="writing">${KN_UZ.parts}</button>
        </div></section>` : '';
    return `<button class="crumb" data-plan-sec="writing">${icon('left')} ${KN_UZ.parts}</button>
      <article class="st vd">
        <p class="pl-kicker" style="color:#0369a1">Kino · ${v.n}-qism${v.best !== null && v.best !== undefined ? ` · eng yaxshi natija ${v.best}%` : ''}</p>
        <h1>${esc(v.title)}</h1>
        <div class="kp" id="kn-player" data-persist="kp-${v.n}-${state.kinoAttempt || 0}"></div>
        <p class="muted vd-src">${KN_UZ.rule}</p>
      </article>
      ${result}
      ${v.questions.length ? `<section class="st-test" id="kn-questions"><h2>Voqealar · ${v.questions.length} ta savol</h2>${qs}</section>` : ''}
      ${res ? '' : `<button class="btn btn-block" data-kino-finish ${state.kinoBusy ? 'disabled' : ''}>${state.kinoBusy ? KN_UZ.checking : KN_UZ.finish}</button>`}`;
  }

  // ---- the player

  const YT_ORIGIN = 'https://www.youtube-nocookie.com';
  const yt = { time: 0, at: 0, playing: false, rate: 1 };
  const ytCmd = (func, args = []) => kp.el?.querySelector('iframe')?.contentWindow?.postMessage(JSON.stringify({ event: 'command', func, args }), YT_ORIGIN);
  window.addEventListener('message', event => {
    if (event.origin !== YT_ORIGIN) return;
    let d; try { d = JSON.parse(event.data); } catch { return; }
    const info = d?.info || {};
    if (typeof info.currentTime === 'number') { yt.time = info.currentTime; yt.at = performance.now(); }
    if (typeof info.playerState === 'number') yt.playing = info.playerState === 1;
    if (typeof info.playbackRate === 'number') yt.rate = info.playbackRate;
  });

  // kp: the one player on the page. mode: idle → watch → type (stopped at a sentence) ⇄ replay → … → ended; paused; teaser.
  // A sentence written correctly is done for good: the film plays through it, showing it as a subtitle with ✎ to write it again.
  const kp = { el: null, key: '', v: null, cur: -1, stopLine: -1, mode: 'idle', stopAt: null, typed: '', flags: null, shown: null, tick: null, src: null, passive: -1 };

  function kpStop() { clearInterval(kp.tick); kp.tick = null; kp.el = null; kp.key = ''; }

  const kpDone = i => Boolean(kp.v.lines[i]?.done || state.kinoLine?.[i]?.done);
  const kpLeft = () => kp.v.lines.filter((l, i) => !kpDone(i) && !state.kinoShown?.[i]).length;
  // The next sentence to write after time t (not done, answer not opened).
  const kpNextFrom = t => kp.v.lines.findIndex((l, i) => !kpDone(i) && !state.kinoShown?.[i] && l.end > t + 0.05);

  function kpSource(v, el) {
    if (v.youtube) {
      return {
        play() { ytCmd('playVideo'); yt.playing = true; yt.at = performance.now(); },
        pause() { ytCmd('pauseVideo'); yt.playing = false; },
        seek(t) { ytCmd('seekTo', [Math.max(0, t), true]); yt.time = t; yt.at = performance.now(); },
        rate(r) { ytCmd('setPlaybackRate', [r]); yt.rate = r; },
        // YouTube tells the time about four times a second; between reports, count on from the last one.
        time() { return yt.playing ? yt.time + ((performance.now() - yt.at) / 1000) * yt.rate : yt.time; }
      };
    }
    const video = el.querySelector('video');
    return {
      play() { video.play().catch(() => {}); }, pause() { video.pause(); },
      seek(t) { video.currentTime = Math.max(0, t); }, rate(r) { video.playbackRate = r; }, time() { return video.currentTime; }
    };
  }

  function kinoMount() {
    const el = document.getElementById('kn-player');
    const v = state.kino;
    if (!el || !v) return;
    const key = el.dataset.persist;
    if (kp.el === el && kp.key === key) { if (kp.mode === 'type') kpFocus(); return; }
    kpStop();
    Object.assign(kp, { el, key, v, cur: -1, stopLine: -1, mode: 'idle', stopAt: null, typed: '', flags: null, shown: null, passive: -1 });
    const ytSrc = v.youtube ? `https://www.youtube-nocookie.com/embed/${encodeURIComponent(v.youtube)}?enablejsapi=1&controls=0&disablekb=1&fs=0&rel=0&modestbranding=1&playsinline=1&iv_load_policy=3&cc_load_policy=0&start=${Math.floor(v.start)}&origin=${encodeURIComponent(location.origin)}` : '';
    const span = v.youtube ? v.end - v.start : 0;
    el.innerHTML = `<div class="kp-stage">
        ${v.youtube ? `<iframe src="${ytSrc}" title="${esc(v.title)}" allow="autoplay; encrypted-media" referrerpolicy="strict-origin-when-cross-origin" tabindex="-1"></iframe>` : `<video src="${esc(v.video)}" playsinline preload="auto"></video>`}
        <div class="kp-shield" aria-hidden="true"></div>
        <button type="button" class="kp-big" data-kp="start">${icon('play')}<span>${KN_UZ.start}</span></button>
        <div class="kp-sub" hidden>
          <div class="kp-tools">
            <button type="button" data-kp="replay" data-rate="1" aria-label="Gapni qayta eshitish">↺</button>
            <button type="button" data-kp="replay" data-rate="0.75">0.75×</button>
            <button type="button" data-kp="replay" data-rate="0.5">0.5×</button>
            <button type="button" data-kp="show" aria-label="Javobni ko‘rish">${KN_UZ.show}</button>
          </div>
          <div class="kp-words" aria-live="polite"></div>
          <button type="button" class="kp-cont" data-kp="continue" hidden>${KN_UZ.cont}</button>
        </div>
        <div class="kp-pass" hidden><span class="kp-pass-t"></span><button type="button" data-kp="rewrite" aria-label="Bu gapni qayta yozish">✎ ${KN_UZ.rewrite}</button></div>
        <div class="kp-end" hidden><b>${KN_UZ.ended}</b><button type="button" class="btn btn-sm" data-kp="questions">${KN_UZ.toQuestions}</button><button type="button" class="btn btn-ghost btn-sm" data-kp="again">${KN_UZ.watchAgain}</button></div>
        <input class="kp-ghost" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" enterkeyhint="done" aria-label="${KN_UZ.typeHere}">
      </div>
      <div class="kp-bar">
        <button type="button" class="kp-btn" data-kp="toggle" aria-label="Ijro / pauza">${icon('play')}</button>
        <div class="kp-track"><span class="kp-fill"></span>${v.lines.map((l, i) => `<button type="button" class="kp-mark" data-kp="mark" data-i="${i}" style="left:${span ? (((l.start - v.start) / span) * 100).toFixed(2) : 0}%" aria-label="${i + 1}-gap"></button>`).join('')}</div>
        <span class="kp-count">0 / ${v.lines.length}</span>
        <button type="button" class="kp-btn" data-kp="full" aria-label="To‘liq ekran">⤢</button>
      </div>`;
    kp.src = kpSource(v, el);
    if (v.youtube) el.querySelector('iframe').addEventListener('load', e => e.target.contentWindow?.postMessage(JSON.stringify({ event: 'listening', id: 'kino', channel: 'widget' }), YT_ORIGIN));
    else {
      const video = el.querySelector('video');
      video.addEventListener('loadedmetadata', () => { const b = video.duration || 0; el.querySelectorAll('.kp-mark').forEach((m, j) => { m.style.left = `${b ? (v.lines[j].start / b) * 100 : 0}%`; }); });
    }
    const ghost = el.querySelector('.kp-ghost');
    ghost.addEventListener('input', () => { kp.typed = ghost.value; kp.flags = null; kpDrawWords(); if (/\s$/.test(ghost.value) && ghost.selectionStart === ghost.value.length && kpWordsTyped() >= kp.v.lines[kp.cur].words) kpCheck(); });
    ghost.addEventListener('keydown', e => { if (e.key === 'Enter') { e.preventDefault(); kpCheck(); } });
    ['keyup', 'select', 'click'].forEach(ev => ghost.addEventListener(ev, () => kpDrawWords()));
    el.addEventListener('click', e => {
      const w = e.target.closest('.kp-w');
      if (w && kp.mode === 'type') return kpPickWord(Number(w.dataset.w));
      const b = e.target.closest('[data-kp]');
      if (b) return kpAction(b.dataset.kp, b);
      if (kp.mode === 'type' && e.target.closest('.kp-sub, .kp-shield')) kpFocus();
      return undefined;
    });
    kpCount();
    kp.tick = setInterval(kpTick, 80);
  }

  const kpFocus = () => kp.el?.querySelector('.kp-ghost')?.focus({ preventScroll: true });
  const kpWordsTyped = () => kp.typed.trim().split(/\s+/).filter(Boolean).length;
  const kpEnd = () => (kp.v.youtube ? kp.v.end : Infinity);

  // Where each typed word starts and ends in the text, to pick one word and type over it.
  function kpWordRanges() {
    const out = []; const re = /\S+/g; let m;
    while ((m = re.exec(kp.typed))) out.push([m.index, m.index + m[0].length]);
    return out;
  }
  function kpPickWord(j) {
    const ghost = kp.el.querySelector('.kp-ghost');
    const r = kpWordRanges();
    kpFocus();
    if (r[j]) ghost.setSelectionRange(r[j][0], r[j][1]);   // the whole word is selected: what you type now replaces it
    else { const end = ghost.value.length; ghost.setSelectionRange(end, end); }
    kpDrawWords();
  }

  function kpTick() {
    if (!kp.el || !document.body.contains(kp.el)) return kpStop();
    const t = kp.src.time();
    if (kp.v.youtube) { const f = kp.el.querySelector('.kp-fill'); if (f) f.style.width = `${Math.min(100, Math.max(0, ((t - kp.v.start) / (kp.v.end - kp.v.start)) * 100)).toFixed(2)}%`; }
    // While the film plays, a sentence done before shows as a subtitle (with ✎ to write it again).
    const pass = kp.mode === 'watch' || kp.mode === 'teaser' || kp.mode === 'paused' ? kp.v.lines.findIndex((l, i) => kpDone(i) && t >= l.start && t <= l.end + 0.3) : -1;
    if (pass !== kp.passive) {
      kp.passive = pass;
      const box = kp.el.querySelector('.kp-pass');
      box.hidden = pass < 0;
      if (pass >= 0) box.querySelector('.kp-pass-t').textContent = kp.v.lines[pass].text || state.kinoLine?.[pass]?.text || '';
    }
    if (kp.stopAt !== null && t >= kp.stopAt) {
      kp.src.pause(); kp.stopAt = null;
      if (kp.mode === 'watch') return kp.stopLine >= 0 ? kpOpenLine(kp.stopLine) : kpEnded();
      if (kp.mode === 'replay') { kp.mode = 'type'; kpFocus(); kpDrawWords(); }
      if (kp.mode === 'teaser') kp.mode = 'idle';
    }
    return undefined;
  }

  function kpPlay(from, to, rate = 1, mode = 'watch') {
    kp.src.rate(rate);
    if (from !== null) kp.src.seek(from);
    kp.src.play();
    kp.stopAt = to;
    kp.mode = mode;
    kp.el.querySelector('.kp-big').hidden = true;
    kp.el.querySelector('.kp-end').hidden = true;
    kp.el.querySelector('[data-kp="toggle"]').innerHTML = mode === 'watch' ? '❚❚' : icon('play');
  }

  // Play on from here to the next sentence still to write (or to the end of the part).
  function kpWatch(from = null) {
    kp.el.querySelector('.kp-sub').hidden = true;
    const t = from ?? kp.src.time();
    const i = kpNextFrom(t);
    kp.stopLine = i;
    kpPlay(from, i >= 0 ? kp.v.lines[i].end + 0.1 : kpEnd(), 1, 'watch');
  }

  function kpOpenLine(i) {
    kp.mode = 'type'; kp.cur = i;
    kp.typed = ''; kp.flags = null; kp.shown = null;
    kp.el.querySelector('.kp-pass').hidden = true; kp.passive = -1;
    const sub = kp.el.querySelector('.kp-sub');
    sub.hidden = false;
    sub.classList.remove('is-ok');
    kp.el.querySelector('.kp-cont').hidden = !kpDone(i);   // writing a done sentence again: you may also just go on
    const ghost = kp.el.querySelector('.kp-ghost');
    ghost.value = ''; ghost.disabled = false;
    kp.el.querySelector('[data-kp="toggle"]').innerHTML = icon('play');
    kpDrawWords();
    kpFocus();
  }

  function kpDrawWords() {
    const l = kp.v.lines[kp.cur];
    const box = kp.el?.querySelector('.kp-words');
    if (!l || !box) return;
    if (kp.shown) { box.innerHTML = `<span class="kp-answer">${esc(kp.shown)}</span>`; return; }
    // One slot per word: typed words fill them; empty ones show a faint first letter. A word you tap is selected, to type over it.
    const ghost = kp.el.querySelector('.kp-ghost');
    const hints = String(l.hint || '').split(' ');
    const r = kpWordRanges();
    const typed = r.map(([a, b]) => kp.typed.slice(a, b));
    const caret = ghost.selectionStart ?? kp.typed.length, selEnd = ghost.selectionEnd ?? caret;
    let cur = r.findIndex(([a, b]) => caret >= a && caret <= b);
    if (cur < 0) cur = r.filter(([a]) => a < caret).length;
    const words = [];
    for (let j = 0; j < Math.max(l.words, typed.length); j += 1) {
      const w = typed[j] || '';
      const flag = kp.flags && w ? (kp.flags[j] ? 'is-ok' : 'is-no') : '';
      const sel = r[j] && selEnd > caret && caret <= r[j][0] && selEnd >= r[j][1] ? 'is-sel' : '';
      words.push(`<span class="kp-w ${w ? 'is-typed' : ''} ${flag} ${sel} ${j === cur && kp.mode === 'type' ? 'is-cur' : ''} ${j >= l.words ? 'is-no' : ''}" data-w="${j}">${w ? esc(w) : `<em>${esc(hints[j] || '')}</em>`}</span>`);
    }
    box.innerHTML = words.join(' ');
  }

  async function kpCheck() {
    if (kp.mode !== 'type' && kp.mode !== 'replay') return;
    const l = kp.v.lines[kp.cur];
    if (!l || !kp.typed.trim()) return;
    try {
      const r = await api(`/plan/kino/${kp.v.n}/line/${l.i}`, { method: 'POST', body: { text: kp.typed } });
      kp.flags = r.correct;
      state.kinoTyped = { ...(state.kinoTyped || {}), [l.i]: kp.typed };
      if (r.done || !kpDone(l.i)) state.kinoLine = { ...(state.kinoLine || {}), [l.i]: r };
      kpDrawWords();
      if (r.done) {
        if (r.text) l.text = r.text;
        l.done = true;
        kp.el.querySelector('.kp-sub').classList.add('is-ok');
        kp.el.querySelector('.kp-ghost').disabled = true;
        kpCount();
        const i = kp.cur;
        setTimeout(() => { if (kp.el && kp.mode === 'type' && kp.cur === i) kpWatch(l.end + 0.05); }, 900);
      } else kpFocus();
    } catch (error) { state.error = error.message; }
  }

  async function kpShow() {
    const l = kp.v.lines[kp.cur];
    if (!l || !confirm('Javobni ko‘rsangiz, bu gap 0 deb hisoblanadi. Ko‘rasizmi?')) return;
    try {
      const r = await api(`/plan/kino/${kp.v.n}/line/${l.i}`, { method: 'POST', body: { show: true } });
      kp.shown = r.text;
      if (!kpDone(l.i)) state.kinoShown = { ...(state.kinoShown || {}), [l.i]: r.text };
      kpDrawWords();
      kp.el.querySelector('.kp-ghost').disabled = true;
      kp.el.querySelector('.kp-cont').hidden = false;
      kpCount();
    } catch (error) { state.error = error.message; }
  }

  function kpEnded() {
    kp.mode = 'ended';
    kp.el.querySelector('.kp-sub').hidden = true;
    kp.el.querySelector('.kp-end').hidden = false;
    kp.el.querySelector('[data-kp="toggle"]').innerHTML = icon('play');
  }

  function kpCount() {
    const done = kp.v.lines.filter((l, i) => kpDone(i)).length;
    const c = kp.el?.querySelector('.kp-count'); if (c) c.textContent = `${done} / ${kp.v.lines.length}`;
    kp.el?.querySelectorAll('.kp-mark').forEach(m => m.classList.toggle('is-done', kpDone(Number(m.dataset.i))));
  }

  function kpAction(what, b) {
    const v = kp.v;
    const begin = v.youtube ? v.start : 0;
    if (what === 'start') return kpWatch(begin);
    if (what === 'again') return kpWatch(begin);
    if (what === 'toggle') {
      if (kp.mode === 'watch') { kp.src.pause(); kp.stopAt = null; kp.mode = 'paused'; b.innerHTML = icon('play'); return undefined; }
      if (kp.mode === 'idle') return kpWatch(begin);
      if (kp.mode === 'paused' || kp.mode === 'ended') return kpWatch(kp.mode === 'ended' ? begin : null);
      if (kp.mode === 'type') return kpAction('replay', { dataset: { rate: '1' } });
      return undefined;
    }
    if (what === 'replay') {
      const l = v.lines[kp.cur]; if (!l) return undefined;
      return kpPlay(l.start - 0.1, l.end + 0.15, Number(b.dataset.rate) || 1, 'replay');
    }
    if (what === 'rewrite') {
      // ✎ on a sentence done before: stop and write it again (it stays done whatever happens).
      const i = kp.passive; if (i < 0) return undefined;
      kp.src.pause(); kp.stopAt = null;
      kp.src.seek(v.lines[i].end);
      return kpOpenLine(i);
    }
    if (what === 'mark') {
      // A mark on the bar: go to that sentence; one still to write stops there, one done plays on.
      const i = Number(b.dataset.i);
      if (kp.mode === 'type' && !kpDone(kp.cur)) return undefined;
      return kpWatch(Math.max(begin, v.lines[i].start - 1.5));
    }
    if (what === 'show') return kpShow();
    if (what === 'continue') return kpWatch(v.lines[kp.cur]?.end + 0.05);
    if (what === 'questions') return document.getElementById('kn-questions')?.scrollIntoView({ behavior: 'smooth' });
    if (what === 'full') { kp.el.classList.toggle('is-full'); document.body.classList.toggle('kp-lock', kp.el.classList.contains('is-full')); if (kp.mode === 'type') kpFocus(); }
    return undefined;
  }

  root.addEventListener('change', event => {
    const m = event.target.name?.match(/^kq(\d+)$/);
    if (m && state.screen === 'kino-part') state.kinoAns = { ...(state.kinoAns || {}), [m[1]]: event.target.value };
  });

  root.addEventListener('click', async event => {
    const el = event.target.closest('[data-plan-kino], [data-kino-finish]');
    if (!el || !root.contains(el)) return;
    event.preventDefault();
    if (el.dataset.planKino) return openKino(Number(el.dataset.planKino));
    const v = state.kino;
    if (!v || state.kinoBusy) return;
    const left = v.lines.filter(l => !(l.done || state.kinoLine?.[l.i]?.done || state.kinoShown?.[l.i])).length;
    if (left && !confirm(`${left} ta gap hali yozilmagan — ular 0 deb hisoblanadi. Yakunlaysizmi?`)) return;
    const missing = v.questions.filter(q => state.kinoAns?.[q.i] === undefined).length;
    if (missing) return setState({ error: `${missing} ta savolga javob berilmagan.` });
    setState({ kinoBusy: true, error: '' });
    try {
      const res = await api(`/plan/kino/${v.n}`, {
        method: 'POST',
        body: { lines: v.lines.map(l => state.kinoTyped?.[l.i] || ''), shown: Object.keys(state.kinoShown || {}).map(Number), answers: v.questions.map(q => Number(state.kinoAns?.[q.i])) }
      });
      setState({ kinoBusy: false, kinoResult: res, kino: { ...v, best: res.best } });
      window.scrollTo({ top: 0, behavior: 'smooth' });
      if (res.teaser?.youtube && kp.el) setTimeout(() => kpPlay(res.teaser.start, res.teaser.end, 1, 'teaser'), 700);
      else setTimeout(() => { const t = document.getElementById('kino-teaser'); if (t) { t.muted = false; t.play().catch(() => { t.muted = true; t.play().catch(() => {}); }); } }, 600);
      api('/plan/me').then(d => { state.plan = d; }).catch(() => {});
    } catch (error) { setState({ kinoBusy: false, error: error.message }); }
  });

  // ------------------------------------------------ speaking practice (2026-12-02)
  //
  // Questions from the site's own speaking mocks, one mock's questions a day.
  // The student reads the question, gets the usual preparation time, then
  // records; the answer is transcribed and scored at once. 4 (of 5; of 6 in
  // Part 3) passes and opens the next question.

  const SPK_UZ = {
    rule: pass => `Har kuni bitta mockning savollari ochiladi. Savolni o‘qing, tayyorlaning va javobni yozib yuboring — natija darhol chiqadi. ${pass}% va undan yuqori bo‘lsa (masalan, 5 balldan 4), keyingi savol ochiladi. Qayta urinish mumkin.`,
    start: 'Boshlash', prep: 'Tayyorlaning', speak: 'Gapiring', stop: 'Tugatish', scoring: 'Baholanmoqda…',
    retry: 'Qayta urinish', next: 'Keyingi savol', list: 'Savollar', back: 'Speaking',
    later: 'Bugungi savollar tugadi — keyingilari ertaga ochiladi. Barakalla!',
    allDone: 'Bu bo‘limdagi barcha savollar o‘tildi!',
    noMic: 'Mikrofonga ruxsat berilmadi. Brauzer sozlamalarida mikrofonni yoqing.',
    noRecorder: 'Bu brauzer ovoz yozishni qo‘llamaydi. Chrome orqali kiring.',
    passed: 'O‘tdi! Keyingi savol ochildi.', notYet: pass => `O‘tish uchun ${pass}% kerak. Maslahatni o‘qib, yana urinib ko‘ring.`,
    transcript: 'Siz aytgan gaplar (avtomatik yozuv)',
    state: { passed: 'o‘tdi', open: 'javob berish', locked: '', later: 'keyingi kunlarda' },
    forLbl: 'FOR', againstLbl: 'AGAINST', teacher: 'ustoz belgiladi'
  };
  const spk = { zoom: null, part: null, data: null, key: null, phase: 'idle', result: null, error: '', rec: null, stream: null, chunks: [], timer: null, left: 0, started: 0 };

  function planSpeaking(p) {
    // A2, B1, B2 (2026-12-11): Lesley checks the speaking homework in mocks.
    const L = p.speaking.lesley;
    if (L) {
      return `<section class="pl-rule">${esc(LHW_UZ.rule(L.parts || ['1.1'], L.total))}</section><div class="pl-units" style="padding:0;margin-bottom:12px">
        <button class="pl-unit spk-track" data-spk-open="lesley"><span class="pl-unit-n">L</span>
        <span class="pl-unit-t"><b>Lesley bilan mocklar · ${L.total} ta mock</b><small>${L.passed} ta o‘tildi · bugungacha ${L.due} ta${L.nextName ? ` · keyingisi: ${esc(L.nextName)}` : ''}</small></span>
        <span class="pl-unit-r">${L.passed} / ${L.total}</span></button></div>`;
    }
    const cards = p.speaking.tracks.map(t => `<button class="pl-unit spk-track" data-spk-open="${esc(t.part)}">
        <span class="pl-unit-n">${esc(t.part)}</span>
        <span class="pl-unit-t"><b>${esc(t.name)} · ${t.total} ta savol</b><small>${t.passed} ta o‘tildi · bugungacha ${t.due} ta ochilgan</small></span>
        <span class="pl-unit-r">${t.passed} / ${t.total}</span></button>`).join('');
    return `<section class="pl-rule">${esc(SPK_UZ.rule(p.speaking.pass))}</section><div class="pl-units" style="padding:0;margin-bottom:12px">${cards}</div>`;
  }

  async function openSpeak(part = null) {
    spkStop(false);
    if (part === 'lesley') {
      Object.assign(spk, { part: 'lesley', data: null, key: null, phase: 'idle', result: null, error: '', zoom: null });
      lhw.error = '';
      if (!lhw.attempt) lhw.result = null;
      go('plan-speak');
      loadAssistant();
      await lhwReload();
      return;
    }
    Object.assign(spk, { part, data: null, key: null, phase: 'idle', result: null, error: '' });
    go('plan-speak');
    try {
      const data = await api('/plan/speaking');
      spk.data = data;
      const track = data.tracks.find(t => t.part === part) || data.tracks[0];
      spk.part = track?.part || null;
      spk.key = spkCurrent(track)?.key || null;
    } catch (error) { spk.error = error.message; }
    if (state.screen === 'plan-speak') render();
  }

  const spkTrack = () => spk.data?.tracks.find(t => t.part === spk.part) || null;
  const spkCurrent = track => (track?.items || []).find(it => it.state === 'open') || null;
  const spkItem = () => spkTrack()?.items.find(it => it.key === spk.key) || null;

  function spkQuestion(it, track) {
    const pics = (it.images || []).length ? `<div class="spk-pics">${it.images.map((u, i) => `<button type="button" class="spk-pic" data-spk-zoom="${esc(u)}" aria-label="${i + 1}-rasmni kattalashtirish"><img data-authsrc="${esc(u)}" alt="${i + 1}-rasm"></button>`).join('')}</div><p class="spk-pics-hint">Kattalashtirish uchun rasmni bosing</p>` : '';
    const debate = track.part === '3' && ((it.pros || []).length || (it.cons || []).length)
      ? `<div class="spk-debate"><div><b>${SPK_UZ.forLbl}</b><ul>${(it.pros || []).map(x => `<li>${esc(x)}</li>`).join('')}</ul></div><div><b>${SPK_UZ.againstLbl}</b><ul>${(it.cons || []).map(x => `<li>${esc(x)}</li>`).join('')}</ul></div></div>` : '';
    return `${it.topic && track.part !== '1.2' ? `<p class="spk-topic">${esc(it.topic)}</p>` : ''}
      <h1 class="spk-q">${esc(it.text)}</h1>${pics}${debate}`;
  }

  function spkResult(it, track) {
    const r = spk.result || (it.last && spk.phase === 'idle' && it.attempts ? { ...it.last, passed: it.state === 'passed', fromLast: true } : null);
    if (!r) return '';
    const pass = spk.data.pass;
    const next = spk.result?.passed ? track.items.find(x => x.seq === it.seq + 1) : null;
    return `<section class="card spk-result ${r.passed ? 'is-pass' : 'is-fail'}" role="status">
        <div class="spk-band"><b>${r.band}<small>/${r.max}</small></b><span>${spk.result ? (r.passed ? SPK_UZ.passed : SPK_UZ.notYet(pass)) : `Oxirgi urinish · ${esc((r.date || '').split('-').reverse().join('.'))}`}</span></div>
        ${r.feedback ? `<p>${esc(r.feedback)}</p>` : ''}
        ${r.tip ? `<p class="spk-tip">💡 ${esc(r.tip)}</p>` : ''}
        ${r.transcript ? `<details class="spk-tr"><summary>${SPK_UZ.transcript}</summary><p>${esc(r.transcript)}</p></details>` : ''}
        ${spk.result ? `<div class="row" style="gap:8px;flex-wrap:wrap">
          ${r.passed ? '' : `<button class="btn" data-spk-retry>${SPK_UZ.retry}</button>`}
          ${next && next.state === 'open' ? `<button class="btn" data-spk-item="${esc(next.key)}">${SPK_UZ.next}</button>` : ''}
        </div>${r.passed && (!next || next.state !== 'open') ? `<p class="muted">${next ? SPK_UZ.later : SPK_UZ.allDone}</p>` : ''}` : ''}
      </section>`;
  }

  function planSpeakScreen() {
    if (spk.part === 'lesley') return lesleyHwScreen();
    const back = `<button class="crumb" data-plan-sec="speaking">${icon('left')} ${SPK_UZ.back}</button>`;
    if (spk.error && !spk.data) return `${back}<p class="error">${esc(spk.error)}</p>`;
    if (!spk.data) return `<div class="center-note"><span class="spinner"></span></div>`;
    const track = spkTrack();
    if (!track) return `${back}<p class="muted">${PL_UZ.soon}</p>`;
    const tabs = spk.data.tracks.length > 1 ? `<div class="pl-tabs" role="tablist" style="--sec:#8a5a00">${spk.data.tracks.map(t => `<button role="tab" aria-selected="${t.part === track.part}" class="${t.part === track.part ? 'is-on' : ''}" data-spk-open="${esc(t.part)}">${esc(t.name)}</button>`).join('')}</div>` : '';
    const it = spkItem();
    let main = '';
    if (it) {
      const busy = spk.phase !== 'idle';
      const control = spk.phase === 'prep' ? `<div class="spk-clock is-prep"><small>${SPK_UZ.prep}</small><b id="spk-clock">${spk.left}</b></div>`
        : spk.phase === 'rec' ? `<div class="spk-clock is-rec"><small><span class="spk-dot"></span>${SPK_UZ.speak}</small><b id="spk-clock">${mmss(spk.left)}</b></div><button class="btn btn-block" data-spk-stop>${SPK_UZ.stop}</button>`
          : spk.phase === 'busy' ? `<div class="spk-clock"><span class="spinner"></span><small>${SPK_UZ.scoring}</small></div>`
            : it.state === 'open' && !spk.result ? `<button class="btn btn-block spk-go" data-spk-start>${icon('mic')} ${SPK_UZ.start}</button>
              <p class="muted spk-times">Tayyorlanish ${it.prepTime} soniya · javob ${it.answerTime >= 60 ? mmss(it.answerTime) : `${it.answerTime} soniya`}</p>` : '';
      main = `<section class="card spk-card">
          <p class="pl-kicker" style="color:#8a5a00">${esc(track.name)} · ${it.seq}-savol · ${it.lesson}-kun · ${esc(it.mockTitle)}${it.best !== null && it.best !== undefined ? ` · eng yaxshi ${it.best}/${track.max}` : ''}</p>
          ${spkQuestion(it, track)}
          ${spk.error ? `<p class="error">${esc(spk.error)}</p>` : ''}
          ${control}
        </section>
        ${busy ? '' : spkResult(it, track)}`;
    } else {
      const later = track.items.find(x => x.state === 'later');
      main = `<section class="card spk-card"><p>${later ? SPK_UZ.later : track.items.every(x => x.state === 'passed') ? SPK_UZ.allDone : ''}</p></section>`;
    }
    const firstLocked = track.items.findIndex(x => x.state === 'locked' || x.state === 'later');
    const shown = firstLocked < 0 ? track.items : track.items.slice(0, firstLocked + 2);
    const rows = shown.map(x => {
      const can = (x.state === 'open' || x.state === 'passed') && spk.phase === 'idle';
      const right = x.best !== null && x.best !== undefined ? `${x.best}/${track.max}` : x.state === 'locked' || x.state === 'later' ? icon('lock') : '';
      const note = x.teacher ? SPK_UZ.teacher : SPK_UZ.state[x.state] || '';
      return `<${can ? 'button' : 'div'} class="pl-unit is-${x.state === 'open' && x.attempts ? 'retake' : x.state} ${x.key === spk.key ? 'is-current' : ''}" ${can ? `data-spk-item="${esc(x.key)}"` : ''}>
        <span class="pl-unit-n">${x.seq}</span>
        <span class="pl-unit-t"><b>${x.text ? esc(x.text) : `${x.seq}-savol`}</b><small>${x.lesson}-kun · ${esc(x.mockTitle)}${note ? ` · ${esc(note)}` : ''}</small></span>
        <span class="pl-unit-r">${right}</span></${can ? 'button' : 'div'}>`;
    }).join('');
    const zoom = spk.zoom ? `<div class="spk-zoom" data-spk-unzoom role="dialog" aria-label="Rasm"><img data-authsrc="${esc(spk.zoom)}" alt=""><span>Yopish uchun bosing</span></div>` : '';
    return `${back}${tabs}${main}${zoom}
      <section class="pl-block"><div class="pl-h"><h2>${SPK_UZ.list}</h2><span>${track.items.filter(x => x.state === 'passed').length} / ${track.items.length}</span></div>
        <div class="pl-units spk-list" style="padding:0">${rows}${track.items.length > shown.length ? `<p class="muted" style="padding:4px 12px;font-size:13px">+ ${track.items.length - shown.length} ta savol keyinroq ochiladi</p>` : ''}</div></section>`;
  }

  /** Stop the clock, the recorder and the microphone; `keep` keeps what was recorded. */
  function spkStop(keep) {
    clearInterval(spk.timer);
    spk.timer = null;
    const rec = spk.rec;
    spk.rec = null;
    if (rec && rec.state !== 'inactive' && !keep) { rec.ondataavailable = null; rec.onstop = null; try { rec.stop(); } catch { /* stopped */ } }
    if (!keep) { spk.stream?.getTracks().forEach(t => t.stop()); spk.stream = null; }
    if (!keep && spk.phase !== 'busy') spk.phase = 'idle';
    return rec;
  }

  function spkTick(onZero) {
    clearInterval(spk.timer);
    spk.timer = setInterval(() => {
      if (state.screen !== 'plan-speak') { spkStop(false); return; }
      spk.left = Math.max(0, spk.left - 1);
      const el = document.getElementById('spk-clock');
      if (el) el.textContent = spk.phase === 'rec' ? mmss(spk.left) : String(spk.left);
      if (spk.left <= 0) onZero();
    }, 1000);
  }

  async function spkStart() {
    const it = spkItem();
    if (!it || spk.phase !== 'idle') return;
    if (!navigator.mediaDevices?.getUserMedia || !window.MediaRecorder) { spk.error = SPK_UZ.noRecorder; return render(); }
    stopVoicePlayback();
    try { spk.stream = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: true, noiseSuppression: true } }); }
    catch { spk.error = SPK_UZ.noMic; return render(); }
    Object.assign(spk, { error: '', result: null, phase: 'prep', left: it.prepTime || 5 });
    render();
    spkTick(spkRecord);
  }

  function spkRecord() {
    const it = spkItem();
    if (!it || !spk.stream) return spkStop(false);
    const type = recorderType();
    let rec;
    try { rec = new MediaRecorder(spk.stream, { ...(type ? { mimeType: type } : {}), audioBitsPerSecond: 32000 }); }
    catch { spkStop(false); spk.error = SPK_UZ.noRecorder; return render(); }
    Object.assign(spk, { rec, chunks: [], phase: 'rec', left: it.answerTime || 30, started: Date.now() });
    rec.ondataavailable = e => { if (e.data?.size) spk.chunks.push(e.data); };
    rec.start(250);
    render();
    spkTick(spkFinish);
  }

  async function spkFinish() {
    const it = spkItem();
    const rec = spkStop(true);
    if (!rec || !it) return;
    const seconds = Math.round((Date.now() - spk.started) / 1000);
    spk.phase = 'busy';
    render();
    const blob = await new Promise(resolve => {
      rec.onstop = () => resolve(new Blob(spk.chunks, { type: rec.mimeType || 'audio/webm' }));
      try { rec.stop(); } catch { resolve(new Blob(spk.chunks, { type: rec.mimeType || 'audio/webm' })); }
    });
    spk.stream?.getTracks().forEach(t => t.stop());
    spk.stream = null;
    const form = new FormData();
    const ext = (blob.type || '').includes('mp4') ? 'mp4' : (blob.type || '').includes('ogg') ? 'ogg' : 'webm';
    form.append('audio', blob, `answer.${ext}`);
    form.append('seconds', String(seconds));
    try {
      const res = await api(`/plan/speaking/${encodeURIComponent(it.key)}`, { method: 'POST', form });
      spk.result = res;
      spk.data = await api('/plan/speaking').catch(() => spk.data);
      api('/plan/me').then(d => { state.plan = d; }).catch(() => {});
    } catch (error) { spk.error = error.message; }
    spk.phase = 'idle';
    if (state.screen === 'plan-speak') render();
  }

  root.addEventListener('click', event => {
    const el = event.target.closest('[data-spk-open], [data-spk-item], [data-spk-start], [data-spk-stop], [data-spk-retry], [data-spk-zoom], [data-spk-unzoom]');
    if (!el || !root.contains(el)) return;
    event.preventDefault();
    // Zooming must not re-render while recording (the clock and the recorder keep running).
    const setZoom = v => { spk.zoom = v; if (spk.phase === 'idle' || spk.phase === 'busy') return render();
      document.querySelector('.spk-zoom')?.remove();
      if (v) { root.querySelector('main')?.insertAdjacentHTML('beforeend', `<div class="spk-zoom" data-spk-unzoom role="dialog" aria-label="Rasm"><img src="${esc(mediaCache.get(v) || '')}" alt=""><span>Yopish uchun bosing</span></div>`); } };
    if (el.dataset.spkZoom) return setZoom(el.dataset.spkZoom);
    if (el.hasAttribute('data-spk-unzoom')) return setZoom(null);
    if (el.dataset.spkOpen) {
      if (state.screen !== 'plan-speak') return openSpeak(el.dataset.spkOpen);
      if (spk.phase !== 'idle') return;
      spk.part = el.dataset.spkOpen; spk.key = spkCurrent(spkTrack())?.key || null; spk.result = null; spk.error = '';
      return render();
    }
    if (el.dataset.spkItem) {
      if (spk.phase !== 'idle') return;
      spk.key = el.dataset.spkItem; spk.result = null; spk.error = '';
      render();
      return window.scrollTo({ top: 0, behavior: 'smooth' });
    }
    if (el.hasAttribute('data-spk-start')) return spkStart();
    if (el.hasAttribute('data-spk-stop')) return spkFinish();
    if (el.hasAttribute('data-spk-retry')) { spk.result = null; spk.error = ''; return spkStart(); }
  });

  // ------------------------------------------ speaking homework with Lesley
  //
  // Jamshid, 2026-12-11: on the speaking homework page (A2: Part 1.1; B1: Part
  // 1.2, then Part 2; B2: the rest of Part 2, then Part 3) Lesley (AI Ustoz in
  // homework mode) waits for the student. They say which mock they submit; she
  // asks only that mock's questions. Each answer is cut from the same
  // microphone sound she hears, sent to our server, scored there and saved;
  // she only passes the score and the feedback on. An average of 3 out of 5
  // opens the next mock. Without Lesley (under 18, Gemini busy) the same mocks
  // are recorded on the page, one question after another.
  // Server: /api/plan/lesley (routes/studyPlan.js), services/LesleyMocks.js.

  const LHW_UZ = {
    rule: (parts, total) => `${total} ta mock${parts.length > 1 ? `: avval Part ${parts[0]}, hammasi o‘tilgach Part ${parts[1]} ochiladi` : ''}. Lesleyga qaysi mockni topshirishingizni ayting, masalan: “Mock 1 ni topshiraman”. U faqat shu mockning savollarini beradi va har bir javobingizni baholaydi. O‘rtacha 3/5${parts.includes('3') ? ' (Part 3 da 3.6/6)' : ''} va undan yuqori bo‘lsa, keyingi mock ochiladi.`,
    waiting: 'Lesley sizni kutyapti',
    start: 'Lesley bilan boshlash',
    say: m => `${m.part === '1.1' ? '' : `Part ${m.part}, `}Mock ${m.mock} ni topshiraman`,
    gate: 'Lesley Google Gemini orqali ishlaydi va Google shartlariga ko‘ra faqat 18 yoshdan kattalar uchun. Google suhbatlarni ko‘rib chiqishi mumkin, shuning uchun shaxsiy ma’lumotlaringizni aytmang. 18 yoshga to‘lmagan bo‘lsangiz, mockni pastdagi “Sahifada yozib topshirish” tugmasi bilan topshiring.',
    tick: 'Men 18 yoshdan kattaman va yuqoridagi shartlarga roziman',
    confirm: 'Tasdiqlash',
    noLesley: 'Lesley hozir ishlamayapti — mockni pastda, sahifada yozib topshiring.',
    hwLeft: l => `Bugun Lesley bilan yana ${l} marta`,
    list: 'Mocklar',
    state: { passed: 'o‘tdi', open: 'topshirish mumkin', locked: 'yopiq' },
    page: 'Sahifada yozib topshirish',
    pageHint: 'Lesley ishlamasa yoki 18 yoshga to‘lmagan bo‘lsangiz: savollar ekranda chiqadi, javobingizni yozib yuborasiz, ball va o‘zbekcha izoh ekranda chiqadi.',
    now: (name, done, total) => `${name} · ${done} / ${total} ta javob`,
    scoring: 'Baholanmoqda…',
    passed: (score, max) => `Mock o‘tdi! O‘rtacha ${score}/${max}.`,
    failed: (score, max, pass) => `Hali o‘tmadi: o‘rtacha ${score}/${max} (kerak: ${pass}). Yaxshiroq tayyorlanib, qayta topshiring.`,
    nextOpen: name => `${name} ochildi.`,
    prepLong: 'Bir daqiqa tayyorlaning, keyin 2 daqiqagacha gapiring. Tayyor bo‘lsangiz, “I’m ready” deng.',
    pics: 'Rasmlar',
    forAgainst: ['Tarafdor dalillar', 'Qarshi dalillar'],
    allDone: 'Barcha mocklar o‘tildi. Barakalla!',
    tipTitle: 'Har bir javobga 3–4 ta to‘liq gap bilan javob bering: javob, sabab, misol.',
    prep: 'Tayyorlaning', speak: 'Gapiring', send: 'Javobni yuborish', cancel: 'To‘xtatish', retry: 'Qayta yozish',
    best: (b, max) => `eng yaxshi ${b}/${max}`,
    teacher: 'ustoz belgiladi',
    // Two ways to hand in a mock (2026-12-14): with Lesley, or alone like in the real exam.
    modes: { lesley: ['Lesley bilan', 'Lesley savollarni beradi va javoblaringizni baholaydi'], page: ['Lesleysiz — imtihondagidek', 'Savol ekranda chiqadi: tayyorlanish, so‘ng javob vaqti — xuddi haqiqiy imtihondagidek'] },
    pageRule: (parts, total) => `${total} ta mock${parts.length > 1 ? `: avval Part ${parts[0]}, hammasi o‘tilgach Part ${parts[1]} ochiladi` : ''}. Har bir savol ekranda chiqadi: avval tayyorlanish vaqti (5–10 soniya, Part 2 va 3 da 1 daqiqa), keyin mikrofon o‘zi yoqiladi va javob vaqti boshlanadi. Vaqt tugasa javob o‘zi yuboriladi. O‘rtacha 3/5${parts.includes('3') ? ' (Part 3 da 3.6/6)' : ''} va undan yuqori bo‘lsa, keyingi mock ochiladi.`,
    pageTitle: 'Imtihondagidek topshirish',
    pageIntro: 'Tinch joy toping va mikrofonga ruxsat bering. Savolni o‘qing, tayyorlaning va vaqt ichida gapiring — tushunarli javob 3/5 oladi.',
    pageStart: name => `${name} ni boshlash`,
    pageStartShort: 'Boshlash',
    // Seeing a mock's questions first (2026-12-17).
    preview: 'Savollar',
    previewTitle: name => `${name}: savollar`,
    previewIntro: 'Savollarni o‘qib chiqing va biroz tayyorlaning. Tayyor bo‘lsangiz, boshlang — har bir savol yana ekranda chiqadi, tayyorlanish va javob vaqti bilan.',
    previewLesley: 'Tayyor bo‘lsangiz, Lesleyni yoqing — u shu mockni so‘raydi.',
    previewGo: 'Tayyorman — boshlash',
    previewLesleyGo: 'Lesley bilan boshlash',
    previewBack: 'Orqaga',
    times: (prep, ans) => `Tayyorlanish: ${prep} soniya · Javob: ${ans >= 60 ? `${Math.round(ans / 60 * 10) / 10} daqiqa` : `${ans} soniya`}`
  };
  const lhw = { data: null, error: '', attempt: null, result: null, pcm: [], aiEnds: [], you: [], said: [], floor: 0, page: null, timer: null, preview: null,
    mode: (() => { try { return localStorage.getItem('lhwMode') === 'page' ? 'page' : 'lesley'; } catch { return 'lesley'; } })() };
  const lhwName = m => (m ? `Part ${m.part} · Mock ${m.mock}` : '');
  const lhwNext = () => lhw.data?.mocks?.find(m => m.n === lhw.data.next) || null;
  const lhwLong = part => part === '2' || part === '3';
  /** What goes with a question on the screen: Part 1.2's pictures, Part 2's task, Part 3's arguments. */
  function lhwExtras(q) {
    if (!q) return '';
    const pics = (q.images || []).length ? `<div class="spk-pics">${q.images.map((u, i) => `<button type="button" class="spk-pic" data-spk-zoom="${esc(u)}" aria-label="${i + 1}-rasmni kattalashtirish"><img data-authsrc="${esc(u)}" alt="${i + 1}-rasm"></button>`).join('')}</div>` : '';
    const topic = q.topic && q.topic !== q.text ? `<p class="spk-tip"><b>${esc(q.topic)}</b></p>` : '';
    const args = (q.pros?.length || q.cons?.length) ? `<div class="spk-args" style="display:grid;grid-template-columns:1fr 1fr;gap:8px;font-size:13.5px">${[q.pros, q.cons].map((list, k) => `<div><b>${LHW_UZ.forAgainst[k]}</b><ul style="margin:4px 0 0 16px;padding:0">${(list || []).map(x => `<li>${esc(x)}</li>`).join('')}</ul></div>`).join('')}</div>` : '';
    return pics + topic + args;
  }

  /** The microphone sound Lesley hears (16 kHz PCM), kept for the last 4 minutes. */
  function lhwKeepPcm(pcm) {
    const now = Date.now();
    lhw.pcm.push({ t: now, pcm });
    while (lhw.pcm.length && lhw.pcm[0].t < now - 240000) lhw.pcm.shift();
  }
  function lhwResetAudio() {
    Object.assign(lhw, { pcm: [], aiEnds: [], you: [], said: [], floor: Date.now() });
  }

  /**
   * The student's answer to the question Lesley just asked: from the moment she
   * last stopped talking before the student's last words (a long turn: their
   * first words), up to now. Her own short words just before calling the tool
   * ("Thank you!") are left out.
   */
  function lhwSegment(long = false) {
    const now = Date.now();
    const floor = lhw.floor;
    const you = lhw.you.filter(t => t > floor);
    // A long turn (Part 2, 3) may have Lesley's "go on" in it: start where the student first spoke after her.
    const mark = you.length ? (long ? you[0] : you[you.length - 1]) : null;
    const ends = lhw.aiEnds.filter(t => t >= floor && (mark === null || t < mark));
    let from = ends.length ? ends[ends.length - 1] : floor;
    from = Math.max(from, now - (long ? 180000 : 120000));
    // A chunk is stamped when it ends (~0.1 s long).
    const chunks = lhw.pcm.filter(c => c.t > from).map(c => c.pcm);
    const said = lhw.said.filter(x => x.t > from).map(x => x.text).join('').trim();
    return { blob: lhwWav(chunks), seconds: Math.max(1, Math.round((now - from) / 1000)), said };
  }

  function lhwWav(chunks, rate = 16000) {
    const len = chunks.reduce((n, c) => n + c.length, 0);
    const buf = new ArrayBuffer(44 + len * 2);
    const v = new DataView(buf);
    const str = (o, t) => { for (let i = 0; i < t.length; i++) v.setUint8(o + i, t.charCodeAt(i)); };
    str(0, 'RIFF'); v.setUint32(4, 36 + len * 2, true); str(8, 'WAVE'); str(12, 'fmt ');
    v.setUint32(16, 16, true); v.setUint16(20, 1, true); v.setUint16(22, 1, true);
    v.setUint32(24, rate, true); v.setUint32(28, rate * 2, true); v.setUint16(32, 2, true); v.setUint16(34, 16, true);
    str(36, 'data'); v.setUint32(40, len * 2, true);
    let o = 44;
    for (const c of chunks) for (let i = 0; i < c.length; i++, o += 2) v.setInt16(o, c[i], true);
    return new Blob([buf], { type: 'audio/wav' });
  }

  const lhwPaint = () => { if (state.screen === 'plan-speak' && spk.part === 'lesley') render(); };
  async function lhwReload() {
    try { lhw.data = await api('/plan/lesley'); } catch (error) { lhw.error = error.message; }
    api('/plan/me').then(d => { state.plan = d; }).catch(() => {});
    lhwPaint();
  }

  /** Lesley's tools in homework mode: each answer goes to our server, which scores and saves it. */
  const LHW_TOOLS = {
    async start_homework_mock({ mock, part }) {
      const num = Number(String(mock ?? '').match(/\d+/)?.[0]);
      if (!num) return { error: 'Ask the student which mock number they want to submit.' };
      if (!lhw.data) lhw.data = await api('/plan/lesley');
      const p = String(part ?? '').match(/[123](?:\.[12])?/)?.[0] || '';
      const all = lhw.data.mocks.filter(m => m.mock === num && (!p || m.part === p));
      const next = lhwNext();
      const m = all.find(x => next && x.part === next.part) || all.find(x => !x.passed) || all[0];
      if (!m) return { error: `There is no ${p ? `Part ${p} ` : ''}Mock ${num}. Parts and mocks: ${lhw.data.parts.map(x => `Part ${x.part}: ${x.total} mocks`).join('; ')}.` };
      const res = await api(`/plan/lesley/${m.n}/start`, { method: 'POST', body: { by: 'lesley' } });
      lhw.attempt = { id: res.attempt, n: res.n, part: res.part, name: res.name, title: res.title, questions: res.questions, answers: {}, busy: 0 };
      lhw.result = null;
      lhw.error = '';
      lhw.floor = Date.now();
      lhwPaint();
      return {
        mock: res.mock, part: res.part, numberOfQuestions: res.questions.length,
        questions: res.questions.map(q => ({ number: q.i, text: q.text, ...(q.topic ? { topic: q.topic } : {}), ...(q.pros?.length ? { argumentsForAndAgainstShownOnScreen: true } : {}), ...(q.images?.length ? { picturesShownOnScreen: true } : {}), ...(lhwLong(res.part) ? { prepareSeconds: q.prepTime, speakUpToSeconds: q.answerTime } : {}) })),
        passedBefore: res.alreadyPassed, passMark: `average ${res.pass} out of ${res.max}`
      };
    },
    async submit_answer({ question }) {
      const at = lhw.attempt;
      if (!at) return { error: 'No mock is started yet. Ask which mock the student wants to submit and call start_homework_mock first.' };
      const i = Number(question);
      if (!at.questions.some(q => q.i === i)) return { error: `This mock has questions 1 to ${at.questions.length}.` };
      const seg = lhwSegment(lhwLong(at.part));
      lhw.floor = Date.now();
      at.busy = i;
      lhwPaint();
      try {
        const form = new FormData();
        form.append('audio', seg.blob, 'answer.wav');
        form.append('attempt', at.id);
        form.append('question', String(i));
        form.append('seconds', String(seg.seconds));
        form.append('said', seg.said);
        const r = await api(`/plan/lesley/${at.n}/answer`, { method: 'POST', form });
        at.answers[i] = r;
        const left = at.questions.filter(q => !at.answers[q.i]).map(q => q.i);
        return { question: i, score: r.band, outOf: r.max, feedbackUz: r.feedback, tipUz: r.tip, questionsStillToAnswer: left, nextQuestion: left[0] ?? null, allAnswered: !left.length };
      } finally {
        at.busy = 0;
        lhwPaint();
      }
    },
    async finish_homework_mock() {
      const at = lhw.attempt;
      if (!at) return { error: 'No mock is in progress.' };
      const r = await api(`/plan/lesley/${at.n}/finish`, { method: 'POST', body: { attempt: at.id } });
      lhw.result = { ...r, by: 'lesley' };
      lhw.attempt = null;
      await lhwReload();
      return {
        mock: r.mock, part: r.part, score: r.score, outOf: r.max, passMark: r.pass, passed: r.passed,
        nextMock: r.next ? { part: r.next.part, number: r.next.mock, open: r.next.open } : null, thatWasTheLastMock: r.lastMock,
        answers: r.answers.map(a => ({ question: a.i, score: a.band, tipUz: a.tip }))
      };
    },
    async list_homework_mocks() {
      const d = await api('/plan/lesley');
      lhw.data = d;
      const next = lhwNext();
      return {
        nextOpenMock: next ? { part: next.part, number: next.mock } : null, passMark: 'average 60% of the maximum: 3 out of 5 (Part 3: 3.6 out of 6)',
        parts: d.parts, mocks: d.mocks.map(m => ({ part: m.part, number: m.mock, state: m.state, best: m.best, outOf: m.max }))
      };
    }
  };

  // ----- the same mocks without Lesley: recorded on the page

  async function lhwPageStart(n) {
    if (lhw.page) return;
    if (ai.ws || ai.mic) endAssistant({ quiet: true });
    if (!navigator.mediaDevices?.getUserMedia || !window.MediaRecorder) { lhw.error = SPK_UZ.noRecorder; return render(); }
    stopVoicePlayback();
    let stream;
    try { stream = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: true, noiseSuppression: true } }); }
    catch { lhw.error = SPK_UZ.noMic; return render(); }
    let res;
    try { res = await api(`/plan/lesley/${n}/start`, { method: 'POST', body: { by: 'page' } }); }
    catch (error) { stream.getTracks().forEach(t => t.stop()); lhw.error = error.message; return render(); }
    lhw.page = { n: res.n, name: res.name, attempt: res.attempt, questions: res.questions, idx: 0, phase: 'prep', left: res.questions[0]?.prepTime || 5, stream, rec: null, chunks: [], started: 0, answers: {} };
    Object.assign(lhw, { result: null, error: '', attempt: null });
    render();
    window.scrollTo({ top: 0, behavior: 'smooth' });
    lhwTick(lhwPageRecord);
  }

  function lhwTick(onZero) {
    clearInterval(lhw.timer);
    lhw.timer = setInterval(() => {
      const pg = lhw.page;
      if (state.screen !== 'plan-speak' || !pg) { lhwStopPage(); return; }
      pg.left = Math.max(0, pg.left - 1);
      const el = document.getElementById('lhw-clock');
      if (el) el.textContent = pg.phase === 'rec' ? mmss(pg.left) : String(pg.left);
      if (pg.left <= 0) onZero();
    }, 1000);
  }

  function lhwPageRecord() {
    const pg = lhw.page;
    if (!pg) return;
    clearInterval(lhw.timer);
    const q = pg.questions[pg.idx];
    const type = recorderType();
    let rec;
    try { rec = new MediaRecorder(pg.stream, { ...(type ? { mimeType: type } : {}), audioBitsPerSecond: 32000 }); }
    catch { lhwStopPage(); lhw.error = SPK_UZ.noRecorder; return render(); }
    Object.assign(pg, { rec, chunks: [], phase: 'rec', left: q.answerTime || 30, started: Date.now() });
    rec.ondataavailable = e => { if (e.data?.size) pg.chunks.push(e.data); };
    rec.start(250);
    render();
    lhwTick(lhwPageSend);
  }

  async function lhwPageSend() {
    const pg = lhw.page;
    if (!pg || pg.phase !== 'rec') return;
    clearInterval(lhw.timer);
    const q = pg.questions[pg.idx];
    const rec = pg.rec;
    pg.rec = null;
    pg.phase = 'busy';
    render();
    const blob = await new Promise(resolve => {
      rec.onstop = () => resolve(new Blob(pg.chunks, { type: rec.mimeType || 'audio/webm' }));
      try { rec.stop(); } catch { resolve(new Blob(pg.chunks, { type: rec.mimeType || 'audio/webm' })); }
    });
    const form = new FormData();
    const ext = (blob.type || '').includes('mp4') ? 'mp4' : (blob.type || '').includes('ogg') ? 'ogg' : 'webm';
    form.append('audio', blob, `answer.${ext}`);
    form.append('attempt', pg.attempt);
    form.append('question', String(q.i));
    form.append('seconds', String(Math.round((Date.now() - pg.started) / 1000)));
    try {
      pg.answers[q.i] = await api(`/plan/lesley/${pg.n}/answer`, { method: 'POST', form });
    } catch (error) {
      if (lhw.page !== pg) return;
      pg.phase = 'error';
      lhw.error = error.message;
      return render();
    }
    if (lhw.page !== pg) return;
    if (pg.idx + 1 < pg.questions.length) {
      pg.idx += 1;
      Object.assign(pg, { phase: 'prep', left: pg.questions[pg.idx].prepTime || 5 });
      render();
      return lhwTick(lhwPageRecord);
    }
    try {
      const r = await api(`/plan/lesley/${pg.n}/finish`, { method: 'POST', body: { attempt: pg.attempt } });
      lhw.result = { ...r, by: 'page' };
    } catch (error) { lhw.error = error.message; }
    lhwStopPage();
    await lhwReload();
    render();
  }

  /** Stop the page recording (clock, recorder, microphone). */
  function lhwStopPage() {
    clearInterval(lhw.timer);
    lhw.timer = null;
    const pg = lhw.page;
    if (!pg) return;
    lhw.page = null;
    if (pg.rec && pg.rec.state !== 'inactive') { pg.rec.ondataavailable = null; pg.rec.onstop = null; try { pg.rec.stop(); } catch { /* stopped */ } }
    pg.stream?.getTracks().forEach(t => t.stop());
  }

  // ----- the screen

  function lhwResultCard() {
    const r = lhw.result;
    if (!r) return '';
    const nextLine = r.passed ? (r.next ? LHW_UZ.nextOpen(r.next.name) : LHW_UZ.allDone) : LHW_UZ.tipTitle;
    return `<section class="card spk-result ${r.passed ? 'is-pass' : 'is-fail'}" role="status">
        <div class="spk-band"><b>${r.score}<small>/${r.max}</small></b><span>${esc(r.name)} · ${esc(r.passed ? LHW_UZ.passed(r.score, r.max) : LHW_UZ.failed(r.score, r.max, r.pass))}</span></div>
        <p>${esc(nextLine)}</p>
        ${r.answers.map(a => `<p class="spk-tip"><b>${a.i}-savol: ${a.band}/${r.max}.</b> ${esc(a.feedback || '')}${a.tip ? ` 💡 ${esc(a.tip)}` : ''}</p>`).join('')}
      </section>`;
  }

  function lhwAttemptCard() {
    const at = lhw.attempt;
    if (!at) return '';
    const done = Object.keys(at.answers).length;
    return `<section class="card spk-card">
        <p class="pl-kicker" style="color:#8a5a00">${esc(LHW_UZ.now(at.name, done, at.questions.length))}</p>
        ${lhwLong(at.part) ? `<p class="muted" style="font-size:13px">${LHW_UZ.prepLong}</p>` : ''}
        ${lhwExtras(at.questions.find(q => !at.answers[q.i]) || at.questions[0])}
        <div class="pl-units" style="padding:0">${at.questions.map(q => {
          const a = at.answers[q.i];
          return `<div class="pl-unit is-${a ? (a.band >= lhw.data?.pass ? 'passed' : 'retake') : at.busy === q.i ? 'open' : 'locked'}">
            <span class="pl-unit-n">${q.i}</span><span class="pl-unit-t"><b>${esc(q.text)}</b>${a?.feedback ? `<small>${esc(a.feedback)}</small>` : ''}</span>
            <span class="pl-unit-r">${a ? `${a.band}/${a.max}` : at.busy === q.i ? '<span class="spinner"></span>' : ''}</span></div>`;
        }).join('')}</div>
      </section>`;
  }

  /** A mock's questions before it starts (2026-12-17): read them, prepare, then start. Nothing is recorded yet. */
  async function lhwPreview(n) {
    lhw.preview = { n, data: null };
    lhw.error = '';
    render();
    try { lhw.preview.data = await api(`/plan/lesley/${n}/questions`); }
    catch (error) { lhw.preview = null; lhw.error = error.message; }
    render();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function lhwPreviewCard() {
    const pv = lhw.preview;
    if (!pv) return '';
    const d = pv.data;
    if (!d) return '<section class="card spk-card"><div class="center-note"><span class="spinner"></span></div></section>';
    // With Lesley only when she can be used now; otherwise the page records it.
    const st = ai.status;
    const lesleyMode = lhw.mode !== 'page' && st?.available && st.adult && st.homework?.left !== 0;
    const qs = d.questions.map(q => `<li class="lhw-pv-q">
        <p class="lhw-pv-n">${q.i}-savol <small class="muted">· ${esc(LHW_UZ.times(q.prepTime || 5, q.answerTime || 30))}</small></p>
        <p class="lhw-pv-t">${esc(q.text)}</p>
        ${lhwExtras(q)}
      </li>`).join('');
    const go = lesleyMode
      ? `<p class="muted" style="font-size:13.5px;margin:0 0 8px">${esc(LHW_UZ.previewLesley)}</p><button class="btn btn-lg btn-block" data-lhw-say="${esc(LHW_UZ.say(d))}">${icon('mic')} ${esc(LHW_UZ.previewLesleyGo)}</button>`
      : `<button class="btn btn-lg btn-block" data-lhw-go="${d.n}">${icon('mic')} ${esc(LHW_UZ.previewGo)}</button>`;
    return `<section class="card spk-card lhw-pv">
        <p class="pl-kicker" style="color:#8a5a00">${esc(d.title || '')}</p>
        <h2 style="margin:0 0 6px">${esc(LHW_UZ.previewTitle(d.name))}</h2>
        <p class="muted" style="font-size:14px;margin:0 0 12px">${esc(LHW_UZ.previewIntro)}</p>
        <ol class="lhw-pv-list">${qs}</ol>
        ${go}
        <button class="btn btn-ghost btn-block" data-lhw="preview-close" style="margin-top:8px">${esc(LHW_UZ.previewBack)}</button>
      </section>`;
  }

  function lhwPageCard() {
    const pg = lhw.page;
    if (!pg) return '';
    const q = pg.questions[pg.idx];
    const control = pg.phase === 'prep' ? `<div class="spk-clock is-prep"><small>${LHW_UZ.prep}</small><b id="lhw-clock">${pg.left}</b></div>`
      : pg.phase === 'rec' ? `<div class="spk-clock is-rec"><small><span class="spk-dot"></span>${LHW_UZ.speak}</small><b id="lhw-clock">${mmss(pg.left)}</b></div><button class="btn btn-block" data-lhw="page-send">${LHW_UZ.send}</button>`
        : pg.phase === 'busy' ? `<div class="spk-clock"><span class="spinner"></span><small>${LHW_UZ.scoring}</small></div>`
          : `<button class="btn btn-block" data-lhw="page-retry">${LHW_UZ.retry}</button>`;
    return `<section class="card spk-card">
        <p class="pl-kicker" style="color:#8a5a00">${esc(pg.name)} · ${q.i} / ${pg.questions.length}</p>
        <h1 class="spk-q" style="white-space:pre-line">${esc(q.text)}</h1>
        <p class="muted" style="font-size:13px;margin:4px 0 0">${esc(LHW_UZ.times(q.prepTime || 5, q.answerTime || 30))}</p>
        ${lhwExtras(q)}
        ${lhw.error ? `<p class="error">${esc(lhw.error)}</p>` : ''}
        ${control}
        <button class="btn btn-ghost btn-block" data-lhw="page-cancel" style="margin-top:8px">${LHW_UZ.cancel}</button>
      </section>`;
  }

  function lesleyHwScreen() {
    const back = `<button class="crumb" data-plan-sec="speaking">${icon('left')} ${SPK_UZ.back}</button>`;
    const d = lhw.data;
    if (!d) return lhw.error ? `${back}<p class="error">${esc(lhw.error)}</p>` : `<div class="center-note"><span class="spinner"></span></div>`;
    const s = ai.status;
    const hw = ai.mode === 'homework';
    const live = hw && (ai.phase === 'live' || ai.phase === 'connecting');
    const who = aiCharacter();
    const hwLeft = s?.homework?.left;
    const busy = Boolean(lhw.page);
    const status = live
      ? (ai.phase === 'connecting' ? AI_UZ.connecting : ai.muted ? AI_UZ.muted : ai.activity === 'speaking' ? AI_UZ.speaking(who.name) : ai.activity === 'thinking' ? AI_UZ.thinking : AI_UZ.listening)
      : LHW_UZ.waiting;

    let lesley = '';
    if (ai.loading && !s) lesley = `<div class="center-note"><span class="spinner"></span></div>`;
    else if (!s?.available) lesley = `<div class="alert alert-warn">${esc(LHW_UZ.noLesley)}</div>`;
    else if (!s.adult) {
      lesley = `<section class="card ai-card ai-gate">
          <div class="ai-gate-faces"><img src="${esc(who.thumb)}" alt="${esc(who.name)}"></div>
          <h2>${LHW_UZ.waiting}</h2>
          <p class="ai-notice">${esc(LHW_UZ.gate)}</p>
          <label class="ai-tick"><input type="checkbox" id="lhw-tick" ${ai.tick ? 'checked' : ''}> <span>${LHW_UZ.tick}</span></label>
          <button class="btn btn-lg btn-block" data-lhw="confirm" ${ai.tick ? '' : 'disabled'}>${LHW_UZ.confirm}</button>
        </section>`;
    } else {
      const next = lhwNext();
      const chips = !busy && next ? `<div class="ai-chips" style="margin-top:10px"><button class="ai-chip" data-lhw-say="${esc(LHW_UZ.say(next))}">${esc(LHW_UZ.say(next))}</button></div>` : '';
      lesley = `<section class="ai-stage has-scene has-robot ${live ? 'is-live' : ''} is-${hw ? ai.phase : 'idle'} act-${ai.activity}">
          <div id="ai-face" class="ai-robot" data-persist="robot-${esc(who.id)}" role="img" aria-label="${esc(who.name)}"></div>
          <div class="ai-scene-top">
            <div class="ai-face-name"><strong>${esc(who.name)}</strong><span>${esc(AI_UZ.isAi)}</span></div>
            ${hwLeft !== null && hwLeft !== undefined ? `<span class="ai-left">${esc(LHW_UZ.hwLeft(hwLeft))}</span>` : ''}
          </div>
          <div class="ai-scene-bottom">
            <div class="ai-status" id="ai-status" role="status">${esc(status)}</div>
            <div class="ai-controls">
              ${live
                ? `<button class="vr-btn ${ai.muted ? 'is-on' : ''}" data-lhw="mute"><span class="vr-btn-ic">${icon('mic')}</span><span>${ai.muted ? AI_UZ.unmute : AI_UZ.mute}</span></button>
                   <button class="vr-btn vc-leave" data-lhw="end"><span class="vr-btn-ic">${CLOSE_X}</span><span>${AI_UZ.end}</span></button>`
                : `<button class="btn btn-lg ai-start" data-lhw="start" ${hwLeft === 0 || busy ? 'disabled' : ''}>${icon('mic')} ${LHW_UZ.start}</button>`}
            </div>
            <p class="ai-hint">${AI_UZ.headphones}</p>
          </div>
        </section>
        ${chips}`;
    }

    const turns = hw && ai.turns.length ? `<section class="card ai-log"><div class="ch-list cx-msgs ai-msgs" id="ai-log" data-keep-scroll>${ai.turns.filter(t => t.who !== 'pics').map(t => `<div class="cx-row ${t.who === 'you' ? 'is-mine' : ''}">
        ${t.who === 'ai' ? `<img class="ch-av ai-av-face" src="${esc(who.thumb)}" alt="">` : ''}<div class="cx-col"><div class="cx-bubble">${esc(t.text)}</div></div></div>`).join('')}</div></section>` : '';

    // 2026-12-14: the student chooses — with Lesley, or alone like in the real exam (recorded on the page).
    // In Lesley's mode recording on the page is still offered when she cannot be used.
    const pageMode = lhw.mode === 'page';
    const pageOk = pageMode || !s?.available || !s.adult || hwLeft === 0 || Boolean(hw && ai.error) || Boolean(lhw.page);
    const row = m => {
      const can = pageOk && m.state !== 'locked' && !live && !busy;
      const note = m.teacher ? LHW_UZ.teacher : LHW_UZ.state[m.state] || '';
      const right = m.best !== null && m.best !== undefined ? `${m.best}/${m.max}` : m.state === 'locked' ? icon('lock') : '';
      return `<div class="pl-unit is-${m.state === 'open' && m.attempts ? 'retake' : m.state}">
          <span class="pl-unit-n">${m.mock}</span>
          <span class="pl-unit-t"><b>${esc(lhwName(m))}${m.count > 1 ? ` · ${m.count} ta savol` : ''}</b><small>${esc(m.title)}${note ? ` · ${esc(note)}` : ''}${m.last ? ` · oxirgi ${m.last.score}/${m.max}` : ''}</small></span>
          <span class="pl-unit-r">${right}${can ? (pageMode ? ` <button class="btn btn-sm lhw-go" data-lhw-page="${m.n}" aria-label="${esc(LHW_UZ.pageStart(lhwName(m)))}">${icon('mic')}<span>${LHW_UZ.pageStartShort}</span></button>` : ` <button class="btn btn-ghost btn-sm" data-lhw-page="${m.n}" aria-label="${esc(LHW_UZ.page)}">${icon('mic')}</button>`) : ''}${!pageMode && m.state !== 'locked' && !live && !busy ? ` <button class="btn btn-ghost btn-sm" data-lhw-preview="${m.n}">${esc(LHW_UZ.preview)}</button>` : ''}</span></div>`;
    };
    const parts = d.parts?.length ? d.parts : [{ part: d.mocks[0]?.part, total: d.mocks.length, passed: d.passed }];
    const lists = parts.map(pt => `<section class="pl-block"><div class="pl-h"><h2>${LHW_UZ.list} · Part ${esc(pt.part)}</h2><span>${pt.passed} / ${pt.total}</span></div>
        <div class="pl-units spk-list" style="padding:0">${d.mocks.filter(m => m.part === pt.part).map(row).join('')}</div></section>`).join('');

    const locked = live || busy;
    const modes = `<div class="lhw-modes" role="radiogroup" aria-label="Topshirish usuli">${['lesley', 'page'].map(k => `<button type="button" role="radio" aria-checked="${lhw.mode === k}" class="lhw-mode ${lhw.mode === k ? 'is-on' : ''}" data-lhw-mode="${k}" ${locked ? 'disabled' : ''}>
        <b>${k === 'lesley' ? icon('mic') : icon('clock')} ${esc(LHW_UZ.modes[k][0])}</b><small>${esc(LHW_UZ.modes[k][1])}</small></button>`).join('')}</div>`;
    const next = lhwNext();
    const pageCard = `<section class="card spk-card">
        <h2 style="margin:0 0 6px">${esc(LHW_UZ.pageTitle)}</h2>
        <p class="muted" style="font-size:14px;margin:0 0 12px">${esc(LHW_UZ.pageIntro)}</p>
        ${next ? `<button class="btn btn-lg btn-block" data-lhw-page="${next.n}">${icon('mic')} ${esc(LHW_UZ.pageStart(lhwName(next)))}</button>` : `<p>${esc(LHW_UZ.allDone)}</p>`}
      </section>`;
    return `${back}
      ${modes}
      <section class="pl-rule">${esc((pageMode ? LHW_UZ.pageRule : LHW_UZ.rule)(parts.map(pt => pt.part), d.mocks.length))}</section>
      ${lhw.page ? lhwPageCard() : lhw.preview ? `${lhwPreviewCard()}${pageMode ? '' : lesley}` : pageMode ? pageCard : lesley}
      ${!lhw.page && lhw.error ? `<div class="alert alert-warn">${esc(lhw.error)}</div>` : ''}
      ${!lhw.page && ai.error && hw ? `<div class="alert alert-warn">${esc(ai.error)}</div>` : ''}
      ${lhwAttemptCard()}
      ${lhwResultCard()}
      ${turns}
      ${pageOk && !pageMode ? `<p class="muted" style="font-size:13px;padding:8px 4px 0">${icon('mic')} — ${esc(LHW_UZ.page)}. ${esc(LHW_UZ.pageHint)}</p>` : ''}
      ${lists}
      ${spk.zoom ? `<div class="spk-zoom" data-spk-unzoom role="dialog" aria-label="Rasm"><img data-authsrc="${esc(spk.zoom)}" alt=""><span>Yopish uchun bosing</span></div>` : ''}`;
  }

  root.addEventListener('change', event => {
    if (event.target?.id !== 'lhw-tick') return;
    ai.tick = event.target.checked;
    render();
  });

  root.addEventListener('click', async event => {
    const el = event.target.closest('[data-lhw], [data-lhw-say], [data-lhw-page], [data-lhw-mode], [data-lhw-preview], [data-lhw-go]');
    if (!el || !root.contains(el)) return;
    event.preventDefault();
    if (el.dataset.lhwMode) {
      if (el.disabled) return;
      lhw.mode = el.dataset.lhwMode === 'page' ? 'page' : 'lesley';
      try { localStorage.setItem('lhwMode', lhw.mode); } catch { /* private mode */ }
      lhw.error = '';
      return render();
    }
    if (el.dataset.lhwSay) { lhw.preview = null; return startAssistant(el.dataset.lhwSay, 'homework'); }
    // Starting a mock shows its questions first; "Tayyorman — boshlash" then starts the recording (2026-12-17).
    if (el.dataset.lhwPreview) return lhwPreview(Number(el.dataset.lhwPreview));
    if (el.dataset.lhwPage) return lhwPreview(Number(el.dataset.lhwPage));
    if (el.dataset.lhwGo) { lhw.preview = null; return lhwPageStart(Number(el.dataset.lhwGo)); }
    const action = el.dataset.lhw;
    if (action === 'confirm') {
      try {
        await api('/assistant/confirm-age', { method: 'POST', body: { adult: true } });
        ai.status = { ...ai.status, adult: true };
        lhw.error = '';
      } catch (error) { lhw.error = error.message; }
      return render();
    }
    if (action === 'start') { lhw.error = ''; return startAssistant('', 'homework'); }
    if (action === 'end') return endAssistant();
    if (action === 'mute') { ai.muted = !ai.muted; return render(); }
    if (action === 'preview-close') { lhw.preview = null; return render(); }
    if (action === 'page-send') return lhwPageSend();
    if (action === 'page-cancel') { lhwStopPage(); lhw.error = ''; return render(); }
    if (action === 'page-retry') {
      const pg = lhw.page;
      if (!pg) return;
      lhw.error = '';
      Object.assign(pg, { phase: 'prep', left: pg.questions[pg.idx].prepTime || 5 });
      render();
      return lhwTick(lhwPageRecord);
    }
  });

  // ------------------------------------------------------ delete account
  //
  // "Hisobni o'chirish" (2026-11-22; Google Play requires it in the app).
  // The student types their email to confirm; services/AccountDeletion.js
  // removes the account and everything they made. Payment records stay.

  const DEL_UZ = {
    link: 'Hisobni o‘chirish',
    title: 'Hisobni o‘chirish',
    intro: 'Hisobingiz va undagi hamma narsa butunlay o‘chiriladi. Buni ortga qaytarib bo‘lmaydi.',
    gone: [
      'Hisobingiz, ismingiz va profil rasmingiz',
      'Barcha speaking va writing urinishlari, ovoz yozuvlari va natijalar',
      'Qolgan mocklar va Premium',
      'Do‘stlar, chatlar, postlar, xabarlar va yuborgan rasmlaringiz',
      'Reyting va o‘yin ochkolari'
    ],
    keptTitle: 'Saqlanib qoladi:',
    kept: 'To‘lovlar haqidagi yozuvlar (summa, sana, email) — buxgalteriya hisobi uchun.',
    confirm: 'Tasdiqlash uchun hisobingiz emailini yozing:',
    button: 'Hisobni butunlay o‘chirish',
    working: 'O‘chirilmoqda…',
    cancel: 'Bekor qilish',
    done: 'Hisobingiz o‘chirildi.'
  };
  const del = { busy: false, error: '' };

  function deleteAccountScreen() {
    const email = state.user?.email || '';
    return `<button class="crumb" data-go="profile">${icon('left')} Profil</button>
      <section class="card form-card del-card" style="max-width:560px">
        <h2>${DEL_UZ.title}</h2>
        <p style="margin-top:8px">${DEL_UZ.intro}</p>
        <ul class="del-list">${DEL_UZ.gone.map(t => `<li>${esc(t)}</li>`).join('')}</ul>
        <p class="muted" style="font-size:13.5px"><b>${DEL_UZ.keptTitle}</b> ${DEL_UZ.kept}</p>
        <form id="del-form" style="margin-top:16px">
          <label for="del-email">${DEL_UZ.confirm} <b>${esc(email)}</b></label>
          <input id="del-email" type="email" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="${esc(email)}" style="margin-top:6px">
          ${del.error ? `<p class="error" role="alert" style="margin-top:8px">${esc(del.error)}</p>` : ''}
          <button class="btn btn-block del-btn" type="submit" ${del.busy ? 'disabled' : ''}>${del.busy ? DEL_UZ.working : DEL_UZ.button}</button>
        </form>
        <button class="btn btn-ghost btn-block" style="margin-top:8px" data-go="profile">${DEL_UZ.cancel}</button>
      </section>`;
  }

  async function submitDeleteAccount(event) {
    event.preventDefault();
    const typed = (document.getElementById('del-email')?.value || '').trim().toLowerCase();
    if (typed !== String(state.user?.email || '').toLowerCase()) {
      del.error = 'Email mos kelmadi — hisobingiz emailini aynan yozing.';
      return render();
    }
    del.busy = true; del.error = ''; render();
    try {
      await api('/account/delete', { method: 'POST', body: { email: typed } });
      del.busy = false;
      signOut();
      setState({ notice: DEL_UZ.done });
    } catch (error) {
      del.busy = false; del.error = error.message; render();
    }
  }

  // ------------------------------------------------------------ sponsors
  //
  // One sponsor banner at most per screen, only on the tab screens, always
  // after the main content — never in a test, the writing exam, a call or a
  // result. A slot with no live banner takes no space at all.

  const ads = { visit: 0, lastScreen: '', cache: {} };

  function adSlot(place) {
    if (pr.state?.active) return '';      // Premium: no sponsor banners (2026-11-03)
    const hit = ads.cache[place];
    const banner = hit && hit.visit === ads.visit ? hit.banner : null;
    return `<aside class="ad" id="ad-${place}" data-ad-place="${place}" ${banner ? '' : 'hidden'}>${banner ? adInner(banner) : ''}</aside>`;
  }

  const adInner = b => `<span class="ad-label">Homiy</span>
    <a class="ad-link" href="${esc(b.go)}" target="_blank" rel="sponsored noopener noreferrer">
      <img src="${esc(b.image)}" alt="${esc(b.name)}" loading="lazy" decoding="async">
    </a>`;

  /** Fill the slots on this screen — once per visit, so re-renders do not count extra views. */
  function fillAds() {
    root.querySelectorAll('[data-ad-place]').forEach(el => {
      const place = el.dataset.adPlace;
      const hit = ads.cache[place];
      if (hit && hit.visit === ads.visit) return;
      ads.cache[place] = { visit: ads.visit, banner: null };
      const visit = ads.visit;
      fetch(`${API}/sponsors/slot/${place}`)
        .then(r => (r.ok ? r.json() : null))
        .then(payload => {
          const banner = payload?.data;
          if (!banner || !/^\/api\/sponsors\/[a-f0-9]{24}\//.test(banner.image) || ads.visit !== visit) return;
          ads.cache[place] = { visit, banner };
          const slot = document.getElementById(`ad-${place}`);
          if (slot) { slot.innerHTML = adInner(banner); slot.hidden = false; }
        })
        .catch(() => {});
    });
  }

  // --------------------------------------------------------- mocks listing

  const MOCK_SORTS = {
    recommended: 'Recommended',
    newest: 'Newest',
    oldest: 'Oldest',
    unattempted: 'Not attempted',
    best: 'Highest score'
  };

  function mockStatus(exam, attempts) {
    const a = attempts[exam.id];
    if (a?.best !== null && a?.best !== undefined) return 'completed';
    if (a?.inProgress) return 'in_progress';
    return 'not_started';
  }

  const TESTS_UZ = {
    full: "To'liq mock",
    fullBody: min => `4 qism · 1.1, 1.2, 2, 3 · taxminan ${min} daqiqa. Natija 75 ballik shkalada.`,
    start: 'Boshlash · 1 mock',
    retake: 'Qayta topshirish · 1 mock',
    have: c => `Sizda ${c} speaking mock bor`,
    parts: "Qismlar bo'yicha mashq",
    partNames: {
      '1.1': ['Part 1.1', 'Shaxsiy savollar'],
      '1.2': ['Part 1.2', 'Rasmlarni solishtirish'],
      '2': ['Part 2', 'Bir mavzuda gapirish'],
      '3': ['Part 3', 'Munozara: tarafdor va qarshi']
    },
    quarter: '¼ mock',
    chooseMock: 'Qaysi mockdan mashq qilmoqchisiz?',
    one: '1 mock',
    all: 'Barcha mocklar',
    done: score => `Eng yaxshi: ${score} ball`,
    inProgress: 'Davom etmoqda',
    notStarted: 'Hali topshirilmagan',
    result: 'Natija',
    none: "Hozircha mock yo'q — ustoz qo'shishi bilan shu yerda paydo bo'ladi."
  };

  /** A tappable row: badge, two lines of text, something on the right. */
  const listRow = ({ attrs, badge, badgeTone = '', title, sub, end = '', extra = '' }) =>
    `<div class="list-row">
      <button class="list-main" ${attrs}>
        <span class="list-badge ${badgeTone}">${badge}</span>
        <span class="list-text"><strong>${title}</strong>${sub ? `<span>${sub}</span>` : ''}</span>
        ${end ? `<span class="list-end">${end}</span>` : ''}
        ${icon('chevron')}
      </button>${extra}
    </div>`;

  // ------------------------------------------------------- part practice
  //
  // One part of a speaking mock on its own (Jamshid, 2026-10-27): choose the
  // part, then the mock to take it from. Each row says what has been done with
  // that part of that mock already, so the student never has to guess.

  const SPEAKING_PART_KEYS = ['1.1', '1.2', '2', '3'];

  const PARTS_UZ = {
    title: "Qismlar bo'yicha mashq",
    entry: "Bitta qismni tanlang va istalgan mockdan mashq qiling. Har bir qism — ¼ mock.",
    intro: "Avval qismni, keyin mockni tanlang. Har bir qism — ¼ mock.",
    back: 'Testlar',
    step1: 'Qaysi qism?',
    step2: 'Qaysi mockdan?',
    start: 'Boshlash',
    again: 'Qayta',
    resume: 'Davom ettirish',
    notYet: 'Hali bajarilmagan',
    done: level => `Bajarilgan${level ? ` · ${level}` : ''}`,
    open: n => `Tugallanmagan${n ? ` · ${n} ta javob` : ''}`,
    have: c => `Sizda ${c} speaking mock bor`,
    unfinished: "Tugallanmagan mashq",
    drop: "O'chirish",
    none: "Hozircha mock yo'q — ustoz qo'shishi bilan shu yerda paydo bo'ladi."
  };

  const attemptLabel = (mode, part) => (mode === 'practice' && part ? `Part ${part}` : "to'liq mock");

  function openParts(part = null) {
    const keep = SPEAKING_PART_KEYS.includes(part) ? part : (SPEAKING_PART_KEYS.includes(state.partsPart) ? state.partsPart : '1.1');
    go('parts', { partsPart: keep });
    // What has been done changes as parts are taken, so read it fresh.
    Promise.all([
      state.exams?.length ? null : api('/exam').then(exams => { state.exams = exams; }),
      api('/exam/results').then(history => { state.history = history; })
    ]).then(() => { if (state.screen === 'parts') render(); }).catch(() => {});
  }

  /** This part of this mock: done (with the latest level), open, or not yet. */
  function partStatus(examId, part) {
    let latest = null, open = null;
    for (const h of state.history || []) {
      if (h.examId !== examId || h.mode !== 'practice' || h.part !== part) continue;
      if (h.status === 'in_progress') { open = open || h; continue; }
      if (h.status === 'completed' && !latest) latest = h;   // newest first
    }
    return { latest, open };
  }

  function partsScreen() {
    const part = state.partsPart || '1.1';
    const byNumber = (a, b) => a.title.localeCompare(b.title, undefined, { numeric: true, sensitivity: 'base' });
    const list = (state.exams || [])
      .filter(e => (e.module || 'speaking') === 'speaking' && (!(e.parts || []).length || e.parts.includes(part)))
      .sort(byNumber);
    const acc = state.access || {};

    // Practice already started on another part or mock, with answers in it.
    const unfinished = (state.history || []).filter(h => h.status === 'in_progress' && h.mode === 'practice' && h.answers > 0);
    const banner = unfinished.map(h => `<div class="card pp-open">
        <div class="pp-open-text">
          <span class="pp-open-kicker">${PARTS_UZ.unfinished}</span>
          <strong>${esc(h.examTitle)} · Part ${esc(h.part || '')}</strong>
          <span class="muted">${esc(PARTS_UZ.open(h.answers))}</span>
        </div>
        <div class="pp-open-actions">
          <button class="btn btn-sm" data-start="${esc(h.examId)}" data-mode="practice" data-part="${esc(h.part || '')}">${PARTS_UZ.resume}</button>
          <button class="btn btn-ghost btn-sm" data-pp-drop="${esc(h.id)}">${PARTS_UZ.drop}</button>
        </div>
      </div>`).join('');

    const partButtons = SPEAKING_PART_KEYS.map(p => {
      const [name, desc] = TESTS_UZ.partNames[p];
      const on = p === part;
      return `<button class="pp-part ${on ? 'is-current' : ''}" data-pp-part="${p}" role="radio" aria-checked="${on}">
        <span class="pp-part-num">${p}</span>
        <span class="pp-part-text"><strong>${esc(name)}</strong><span>${esc(desc)}</span></span>
      </button>`;
    }).join('');

    const rows = list.map((e, i) => {
      const { latest, open } = partStatus(e.id, part);
      const num = (e.title.match(/\d+/) || [String(i + 1)])[0];
      const sub = open ? PARTS_UZ.open(open.answers) : latest ? PARTS_UZ.done(latest.overallLevel) : PARTS_UZ.notYet;
      const action = open ? PARTS_UZ.resume : latest ? PARTS_UZ.again : PARTS_UZ.start;
      return `<div class="list-row">
        <button class="list-main pp-row" data-start="${esc(e.id)}" data-mode="practice" data-part="${esc(part)}">
          <span class="list-badge ${latest ? 'is-done' : ''}">M${esc(num)}</span>
          <span class="list-text"><strong>${esc(e.title)}</strong><span>Part ${esc(part)} · ${esc(sub)}</span></span>
          <span class="pp-go ${open ? 'is-open' : ''}">${action}</span>
        </button>
        ${latest ? `<button class="list-side" data-result="${esc(latest.id)}">${TESTS_UZ.result}</button>` : ''}
      </div>`;
    }).join('');

    return `
      <button class="crumb" data-tests="speaking">${icon('left')} ${PARTS_UZ.back}</button>
      <div class="page-head"><h1>${PARTS_UZ.title}</h1><p class="muted">${PARTS_UZ.intro}</p></div>
      ${banner}
      <section class="card pp-step">
        <h2><span class="pp-step-num">1</span>${PARTS_UZ.step1}</h2>
        <div class="pp-parts" role="radiogroup" aria-label="${PARTS_UZ.step1}">${partButtons}</div>
      </section>
      <section class="card list-card pp-step">
        <h2><span class="pp-step-num">2</span>${PARTS_UZ.step2} <span class="pp-step-tag">Part ${esc(part)}</span></h2>
        ${typeof acc.remaining === 'number' ? `<p class="muted pp-have">${esc(PARTS_UZ.have(acc.credits ?? acc.remaining))} · ${TESTS_UZ.quarter}</p>` : ''}
        ${rows || `<p class="muted" style="padding:16px">${PARTS_UZ.none}</p>`}
      </section>
      ${adSlot('tests')}`;
  }

  /** Delete an unfinished practice from the parts screen, staying on it. */
  async function dropPractice(resultId) {
    setState({ error: '', notice: '' });
    try {
      await api(`/exam/results/${resultId}`, { method: 'DELETE' });
      state.history = (state.history || []).filter(h => h.id !== resultId);
      render();
    } catch (error) {
      setState({ error: error.message });
    }
  }

  /** Another attempt is open: say which, and offer the way out. */
  function openAttemptDialog(open) {
    const have = `${esc(open.examTitle || 'Mock')} · ${esc(attemptLabel(open.mode, open.part))}`;
    const want = open.want ? attemptLabel(open.want.mode, open.want.part) : '';
    const same = open.want && open.want.examId === open.examId && open.want.mode === open.mode && (open.want.part || null) === (open.part || null);
    return `<div class="oa-overlay" role="dialog" aria-modal="true" aria-labelledby="oa-title">
      <div class="card oa-card">
        <h2 id="oa-title">Sizda tugallanmagan test bor</h2>
        <p><strong>${have}</strong> hali tugallanmagan${open.answers ? ` — ${esc(String(open.answers))} ta javob yozib olingan` : ''}.</p>
        <p class="muted">Bir vaqtda faqat bitta test ochiq bo'lishi mumkin. Uni davom ettiring yoki o'chirib, yangisini boshlang.</p>
        <div class="oa-actions">
          ${open.examId ? `<button class="btn btn-block" data-open-attempt="resume">Davom ettirish — ${esc(attemptLabel(open.mode, open.part))}</button>` : ''}
          ${open.want && !same
            ? `<button class="btn btn-ghost btn-block" data-open-attempt="replace">O'chirib, yangisini boshlash — ${esc(want)}</button>`
            : `<button class="btn btn-ghost btn-block" data-open-attempt="delete">O'chirish</button>`}
          <button class="btn btn-ghost btn-block oa-close" data-open-attempt="close">Yopish</button>
        </div>
      </div>
    </div>`;
  }

  /** Delete the attempt in the way, then start the one the student chose. */
  async function replaceAttempt(open) {
    setState({ loading: true, error: '' });
    try {
      await api(`/exam/results/${open.resultId}`, { method: 'DELETE' });
      state.history = (state.history || []).filter(h => h.id !== open.resultId);
    } catch (error) {
      return setState({ loading: false, error: error.message });
    }
    return startExam(open.want.examId, open.want.mode, open.want.part);
  }

  function mocksScreen() {
    const attempts = attemptsByExam();
    const byNumber = (a, b) => a.title.localeCompare(b.title, undefined, { numeric: true, sensitivity: 'base' });
    const list = (state.exams || []).filter(e => (e.module || 'speaking') === 'speaking').sort(byNumber);
    // The next one to take: the first not started, else in progress, else the first.
    const rank = e => ({ not_started: 0, in_progress: 1, completed: 2 }[mockStatus(e, attempts)]);
    const next = [...list].sort((a, b) => rank(a) - rank(b) || byNumber(a, b))[0];
    const acc = state.access || {};

    if (!next) {
      return `${testsHeader('speaking')}<div class="card empty-state"><div class="icon-tile">${icon('tests')}</div><p>${TESTS_UZ.none}</p></div>`;
    }

    const nextDone = mockStatus(next, attempts) === 'completed';
    const minutes = Math.round((next.duration || 0) / 60) || 15;
    const featured = `<section class="card tests-featured">
      <span class="tests-kicker">${TESTS_UZ.full}</span>
      <h2>${esc(next.title)}</h2>
      <p>${esc(TESTS_UZ.fullBody(minutes))}</p>
      <button class="btn btn-lg btn-block" data-start="${esc(next.id)}" data-mode="mock">${nextDone ? TESTS_UZ.retake : TESTS_UZ.start}</button>
      ${typeof acc.remaining === 'number' ? `<span class="tests-have">${esc(TESTS_UZ.have(acc.credits ?? acc.remaining))}</span>` : ''}
    </section>`;

    // Part practice has its own screen: choose the part, then the mock.
    const partList = `<section class="card pp-entry">
      <div class="pp-entry-head">
        <h2>${PARTS_UZ.title}</h2>
        <p class="muted">${PARTS_UZ.entry}</p>
      </div>
      <div class="pp-chips">
        ${SPEAKING_PART_KEYS.map(p => `<button class="pp-chip" data-parts="${p}">
          <strong>Part ${p}</strong><span>${esc(TESTS_UZ.partNames[p][1])}</span>
        </button>`).join('')}
      </div>
    </section>`;

    const mockRows = list.map((e, i) => {
      const status = mockStatus(e, attempts);
      const a = attempts[e.id];
      const num = (e.title.match(/\d+/) || [String(i + 1)])[0];
      const sub = status === 'completed' ? TESTS_UZ.done(a.best) : status === 'in_progress' ? TESTS_UZ.inProgress : TESTS_UZ.notStarted;
      return listRow({
        attrs: `data-start="${esc(e.id)}" data-mode="mock"`,
        badge: `M${esc(num)}`,
        badgeTone: status === 'completed' ? 'is-done' : '',
        // A finished mock has its Natija button on the right instead of the price.
        title: esc(e.title), sub: esc(sub), end: status === 'completed' ? '' : TESTS_UZ.one,
        extra: status === 'completed' ? `<button class="list-side" data-result="${esc(a.bestId)}">${TESTS_UZ.result}</button>` : ''
      });
    }).join('');

    return `
      ${testsHeader('speaking')}
      ${featured}
      ${partList}
      <section class="card list-card"><h2>${TESTS_UZ.all}</h2>${mockRows}</section>
      ${adSlot('tests')}`;
  }

  // ------------------------------------------------------- results archive

  function resultsScreen() {
    const selected = state.selected || {};
    const selectedIds = (state.history || []).filter(h => selected[h.id]).map(h => h.id);
    const allSelected = state.history.length > 0 && selectedIds.length === state.history.length;
    const max = state.stats?.maxScore || MAX_SCORE;

    const selectionBar = selectedIds.length
      ? `<div class="select-bar">
           <strong>${selectedIds.length} selected</strong>
           <button class="btn btn-ghost btn-sm" data-select-all="${allSelected ? 'none' : 'all'}">
             ${allSelected ? 'Clear selection' : `Select all ${state.history.length}`}
           </button>
           <span class="spacer"></span>
           ${state.confirmBulk
             ? `<span class="confirm-delete">
                  <span class="muted">Delete ${selectedIds.length} attempt${selectedIds.length === 1 ? '' : 's'} and their recordings?</span>
                  <button class="btn btn-danger btn-sm" data-bulk-confirm="1">Yes, delete ${selectedIds.length}</button>
                  <button class="btn btn-ghost btn-sm" data-bulk-cancel="1">Keep</button>
                </span>`
             : `<button class="btn btn-danger btn-sm" data-bulk-delete="1">Delete selected</button>`}
         </div>`
      : '';

    if (!state.history.length) {
      return `
        <button class="crumb" data-go="profile">${icon('left')} Profil</button>
        <h1 style="font-size:26px;margin:10px 0 18px">Natijalarim</h1>
        <div class="card empty-state">
          <div class="icon-tile">${icon('chart')}</div>
          <h3>No results yet</h3>
          <p>Your completed mocks and their feedback will appear here.</p>
          <button class="btn" data-folder="speaking">Start a mock ${icon('right')}</button>
        </div>`;
    }

    return `
      <button class="crumb" data-go="profile">${icon('left')} Profil</button>
      <h1 style="font-size:26px;margin:10px 0 4px">Natijalarim</h1>
      <p class="muted" style="margin-bottom:18px">Every attempt, with its recordings and feedback.</p>
      ${selectionBar}
      <div class="stack">${state.history.map(item => `
        <div class="card row ${selected[item.id] ? 'row-selected' : ''}" style="justify-content:space-between">
          <div class="row">
            <input type="checkbox" class="pick" id="pick-${esc(item.id)}"
                   data-pick="${esc(item.id)}" ${selected[item.id] ? 'checked' : ''}
                   aria-label="Select this attempt" />
            <label for="pick-${esc(item.id)}">
              <strong>${esc(item.examTitle)}</strong>
              <div class="muted">${esc(item.status === 'completed' ? fmtDate(item.completedAt) : item.status.replace('_', ' '))}</div>
            </label>
          </div>
          <div class="row">
            ${item.status === 'completed'
              ? `${typeof item.overallScore === 'number' ? `<span class="attempt-score">${item.overallScore}/${max}</span>` : ''}
                 <span class="chip chip-speaking">${esc(item.overallLevel || '—')}</span>
                 <button class="btn btn-ghost btn-sm" data-result="${esc(item.id)}">View</button>`
              : `<span class="chip chip-progress">${esc(item.status.replace('_', ' '))}</span>`}
            ${state.confirmDelete === item.id
              ? `<span class="confirm-delete">
                   <span class="muted">Delete this attempt and its recordings?</span>
                   <button class="btn btn-danger btn-sm" data-delete-confirm="${esc(item.id)}">Yes, delete</button>
                   <button class="btn btn-ghost btn-sm" data-delete-cancel="1">Keep</button>
                 </span>`
              : `<button class="btn btn-ghost btn-sm btn-quiet" data-delete="${esc(item.id)}" title="Delete this attempt">Delete</button>`}
          </div>
        </div>`).join('')}</div>`;
  }

  // -------------------------------------------------- briefing and mic check

  /**
   * Live objects for the microphone check, kept out of `state` for the same
   * reason the recorder is: they must survive a re-render.
   */
  const mic = {
    stream: null,
    recorder: null,
    chunks: [],
    context: null,
    analyser: null,
    frame: null,
    blobUrl: null,
    peak: 0,
    stopAt: 0
  };

  const MIC_CHECK_SECONDS = 4;
  // Below this the microphone is delivering something, but nothing you could
  // call speech — a muted input, or a phone held too far away. Room tone alone
  // sits around 1-2%, so 5% is roughly "someone spoke".
  const MIC_QUIET_PEAK = 0.05;

  /** Let go of the microphone and stop drawing. Safe to call at any point. */
  function stopMicCheck({ keepPlayback = false } = {}) {
    if (mic.frame) cancelAnimationFrame(mic.frame);
    mic.frame = null;
    try { mic.recorder?.state === 'recording' && mic.recorder.stop(); } catch { /* already stopped */ }
    mic.stream?.getTracks().forEach(track => track.stop());
    mic.stream = null;
    try { mic.context?.close(); } catch { /* already closed */ }
    mic.context = null;
    mic.analyser = null;
    if (!keepPlayback && mic.blobUrl) {
      URL.revokeObjectURL(mic.blobUrl);
      mic.blobUrl = null;
    }
  }

  /**
   * Record a few seconds, play them back, and say whether they carried sound.
   *
   * This exists because of a real failure: students recorded whole mocks on
   * phones and were handed zeros, because nothing had ever proved the
   * microphone worked. Four seconds before the first question is the cheapest
   * possible moment to find out — and hearing themselves back is the only
   * check a student can actually trust.
   */
  async function runMicCheck() {
    stopMicCheck();
    mic.peak = 0;

    if (!navigator.mediaDevices?.getUserMedia) {
      return setState({
        micCheck: { phase: 'failed', message: BRIEF_UZ.errNoApi }
      });
    }

    setState({ micCheck: { phase: 'asking' } });

    try {
      mic.stream = await navigator.mediaDevices.getUserMedia({ audio: true });
    } catch (error) {
      const denied = /NotAllowed|Permission|Security/i.test(error.name || '');
      return setState({
        micCheck: {
          phase: 'failed',
          message: denied
            ? BRIEF_UZ.errDenied
            : BRIEF_UZ.errOpen(error.name || 'unknown error')
        }
      });
    }

    // Meter first: a student watching a bar move knows the microphone is live
    // before any of the machinery behind it has finished.
    try {
      const AudioContextClass = window.AudioContext || window.webkitAudioContext;
      mic.context = new AudioContextClass();
      mic.analyser = mic.context.createAnalyser();
      mic.analyser.fftSize = 1024;
      mic.context.createMediaStreamSource(mic.stream).connect(mic.analyser);
    } catch {
      // No meter on this browser. The playback is still the real test, so the
      // check goes ahead without it rather than failing.
      mic.analyser = null;
    }

    mic.chunks = [];
    try {
      mic.recorder = new MediaRecorder(mic.stream);
    } catch (error) {
      stopMicCheck();
      return setState({
        micCheck: { phase: 'failed', message: BRIEF_UZ.errRecorder(error.name || 'unknown error') }
      });
    }

    mic.recorder.ondataavailable = event => {
      if (event.data.size) mic.chunks.push(event.data);
    };

    mic.recorder.onstop = () => {
      const blob = new Blob(mic.chunks, { type: mic.recorder.mimeType || 'audio/webm' });
      const heard = mic.peak >= MIC_QUIET_PEAK;
      if (mic.blobUrl) URL.revokeObjectURL(mic.blobUrl);
      mic.blobUrl = blob.size ? URL.createObjectURL(blob) : null;

      stopMicCheck({ keepPlayback: true });

      setState({
        micCheck: {
          phase: heard && mic.blobUrl ? 'passed' : 'quiet',
          peak: Math.round(mic.peak * 100),
          playback: mic.blobUrl,
          message: mic.blobUrl ? '' : BRIEF_UZ.errEmpty
        }
      });
    };

    mic.stopAt = Date.now() + MIC_CHECK_SECONDS * 1000;
    mic.recorder.start();
    setState({ micCheck: { phase: 'listening', peak: 0 } });
    meterTick();
  }

  /**
   * Drive the level meter and the countdown straight through the DOM.
   *
   * Sixty re-renders a second would rebuild the page under the student's
   * fingers, so this writes to the two elements it owns and nothing else.
   */
  function meterTick() {
    const bar = document.getElementById('mic-level');
    const countdown = document.getElementById('mic-countdown');
    if (!bar) return;

    let level = 0;
    if (mic.analyser) {
      const samples = new Uint8Array(mic.analyser.fftSize);
      mic.analyser.getByteTimeDomainData(samples);
      let furthest = 0;
      for (const sample of samples) furthest = Math.max(furthest, Math.abs(sample - 128));
      level = furthest / 128;
      mic.peak = Math.max(mic.peak, level);
    }

    // A little headroom so normal speech fills most of the bar rather than
    // pinning it — the point is to show movement, not to be a meter.
    bar.style.width = `${Math.min(100, level * 180)}%`;
    bar.classList.toggle('is-live', level >= MIC_QUIET_PEAK);

    const left = Math.max(0, Math.ceil((mic.stopAt - Date.now()) / 1000));
    if (countdown) countdown.textContent = String(left);

    if (Date.now() >= mic.stopAt) {
      try { mic.recorder?.state === 'recording' && mic.recorder.stop(); } catch { /* already stopped */ }
      return;
    }
    mic.frame = requestAnimationFrame(meterTick);
  }

  function micCheckCard() {
    const check = state.micCheck || { phase: 'idle' };
    const canTranscribe = state.serverTranscription || Boolean(SpeechRecognition);

    const body = {
      idle: `<p class="muted">${BRIEF_UZ.micIdle(MIC_CHECK_SECONDS)}</p>
             <button class="btn" data-action="mic-check">${icon('mic')} ${BRIEF_UZ.micTest}</button>`,

      asking: `<p class="muted">${BRIEF_UZ.micAsking}</p>
               <span class="spinner"></span>`,

      listening: `<div class="mic-live">
                    <div class="mic-meter"><div class="mic-level" id="mic-level"></div></div>
                    <span class="mic-countdown"><span id="mic-countdown">${MIC_CHECK_SECONDS}</span>s</span>
                  </div>
                  <p class="muted">${BRIEF_UZ.micSay}</p>`,

      passed: `<div class="mic-verdict ok">${icon('check')} <strong>${BRIEF_UZ.micPassed}</strong></div>
               <p class="muted">${BRIEF_UZ.micPlayback}</p>
               <audio controls src="${esc(check.playback || '')}"></audio>
               <button class="btn btn-ghost btn-sm" data-action="mic-check">${BRIEF_UZ.micRetest}</button>`,

      quiet: `<div class="mic-verdict warn"><strong>${BRIEF_UZ.micQuiet}</strong></div>
              <p class="muted">${BRIEF_UZ.micQuietHow(check.peak ?? 0)}</p>
              ${check.playback ? `<audio controls src="${esc(check.playback)}"></audio>` : ''}
              <button class="btn" data-action="mic-check">${BRIEF_UZ.micRetest}</button>`,

      failed: `<div class="mic-verdict bad"><strong>${BRIEF_UZ.micFailed}</strong></div>
               <p class="muted">${esc(check.message || '')}</p>
               <button class="btn" data-action="mic-check">${BRIEF_UZ.micTryAgain}</button>`
    }[check.phase] || '';

    return `<div class="card mic-card">
      <div class="section-head"><h2>${icon('mic')} ${BRIEF_UZ.micHeading}</h2>
        <p>${BRIEF_UZ.micNote}</p></div>
      ${body}
      ${canTranscribe ? '' : transcriptionWarning()}
    </div>`;
  }

  /**
   * What the student sees between choosing a mock and starting it.
   *
   * A mock runs to the end once begun, so everything that could go wrong has to
   * be settled before that: what is coming, how long each part gives them, and
   * whether the microphone actually works.
   */
  function briefingScreen() {
    const exam = state.exam;
    if (!exam || !state.questions) return `<div class="center-note"><span class="spinner"></span></div>`;

    const isMock = state.mode === 'mock';
    const check = state.micCheck || { phase: 'idle' };
    const ready = check.phase === 'passed';

    // Group the questions by part so the student sees the shape of the test
    // rather than a list of eight items.
    const parts = [];
    for (const q of state.questions) {
      const last = parts[parts.length - 1];
      if (last && last.part === q.part) {
        last.count += 1;
        last.seconds += (q.prepTime || 0) + (q.answerTime || 0);
      } else {
        parts.push({
          part: q.part,
          count: 1,
          seconds: (q.prepTime || 0) + (q.answerTime || 0)
        });
      }
    }
    const totalSeconds = parts.reduce((sum, p) => sum + p.seconds, 0);

    return `
      <button class="crumb" data-action="leave-briefing">${icon('left')} ${BRIEF_UZ.back}</button>

      <div class="card" style="margin-top:12px">
        <div class="row" style="justify-content:space-between;gap:10px">
          <h1 style="font-size:24px">${esc(exam.title)}</h1>
          <span class="chip ${isMock ? 'chip-speaking' : 'chip-new'}">${
            isMock ? BRIEF_UZ.fullMock : `${BRIEF_UZ.practice} · Part ${esc(state.part || '')}`
          }</span>
        </div>
        <p class="muted" style="margin-top:6px">${
          BRIEF_UZ.summary(state.questions.length, Math.ceil(totalSeconds / 60))
        }</p>
      </div>

      <div class="card">
        <div class="section-head"><h2>${BRIEF_UZ.whatHeading}</h2></div>
        <div class="brief-parts">
          ${parts.map(p => `
            <div class="brief-part">
              <div class="icon-tile">${icon(PART_ICON[p.part] || 'mic')}</div>
              <div class="grow">
                <strong>Part ${esc(p.part)}</strong>
                <p class="muted">${esc(BRIEF_UZ.partBlurb[p.part] || `${p.count} ta savol.`)}</p>
              </div>
              <span class="brief-time">${icon('clock')} ${BRIEF_UZ.minutes(Math.ceil(p.seconds / 60))}</span>
            </div>`).join('')}
        </div>
      </div>

      <div class="card">
        <div class="section-head"><h2>${BRIEF_UZ.howHeading}</h2></div>
        <ol class="brief-steps">
          ${BRIEF_UZ.steps.map(step => `<li>${step}</li>`).join('')}
          <li>${isMock ? BRIEF_UZ.stepMock : BRIEF_UZ.stepPractice}</li>
          <li>${BRIEF_UZ.stepStay}</li>
        </ol>
        <p class="muted" style="margin-top:12px">${BRIEF_UZ.quiet}</p>
      </div>

      ${micCheckCard()}

      <div class="brief-start">
        <button class="btn btn-lg" data-action="start-questions" ${ready ? '' : 'disabled'}>
          ${isMock ? BRIEF_UZ.startMock : BRIEF_UZ.startPractice} ${icon('right')}
        </button>
        ${ready
          ? `<p class="muted">${isMock ? BRIEF_UZ.startNote : ''}</p>`
          : `<p class="muted">${BRIEF_UZ.startBlocked}
               <button class="link-inline" data-action="start-questions-anyway">${BRIEF_UZ.startAnyway}</button></p>`}
      </div>`;
  }

  function examScreen() {
    const exam = state.exam;
    if (!exam) return `<div class="center-note">Loading…</div>`;

    // The writing module still uses the legacy flat task list.
    if (!state.questions) return legacyExamScreen();

    const q = currentQuestion();
    if (!q) return `<div class="center-note">Loading…</div>`;

    const total = state.questions.length;
    const answeredCount = Object.keys(state.answered).length;
    const isMock = state.mode === 'mock';

    const stimulus = `
      ${q.images?.length ? `<div class="stimulus-images">
        ${q.images.map((url, i) => `<figure><img data-authsrc="${esc(url)}" alt="${q.images.length > 1 ? `Picture ${i + 1}` : 'Pictures for this question'}" loading="eager" />${
          // Only number them when they arrive as separate files. A single file
          // that already holds both pictures must not be labelled "Picture 1".
          q.images.length > 1 ? `<figcaption>Picture ${i + 1}</figcaption>` : ''
        }</figure>`).join('')}
      </div>` : ''}
      ${q.topic ? `<div class="stimulus-topic">${esc(q.topic)}</div>` : ''}
      ${(q.pros?.length || q.cons?.length) ? `<div class="proscons">
        <div class="pros"><h4>Advantages</h4><ul>${q.pros.map(x => `<li>${esc(x)}</li>`).join('')}</ul></div>
        <div class="cons"><h4>Disadvantages</h4><ul>${q.cons.map(x => `<li>${esc(x)}</li>`).join('')}</ul></div>
      </div>` : ''}`;

    const phaseBlock = (() => {
      switch (run.phase) {
        case 'prep':
          return `<div class="phase phase-prep">
            <div class="phase-label">Think about your answer</div>
            <div class="phase-timer" id="phase-timer">${fmtTime(run.remaining)}</div>
            <div class="phase-track"><div class="phase-fill" id="phase-bar" style="width:100%"></div></div>
            <p class="muted">Recording starts automatically.</p>
          </div>`;

        case 'answer':
          return `<div class="phase phase-answer">
            <div class="phase-label"><span class="rec-live"></span> Speak now</div>
            <div class="phase-timer" id="phase-timer">${fmtTime(run.remaining)}</div>
            <div class="phase-track"><div class="phase-fill recording" id="phase-bar" style="width:100%"></div></div>
            <div id="transcript" class="transcript" style="margin-top:14px">${esc((rec.transcript + rec.interim).trim() || 'Listening…')}</div>
          </div>`;

        case 'saving':
          return `<div class="phase"><span class="spinner"></span><p class="muted" style="margin-top:10px">Saving your answer…</p></div>`;

        case 'blocked':
          return `<div class="alert alert-error">The microphone is blocked. Allow access in your browser, then reload and start again.</div>`;

        case 'finished':
          return `<div class="phase">
            <div class="phase-label">All questions answered</div>
            ${isMock
              ? '<p class="muted">Submitting for assessment…</p><span class="spinner"></span>'
              : '<button class="btn" data-action="finish">Submit for assessment</button>'}
          </div>`;

        default: // 'ready'
          return `<div class="phase">
            ${state.qIndex === 0 && !SpeechRecognition && !state.serverTranscription
              // Warn at the START, not after eight answers. A mock runs straight
              // through once begun, so a student in a browser that cannot make
              // words would otherwise record the whole test before finding out.
              ? `<div class="alert alert-error" style="text-align:left;margin-bottom:14px">
                   <strong>Stop — this browser cannot turn speech into text</strong>
                   <p style="margin-top:6px">Your recordings would be saved but could not be marked.
                   This happens in the browser built into messaging apps like Telegram.
                   Open <code>${esc(location.host)}</code> directly in Chrome, then start the test.</p>
                 </div>`
              : ''}
            <p class="muted">${q.prepTime}s to think, then ${q.answerTime}s to answer.</p>
            <button class="btn" data-action="begin">
              ${state.qIndex === 0 ? (isMock ? 'Begin mock exam' : 'Start') : 'Next question'}
            </button>
            ${isMock && state.qIndex === 0
              ? '<p class="muted" style="margin-top:10px">Once it starts it runs to the end — you cannot pause or skip.</p>'
              : ''}
          </div>`;
      }
    })();

    return `
      <div class="card">
        <div class="row" style="justify-content:space-between;margin-bottom:12px">
          <div>
            <span class="badge">Part ${esc(q.part)}</span>
            ${isMock ? '<span class="badge badge-mock">Mock exam</span>' : '<span class="badge">Practice</span>'}
          </div>
          <span class="muted">Question ${state.qIndex + 1} of ${total} · ${answeredCount} answered</span>
        </div>
        <div class="progress-track"><div class="progress-fill" style="width:${(answeredCount / total) * 100}%"></div></div>

        ${q.isSectionStart && q.instructions ? `<p class="muted" style="margin-top:14px">${esc(q.instructions)}</p>` : ''}
        ${stimulus}

        <div class="question">${esc(q.text)}</div>

        ${phaseBlock}
      </div>

      ${!isMock && run.phase === 'ready' && state.qIndex < total - 1
        ? '<div class="row" style="justify-content:flex-end"><button class="btn btn-ghost btn-sm" data-action="skip-question">Skip this question</button></div>'
        : ''}`;
  }

  function legacyExamScreen() {
    const exam = state.exam;
    const task = currentTask();
    if (!exam || !task) return `<div class="center-note">Loading exam…</div>`;

    const total = exam.tasks.length;
    const answeredCount = Object.keys(state.answered).length;
    const done = state.answered[task.taskNumber];
    const isLast = state.taskIndex >= total - 1;
    const allAnswered = answeredCount >= total;
    const isWriting = exam.module === 'writing';

    const recorderBlock = done
      ? `<div class="alert alert-ok">Answer saved for task ${task.taskNumber}.</div>
         <div class="transcript" style="margin-top:12px">${esc(done.transcription || '(no transcript captured)')}</div>
         <div class="row" style="margin-top:16px;justify-content:space-between">
           <button class="btn btn-ghost btn-sm" data-action="redo">Record again</button>
           ${isLast
             ? (allAnswered ? `<button class="btn" data-action="finish">Submit exam for assessment</button>` : `<button class="btn btn-ghost" data-action="prev">Back</button>`)
             : `<button class="btn" data-action="next">Next task</button>`}
         </div>`
      : `<div class="recorder">
           <button id="rec-btn" class="rec-button ${rec.isRecording ? 'recording' : ''}" ${rec.uploading ? 'disabled' : ''}
                   aria-label="${rec.isRecording ? 'Stop recording' : 'Start recording'}">
             <span class="${rec.isRecording ? 'rec-square' : 'rec-dot'}"></span>
           </button>
           <div id="timer" class="timer">${fmtTime(rec.elapsed)}</div>
           <div class="muted">${rec.isRecording
             ? 'Recording — press again to stop'
             : rec.blob ? 'Review your answer, then save it' : `Suggested time: ${fmtTime(task.timeLimit || 120)}`}</div>
         </div>
         ${rec.blobUrl ? `<audio controls src="${rec.blobUrl}"></audio>` : ''}
         ${(rec.isRecording || rec.transcript || rec.interim)
            ? `<div style="margin-top:14px"><div class="section-title">Live transcript</div>
               <div id="transcript" class="transcript" style="margin-top:6px">${esc((rec.transcript + rec.interim).trim() || 'Listening…')}</div></div>`
            : SpeechRecognition ? '' : transcriptionWarning()}
         ${rec.blob && !rec.isRecording
            ? `<div class="row" style="margin-top:16px">
                 <button class="btn" data-action="save" ${rec.uploading ? 'disabled' : ''}>
                   ${rec.uploading ? 'Saving…' : 'Save answer'}
                 </button>
                 <button class="btn btn-ghost" data-action="discard" ${rec.uploading ? 'disabled' : ''}>Discard</button>
               </div>`
            : ''}`;

    return `
      <div class="card">
        <div class="row" style="justify-content:space-between;margin-bottom:12px">
          <div>
            <span class="badge">${esc(task.part ? `Part ${task.part}` : (isWriting ? 'Writing' : 'Speaking'))}</span>
            <span class="muted" style="margin-left:8px">${task.taskNumber} of ${total}</span>
          </div>
          <span class="muted">${answeredCount}/${total} answered</span>
        </div>
        <div class="progress-track"><div class="progress-fill" style="width:${(answeredCount / total) * 100}%"></div></div>

        ${task.instructions ? `<p class="muted" style="margin-top:10px">${esc(task.instructions)}</p>` : ''}
        <div class="question${isWriting ? ' question-pre' : ''}">${esc(task.question)}</div>
        ${task.followUpQuestions?.length
          ? `<div class="section-title">The examiner may also ask</div>
             <ul class="followups">${task.followUpQuestions.map(q => `<li>${esc(q)}</li>`).join('')}</ul>`
          : ''}

        ${isWriting ? writingBlock(task, done, isLast, allAnswered) : recorderBlock}
      </div>

      <div class="row" style="justify-content:space-between">
        <button class="btn btn-ghost btn-sm" data-action="prev" ${state.taskIndex === 0 ? 'disabled' : ''}>Previous</button>
        ${allAnswered && !done ? `<button class="btn btn-sm" data-action="finish">Submit exam</button>` : ''}
        <button class="btn btn-ghost btn-sm" data-action="next" ${isLast ? 'disabled' : ''}>Skip</button>
      </div>`;
  }

  /**
   * Warn about transcription BEFORE the student records.
   *
   * The old copy promised "your audio will be transcribed on the server"
   * unconditionally. When no server transcription is configured that promise is
   * false, and a student trusted it, recorded a whole test, and was handed
   * zeros. Say only what is actually true of this deployment.
   */
  function transcriptionWarning() {
    if (state.serverTranscription) {
      return `<p class="muted" style="margin-top:12px">${BRIEF_UZ.serverWillTranscribe}</p>`;
    }
    return `<div class="alert alert-warn" style="margin-top:12px">
      <strong>${BRIEF_UZ.noTranscriptionTitle}</strong>
      <p style="margin-top:6px">${BRIEF_UZ.noTranscriptionBody}</p>
    </div>`;
  }

  /**
   * What a student sees the moment they hand in.
   *
   * Deliberately a full screen rather than a browser dialog: this is the last
   * thing they read after twelve minutes of being timed, and it has one job —
   * tell them the work is safely in and where the result will appear. A native
   * alert() would be dismissed by reflex before any of that registered.
   *
   * "Recent attempts" stays in English because that is what the section is
   * called on the dashboard. Translating it here would send them looking for a
   * heading that does not exist.
   */
  function submittedScreen() {
    return `<div class="card submitted-card">
      <div class="submitted-mark">${icon('check')}</div>
      <h2>Imtihoningiz tekshirishga yuborildi</h2>
      <p>Natijangiz tayyor bo'lgach, boshqaruv panelidagi
         <strong>"Recent attempts"</strong> bo'limida ko'rinadi.</p>
      <p class="muted">Kutib turishingiz shart emas — telefoningizni yopsangiz ham
         tekshirish davom etadi.</p>
      <button class="btn btn-lg" data-action="done-submitting" ${state.loading ? 'disabled' : ''}>
        ${state.loading ? 'Yuborilmoqda…' : 'OK'}
      </button>
    </div>`;
  }


  /**
   * The official criteria, behind a "Batafsil" toggle.
   *
   * Collapsed by default because the score and the level are what a candidate
   * came for — this is the same order the certificate puts them in. Open, it is
   * the only place a student can see the exam's actual marking criteria applied
   * to their own words.
   *
   * Every sentence here is the agency's, sent by the server from the same file
   * the marker read. Nothing is paraphrased on the way to the screen: a student
   * comparing this against the official sheet has to find the same wording.
   */
  /**
   * A part answered about a different subject (2026-11-22): said plainly, so a
   * low band is understood rather than taken for a site mistake.
   */
  function offTopicCard(r) {
    const parts = (r.criteria || []).filter(c => c.offTopic);
    if (!parts.length) return '';
    return `<div class="card offtopic-card" role="note">
        <strong>⚠ ${parts.length === 1 ? `${esc(parts[0].name)}: boshqa mavzu haqida gapirdingiz` : 'Ba’zi qismlarda boshqa mavzu haqida gapirdingiz'}</strong>
        ${parts.map(c => `<p>${parts.length > 1 ? `<b>${esc(c.name)}:</b> ` : ''}${esc(c.offTopic)}</p>`).join('')}
        <p class="muted">Imtihonda savoldan boshqa mavzuda gapirish shu qism bahosini keskin pasaytiradi. Savolni (yoki bahs mavzusini) diqqat bilan o‘qing va aynan unga javob bering.</p>
      </div>`;
  }

  function criteriaCard() {
    const criteria = state.result?.criteria || [];
    // Attempts marked before part bands existed have none. Showing an empty
    // panel would promise detail that is not there.
    if (!criteria.length) return '';

    if (!state.criteriaOpen) {
      return `<div class="card">
        <button class="btn btn-ghost btn-block" data-action="criteria-open">
          ${CRITERIA_UZ.open}
        </button>
      </div>`;
    }

    // Fluency and pronunciation are measured once, for the whole attempt, and
    // every part's own descriptor names both — they are no longer a criterion
    // of their own. So the measurements are shown once, above the four parts,
    // rather than nested inside one part that no longer represents them.
    const measuredBlock = `
      ${state.result?.fluency
        ? `<div class="muted" style="font-size:13px;margin-top:4px">${esc(FLUENCY_UZ.summary(state.result.fluency))}</div>`
        : ''}
      ${state.result?.pronunciation?.assessed
        ? `<div class="muted" style="font-size:13px;margin-top:4px">
             ${CRITERIA_UZ.measured}:
             ${['accuracy', 'fluency', 'prosody']
               .filter(k => Number.isFinite(Number(state.result.pronunciation[k])))
               .map(k => `${CRITERIA_UZ.azure[k]} ${Math.round(state.result.pronunciation[k])}`)
               .join(' · ')} / 100
           </div>`
        : ''}`;

    const rows = criteria.map(c => `
      <div style="padding:16px 0;border-bottom:1px solid var(--line)">
        <div class="row" style="justify-content:space-between;align-items:baseline;gap:12px">
          <strong>${esc(c.name)}</strong>
          <span><strong style="font-size:20px">${c.band}</strong><span class="muted"> / ${c.max}</span></span>
        </div>
        <div class="muted" style="font-size:13px;margin-top:2px">${esc(c.label)}</div>
        ${c.descriptor?.length
          ? `<ul class="pill-list" style="margin-top:10px">${c.descriptor.map(d => `<li>${esc(d)}</li>`).join('')}</ul>`
          : ''}
        ${c.next
          // The actionable half. A band number says where a student is; this
          // says what the next one asks of them, in the words the examiner
          // will be reading when they sit the real exam.
          ? `<div style="margin-top:12px;padding:12px 14px;border-radius:10px;background:var(--ground)">
               <div class="section-title">${esc(CRITERIA_UZ.next(c.next.band))} — ${esc(c.next.label)}</div>
               <ul class="pill-list" style="margin-top:6px">${c.next.descriptor.map(d => `<li>${esc(d)}</li>`).join('')}</ul>
             </div>`
          : `<p class="muted" style="margin-top:12px">${esc(CRITERIA_UZ.top)}</p>`}
      </div>`).join('');

    return `<div class="card">
      <div class="row" style="justify-content:space-between">
        <h2 style="font-size:18px">${CRITERIA_UZ.heading}</h2>
        <button class="btn btn-ghost btn-sm" data-action="criteria-close">${CRITERIA_UZ.close}</button>
      </div>
      <p class="muted" style="margin-top:6px">${CRITERIA_UZ.intro}</p>
      ${measuredBlock}
      <div style="margin-top:8px">${rows}</div>
      ${correctionForm(criteria)}
    </div>`;
  }

  /**
   * The teacher's correction, on the result itself.
   *
   * Only an admin sees it, and it sits here rather than in the admin panel on
   * purpose: the moment a teacher disagrees with a mark is the moment they are
   * looking at it. A correction that requires navigating somewhere else is a
   * correction that does not get made.
   *
   * It does not change the student's score. It teaches the marker, and the
   * next attempt marked anywhere on the site is marked against it.
   */
  function correctionForm(criteria) {
    if (state.user?.role !== 'admin') return '';

    const saved = state.result?.teacherBands;

    const fields = criteria.map(c => `
      <label style="display:flex;flex-direction:column;gap:4px">
        <span class="muted" style="font-size:12px">${esc(c.name)}</span>
        <input type="number" min="0" max="${c.max}" style="width:68px"
               data-band="${esc(c.key)}"
               value="${saved?.[c.key] ?? Math.round(c.band)}" />
      </label>`).join('');

    return `<div style="margin-top:20px;padding-top:16px;border-top:1px solid var(--line)">
      <strong style="font-size:14px">${CORRECT_UZ.remarkHeading}</strong>
      <p class="muted" style="margin-top:4px;font-size:13px">${CORRECT_UZ.remarkIntro}</p>
      <button class="btn btn-ghost btn-sm" style="margin-top:10px" data-action="remark-attempt" ${state.loading ? 'disabled' : ''}>
        ${state.loading ? CORRECT_UZ.remarking : CORRECT_UZ.remark}
      </button>

      <strong style="font-size:14px;display:block;margin-top:24px">${CORRECT_UZ.heading}</strong>
      <p class="muted" style="margin-top:4px;font-size:13px">${CORRECT_UZ.intro}</p>

      <div class="row" style="gap:12px;flex-wrap:wrap;margin-top:12px;align-items:flex-end">
        ${fields}
      </div>

      <div class="row" style="gap:12px;margin-top:12px;flex-wrap:wrap;align-items:flex-end">
        <label style="display:flex;flex-direction:column;gap:4px;flex:1;min-width:220px">
          <span class="muted" style="font-size:12px">${CORRECT_UZ.note}</span>
          <input type="text" id="band-note" value="${esc(saved?.note || '')}" />
        </label>
        <label style="display:flex;align-items:center;gap:6px">
          <input type="checkbox" id="band-real" ${saved?.source === 'real-exam' ? 'checked' : ''} />
          <span style="font-size:13px">${CORRECT_UZ.real}</span>
        </label>
        <button class="btn btn-sm" data-action="bands-save" ${state.loading ? 'disabled' : ''}>
          ${state.loading ? '…' : CORRECT_UZ.save}
        </button>
      </div>

      ${saved?.correctedAt
        ? `<p class="muted" style="margin-top:10px;font-size:13px">${esc(CORRECT_UZ.savedAt(fmtDate(saved.correctedAt)))}</p>`
        : ''}
    </div>`;
  }

  /** The whole-performance band of the part this answer belongs to, if the attempt has one. */
  function wholePerformanceBand(r, task) {
    if (!r.criteria?.length) return null;
    const m = String(task.type || '').match(/part_(\d)(?:\.(\d))?/);
    if (!m) return null;
    const key = `part${m[1]}${m[2] || ''}`;
    return r.criteria.find(c => c.key === key) || null;
  }

  function resultScreen() {
    if (state.loading || !state.result) {
      return `<div class="center-note"><span class="spinner"></span><p style="margin-top:12px">Loading results…</p></div>`;
    }

    const r = state.result;
    const tasks = r.taskResults.filter(t => t.evaluation);
    const unread = r.taskResults.filter(t => t.status === 'not_transcribed');
    // Answered and transcribed, but the per-answer marking call failed. Shown
    // as "not marked" rather than hidden (it used to vanish from the list) and
    // never as 0 — the level above still took these words into account.
    const unmarked = r.status === 'completed'
      ? r.taskResults.filter(t => !t.evaluation && t.status !== 'not_transcribed' && String(t.transcription || '').trim())
      : [];
    const scoreText = value => (typeof value === 'number' ? `${value}` : '—');

    // An answer nobody could read is not a bad answer. Say so plainly, next to
    // the recording, rather than letting it vanish from the list or drag the
    // mark down as if the student had said nothing.
    const unreadNotice = unread.length
      ? `<div class="alert alert-warn" style="margin-bottom:16px">
           <strong>${unread.length} answer${unread.length === 1 ? '' : 's'} could not be turned into text</strong>
           <p style="margin-top:6px">Question${unread.length === 1 ? '' : 's'}
             ${unread.map(t => t.taskNumber).join(', ')} — the recording${unread.length === 1 ? ' is' : 's are'}
             saved and you can play ${unread.length === 1 ? 'it' : 'them'} below, but no words were captured,
             so ${unread.length === 1 ? 'it was' : 'they were'} left unmarked rather than scored zero.
             ${r.overallScore != null ? 'Your score below covers only the answers that could be read.' : ''}</p>
           <p style="margin-top:6px">This is usually the browser: speech recognition does not work inside
             the browser built into messaging apps. Open the site directly in Chrome and try again.</p>
         </div>`
      : '';

    return `
      ${unreadNotice}
      <div class="card score-hero">
        <div class="muted">${esc(r.exam?.title || 'Exam')}</div>
        <div class="score-value">${r.overallScore ?? '—'}</div>
        <div class="score-level">${esc(r.overallLevel || '')}</div>
        ${r.expertReviewed ? '<p class="expert-badge">✓ Reviewed by an expert examiner</p>' : ''}
        <div style="margin-top:12px">
          <span class="badge ${r.isPassed ? 'badge-pass' : 'badge-fail'}">${r.isPassed ? 'Passed' : 'Not yet passed'}</span>
        </div>
        ${shareButton('speaking', r)}
        ${r.markingMethod === 'average-fallback'
          // The whole-performance pass failed and this is the average of the
          // answers instead — usually lower. Say so, so nobody takes it as final.
          ? `<p class="muted" style="margin-top:12px;font-size:13px">Provisional score: the full marking could not finish,
               so this is an estimate from your individual answers. Your teacher can re-mark it.</p>`
          : ''}
      </div>
      ${sharePanel('speaking', r.id)}
      ${offTopicCard(r)}

      ${criteriaCard()}
      ${r.status === 'completed' ? expertForm('speaking',
        r.mode === 'practice' && (r.criteria || []).length ? EXPERT_PARTS.speaking.filter(([k]) => r.criteria.some(c => c.key === k)) : EXPERT_PARTS.speaking,
        Object.fromEntries((r.criteria || []).map(c => [c.key, c.band])), r.expertReviewedAt) : ''}

      ${r.overallFeedback ? `<div class="card">
        <div class="section-head"><h2>Umumiy baho</h2>
          <p>Butun imtihon bo'yicha — bu yerdan darajangiz aniqlanadi.</p></div>
        <p>${esc(r.overallFeedback)}</p>
        ${r.overallReasoning
          // Why this level, part by part. A student told "B2" learns nothing;
          // a student told which part carried them and which held them back
          // knows what to practise next.
          ? `<p class="muted" style="margin-top:12px">${esc(r.overallReasoning)}</p>`
          : ''}
        ${r.overallStrengths?.length
          ? `<div style="margin-top:14px"><div class="section-title">${esc(UI_TEXT.strengths)}</div>
               <ul class="pill-list">${r.overallStrengths.map(s => `<li>${esc(s)}</li>`).join('')}</ul></div>`
          : ''}
        ${r.overallImprovements?.length
          ? `<div style="margin-top:12px"><div class="section-title">${esc(UI_TEXT.improvements)}</div>
               <ul class="pill-list">${r.overallImprovements.map(s => `<li>${esc(s)}</li>`).join('')}</ul></div>`
          : ''}
      </div>` : ''}

      ${unread.map(t => `
        <div class="card">
          <div class="row" style="justify-content:space-between">
            <strong>Question ${t.taskNumber}</strong>
            <span class="badge">Not marked</span>
          </div>
          ${t.audioUrl ? `<audio controls data-authsrc="${esc(t.audioUrl)}"></audio>` : ''}
          <p class="muted" style="margin-top:8px">Your recording was saved, but no words were captured from it.</p>
        </div>`).join('')}

      ${unmarked.map(t => `
        <div class="card">
          <div class="row" style="justify-content:space-between">
            <h3>Task ${t.taskNumber}</h3>
            <span class="badge">Baholanmadi</span>
          </div>
          ${t.audioUrl ? `<audio controls data-authsrc="${esc(t.audioUrl)}"></audio>` : ''}
          <div style="margin-top:12px"><div class="section-title">What you said</div><div class="transcript" style="margin-top:6px">${esc(t.transcription)}</div></div>
          <p class="muted" style="margin-top:8px">${r.criteria?.length
            ? "Bu javobga alohida izoh yozilmadi, lekin umumiy darajangiz shu javobni ham hisobga olgan."
            : "Bu javob baholanmadi — ustozingizdan qayta tekshirishni so'rang."}</p>
        </div>`).join('')}

      ${tasks.map(task => {
        const e = task.evaluation;
        // Marked as a whole performance: the part's band is the mark, and the
        // per-answer notes are commentary. Their own 0-75 numbers came from a
        // separate, quicker reading and could contradict the overall result —
        // one mock showed higher per-answer numbers than another yet scored
        // lower overall — so they are not shown beside it.
        const partBand = wholePerformanceBand(r, task);
        const criteria = partBand
          ? Object.fromEntries(Object.entries(e.criteria || {}).map(([k, v]) => [k, v && typeof v === 'object' ? { ...v, score: undefined, notesOnly: true } : v]))
          : e.criteria || {};
        return `
        <div class="card">
          <div class="row" style="justify-content:space-between">
            <h3>Task ${task.taskNumber}</h3>
            <span class="badge">${partBand
              ? `${esc(partBand.name)} · ${partBand.band}/${partBand.max}`
              : typeof task.finalScore === 'number' ? `${task.finalScore}/${MAX_SCORE}` : 'Baholanmadi'}</span>
          </div>
          ${task.audioUrl ? `<audio controls data-authsrc="${esc(task.audioUrl)}"></audio>` : ''}
          ${task.transcription ? `<div style="margin-top:12px"><div class="section-title">What you said</div><div class="transcript" style="margin-top:6px">${esc(task.transcription)}</div></div>` : ''}
          ${e.overallFeedback ? `<p style="margin-top:14px">${esc(e.overallFeedback)}</p>` : ''}

          <div class="criteria">
            ${Object.entries(criteria).map(([name, value]) => `
              <div class="criterion">
                <div class="criterion-head">
                  <span class="criterion-name">${esc(criterionLabel(name))}${
                    // Two of these are measured from the recording and the rest
                    // are an examiner's judgement of the words. A student
                    // deserves to know which is which — the measured ones can be
                    // trusted to the point, the judged ones are an opinion.
                    value?.measured ? '<span class="measured-tag">o\'lchandi</span>' : ''
                  }</span>
                  ${(value?.score === null && value?.measured) || value?.notesOnly
                    // Measured facts with no score (fluency): the pauses and
                    // fillers are the finding, and a bar would invent a number.
                    ? ''
                    : `<span class="criterion-score">${scoreText(value?.score)} / ${MAX_SCORE}</span>`}
                </div>
                ${typeof value?.score !== 'number'
                  ? ''
                  : `<div class="bar-track"><div class="bar-fill${value?.measured ? ' measured' : ''}" style="width:${pctOfMax(value?.score)}%"></div></div>`}
                ${value?.feedback ? `<p>${esc(value.feedback)}</p>` : ''}
              </div>`).join('')}
            ${state.result?.pronunciation && !state.result.pronunciation.assessed
              // Silence would read as "pronunciation was fine". Saying nothing
              // was measured is the only honest thing to show here.
              ? `<div class="criterion criterion-absent">
                   <div class="criterion-head">
                     <span class="criterion-name">${esc(criterionLabel('pronunciation'))}</span>
                     <span class="criterion-score">—</span>
                   </div>
                   <p>Bu javobda talaffuz o'lchanmadi. Uni o'qituvchingiz baholashi kerak.</p>
                 </div>`
              : ''}
          </div>

          ${e.strengths?.length ? `<div style="margin-top:14px"><div class="section-title">${esc(UI_TEXT.strengths)}</div><ul class="pill-list">${e.strengths.map(s => `<li>${esc(s)}</li>`).join('')}</ul></div>` : ''}
          ${e.areasForImprovement?.length ? `<div style="margin-top:12px"><div class="section-title">${esc(UI_TEXT.improvements)}</div><ul class="pill-list">${e.areasForImprovement.map(s => `<li>${esc(s)}</li>`).join('')}</ul></div>` : ''}
        </div>`;
      }).join('')}

      <div class="row"><button class="btn" data-go="dashboard">Back to dashboard</button></div>`;
  }

  // ------------------------------------------------------------- wiring

  /**
   * Load media that sits behind the API's authentication.
   *
   * Every /api/exam route requires an Authorization header, and a plain
   * <img src> or <audio src> cannot send one — the browser just gets a 401 and
   * shows a broken image or a dead player. So the markup carries the address in
   * data-authsrc, and here we fetch it with the token and hand the element a
   * blob URL instead. Recordings stay private and no token ever appears in a URL.
   */
  const mediaCache = new Map();

  async function resolveAuthedMedia() {
    const pending = root.querySelectorAll('[data-authsrc]');
    for (const el of pending) {
      const url = el.dataset.authsrc;
      if (!url) continue;

      const cached = mediaCache.get(url);
      if (cached) { el.src = cached; el.removeAttribute('data-authsrc'); continue; }

      try {
        const response = await fetch(url, {
          headers: state.token ? { Authorization: `Bearer ${state.token}` } : {}
        });
        if (!response.ok) throw new Error(`${response.status}`);
        const objectUrl = URL.createObjectURL(await response.blob());
        mediaCache.set(url, objectUrl);
        el.src = objectUrl;
        el.removeAttribute('data-authsrc');
      } catch (error) {
        // Say so rather than leaving a silent broken-image icon: a student who
        // cannot see the Part 1.2 pictures cannot answer the question.
        el.removeAttribute('data-authsrc');
        el.alt = 'This picture could not be loaded';
        el.classList.add('media-failed');
        console.error('Could not load', url, error.message);
        if (el.tagName === 'IMG' && !state.error && !el.hasAttribute('data-quiet')) {
          state.error = 'The pictures for this question could not be loaded. Tell your teacher before answering.';
          const box = document.querySelector('.alert-error');
          if (!box) render();
        }
      }
    }
  }

  function wire() {
    resolveAuthedMedia();
    root.querySelectorAll('[data-theme-toggle]').forEach(el => el.addEventListener('click', () => {
      applyTheme(currentTheme() === 'night' ? 'day' : 'night');
      render();
    }));
    root.querySelectorAll('[data-home-vr]').forEach(el => el.addEventListener('click', () => openVocabRace()));
    wireInbox();
    wireSupport();
    wireSocial();
    root.querySelectorAll('[data-expert-save]').forEach(el => el.addEventListener('click', () => saveExpertScore(el.dataset.expertSave)));

    root.querySelectorAll('[data-open-attempt]').forEach(el =>
      el.addEventListener('click', () => {
        const open = state.openAttempt;
        state.openAttempt = null;
        if (!open || el.dataset.openAttempt === 'close') return render();
        if (el.dataset.openAttempt === 'resume') return startExam(open.examId, open.mode, open.part);
        if (el.dataset.openAttempt === 'replace' && open.want) return replaceAttempt(open);
        deleteResult(open.resultId);
      }));

    root.querySelectorAll('[data-parts]').forEach(el =>
      el.addEventListener('click', () => openParts(el.dataset.parts || null)));
    root.querySelectorAll('[data-pp-part]').forEach(el =>
      el.addEventListener('click', () => setState({ partsPart: el.dataset.ppPart })));
    root.querySelectorAll('[data-pp-drop]').forEach(el =>
      el.addEventListener('click', () => dropPractice(el.dataset.ppDrop)));

    // The watcher belongs to the dashboard and nothing else. Deciding here,
    // once per render, means it can never be left running behind a screen that
    // stopped caring — including after a sign-out.
    if (state.screen === 'dashboard' && state.user) watchPending();
    else clearPendingWatch();

    root.querySelectorAll('[data-go]').forEach(el => {
      el.addEventListener('click', event => {
        event.preventDefault();
        const target = el.dataset.go;
        // Leaving a writing mock mid-way keeps what was typed: the clock keeps
        // running on the server and the student can come back to it.
        if (state.screen === 'writing-exam') saveWritingNow();
        if (target === 'dashboard') { if (inKurs()) openKurs('kurs'); else loadDashboard(); }
        else if (KURS_SCREENS.includes(target)) openKurs(target);
        else if (target === 'writing') loadWritingHome();
        else if (target === 'speak') openVoice();
        else if (target === 'tests') { if (examHubOn()) openExamHub(); else openTests(state.testsTab || 'speaking'); }
        else if (target.startsWith('xh-')) openExamHub(target.slice(3));
        else if (target === 'fun') openFun();
        else if (target === 'rank') openRank();
        else if (target === 'profile') openProfile();
        else if (target === 'topup') openTopup();
        else if (target === 'inbox') openInbox();
        else if (target === 'social') openSocial();
        else if (target === 'wall') openWall();
        else if (target === 'my-results') openMyResults();
        else if (target === 'delete-account') { del.error = ''; go(target); }
        else go(target);
      });
    });

    root.querySelectorAll('[data-buy-pkg]').forEach(el =>
      el.addEventListener('click', () => buyPackage(el.dataset.buyPkg)));

    root.querySelectorAll('[data-shop-tab]').forEach(el =>
      el.addEventListener('click', () => setState({ shopTab: el.dataset.shopTab })));

    root.querySelectorAll('[data-shop]').forEach(el =>
      el.addEventListener('click', event => { event.stopPropagation(); openTopup({ shopTab: el.dataset.shop }); }));

    root.querySelectorAll('[data-copy-email]').forEach(el =>
      el.addEventListener('click', copyEmail));

    root.querySelectorAll('[data-copy-card]').forEach(el =>
      el.addEventListener('click', () => copyCardNumber(el.dataset.copyCard)));

    root.querySelectorAll('[data-tests]').forEach(el =>
      el.addEventListener('click', () => openTests(el.dataset.tests)));

    root.querySelectorAll('[data-start]').forEach(el =>
      el.addEventListener('click', () =>
        startExam(el.dataset.start, el.dataset.mode || 'mock', el.dataset.part || null)));

    root.querySelectorAll('[data-result]').forEach(el =>
      el.addEventListener('click', () => openResult(el.dataset.result)));

    // Opening a folder is a screen change now, not a filter on the dashboard.
    // The search and filters reset with it, so a student who comes back to the
    // speaking mocks is never met by an empty list left over from last time.
    root.querySelectorAll('[data-folder]').forEach(el =>
      el.addEventListener('click', () => {
        go('mocks', {
          folder: el.dataset.folder,
          mockSearch: '', mockStatus: 'all', mockSort: 'recommended'
        });
      }));

    root.querySelectorAll('[data-clear-filters]').forEach(el =>
      el.addEventListener('click', () =>
        setState({ mockSearch: '', mockStatus: 'all', mockSort: 'recommended' })));

    /*
     * Typing re-renders the whole screen, which throws away the input the
     * student is typing into — so the caret is put back where it was straight
     * afterwards. Without this the box loses focus after every single letter.
     */
    const search = document.getElementById('mock-search');
    search?.addEventListener('input', () => {
      const caret = search.selectionStart;
      setState({ mockSearch: search.value });
      const fresh = document.getElementById('mock-search');
      if (!fresh) return;
      fresh.focus();
      try { fresh.setSelectionRange(caret, caret); } catch { /* unsupported */ }
    });

    document.getElementById('mock-status')?.addEventListener('change', event =>
      setState({ mockStatus: event.target.value }));

    document.getElementById('mock-sort')?.addEventListener('change', event =>
      setState({ mockSort: event.target.value }));

    document.getElementById('parts-mock-select')?.addEventListener('change', event =>
      setState({ partsMockId: event.target.value }));

    root.querySelectorAll('[data-delete]').forEach(el =>
      el.addEventListener('click', () => setState({ confirmDelete: el.dataset.delete, error: '' })));

    root.querySelectorAll('[data-delete-cancel]').forEach(el =>
      el.addEventListener('click', () => setState({ confirmDelete: null })));

    root.querySelectorAll('[data-delete-confirm]').forEach(el =>
      el.addEventListener('click', () => deleteResult(el.dataset.deleteConfirm)));

    root.querySelectorAll('[data-pick]').forEach(el =>
      el.addEventListener('change', () => {
        const picked = { ...(state.selected || {}) };
        if (el.checked) picked[el.dataset.pick] = true;
        else delete picked[el.dataset.pick];
        setState({ selected: picked, confirmBulk: false });
      }));

    root.querySelectorAll('[data-select-all]').forEach(el =>
      el.addEventListener('click', () => {
        const picked = {};
        if (el.dataset.selectAll === 'all') state.history.forEach(h => { picked[h.id] = true; });
        setState({ selected: picked, confirmBulk: false });
      }));

    root.querySelectorAll('[data-bulk-delete]').forEach(el =>
      el.addEventListener('click', () => setState({ confirmBulk: true, error: '' })));

    root.querySelectorAll('[data-bulk-cancel]').forEach(el =>
      el.addEventListener('click', () => setState({ confirmBulk: false })));

    root.querySelectorAll('[data-bulk-confirm]').forEach(el =>
      el.addEventListener('click', () => deleteSelected()));

    root.querySelectorAll('[data-action]').forEach(el =>
      el.addEventListener('click', () => handleAction(el.dataset.action)));

    document.getElementById('rec-btn')?.addEventListener('click', () =>
      rec.isRecording ? endRecording() : beginRecording());

    document.getElementById('auth-form')?.addEventListener('submit', handleAuthSubmit);
    mountGoogleButton();
    document.getElementById('verify-form')?.addEventListener('submit', handleVerifyCodeSubmit);
    document.getElementById('code-login-form')?.addEventListener('submit', handleCodeLoginSubmit);
    document.getElementById('forgot-form')?.addEventListener('submit', handleForgotSubmit);
    document.getElementById('reset-form')?.addEventListener('submit', handleResetSubmit);
    document.getElementById('del-form')?.addEventListener('submit', submitDeleteAccount);

    wireWriting();
    wireLeaderboard();
    wireSpeak();
    wireGames();
    wireInstall();
    if (state.screen === 'profile') wirePremium();
  }

  function handleAction(action) {
    switch (action) {
      case 'signout': return signOut({ forget: true });
      case 'resend-code': return resendVerificationCode();
      case 'resend-signup-code': return resendSignupCode();
      case 'forgot-password':
        return go('forgot-password', {
          resetSent: false,
          resetEmail: (document.getElementById('email')?.value || '').trim().toLowerCase()
        });
      case 'forgot-resend': return state.resetEmail ? sendResetCode(state.resetEmail) : go('forgot-password', { resetSent: false });
      case 'forgot-change-email': return setState({ resetSent: false, error: '', notice: '' });
      case 'done-submitting': return loadDashboard();
      case 'notice-seen': return dismissNotice();
      case 'bands-save': return saveBands();
      case 'remark-attempt': return remarkAttempt();
      case 'criteria-open': return setState({ criteriaOpen: true });
      case 'criteria-close': return setState({ criteriaOpen: false });
      case 'mic-check': return runMicCheck();
      case 'start-questions':
      case 'start-questions-anyway':
        // The check holds the microphone open; the recorder needs it free.
        stopMicCheck();
        go('exam');
        // The briefing IS the start screen for a mock, so going straight into
        // the first question's thinking time saves a second button that asks
        // nothing. Practice keeps its own start, since a student there chooses
        // which question to attempt.
        if (state.mode === 'mock') beginPrep();
        return;
      case 'leave-briefing': {
        stopMicCheck();
        // Opened and left before a single answer: nothing to keep, and left
        // open it would stand in the way of the next part the student picks.
        const id = state.resultId;
        if (id && state.attemptFresh && !Object.keys(state.answered || {}).length) {
          state.history = (state.history || []).filter(h => h.id !== id);
          api(`/exam/results/${id}`, { method: 'DELETE' }).catch(() => {});
        }
        state.resultId = null;
        return state.mode === 'practice' ? openParts(state.part) : go('mocks');
      }
      case 'save': return submitTask();
      case 'save-writing': return submitWriting();
      case 'begin': return beginPrep();
      case 'skip-question': return advanceQuestion();
      case 'discard': resetRecorder(); return render();
      case 'redo':
        delete state.answered[currentTask().taskNumber];
        resetRecorder();
        return render();
      case 'next':
        if (state.taskIndex < state.exam.tasks.length - 1) {
          resetRecorder();
          return setState({ taskIndex: state.taskIndex + 1, error: '', notice: '' });
        }
        return;
      case 'prev':
        if (state.taskIndex > 0) {
          resetRecorder();
          return setState({ taskIndex: state.taskIndex - 1, error: '', notice: '' });
        }
        return;
      case 'finish': return submitExam();
    }
  }

  // ------------------------------------------------- Sign in with Google

  /**
   * Google's own button (Google Identity Services). The server tells us the
   * public client id; without one the button simply doesn't show. Google hands
   * back a signed ID token, which the server checks before signing in — or
   * creating the account for a new student.
   */
  const google = { clientId: '', script: null };

  /** Messaging apps' own browsers, where Google does not allow signing in. */
  const inAppBrowser = () => /Telegram|FBAN|FBAV|FB_IAB|Instagram|Line\/|; wv\)|WebView/i.test(navigator.userAgent || '')
    && !document.referrer.startsWith('android-app://uz.englishhub');

  async function loadGoogleConfig() {
    try {
      const cfg = await api('/auth/google/config');
      google.clientId = cfg?.clientId || '';
      if (google.clientId && (state.screen === 'login' || state.screen === 'signup')) render();
    } catch { google.clientId = ''; }
  }

  function googleScript() {
    if (!google.script) {
      google.script = new Promise((resolve, reject) => {
        const el = document.createElement('script');
        el.src = 'https://accounts.google.com/gsi/client';
        el.async = true;
        el.onload = () => resolve(window.google);
        el.onerror = () => { google.script = null; reject(new Error('Google sign-in could not load')); };
        document.head.appendChild(el);
      });
    }
    return google.script;
  }

  async function mountGoogleButton() {
    const box = document.getElementById('google-btn');
    if (!box || !google.clientId) return;
    try {
      const g = await googleScript();
      if (!document.body.contains(box)) return;           // the screen changed meanwhile
      g.accounts.id.initialize({
        client_id: google.clientId,
        callback: onGoogleCredential,
        ux_mode: 'popup',
        context: state.screen === 'signup' ? 'signup' : 'signin',
        itp_support: true,
        // 2026-11-07: students got stuck on a white Google page after choosing
        // their Gmail — the popup could not hand the sign-in back (the Android
        // app and some phones open it as a separate tab). With FedCM, Chrome
        // (computer M125+, Android M128+, and so the app) shows its own account
        // chooser on top of the page: no popup window at all. Other browsers
        // keep the popup.
        use_fedcm_for_button: true,
        button_auto_select: false
      });
      g.accounts.id.renderButton(box, {
        type: 'standard', theme: 'outline', size: 'large', shape: 'pill',
        text: state.screen === 'signup' ? 'signup_with' : 'signin_with',
        logo_alignment: 'center', width: Math.min(box.clientWidth || 320, 400)
      });
    } catch (error) {
      box.innerHTML = `<p class="muted" style="font-size:13px;text-align:center">${esc(error.message)}</p>`;
    }
  }

  async function onGoogleCredential(response) {
    setState({ loading: true, error: '', notice: '' });
    try {
      const data = await api('/auth/google', { method: 'POST', body: { credential: response.credential } });
      state.loading = false;
      if (data.created) state.notice = 'Welcome! Your account was created with Google.';
      signIn(data);
    } catch (error) {
      setState({ loading: false, error: error.message });
    }
  }

  async function handleAuthSubmit(event) {
    event.preventDefault();
    const form = event.target;
    const isSignup = state.screen === 'signup';
    const payload = {
      email: form.email.value.trim(),
      password: form.password.value
    };
    if (isSignup) payload.name = form.name.value.trim();

    setState({ loading: true, error: '' });
    try {
      const data = await api(`/auth/${isSignup ? 'signup' : 'login'}`, { method: 'POST', body: payload });
      state.loading = false;
      signIn(data);
    } catch (error) {
      // Signed up before but never entered the emailed code, and typed a
      // different password this time: the code signs them in instead. The
      // form is kept in memory only, so the password they just chose can be
      // set once the code proves the address is theirs.
      if (isSignup && error.code === 'verify_by_code') {
        state.loading = false;
        return go('code-login', { pendingSignup: payload, notice: error.message });
      }
      if (isSignup && error.code === 'account_exists') {
        state.loading = false;
        return go('login', { prefillEmail: payload.email, notice: error.message });
      }
      setState({ loading: false, error: error.message });
    }
  }

  async function handleCodeLoginSubmit(event) {
    event.preventDefault();
    const pending = state.pendingSignup;
    if (!pending) return go('signup');
    const code = event.target.code.value.trim();
    setState({ loading: true, error: '', notice: '' });
    try {
      const data = await api('/auth/login-with-code', {
        method: 'POST',
        body: { email: pending.email, code, newPassword: pending.password }
      });
      state.loading = false;
      state.pendingSignup = null;
      signIn(data);
    } catch (error) {
      setState({ loading: false, error: error.message });
    }
  }

  /** Signing up again is what (re)sends the code for an unfinished sign-up. */
  async function resendSignupCode() {
    const pending = state.pendingSignup;
    if (!pending) return go('signup');
    setState({ loading: true, error: '', notice: '' });
    try {
      const data = await api('/auth/signup', { method: 'POST', body: pending });
      state.loading = false;
      state.pendingSignup = null;
      signIn(data);
    } catch (error) {
      if (error.code === 'verify_by_code') {
        return setState({ loading: false, notice: 'If a minute has passed since the last one, a code is on its way — check your inbox and spam folder.' });
      }
      setState({ loading: false, error: error.message });
    }
  }

  async function handleVerifyCodeSubmit(event) {
    event.preventDefault();
    const code = event.target.code.value.trim();
    setState({ loading: true, error: '' });
    try {
      const user = await api('/auth/verify-email-code', { method: 'POST', body: { code } });
      state.user = user;
      store.set('user', JSON.stringify(user));
      // Nothing on the dashboard was loaded while the account was locked.
      state.notice = 'Email confirmed — welcome!';
      loadDashboard();
    } catch (error) {
      setState({ loading: false, error: error.message });
    }
  }

  async function resendVerificationCode() {
    setState({ loading: true, error: '', notice: '' });
    try {
      const result = await api('/auth/resend-verification', { method: 'POST' });
      setState({ loading: false, notice: result.message || 'A new code has been sent.' });
    } catch (error) {
      setState({ loading: false, error: error.message });
    }
  }

  // ---------------------------------------------------------------- boot

  window.addEventListener('beforeunload', event => {
    if (state.screen === 'exam' && (rec.isRecording || rec.blob)) {
      event.preventDefault();
      event.returnValue = '';
    }
    // Last words not yet autosaved: try once, and ask the browser to hold on.
    if (state.screen === 'writing-exam' && wr.dirty && !wr.submitting) {
      saveWritingNow();
      event.preventDefault();
      event.returnValue = '';
    }
  });

  /**
   * The saved account says "verify first" — confirm with the server before
   * believing it, and keep whatever it answers as the new saved copy.
   * Offline, the saved flags stand, as before.
   */
  async function recheckVerification() {
    try {
      const profile = await api('/user/profile');
      if (profile?.user) {
        state.user = profile.user;
        store.set('user', JSON.stringify(profile.user));
      }
    } catch { /* keep the saved flags */ }

    if (needsVerification()) {
      state.screen = 'verify-email';
      render();
    } else {
      loadDashboard();
    }
  }

  /*
   * Usage statistics for the admin panel: a visitor who has not signed in
   * says so once a day, with a random id this browser makes up. Signed-in
   * students are counted by the server from their normal requests.
   */
  function countGuestVisit() {
    try {
      const day = new Date(Date.now() + 5 * 3600 * 1000).toISOString().slice(0, 10);
      if (store.get('visitDay') === day) return;
      let id = store.get('visitorId');
      if (!id) {
        id = (crypto.randomUUID ? crypto.randomUUID() : Math.random().toString(36).slice(2) + Date.now().toString(36));
        store.set('visitorId', id);
      }
      store.set('visitDay', day);
      fetch(`${API}/visit`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ v: id }), keepalive: true }).catch(() => {});
    } catch { /* statistics must never break the page */ }
  }

  (function boot() {
    loadGoogleConfig();
    const token = store.get('token');
    const user = store.get('user');
    if (!token) countGuestVisit();
    // /r/CODE — a shared result's check page, signed in or not (2026-11-10).
    const sharedCode = (window.location.pathname.match(/^\/r\/([A-Za-z0-9]{6,12})\/?$/) || [])[1];
    if (sharedCode) {
      if (token && user) { try { state.token = token; state.user = JSON.parse(user); } catch { /* fine */ } }
      openShared(sharedCode.toUpperCase());
      return;
    }
    // ?page=wall — the public "Natijalar va fikrlar" page, signed in or not (a link to share).
    if (new URLSearchParams(window.location.search).get('page') === 'wall') {
      if (token && user) { try { state.token = token; state.user = JSON.parse(user); } catch { /* fine */ } }
      openWall();
      if (state.user) loadUnread();
      return;
    }
    if (token && user) {
      try {
        state.token = token;
        state.user = JSON.parse(user);

        /*
         * ?result=<id> opens one attempt directly.
         *
         * This is how the review queue reaches a student's work: the admin
         * panel links here rather than rebuilding the result screen, so a
         * teacher reviewing someone else's attempt sees exactly what the
         * student sees — the same recordings, the same bands, the same
         * descriptors — with the correction panel underneath. Two renderings of
         * a result would eventually disagree, and the one the teacher marks
         * against has to be the one the student reads.
         *
         * The server decides who may open it; this only asks.
         */
        const requested = new URLSearchParams(window.location.search).get('result');
        if (requested) {
          openResult(requested);
          return;
        }

        // ?writing=<id> — the link in the marked-writing email.
        const writingId = new URLSearchParams(window.location.search).get('writing');
        if (writingId) {
          openWritingResult(writingId);
          return;
        }

        // Reloading (or reopening) before finishing verification must not
        // slip past it. But the flags saved at sign-in are only a snapshot:
        // the server stops requiring verification while email is switched
        // off, so ask it before putting the student on the code screen.
        if (needsVerification()) {
          recheckVerification();
          return;
        }

        // ?open=dm&id=… / friends / support / inbox — a tapped notification.
        const link = new URLSearchParams(window.location.search);
        // Back from Click's payment page (return_url): Click tells the server
        // a moment later, so watch for the package to land.
        if (link.get('topup') === 'done') {
          try { history.replaceState(null, '', window.location.pathname); } catch { /* fine */ }
          loadDashboard().then(watchPayment);
          return;
        }
        if (link.get('open')) {
          loadDashboard().then(() => openFromLink(link));
          return;
        }

        loadDashboard();
        return;
      } catch { signOut(); }
    }
    render();
  })();
})();
