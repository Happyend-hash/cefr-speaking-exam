/*
 * Question manager — admin only.
 *
 * A separate page from the student app on purpose: it keeps teaching tools out
 * of the exam client entirely, so a change here can never break a live sitting.
 * Buildless, same as the rest of the client.
 *
 * Access: sign up on the site normally, then run `npm run make-admin -- <email>`
 * once. There is deliberately no way to grant yourself admin from the browser.
 */

(() => {
  'use strict';

  const API = '/api';
  const root = document.getElementById('root');

  const SPEAKING_TYPES = [
    ['personal_question', 'Part 1.1 — short personal question'],
    ['extended_answer', 'Part 1.2 — longer answer on a topic'],
    ['picture_comparison', 'Part 2 — compare two pictures'],
    ['image_description', 'Part 2 — describe one picture'],
    ['opinion', 'Part 3 — opinion with follow-ups'],
    ['discussion', 'Discussion'],
    ['storytelling', 'Storytelling'],
    ['interview', 'Interview']
  ];

  const WRITING_TYPES = [
    ['writing_task1', 'Task 1 — describe visual information'],
    ['writing_task2', 'Task 2 — opinion essay']
  ];

  const state = {
    // Accounts & access: a student's attempts, opened by clicking the name { id: { loading, data, error } }
    attemptsOf: {},
    screen: 'login',
    token: null,
    user: null,
    tests: [],
    overview: null,
    openTestId: null,
    remark: null,
    students: null,          // { students, total, shown, contact } once loaded
    review: null,            // { results, uncorrected } once loaded
    reviewOpen: false,
    reviewOnly: 'uncorrected',
    studentsOpen: false,
    studentSearch: '',
    studentOnly: '',         // '', 'blocked' or 'out'
    calibration: null,       // { coverage, samples } once loaded
    calibrationOpen: false,
    addingSample: false,
    calibrationCheck: null,  // results of the last consistency check
    editingTask: null,   // taskNumber being edited (writing)
    addingTo: null,      // test id the add-form is open for (writing)
    addingSectionTo: null,
    editingSection: null,     // "testId:sectionIndex"
    addingQuestionTo: null,   // "testId:sectionIndex"
    editingQuestion: null,    // "testId:sectionIndex:qIndex"
    csOpen: false,           // course students & homework card
    cs: null,                // { levels, skills, month, students, leaderboards }
    csNew: { name: '', level: 'A1', family: '', photo: '' },   // the "add student" form
    csSel: null,             // the student whose panel is open
    csView: 'groups',        // course folder tab: 'groups' | 'month' (register) | 'archive'
    csMonth: '',             // the register's month ("2026-10")
    csReg: null,             // the register data for csMonth
    csArch: null,            // archived students
    csArchSel: null,         // the archived student whose months are open
    csMove: null,            // upgrade/downgrade being chosen: { id, level, month }
    csTypes: new Set(),      // homework types ticked for today
    csVals: {},              // their percents, as typed
    csTitle: '',
    csDate: '',
    csHistory: false,
    csRoll: null,            // the level whose attendance roll call is open
    csGroups: new Set(),     // the levels (groups) whose student list is open
    csShowCodes: false,      // parent codes are hidden (students may be looking at the screen)
    csReveal: null,          // one student's code shown for a moment
    csPayYear: null,         // the school year shown in the payment months (null = this one)
    csPayMonth: null,        // the month whose payment form is open ("2026-11")
    csPayNote: '',
    csUnit: null,            // vocabulary: the unit being entered (a number) or 'general'
    csSpk: null,             // speaking mocks: the mock whose attempts are open
    csUnitVal: '', csUnitDate: '',
    csGenVals: {}, csGenOverall: '', csGenDate: '',
    csUnitsOpen: false,      // the "units per level" setting
    csRollDate: '',
    csRollMarks: {},         // id -> 'present' | 'late' | 'absent', as tapped
    csPayAmount: undefined,
    csPayDate: '',
    csFee: undefined,
    folder: null,            // the dashboard folder open (null = the dashboard itself)
    msgOpen: false,          // the Messages card
    msg: null,               // { sent, maxGift } once loaded
    msgDraft: { to: 'all', picked: [], title: '', html: '', giftOn: false, gs: 1, gw: 0 },
    msgFind: '',
    msgFound: [],
    reviewModule: 'speaking', // the review queue: speaking or writing attempts
    accOpen: false,          // the Marking accuracy card
    acc: null,
    accTrial: {},            // attempt id -> 'busy' | { bands, score, level } | { error }
    spOpen: false,           // the Support chat card
    sp: null,                // { conversations, totals, unread }
    spOnly: 'waiting',
    spSel: null,             // the student whose conversation is open
    spThread: null,
    spDraft: {},             // replies being typed, per student
    spImage: '',
    spBusy: false,
    spUnread: 0,
    refreshing: false,       // the Refresh button is working
    refreshedAt: '',         // when it last finished, shown next to it
    usage: null,             // the "Website use" numbers, refreshed every 2 min
    usageError: '',
    loading: false,
    error: '',
    notice: ''
  };

  const store = {
    get: k => { try { return localStorage.getItem(k); } catch { return null; } },
    set: (k, v) => { try { localStorage.setItem(k, v); } catch {} },
    remove: k => { try { localStorage.removeItem(k); } catch {} }
  };

  const esc = v => String(v ?? '')
    .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;').replace(/'/g, '&#39;');

  async function api(path, { method = 'GET', body, form } = {}) {
    const headers = {};
    if (state.token) headers.Authorization = `Bearer ${state.token}`;
    // A FormData body sets its own Content-Type, including the multipart
    // boundary. Setting it here would overwrite that and the upload would
    // arrive unparseable.
    if (body) headers['Content-Type'] = 'application/json';

    const res = await fetch(`${API}${path}`, {
      method,
      headers,
      body: form ? form : body ? JSON.stringify(body) : undefined
    });
    let payload = {};
    try { payload = await res.json(); } catch {}

    if (res.status === 401) { signOut(); throw new Error('Session expired — sign in again.'); }
    if (res.status === 403) throw new Error('This account is not an admin. Run: npm run make-admin -- <your email>');
    if (!res.ok) throw new Error(payload.message || `Request failed (${res.status})`);
    return payload.data !== undefined ? payload.data : payload;
  }

  const setState = patch => { Object.assign(state, patch); render(); };

  function signOut() {
    store.remove('adminToken');
    Object.assign(state, { token: null, user: null, tests: [], screen: 'login' });
    render();
  }

  /**
   * The Refresh button: reloads the whole page (so a new version of the site
   * is picked up too), then opens again the cards, groups and student that
   * were open and goes back to the same place on the page.
   */
  const OPEN_CARDS = ['accOpen', 'spOpen', 'msgOpen', 'csOpen', 'reviewOpen', 'studentsOpen', 'voiceOpen', 'chatOpen', 'picturesOpen', 'sponsorsOpen', 'calibrationOpen'];
  function refreshAll() {
    if (state.refreshing) return;
    setState({ refreshing: true });
    try {
      sessionStorage.setItem('adminRestore', JSON.stringify({
        at: Date.now(),
        open: OPEN_CARDS.filter(k => state[k]),
        csGroups: [...state.csGroups],
        csSel: state.csSel,
        scrollY: window.scrollY
      }));
    } catch { /* private mode: reload without restoring */ }
    location.reload();
  }

  /** After a Refresh: the same cards open, the same place on the page. */
  async function restoreAfterRefresh() {
    let saved = null;
    try {
      saved = JSON.parse(sessionStorage.getItem('adminRestore') || 'null');
      sessionStorage.removeItem('adminRestore');
    } catch { saved = null; }
    if (!saved || Date.now() - saved.at > 60000) return;
    const open = new Set(saved.open || []);
    OPEN_CARDS.forEach(k => { if (open.has(k)) state[k] = true; });
    state.csGroups = new Set(saved.csGroups || []);
    state.csSel = saved.csSel || null;
    await Promise.all([
      open.has('csOpen') ? loadCourse({}) : null,
      open.has('msgOpen') ? loadMessages({}) : null,
      open.has('spOpen') ? loadSupportAdmin({}) : null,
      open.has('accOpen') ? loadAccuracy({}) : null,
      open.has('reviewOpen') ? loadReview({}) : null,
      open.has('studentsOpen') ? loadStudents({}) : null,
      open.has('voiceOpen') ? loadVoice({}) : null,
      open.has('chatOpen') ? loadChat({}) : null,
      open.has('picturesOpen') ? loadPictures({}) : null,
      open.has('sponsorsOpen') ? loadSponsors({}) : null,
      open.has('calibrationOpen') ? loadCalibration() : null
    ].map(p => p && p.catch(() => null)));
    const now = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    setState({ refreshedAt: now });
    // photos and cards finish drawing a moment later; go back to the same place once they have
    const y = saved.scrollY || 0;
    [0, 150, 400].forEach(ms => setTimeout(() => { if (Math.abs(window.scrollY - y) > 2) window.scrollTo(0, y); }, ms));
  }

  async function loadTests() {
    setState({ loading: true, error: '' });
    try {
      const [tests, overview, unmarked] = await Promise.all([
        api('/admin/tests'),
        api('/admin/overview').catch(() => null),
        api('/admin/unmarked').catch(() => null)
      ]);
      api('/admin/usage')
        .then(usage => { state.usage = usage; state.usageError = ''; })
        .catch(error => { state.usageError = `Could not load the numbers: ${error.message}`; })
        .finally(() => { if (state.folder) refreshUsageCard(); else render(); });
      setState({ tests, overview, unmarked: unmarked?.attempts || [], loading: false, screen: 'tests' });
      loadTestAccount();
      // the home tiles show waiting certificates and open reports
      if (!state.wall) loadWallAdmin({ quiet: true });
      if (!state.social) loadSocialAdmin();
    } catch (error) {
      setState({ loading: false, error: error.message });
    }
  }

  // ----------------------------------------------------------------- screens

  function render() {
    root.innerHTML = state.screen === 'login' ? loginScreen() : mainScreen();
    wire();
  }

  const alerts = () =>
    (state.error ? `<div class="alert alert-error">${esc(state.error)}</div>` : '') +
    (state.notice ? `<div class="alert alert-ok">${esc(state.notice)}</div>` : '');

  function loginScreen() {
    return `
      <div class="admin-bar"><div class="brand">Question Manager</div></div>
      <main class="stack">
        ${alerts()}
        <div class="card form-card">
          <h2 style="margin-bottom:6px">Admin sign in</h2>
          <p class="muted" style="margin-bottom:18px">Use your normal account. It must have been made an admin.</p>
          <form id="login-form">
            <div class="field">
              <label for="email">Email</label>
              <input id="email" name="email" type="email" autocomplete="email" required />
            </div>
            <div class="field">
              <label for="password">Password</label>
              <input id="password" name="password" type="password" autocomplete="current-password" required />
            </div>
            <button class="btn btn-block" type="submit" ${state.loading ? 'disabled' : ''}>
              ${state.loading ? 'Signing in…' : 'Sign in'}
            </button>
          </form>
          <p class="muted" style="margin-top:16px;text-align:center"><a href="/">Back to the exam site</a></p>
        </div>
      </main>`;
  }

  // ------------------------------------------------------------- dashboard
  //
  // The panel as folders (Jamshid, 2026-10-25): one screen of tiles, each
  // opening its own page with the tools inside. The address (#/course,
  // #/support, …) follows the folder, so Refresh and the browser's Back
  // button land where you were.

  const ICON = {
    chart: '<path d="M3 3v18h18"/><path d="M7 15l4-4 3 3 5-6"/>',
    school: '<path d="M22 10 12 5 2 10l10 5 10-5z"/><path d="M6 12v5c3 2 9 2 12 0v-5"/>',
    chat: '<path d="M21 12a8 8 0 0 1-11.6 7.1L3 21l1.9-6.4A8 8 0 1 1 21 12z"/>',
    mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>',
    check: '<path d="M9 11l3 3 8-8"/><path d="M20 12v6a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h9"/>',
    users: '<circle cx="9" cy="8" r="4"/><path d="M2 21c0-4 3-7 7-7s7 3 7 7"/><path d="M16 4a4 4 0 0 1 0 8M22 21c0-3-2-5.5-5-6.5"/>',
    doc: '<path d="M14 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9z"/><path d="M14 3v6h6M8 13h8M8 17h5"/>',
    mic: '<rect x="9" y="2" width="6" height="12" rx="3"/><path d="M5 10a7 7 0 0 0 14 0M12 17v4M8 21h8"/>',
    star: '<path d="m12 3 2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9z"/>',
    back: '<path d="M15 18l-6-6 6-6"/>',
    arrow: '<path d="M9 6l6 6-6 6"/>',
    home: '<path d="M3 11 12 4l9 7"/><path d="M5 10v10h14V10"/>'
  };
  const svg = (name, size = 22) => `<svg viewBox="0 0 24 24" width="${size}" height="${size}" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICON[name]}</svg>`;
  const plural = (n, one, many = `${one}s`) => `${n} ${n === 1 ? one : many}`;

  function testsSection() {
    return `<div class="row" style="justify-content:space-between;margin-top:8px">
        <h2>Tests</h2>
        <button class="btn btn-sm" data-action="new-test">+ New test</button>
      </div>
      ${state.screen === 'new-test' ? newTestForm() : ''}
      ${state.loading ? '<div class="center-note"><span class="spinner"></span></div>' : ''}
      ${state.tests.length === 0 && !state.loading
        ? '<div class="card"><p class="muted">No tests yet. Create one, then add questions to it.</p></div>'
        : state.tests.map(testCard).join('')}`;
  }

  /** The folders, in the order they appear on the dashboard. */
  const FOLDERS = [
    { key: 'use', icon: 'chart', tone: 'indigo', title: 'Website use', desc: 'Who is on the site, sign-ups, mocks and the last 30 days.',
      body: () => usageCard(),
      meta: () => (state.usage ? `${plural(state.usage.activeToday, 'student')} today · ${state.usage.onlineNow} online now` : '') },
    { key: 'course', icon: 'school', tone: 'green', title: 'Course students', desc: 'Your groups: homework, vocabulary, attendance, payments and parent codes.',
      body: () => courseCard(), open: ['cs-open'],
      meta: () => (state.cs ? `${plural((state.cs.students || []).length, 'student')} · ${(state.cs.leaderboards || []).length} groups` : 'Groups, homework and payments') },
    { key: 'plan', icon: 'chart', tone: 'indigo', title: 'Study plan (pilot)', desc: 'The A1→B2 plan dashboard: each student\'s sections, today\'s marks and units passed by hand.',
      body: () => studyPlanCard(),
      meta: () => (state.spl ? `${plural(state.spl.students.filter(x => x.pilot).length, 'student')} in the pilot · ${state.spl.level}` : 'Pilot: your test profile first') },
    { key: 'support', icon: 'chat', tone: 'sky', title: 'Support chat', desc: "Students' questions, problems, ideas and what they liked about the site.",
      body: () => supportCard(), open: ['sp-open'],
      badge: () => state.spUnread || 0, meta: () => (state.spUnread ? `${plural(state.spUnread, 'new message')} waiting` : 'No new messages') },
    { key: 'messages', icon: 'mail', tone: 'violet', title: 'Messages & gifts', desc: 'Write to students, announce updates and gift mocks.',
      body: () => messagesCard(), open: ['msg-open'], meta: () => 'Send to one, a few or everyone' },
    { key: 'marking', icon: 'check', tone: 'amber', title: 'Marking & reviews', desc: 'Review attempts, expert scores, marking accuracy, calibration and repairs.',
      body: () => `${unmarkedCard()}${reviewCard()}${accuracyCard()}${transcriptionCheckCard()}${expertPackCard()}${calibrationCard()}${remarkCard()}${rescueCard()}${purgeCard()}`,
      open: ['review-open', 'acc-open', 'calibration-open'],
      badge: () => (state.unmarked || []).length,
      meta: () => ((state.unmarked || []).length ? `${plural(state.unmarked.length, 'attempt')} not marked` : 'Everything is marked') },
    { key: 'accounts', icon: 'users', tone: 'rose', title: 'Accounts & access', desc: 'Every account: mocks left, packages, Premium and blocking.',
      body: () => studentsCard(), open: ['students-open'],
      meta: () => (state.overview ? `${plural(state.overview.students, 'account')}` : '') },
    { key: 'news', icon: 'doc', tone: 'violet', title: 'Site news', desc: 'News on the students’ Home screen: changes, updates, events and results.',
      body: () => newsAdminCard(),
      meta: () => (state.newsAdmin ? `${plural(state.newsAdmin.news.length, 'item')} · ${state.newsAdmin.audience === 'all' ? 'every student' : 'test profile only'}` : 'Sayt yangiliklari') },
    { key: 'materials', icon: 'doc', tone: 'green', title: 'Materials', desc: 'Study files for students: Speaking, Writing, Reading, Listening and more.',
      body: () => materialsAdminCard(),
      meta: () => (state.mtAdmin ? `${plural(state.mtAdmin.items.length, 'material')} · ${state.mtAdmin.items.reduce((n, i) => n + i.views, 0)} opens` : 'PDFs, Word files, audio and links') },
    { key: 'wall', icon: 'star', tone: 'sky', title: 'Results wall', desc: 'Reviews you add, and exam certificates students upload — approve them for the public page.',
      body: () => wallCard(),
      badge: () => state.wall?.pending || 0,
      meta: () => (state.wall ? (state.wall.pending ? `${plural(state.wall.pending, 'certificate')} waiting` : `${state.wall.reviews.length} reviews · ${state.wall.certificates.filter(c => c.status === 'approved').length} results`) : 'Reviews and real results') },
    { key: 'friends', icon: 'users', tone: 'teal', title: "Do'stlar", desc: "Friends, private chats, posts and stories: reports and the latest posts.",
      body: () => socialCard(),
      badge: () => state.social?.open || 0,
      meta: () => (state.social ? (state.social.open ? `${plural(state.social.open, 'report')} open` : `${state.social.counts.friendships} friendships`) : 'Reports and posts') },
    { key: 'tests', icon: 'doc', tone: 'slate', title: 'Tests', desc: 'Speaking and writing tests and their questions.',
      body: () => testsSection(),
      meta: () => `${state.tests.filter(t => t.isPublished).length} published · ${plural(state.tests.length, 'test')}` },
    { key: 'community', icon: 'mic', tone: 'teal', title: 'Rooms, chat & pictures', desc: 'Speaking rooms and recordings, chat moderation and profile pictures.',
      body: () => `${voiceCard()}${chatCard()}${picturesCard()}`, open: ['voice-open', 'chat-open', 'pictures-open'], meta: () => 'Live rooms and moderation' },
    { key: 'sponsors', icon: 'star', tone: 'gold', title: 'Sponsors', desc: 'The banners shown in the app.',
      body: () => sponsorsCard(), open: ['sponsors-open'], meta: () => 'Banners in the app' }
  ];

  const folderFromHash = () => {
    const key = String(location.hash || '').replace(/^#\/?/, '');
    return FOLDERS.some(f => f.key === key) ? key : null;
  };

  /** Open a folder: its page, its address, and the data of the tools inside. */
  const CARD_STATE = {
    'cs-open': 'csOpen', 'sp-open': 'spOpen', 'msg-open': 'msgOpen', 'review-open': 'reviewOpen', 'acc-open': 'accOpen',
    'calibration-open': 'calibrationOpen', 'students-open': 'studentsOpen', 'voice-open': 'voiceOpen',
    'chat-open': 'chatOpen', 'pictures-open': 'picturesOpen', 'sponsors-open': 'sponsorsOpen'
  };

  function enterFolder(key, { push = true } = {}) {
    const f = FOLDERS.find(x => x.key === key) || null;
    // Leaving a folder closes its tools, so their live updates stop (and the support badge still counts).
    for (const [open, flag] of Object.entries(CARD_STATE)) {
      if (state[flag] && !(f?.open || []).includes(open)) handleAction(open.replace(/-open$/, '-close'));
    }
    state.folder = f ? f.key : null;
    if (push) {
      const hash = f ? `#/${f.key}` : '';
      if (location.hash !== hash) history.pushState(null, '', hash || location.pathname);
    }
    setState({ error: '', notice: '' });
    window.scrollTo({ top: 0 });
    for (const action of f?.open || []) handleAction(action);
  }

  function homeScreen() {
    const o = state.overview;
    const u = state.usage;
    const hour = new Date().getHours();
    const hello = hour < 12 ? 'Good morning' : hour < 18 ? 'Good afternoon' : 'Good evening';
    const kpi = (label, value, note = '') => `<div class="kpi"><span class="kpi-label">${label}</span><span class="kpi-value">${value ?? '—'}</span>${note ? `<span class="kpi-note">${note}</span>` : ''}</div>`;
    const tiles = FOLDERS.map(f => {
      const badge = f.badge ? f.badge() : 0;
      const meta = f.meta ? f.meta() : '';
      return `<button type="button" class="folder is-${f.tone}" data-folder="${f.key}">
        <span class="folder-top">
          <span class="folder-ic">${svg(f.icon)}</span>
          ${badge ? `<span class="folder-badge">${badge > 99 ? '99+' : badge}</span>` : ''}
        </span>
        <span class="folder-title">${esc(f.title)}</span>
        <span class="folder-desc">${esc(f.desc)}</span>
        <span class="folder-meta">${esc(meta)}<span class="folder-go">${svg('arrow', 16)}</span></span>
      </button>`;
    }).join('');
    return `<section class="dash-hero">
        <div>
          <p class="dash-kicker">${new Date().toLocaleDateString(undefined, { weekday: 'long', day: 'numeric', month: 'long' })}</p>
          <h1 class="dash-title">${hello}${state.user?.firstName ? `, ${esc(state.user.firstName)}` : ''}</h1>
          <p class="dash-sub">Everything for English Hub in one place. Open a folder to get started.</p>
        </div>
        <div class="kpis">
          ${kpi('Students today', u?.activeToday, u ? `${u.onlineNow} online now` : '')}
          ${kpi('Accounts', o?.students)}
          ${kpi('Published tests', o?.published)}
          ${kpi('Attempts', o?.attempts)}
        </div>
      </section>
      ${alerts()}
      <div class="folders">${tiles}</div>`;
  }

  function folderScreen(f) {
    return `<nav class="crumbs" aria-label="Breadcrumb">
        <button type="button" class="crumb-btn" data-folder="">${svg('home', 16)} Dashboard</button>
        <span class="crumb-sep">/</span><span class="crumb-here">${esc(f.title)}</span>
      </nav>
      <header class="folder-head is-${f.tone}">
        <span class="folder-ic">${svg(f.icon, 26)}</span>
        <div><h1>${esc(f.title)}</h1><p>${esc(f.desc)}</p></div>
        <button type="button" class="btn btn-ghost btn-sm folder-back" data-folder="">${svg('back', 16)} All folders</button>
      </header>
      ${alerts()}
      <div class="fv">${f.body()}</div>`;
  }

  function mainScreen() {
    const f = FOLDERS.find(x => x.key === state.folder);
    return `
      <div class="admin-bar">
        <button type="button" class="brand admin-brand" data-folder="">English Hub <span>Teacher panel</span></button>
        <div class="row">
          <span class="muted admin-who">${esc(state.user?.email || '')}</span>
          <a class="btn btn-ghost btn-sm" href="/">Exam site</a>
          ${state.testAcc?.linked
            ? `<span class="tp-group"><button class="btn btn-sm tp-btn" data-action="test-switch" title="Open the site as ${esc(state.testAcc.linked.email)}">🧪 Test profile</button><button class="btn btn-ghost btn-sm tp-more" data-action="test-panel" aria-label="Test profile settings">⋯</button></span>`
            : `<button class="btn btn-ghost btn-sm" data-action="test-panel" title="Link your student test account">🧪 Test profile</button>`}
          ${state.refreshedAt ? `<span class="muted admin-refreshed">Updated ${esc(state.refreshedAt)}</span>` : ''}
          <button class="btn btn-sm admin-refresh ${state.refreshing ? 'is-busy' : ''}" data-action="refresh" ${state.refreshing ? 'disabled' : ''} title="Load the latest changes">
            <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 11a8 8 0 1 0-2.3 5.7"/><path d="M20 4v7h-7"/></svg>
            ${state.refreshing ? 'Refreshing…' : 'Refresh'}
          </button>
          <button class="btn btn-ghost btn-sm" data-action="signout">Sign out</button>
        </div>
      </div>
      ${state.testPanel ? testPanel() : ''}
      <main class="stack dash${f?.key === 'plan' ? ' is-wide' : ''}">
        ${f ? folderScreen(f) : homeScreen()}
      </main>`;
  }

  /**
   * The review queue.
   *
   * The marker is only as good as the standard behind it, and the standard only
   * reaches it if somebody listens to real students and disagrees on the
   * record. This is the door to that: every completed attempt, newest first,
   * opening into the same result screen a student sees — recordings,
   * transcripts, the marker's bands — with the correction panel underneath.
   *
   * It defaults to the unreviewed ones, because a queue that shows everything
   * shows no work to do.
   */
  /** Write to (or send a gift to) the student of an attempt, straight from the review queue. */
  const giftButton = r => (r.studentId
    ? `<button class="btn btn-ghost btn-sm" data-msg-write="${esc(r.studentId)}" data-name="${esc(r.studentName)}" data-email="${esc(r.student)}" title="Write to ${esc(r.student)} or send a gift">🎁 Message</button>`
    : '');

  function reviewCard() {
    if (!state.reviewOpen) {
      return `<div class="card" style="margin-top:28px">
        <h2 style="font-size:18px">Review attempts</h2>
        <p class="muted" style="margin-top:6px">
          Listen to what a student actually said, then record the bands you would have
          given. Your marking becomes the standard the examiner is held to on every
          attempt after it.
        </p>
        <button class="btn btn-ghost btn-sm" style="margin-top:12px" data-action="review-open">
          Open review queue
        </button>
      </div>`;
    }

    const data = state.review;
    const filters = [
      ['uncorrected', 'Not yet reviewed'],
      ['corrected', 'Reviewed'],
      ['', 'All']
    ].map(([value, label]) => `
      <button class="btn btn-sm ${state.reviewOnly === value ? '' : 'btn-ghost'}"
              data-review-filter="${value}">${label}</button>`).join('');

    const writing = state.reviewModule === 'writing';
    const modules = [['speaking', 'Speaking'], ['writing', 'Writing']].map(([value, label]) => `
      <button class="btn btn-sm ${state.reviewModule === value ? '' : 'btn-ghost'}" data-review-module="${value}">${label}</button>`).join('');
    const writingRows = (data?.results || []).map(r => `
      <div class="row" style="justify-content:space-between;gap:12px;padding:12px 0;border-bottom:1px solid var(--line);flex-wrap:wrap">
        <div style="min-width:220px">
          <strong>${esc(r.studentName || r.student)}</strong>
          ${r.reviewed ? '<span class="tag tag-live">expert reviewed</span>' : ''}
          ${r.studentName ? `<div class="review-email">${esc(r.student)}</div>` : ''}
          <div class="muted" style="font-size:13px">${esc(r.title)} · ${r.parts} part${r.parts === 1 ? '' : 's'}</div>
        </div>
        <div class="muted" style="font-size:13px">${r.at ? new Date(r.at).toLocaleDateString(undefined, { day: 'numeric', month: 'short' }) : ''}</div>
        <div class="row" style="gap:10px;align-items:center">
          <span><strong>${r.score ?? '—'}</strong><span class="muted"> / 75</span></span>
          <span class="tag">${esc(r.level || '')}</span>
          ${giftButton(r)}
          <a class="btn btn-sm" href="/?writing=${encodeURIComponent(r.id)}" target="_blank" rel="noopener">Review</a>
        </div>
      </div>`).join('');
    const rows = writing ? writingRows : (data?.results || []).map(r => `
      <div class="row" style="justify-content:space-between;gap:12px;padding:12px 0;border-bottom:1px solid var(--line);flex-wrap:wrap">
        <div style="min-width:220px">
          <strong>${esc(r.studentName || r.student)}</strong>
          ${r.corrected ? '<span class="tag tag-live">reviewed</span>' : ''}
          ${r.backupMark ? `<span class="tag tag-warn" title="${esc(r.backupReason || '')}">backup mark — re-mark</span>` : ''}
          ${r.studentName ? `<div class="review-email">${esc(r.student)}</div>` : ''}
          <div class="muted" style="font-size:13px">
            ${esc(r.exam)}${r.part ? ` · Part ${esc(r.part)}` : ''} · ${r.answers} answer${r.answers === 1 ? '' : 's'}
          </div>
        </div>
        <div class="muted" style="font-size:13px">
          ${r.at ? new Date(r.at).toLocaleDateString(undefined, { day: 'numeric', month: 'short' }) : ''}
        </div>
        <div class="row" style="gap:10px;align-items:center">
          <span><strong>${r.score ?? '—'}</strong><span class="muted"> / 75</span></span>
          <span class="tag">${esc(r.level || '')}</span>
          ${giftButton(r)}
          <a class="btn btn-sm" href="/?result=${encodeURIComponent(r.id)}" target="_blank" rel="noopener">
            Review
          </a>
        </div>
      </div>`).join('');

    return `<div class="card" style="margin-top:28px">
      <div class="row" style="justify-content:space-between">
        <h2 style="font-size:18px">Review attempts</h2>
        <button class="btn btn-ghost btn-sm" data-action="review-close">Close</button>
      </div>
      <p class="muted" style="margin-top:6px">
        ${writing
          ? `${data?.unreviewed ?? 0} writing attempt${data?.unreviewed === 1 ? '' : 's'} not yet reviewed by you. Opening one shows the texts and bands; under them you can set the expert score, and the student gets a message with the old and new scores.`
          : `${data ? `${data.uncorrected} attempt${data.uncorrected === 1 ? '' : 's'} not yet reviewed.` : ''}
        Opening one shows the recordings and the marker's bands, with your own marking underneath — and the expert score, which changes the student's result and sends them a message.`}
      </p>
      <div class="row" style="gap:10px;margin-top:14px;flex-wrap:wrap">
        ${modules}<span class="msg-sep"></span>
        ${filters}
        <button class="btn btn-ghost btn-sm" data-action="review-reload" ${state.loading ? 'disabled' : ''}>
          ${state.loading ? 'Loading…' : 'Refresh'}
        </button>
      </div>
      <div style="margin-top:12px">
        ${rows || '<p class="muted">Nothing here.</p>'}
      </div>
    </div>`;
  }

  /**
   * Students and their access.
   *
   * Every attempt spends the teacher's own money, so this table answers two
   * questions and nothing else: who is spending it, and does this person still
   * have permission to. Payment happens outside the app — the teacher decides
   * someone has paid and adds mocks here, which is the only part software can
   * honestly know.
   *
   * Blocking and the mock balance are shown as separate things because they are
   * separate: blocking is about the person and survives any balance; the balance
   * runs down on its own. A blocked student keeps the mocks they paid for.
   */
  function studentsCard() {
    if (!state.studentsOpen) {
      return `<div class="card" style="margin-top:28px">
        <h2 style="font-size:18px">Students</h2>
        <p class="muted" style="margin-top:6px">
          Who can take mocks, how many they have left, and who is stopped.
          Every attempt costs you money, so this is where you decide who spends it.
        </p>
        <button class="btn btn-ghost btn-sm" style="margin-top:12px" data-action="students-open">
          Open students
        </button>
      </div>`;
    }

    const data = state.students;
    const rows = (data?.students || []).map(studentRow).join('');

    const filters = [
      ['', 'Everyone'],
      ['out', 'Out of mocks'],
      ['blocked', 'Blocked']
    ].map(([value, label]) => `
      <button class="btn btn-sm ${state.studentOnly === value ? '' : 'btn-ghost'}"
              data-student-filter="${value}">${label}</button>`).join('');

    return `<div class="card" style="margin-top:28px">
      <div class="row" style="justify-content:space-between">
        <h2 style="font-size:18px">Students</h2>
        <button class="btn btn-ghost btn-sm" data-action="students-close">Close</button>
      </div>

      <p class="muted" style="margin-top:6px">
        A new account gets one free speaking mock and one free writing mock. After that,
        when someone pays, press <strong>Add package</strong> (${packageLabel()}) — or add
        speaking or writing mocks by hand for special cases.
        <strong>Premium is sold on its own</strong> (15,000 so'm for 30 days): when a student sends the receipt,
        press <strong>+30 days</strong> — they get a message that Premium is on. Mocks no longer include Premium.
        ${data?.contact
          ? `Students are told to contact <strong>${esc(data.contact)}</strong>.`
          : `<strong>Students are not shown anywhere to pay yet.</strong> Set
             <code>TELEGRAM_CONTACT</code> in Railway to your Telegram username (for
             example <code>@username</code>) and they will see it on the top-up page.`}
      </p>

      <div class="row" style="gap:10px;margin-top:14px;flex-wrap:wrap">
        <input id="student-search" type="search" placeholder="Search name or email"
               value="${esc(state.studentSearch)}" style="flex:1;min-width:200px" />
        ${filters}
        <button class="btn btn-ghost btn-sm" data-action="students-reload" ${state.loading ? 'disabled' : ''}>
          ${state.loading ? 'Loading…' : 'Refresh'}
        </button>
      </div>

      ${state.studentSearch || state.studentOnly
        // Once a search finds the one student you were looking for, there was no
        // way back to the full list except clearing the box by hand and hoping
        // Enter still worked on an empty field. One button, always in the same
        // place, does what "back" means here.
        ? `<button class="btn btn-ghost btn-sm" style="margin-top:10px" data-action="students-clear">
             ← All students
           </button>`
        : ''}

      <div style="margin-top:16px">
        ${rows || '<p class="muted">No students match.</p>'}
      </div>

      ${data ? `<p class="muted" style="margin-top:12px;font-size:13px">
        Showing ${data.shown} of ${data.total}.
      </p>` : ''}

      <div style="margin-top:18px;padding-top:16px;border-top:1px solid var(--line)">
        <strong style="font-size:14px">Stop everyone at once</strong>
        <p class="muted" style="margin-top:4px;font-size:13px">
          For the day the link spreads further than you meant. It blocks every student
          account — not you, and not other teachers — and nobody loses the mocks they have.
          You then let people back in one at a time.
          <br><br>
          Worth knowing once: accounts that existed before access control was added still
          carry the old free allowance of 2 mocks, because nothing was ever counting.
          Blocking everyone is what stops those being spent; from then on a new account
          gets one free mock and the rest comes from you.
        </p>
        <div class="row" style="gap:10px;margin-top:10px">
          <button class="btn btn-sm" data-action="block-all" ${state.loading ? 'disabled' : ''}>Block every student</button>
          <button class="btn btn-ghost btn-sm" data-action="unblock-all" ${state.loading ? 'disabled' : ''}>Unblock everyone</button>
        </div>
      </div>
    </div>`;
  }

  // The standard package, as the server grants it (PACKAGE_SPEAKING /
  // PACKAGE_WRITING in Railway). Shown on the button so the teacher knows
  // what one click adds.
  const packageLabel = () => {
    const p = state.students?.package || { speaking: 4, writing: 3 };
    return `${p.speaking} speaking + ${p.writing} writing`;
  };

  const balance = (name, label, some) =>
    `<span style="font-weight:600;${some ? '' : 'color:var(--red)'}">${esc(name)} ${esc(label)}</span>`;

  function studentRow(s) {
    const tags =
      (s.blocked ? '<span class="tag tag-draft">blocked</span>' : '') +
      (s.waitingForEmail ? '<span class="tag tag-draft">email not confirmed</span>' : '') +
      (s.role !== 'student' ? `<span class="tag">${esc(s.role)}</span>` : '') +
      (s.pendingMessage ? '<span class="tag tag-live">notice waiting</span>' : '') +
      (s.premiumUntil
        ? `<span class="tag" style="background:#fff6da;color:#a86400">👑 Premium to ${esc(new Date(s.premiumUntil).toLocaleDateString(undefined, { day: 'numeric', month: 'short' }))}</span>`
        : '');

    const last = s.lastAttemptAt
      ? new Date(s.lastAttemptAt).toLocaleDateString(undefined, { day: 'numeric', month: 'short' })
      : '—';

    return `<div style="padding:12px 0;border-bottom:1px solid var(--line)">
      <div class="row" style="justify-content:space-between;gap:12px;flex-wrap:wrap">
        <div style="min-width:220px">
          <button class="acc-name" data-attempts-of="${esc(s.id)}" aria-expanded="${state.attemptsOf[s.id] ? 'true' : 'false'}"
                  title="Show this student's results and the 🎁 gift option">
            <strong>${esc(s.name || s.email)}</strong> <span class="acc-caret">${state.attemptsOf[s.id] ? '▾' : '▸'}</span>
          </button> ${giftToggle(s.id)} ${tags}
          <div class="muted" style="font-size:13px">${esc(s.email)}</div>
        </div>
        <div class="muted" style="font-size:13px">
          ${s.attempts} attempt${s.attempts === 1 ? '' : 's'} · last ${last}
        </div>
        <div class="row" style="gap:6px;align-items:center;flex-wrap:wrap">
          ${balance('Speaking', s.credits ?? String(s.remaining), s.remaining > 0 || s.partCredits > 0)}
          ${balance('Writing', s.writingCredits ?? String(s.writingRemaining ?? 0), s.writingRemaining > 0 || s.writingPartCredits > 0)}
          <button class="btn btn-sm" data-access="package" data-id="${esc(s.id)}"
                  title="Adds ${packageLabel()} on top of what is left">Add package (${packageLabel()})</button>
          <button class="btn btn-ghost btn-sm" data-access="${s.blocked ? 'unblock' : 'block'}"
                  data-id="${esc(s.id)}">${s.blocked ? 'Unblock' : 'Block'}</button>
          <button class="btn btn-ghost btn-sm" data-msg-write="${esc(s.id)}" data-name="${esc(s.name)}" data-email="${esc(s.email)}" title="Write to this student, or send a gift">✉ Message</button>
          <button class="btn btn-ghost btn-sm" data-temp-pw="${esc(s.id)}" title="For a student who cannot open their email">🔑 Temporary password</button>
          ${s.waitingForEmail
            ? `<button class="btn btn-ghost btn-sm" data-access="confirm-email" data-id="${esc(s.id)}"
                       title="Let this student in without the emailed code">Confirm email</button>`
            : ''}
        </div>
      </div>
      <div class="row" style="gap:6px;align-items:center;flex-wrap:wrap;margin-top:8px;justify-content:flex-end">
        <span class="muted" style="font-size:13px">Or by hand:</span>
        <input id="amt-${esc(s.id)}" type="number" min="0" max="100" value="1"
               style="width:64px" aria-label="Number of mocks" />
        <select id="mod-${esc(s.id)}" aria-label="Which mocks">
          <option value="speaking">speaking</option>
          <option value="writing">writing</option>
        </select>
        <button class="btn btn-ghost btn-sm" data-access="grant" data-id="${esc(s.id)}">Add</button>
        <button class="btn btn-ghost btn-sm" data-access="reduce" data-id="${esc(s.id)}"
                title="Takes away up to this many — never goes below 0">Remove</button>
        <button class="btn btn-ghost btn-sm" data-access="set" data-id="${esc(s.id)}">Set to</button>
        <span class="muted" style="font-size:13px;margin-left:8px">Premium:</span>
        <button class="btn btn-ghost btn-sm" data-access="premium" data-id="${esc(s.id)}" title="30 more days of Premium, without adding mocks">+30 days</button>
        ${s.premiumUntil ? `<button class="btn btn-ghost btn-sm" data-access="premium-off" data-id="${esc(s.id)}">End</button>` : ''}
      </div>
      ${state.tempPw?.id === s.id ? tempPwBox(s) : ''}
      ${state.giftOpen?.[s.id] || state.attemptsOf[s.id] ? giftBox({ key: s.id, name: s.name || s.email, id: s.id }) : ''}
      ${state.attemptsOf[s.id] ? attemptsPanel(state.attemptsOf[s.id]) : ''}
    </div>`;
  }

  // 🎁 Gift mocks (2026-11-06): in every student's panel. Sent as a gift in
  // the student's Xabarlar (with a phone notification); the student opens it
  // and the mocks are added — the same gift as ✉ Message → gift.
  // `who`: { key, name, id?, email?, blocked? } — an account id (Students) or
  // the linked account's email (O'quvchilar). `blocked` explains why not.
  function giftBox(who) {
    const g = state.giftOf?.[who.key] || {};
    const k = esc(who.key);
    if (who.blocked) {
      return `<div class="acc-gift"><div class="acc-gift-head">🎁 <b>Gift mocks to ${esc(who.name)}</b></div>
        <p class="muted" style="font-size:13px;margin:0">${esc(who.blocked)}</p></div>`;
    }
    return `<div class="acc-gift">
      <div class="acc-gift-head">🎁 <b>Gift mocks to ${esc(who.name)}</b></div>
      <div class="row" style="gap:8px;flex-wrap:wrap;align-items:flex-end">
        <label class="acc-gift-field">Speaking<input id="gift-sp-${k}" type="number" min="0" max="10" value="${esc(g.sp ?? 1)}"></label>
        <label class="acc-gift-field">Writing<input id="gift-wr-${k}" type="number" min="0" max="10" value="${esc(g.wr ?? 0)}"></label>
        <label class="acc-gift-field" style="flex:1;min-width:180px">Note to the student (optional)<input id="gift-note-${k}" type="text" maxlength="300" placeholder="Masalan: Darsdagi faolligingiz uchun!" value="${esc(g.note || '')}"></label>
        <button class="btn btn-sm" data-gift-send="${k}" ${who.id ? `data-gift-id="${esc(who.id)}"` : `data-gift-email="${esc(who.email)}"`} data-gift-name="${esc(who.name)}" ${g.busy ? 'disabled' : ''}>${g.busy ? 'Sending…' : 'Send gift 🎁'}</button>
      </div>
      ${g.done ? `<p class="acc-gift-ok">${esc(g.done)}</p>` : ''}
      ${g.error ? `<p class="error" style="font-size:13px;margin-top:6px">${esc(g.error)}</p>` : ''}
    </div>`;
  }

  /** The 🎁 button next to a student's name: opens or closes their gift box. */
  const giftToggle = key => `<button type="button" class="gift-btn ${state.giftOpen?.[key] ? 'is-on' : ''}" data-gift-toggle="${esc(key)}" title="Gift mocks" aria-label="Gift mocks" aria-expanded="${state.giftOpen?.[key] ? 'true' : 'false'}">🎁</button>`;

  async function sendGift(btn) {
    const key = btn.dataset.giftSend;
    const name = btn.dataset.giftName || 'The student';
    const val = k => document.getElementById(`gift-${k}-${key}`)?.value ?? '';
    const sp = Number(val('sp')) || 0;
    const wr = Number(val('wr')) || 0;
    const note = String(val('note')).trim();
    state.giftOf = state.giftOf || {};
    const keep = { sp, wr, note };
    if (!Number.isInteger(sp) || !Number.isInteger(wr) || sp < 0 || wr < 0 || sp > 10 || wr > 10) {
      state.giftOf[key] = { ...keep, error: 'Give 0 to 10 mocks of each kind.' }; return render();
    }
    if (!sp && !wr) { state.giftOf[key] = { ...keep, error: 'Choose at least one speaking or writing mock.' }; return render(); }
    state.giftOf[key] = { ...keep, busy: true };
    render();
    const what = [sp ? `${sp} ta speaking` : '', wr ? `${wr} ta writing` : ''].filter(Boolean).join(' va ');
    const body = note || `English Hub sizga ${what} mock sovg‘a qildi. Sovg‘ani oching — mocklar hisobingizga qo‘shiladi.`;
    try {
      await api('/admin/messages', { method: 'POST', body: {
        ...(btn.dataset.giftId ? { to: [btn.dataset.giftId] } : { toEmail: btn.dataset.giftEmail }),
        title: 'Sizga sovg‘a! 🎁',
        html: `<p>${esc(body)}</p>`,
        gift: { speaking: sp, writing: wr }
      } });
      state.giftOf[key] = { sp: 1, wr: 0, note: '', done: `✓ Gift sent: ${[sp && `${sp} speaking`, wr && `${wr} writing`].filter(Boolean).join(' + ')} mock${sp + wr === 1 ? '' : 's'}. ${name} gets a notification, finds the gift in Xabarlar and opens it to add the mocks.` };
    } catch (error) {
      state.giftOf[key] = { ...keep, error: error.message };
    }
    render();
  }

  // Capture phase: a 🎁 inside a clickable row must not also open/close the row.
  root.addEventListener('click', event => {
    const toggle = event.target.closest('[data-gift-toggle]');
    if (toggle) {
      event.preventDefault(); event.stopPropagation();
      const key = toggle.dataset.giftToggle;
      const on = !state.giftOpen?.[key];
      state.giftOpen = { ...(state.giftOpen || {}), [key]: on };
      // O'quvchilar: the 🎁 in the list opens that student's panel, where the gift box is.
      const csId = key.startsWith('cs-') ? key.slice(3) : null;
      if (csId && on && state.csSel !== csId) {
        const row = root.querySelector(`[data-cs-sel="${CSS.escape(csId)}"]`);
        if (row) return row.click();
      }
      return render();
    }
    const send = event.target.closest('[data-gift-send]');
    if (send) { event.preventDefault(); event.stopPropagation(); sendGift(send); }
  }, true);

  /** One student's speaking and writing results, under their row (click the name again to close). */
  function attemptsPanel(entry) {
    if (entry.loading) return '<div class="acc-attempts"><p class="muted">Loading results…</p></div>';
    if (entry.error) return `<div class="acc-attempts"><p class="error">${esc(entry.error)}</p></div>`;
    const { attempts = [], summary = {} } = entry.data || {};
    const sum = (label, m) => `<div class="acc-sum"><span>${label}</span>
      <strong>${m?.average ?? '—'}</strong><small>${m?.average != null ? 'average of ' : ''}${m?.fullMocks || 0} full mock${m?.fullMocks === 1 ? '' : 's'} · ${m?.attempts || 0} attempt${m?.attempts === 1 ? '' : 's'} in all</small></div>`;
    const STATUS = { in_progress: 'not finished', submitted: 'submitted', evaluating: 'being marked', failed: 'marking failed', cancelled: 'cancelled' };
    const rows = attempts.map(a => {
      const when = a.at ? new Date(a.at).toLocaleString(undefined, { day: 'numeric', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' }) : '';
      const done = a.status === 'completed';
      const score = done
        ? (a.score != null ? `<b>${esc(a.score)}</b>/75` : '') + (a.level ? ` <span class="tag">${esc(a.level)}</span>` : '')
        : `<span class="muted">${esc(STATUS[a.status] || a.status)}</span>`;
      const bands = a.bands.length ? a.bands.map(b => `${esc(b.part)} <b>${esc(b.band)}</b>`).join(' · ') : '';
      return `<tr>
        <td><span class="acc-mod acc-mod-${a.module}">${a.module === 'speaking' ? '🎙 Speaking' : '✍️ Writing'}</span></td>
        <td>${esc(a.title)}<div class="muted" style="font-size:12px">${esc(a.kind)}</div></td>
        <td class="acc-score">${score}${a.expert ? ' <span class="tag tag-live" title="Reviewed by you">expert</span>' : ''}${a.backupMark ? ' <span class="tag tag-draft">backup mark</span>' : ''}</td>
        <td class="muted" style="font-size:12px">${bands}</td>
        <td class="muted" style="font-size:12px;white-space:nowrap">${esc(when)}</td>
        <td>${done ? `<a class="btn btn-ghost btn-sm" href="${esc(a.link)}">Open</a>` : ''}</td>
      </tr>`;
    }).join('');
    return `<div class="acc-attempts">
      <div class="acc-sums">${sum('Speaking', summary.speaking)}${sum('Writing', summary.writing)}</div>
      ${rows ? `<div class="acc-table-wrap"><table class="acc-table"><thead><tr><th></th><th>Test</th><th>Score</th><th>Parts</th><th>Date</th><th></th></tr></thead><tbody>${rows}</tbody></table></div>`
        : '<p class="muted">No speaking or writing attempts yet.</p>'}
    </div>`;
  }

  async function toggleAttempts(id) {
    if (state.attemptsOf[id]) { delete state.attemptsOf[id]; render(); return; }
    state.attemptsOf[id] = { loading: true };
    render();
    try {
      const data = await api(`/admin/students/${encodeURIComponent(id)}/attempts`);
      if (state.attemptsOf[id]) state.attemptsOf[id] = { data };
    } catch (error) {
      if (state.attemptsOf[id]) state.attemptsOf[id] = { error: error.message };
    }
    render();
  }

  // ============================================================ RESULTS WALL
  //
  // "Natijalar va fikrlar" (2026-11-03): reviews of the website that you
  // write, and the real exam certificates students upload, which appear on
  // the public page once you approve them. The student gets a message either
  // way.

  async function loadWallAdmin({ quiet = false } = {}) {
    if (!quiet) state.wallLoading = true;
    try { state.wall = await api('/admin/wall'); state.wallError = ''; }
    catch (error) { state.wallError = error.message; }
    state.wallLoading = false;
    render();
  }

  const wallDate = at => (at ? new Date(at).toLocaleDateString(undefined, { day: 'numeric', month: 'short', year: 'numeric' }) : '');

  function wallCard() {
    if (!state.wall && !state.wallLoading && !state.wallError) loadWallAdmin();
    const w = state.wall;
    if (!w) return `<div class="card" style="margin-top:20px">${state.wallError ? `<p class="error">${esc(state.wallError)}</p>` : '<p class="muted">Loading…</p>'}</div>`;
    const f = state.wallEdit || null;
    const score = (c, k, label) => (c[k] != null ? `<span class="wa-score"><b>${esc(c[k])}</b> ${label}</span>` : '');
    const certRow = c => `<div class="wa-cert is-${esc(c.status)}">
      <button class="wa-thumb" data-wall-zoom="${esc(c.photo)}" title="Open the certificate"><img data-wall-img="${esc(c.photo)}" alt=""></button>
      <div class="wa-cert-body">
        <div><strong>${esc(c.name)}</strong> <span class="tag">${esc(c.level)}</span>
          <span class="tag ${c.status === 'approved' ? 'tag-live' : c.status === 'rejected' ? 'tag-warn' : 'tag-writing'}">${esc(c.status)}</span></div>
        <div class="muted" style="font-size:13px">${c.user ? `${esc(c.user.email)} · ` : ''}exam ${esc(c.examMonth || '—')} · sent ${esc(wallDate(c.submittedAt))}</div>
        <div class="wa-scores">${score(c, 'overall', 'overall')}${score(c, 'speaking', 'speaking')}${score(c, 'writing', 'writing')}${score(c, 'listening', 'listening')}${score(c, 'reading', 'reading')}</div>
        ${c.story ? `<p class="wa-story">“${esc(c.story)}”</p>` : ''}
        ${c.status === 'rejected' && c.reason ? `<p class="muted" style="font-size:13px">Reason: ${esc(c.reason)}</p>` : ''}
        <div class="row" style="gap:6px;flex-wrap:wrap;margin-top:6px">
          ${c.status !== 'approved' ? `<button class="btn btn-sm" data-wall-cert="approve" data-id="${esc(c.id)}">✓ Approve — show on the page</button>` : `<button class="btn btn-ghost btn-sm" data-wall-cert="hide" data-id="${esc(c.id)}">Hide from the page</button>`}
          ${c.status !== 'rejected' ? `<button class="btn btn-ghost btn-sm" data-wall-cert="reject" data-id="${esc(c.id)}">Reject…</button>` : ''}
          <button class="btn btn-ghost btn-sm" data-wall-cert="delete" data-id="${esc(c.id)}">Delete</button>
        </div>
      </div></div>`;
    const reviewRow = r => `<div class="wa-review">
      <div class="wa-review-head"><strong>${esc(r.name)}</strong>${r.label ? ` <span class="muted">· ${esc(r.label)}</span>` : ''}
        <span style="color:#f5b301;margin-left:6px">${'★'.repeat(r.stars)}</span>
        ${r.pinned ? '<span class="tag tag-writing">pinned</span>' : ''}${r.published ? '' : '<span class="tag tag-draft">hidden</span>'}</div>
      <p>${esc(r.text)}</p>
      <div class="row" style="gap:6px"><button class="btn btn-ghost btn-sm" data-wall-review="edit" data-id="${esc(r.id)}">Edit</button>
        <button class="btn btn-ghost btn-sm" data-wall-review="delete" data-id="${esc(r.id)}">Delete</button></div></div>`;
    const form = f ? `<form class="wa-form" id="wall-review-form">
        <h3 style="font-size:16px">${f.id ? 'Edit review' : 'New review'}</h3>
        <div class="row" style="gap:10px;flex-wrap:wrap">
          <label class="field" style="flex:1;min-width:180px"><span>Student's name</span><input id="wr-name" maxlength="60" value="${esc(f.name || '')}" required></label>
          <label class="field" style="flex:1;min-width:180px"><span>Line under the name (optional)</span><input id="wr-label" maxlength="60" placeholder="e.g. B2 · Speaking 62" value="${esc(f.label || '')}"></label>
          <label class="field" style="width:110px"><span>Stars</span><select id="wr-stars">${[5, 4, 3, 2, 1].map(n => `<option ${Number(f.stars || 5) === n ? 'selected' : ''}>${n}</option>`).join('')}</select></label>
        </div>
        <label class="field"><span>What the student said</span><textarea id="wr-text" rows="4" maxlength="1200" required>${esc(f.text || '')}</textarea></label>
        <label class="field"><span>Photo (optional)</span><input type="file" id="wr-photo" accept="image/*">${f.photoUrl ? `<label class="muted" style="font-size:13px"><input type="checkbox" id="wr-nophoto"> remove the current photo</label>` : ''}</label>
        <div class="row" style="gap:14px;flex-wrap:wrap">
          <label class="muted"><input type="checkbox" id="wr-published" ${f.published !== false ? 'checked' : ''}> Show on the page</label>
          <label class="muted"><input type="checkbox" id="wr-pinned" ${f.pinned ? 'checked' : ''}> Pin to the top</label>
        </div>
        <div class="row" style="gap:8px"><button class="btn btn-sm" type="submit" ${state.wallSaving ? 'disabled' : ''}>${state.wallSaving ? 'Saving…' : 'Save review'}</button>
          <button class="btn btn-ghost btn-sm" type="button" data-wall-review="cancel">Cancel</button></div>
      </form>` : `<button class="btn btn-sm" data-wall-review="new">＋ Add a review</button>`;
    return `<div class="card" style="margin-top:20px">
        <div class="row" style="justify-content:space-between;flex-wrap:wrap;gap:8px">
          <h2 style="font-size:18px">Exam certificates from students ${w.pending ? `<span class="tag tag-writing">${w.pending} waiting</span>` : ''}</h2>
          <a class="btn btn-ghost btn-sm" href="/?page=wall" target="_blank" rel="noopener">Open the public page ↗</a>
        </div>
        <p class="muted" style="margin-top:6px;font-size:14px">Students upload these from <em>Profil → Natijamni yuklash</em>. Check the photo is a real certificate and that no passport number shows, then approve it — it appears on the public page and the student gets a message.</p>
        <div class="wa-list">${w.certificates.length ? w.certificates.map(certRow).join('') : '<p class="muted">No certificates yet.</p>'}</div>
      </div>
      <div class="card" style="margin-top:20px">
        <h2 style="font-size:18px">Reviews of the website</h2>
        <p class="muted" style="margin-top:6px;font-size:14px">Write what a student said about English Hub (from Telegram, the support chat, in class…). Everyone sees these on the public page.</p>
        <div style="margin-top:12px">${form}</div>
        <div class="wa-list">${w.reviews.map(reviewRow).join('') || '<p class="muted">No reviews yet.</p>'}</div>
      </div>
      ${state.wallZoom ? `<div class="wa-zoom" data-wall-unzoom><img data-wall-img="${esc(state.wallZoom)}" alt=""></div>` : ''}`;
  }

  /** Admin photos need the sign-in token: fetch, then show as a blob. */
  const wallImgCache = new Map();
  function paintWallImages() {
    root.querySelectorAll('[data-wall-img]').forEach(async img => {
      const url = img.dataset.wallImg;
      img.removeAttribute('data-wall-img');
      try {
        let src = wallImgCache.get(url);
        if (!src) {
          const res = await fetch(url, { headers: { Authorization: `Bearer ${state.token}` } });
          if (!res.ok) throw new Error(String(res.status));
          src = URL.createObjectURL(await res.blob());
          wallImgCache.set(url, src);
        }
        img.src = src;
      } catch { img.alt = 'Photo unavailable'; }
    });
  }

  function readFileAsShrunkDataUrl(file, max = 900) {
    return new Promise((resolve, reject) => {
      const img = new Image();
      img.onload = () => {
        const scale = Math.min(1, max / img.naturalWidth, max / img.naturalHeight);
        const c = document.createElement('canvas');
        c.width = Math.round(img.naturalWidth * scale); c.height = Math.round(img.naturalHeight * scale);
        const g = c.getContext('2d'); g.fillStyle = '#fff'; g.fillRect(0, 0, c.width, c.height); g.drawImage(img, 0, 0, c.width, c.height);
        URL.revokeObjectURL(img.src);
        // the server takes up to 1.2 MB: lower the quality until it fits
        let q = 0.85; let out = c.toDataURL('image/jpeg', q);
        while (out.length > 1500000 && q > 0.4) { q -= 0.1; out = c.toDataURL('image/jpeg', q); }
        resolve(out);
      };
      img.onerror = () => reject(new Error('That picture could not be opened'));
      img.src = URL.createObjectURL(file);
    });
  }

  function wireWallAdmin() {
    paintWallImages();
    root.querySelectorAll('[data-wall-zoom]').forEach(el => el.addEventListener('click', () => setState({ wallZoom: el.dataset.wallZoom })));
    root.querySelector('[data-wall-unzoom]')?.addEventListener('click', () => setState({ wallZoom: null }));
    root.querySelectorAll('[data-wall-cert]').forEach(el => el.addEventListener('click', async () => {
      const action = el.dataset.wallCert;
      const id = el.dataset.id;
      let body = {};
      if (action === 'reject') {
        const reason = window.prompt('Why is it not approved? The student sees this (e.g. "the photo is blurry", "the passport number shows").', '');
        if (reason === null) return;
        body = { reason };
      }
      if (action === 'delete' && !window.confirm('Delete this certificate for good? The student is not told.')) return;
      el.disabled = true;
      try {
        state.wall = action === 'delete'
          ? await api(`/admin/wall/certificates/${id}`, { method: 'DELETE' })
          : await api(`/admin/wall/certificates/${id}/${action}`, { method: 'POST', body });
        state.notice = action === 'approve' ? 'Approved — it is on the public page, and the student got a message.' : action === 'reject' ? 'Rejected — the student got a message with the reason.' : '';
        render();
      } catch (error) { setState({ error: error.message }); }
    }));
    root.querySelectorAll('[data-wall-review]').forEach(el => el.addEventListener('click', async () => {
      const act = el.dataset.wallReview;
      if (act === 'new') return setState({ wallEdit: { stars: 5, published: true } });
      if (act === 'cancel') return setState({ wallEdit: null });
      const r = state.wall.reviews.find(x => x.id === el.dataset.id);
      if (act === 'edit' && r) return setState({ wallEdit: { ...r, photoUrl: r.photo } });
      if (act === 'delete' && r && window.confirm(`Delete the review from ${r.name}?`)) {
        try { state.wall = await api(`/admin/wall/reviews/${r.id}`, { method: 'DELETE' }); render(); }
        catch (error) { setState({ error: error.message }); }
      }
    }));
    document.getElementById('wall-review-form')?.addEventListener('submit', async event => {
      event.preventDefault();
      const f = state.wallEdit || {};
      const v = id => document.getElementById(id);
      const body = {
        name: v('wr-name').value, label: v('wr-label').value, text: v('wr-text').value,
        stars: Number(v('wr-stars').value), published: v('wr-published').checked, pinned: v('wr-pinned').checked,
        removePhoto: Boolean(v('wr-nophoto')?.checked)
      };
      // Read the photo BEFORE anything redraws the form: a redraw empties the file box.
      const file = v('wr-photo')?.files?.[0];
      setState({ wallSaving: true, wallEdit: { ...f, ...body } });
      try {
        if (file) body.photo = await readFileAsShrunkDataUrl(file);
        await api(f.id ? `/admin/wall/reviews/${f.id}` : '/admin/wall/reviews', { method: f.id ? 'PATCH' : 'POST', body });
        state.wallEdit = null;
        state.notice = 'Review saved.';
        await loadWallAdmin({ quiet: true });
      } catch (error) { state.error = error.message; }
      setState({ wallSaving: false });
    });
  }

  // ======================================================= DO'STLAR MODERATION
  //
  // Friends' chats are private: you see a message only when someone reports
  // it (with the messages around it), and the posts and stories students
  // share with their friends.

  async function loadSocialAdmin() {
    state.socialLoading = true;
    try { state.social = await api('/admin/social'); state.socialError = ''; }
    catch (error) { state.socialError = error.message; }
    state.socialLoading = false;
    render();
  }

  function socialCard() {
    if (!state.social && !state.socialLoading && !state.socialError) loadSocialAdmin();
    const s = state.social;
    if (!s) return `<div class="card" style="margin-top:20px">${state.socialError ? `<p class="error">${esc(state.socialError)}</p>` : '<p class="muted">Loading…</p>'}</div>`;
    const who = u => (u ? `${esc(u.name)} <span class="muted">(${esc(u.email)})</span>${u.blocked ? ' <span class="tag tag-draft">blocked</span>' : ''}` : '—');
    const ctx = r => (r.context || []).map(m => `<div class="wa-ctx ${m.reported ? 'is-reported' : ''}">
        <span class="muted">${esc(m.from || '')}${m.at ? ` · ${new Date(m.at).toLocaleString()}` : ''}</span>
        ${m.removed ? '<em class="muted">removed</em>' : ''}
        ${m.text ? `<div>${esc(m.text)}</div>` : ''}${m.original && m.original !== m.text ? `<div class="muted" style="font-size:12px">typed: ${esc(m.original)}</div>` : ''}
        ${m.photo ? `<img class="wa-ctx-img" data-wall-img="${esc(m.photo)}" alt="">` : ''}
        ${m.audio ? `<button class="btn btn-ghost btn-sm" data-social-audio="${esc(m.audio)}">▶ Play voice message</button>` : ''}</div>`).join('');
    const reports = s.reports.map(r => `<div class="wa-report ${r.status === 'done' ? 'is-done' : ''}">
        <div><span class="tag ${r.status === 'open' ? 'tag-warn' : 'tag-draft'}">${esc(r.status)}</span> <strong>${esc(r.kind)}</strong> reported ${esc(new Date(r.at).toLocaleString())}</div>
        <div style="font-size:14px">By ${who(r.by)} · about ${who(r.about)}</div>
        ${r.reason ? `<div style="font-size:14px">Reason: “${esc(r.reason)}”</div>` : ''}
        ${r.context ? `<div class="wa-ctx-list">${ctx(r)}</div>` : ''}
        ${r.status === 'open' ? `<div class="row" style="gap:6px;margin-top:8px;flex-wrap:wrap">
          ${r.kind !== 'user' ? `<button class="btn btn-sm" data-social-report="remove" data-id="${esc(r.id)}">Remove it</button>` : ''}
          <button class="btn btn-ghost btn-sm" data-social-report="done" data-id="${esc(r.id)}">Nothing to do — close</button>
          ${r.about ? `<span class="muted" style="font-size:13px">To stop this student everywhere: Accounts &amp; access → Block.</span>` : ''}</div>` : ''}
      </div>`).join('');
    const posts = s.posts.map(p => `<div class="wa-post">
        ${p.photo ? `<img data-wall-img="${esc(p.photo)}" alt="">` : '<div class="wa-post-text">✍️</div>'}
        <div><strong style="font-size:13px">${esc(p.user?.name || '?')}</strong> <span class="tag">${esc(p.kind)}</span>
          <div class="muted" style="font-size:12px">${esc(new Date(p.at).toLocaleString())} · ♥ ${p.likes}</div>
          ${p.text ? `<div style="font-size:13px">${esc(p.text)}</div>` : ''}
          <button class="btn btn-ghost btn-sm" data-social-post-delete="${esc(p.id)}">Delete</button></div></div>`).join('');
    const c = s.counts;
    return `<div class="card" style="margin-top:20px">
        <h2 style="font-size:18px">Do'stlar — friends, chats and posts</h2>
        <p class="muted" style="margin-top:6px;font-size:14px">${c.friendships} friendships · ${c.chats} chats · ${c.messagesToday} messages and ${c.commentsToday ?? 0} comments in the last 24 h · ${c.posts} posts · ${c.stories} live stories.
          Private chats stay private — you see a message only when a student reports it.</p>
      </div>
      <div class="card" style="margin-top:20px">
        <h2 style="font-size:18px">Reports ${s.open ? `<span class="tag tag-warn">${s.open} open</span>` : ''}</h2>
        <div class="wa-list">${reports || '<p class="muted">No reports. 🎉</p>'}</div>
      </div>
      <div class="card" style="margin-top:20px">
        <h2 style="font-size:18px">Latest posts and stories</h2>
        <div class="wa-posts">${posts || '<p class="muted">Nothing shared yet.</p>'}</div>
      </div>`;
  }

  function wireSocialAdmin() {
    root.querySelectorAll('[data-social-report]').forEach(el => el.addEventListener('click', async () => {
      el.disabled = true;
      try { state.social = await api(`/admin/social/reports/${el.dataset.id}/${el.dataset.socialReport}`, { method: 'POST' }); render(); }
      catch (error) { setState({ error: error.message }); }
    }));
    root.querySelectorAll('[data-social-post-delete]').forEach(el => el.addEventListener('click', async () => {
      if (!window.confirm('Delete this post for good? The student is not told.')) return;
      try { state.social = await api(`/admin/social/posts/${el.dataset.socialPostDelete}`, { method: 'DELETE' }); render(); }
      catch (error) { setState({ error: error.message }); }
    }));
    root.querySelectorAll('[data-social-audio]').forEach(el => el.addEventListener('click', async () => {
      try {
        const res = await fetch(el.dataset.socialAudio, { headers: { Authorization: `Bearer ${state.token}` } });
        if (!res.ok) throw new Error(String(res.status));
        new Audio(URL.createObjectURL(await res.blob())).play();
      } catch { setState({ error: 'The voice message could not be played.' }); }
    }));
  }

  // ============================================================ SITE NEWS
  //
  // "Sayt yangiliklari" on the students' Home screen (2026-11-03): changes,
  // updates, events, students' results. The newest shows open, older ones
  // fold. "Who sees it" starts at your test profile only; switch it to every
  // student when you are happy with it.

  const NEWS_KIND_LABEL = { news: '📢 News', update: '✨ Update', event: '🎉 Event', results: '🏆 Results' };

  async function loadNewsAdmin() {
    state.newsLoading = true;
    try { state.newsAdmin = await api('/admin/news'); state.newsError = ''; }
    catch (error) { state.newsError = error.message; }
    state.newsLoading = false;
    render();
  }

  // ------------------------------------------------------------ Materials
  //
  // "Materiallar" for students (2026-11-07): upload a file or paste a link,
  // file it in a folder (Speaking, Writing, Reading, Listening …) and a
  // sub-folder, and students find it under Testlar → Materiallar.

  const MT_KIND_ICON = { pdf: '📄', word: '📝', slides: '📊', sheet: '📈', image: '🖼', audio: '🎧', video: '🎬', link: '🔗' };
  const mtBytes = b => (!b ? '' : b > 1048576 ? `${(b / 1048576).toFixed(1)} MB` : `${Math.max(1, Math.round(b / 1024))} KB`);

  async function loadMaterialsAdmin() {
    state.mtLoading = true;
    try { state.mtAdmin = await api('/admin/materials'); state.mtError = ''; }
    catch (error) { state.mtError = error.message; }
    state.mtLoading = false;
    render();
  }

  function materialsAdminCard() {
    if (!state.mtAdmin && !state.mtLoading && !state.mtError) loadMaterialsAdmin();
    const d = state.mtAdmin;
    if (!d) return `<div class="card" style="margin-top:20px">${state.mtError ? `<p class="error">${esc(state.mtError)}</p>` : '<p class="muted">Loading…</p>'}</div>`;
    const f = state.mtForm;
    const folderOf = key => d.folders.find(x => x.key === key) || d.folders[0];
    const sectionsFor = key => [...new Set([...(folderOf(key).sections || []), ...d.items.filter(i => i.folder === key).map(i => i.section).filter(Boolean)])];
    const levelSel = (id, v) => `<select id="${id}">${d.levels.map(l => `<option value="${l}" ${v === l ? 'selected' : ''}>${l === 'all' ? 'All levels' : l}</option>`).join('')}</select>`;
    const form = f ? `<form class="wa-form mt-form" id="mt-form">
        <h3 style="font-size:16px">Add a material</h3>
        <div class="row" style="gap:10px;flex-wrap:wrap">
          <label class="field" style="width:200px"><span>Folder</span><select id="mf-folder">${d.folders.map(x => `<option value="${x.key}" ${f.folder === x.key ? 'selected' : ''}>${x.icon} ${esc(x.title)}</option>`).join('')}</select></label>
          <label class="field" style="flex:1;min-width:200px"><span>Sub-folder (choose or type a new one)</span>
            <input id="mf-section" list="mf-sections" maxlength="60" value="${esc(f.section || '')}" placeholder="e.g. Part 3">
            <datalist id="mf-sections">${sectionsFor(f.folder).map(s => `<option value="${esc(s)}">`).join('')}</datalist></label>
          <label class="field" style="width:140px"><span>Level</span>${levelSel('mf-level', f.level || 'all')}</label>
        </div>
        <label class="field"><span>Title</span><input id="mf-title" maxlength="140" required value="${esc(f.title || '')}" placeholder="e.g. Part 3 — 50 useful linking phrases"></label>
        <label class="field"><span>Short description (optional)</span><input id="mf-desc" maxlength="400" value="${esc(f.description || '')}"></label>
        <div class="row" style="gap:10px;flex-wrap:wrap;align-items:flex-end">
          <label class="field" style="flex:1;min-width:220px"><span>File — PDF, Word, PowerPoint, Excel, picture (20 MB) · MP3/M4A audio, MP4 video (30 MB)</span>
            <input type="file" id="mf-file" accept=".pdf,.doc,.docx,.ppt,.pptx,.xls,.xlsx,image/*,.mp3,.m4a,.ogg,.wav,.mp4"></label>
          <span class="muted" style="padding-bottom:10px">or</span>
          <label class="field" style="flex:1;min-width:220px"><span>Link (YouTube, Telegram post, website)</span><input id="mf-url" type="url" placeholder="https://…" value="${esc(f.url || '')}"></label>
        </div>
        <div class="row" style="gap:16px;flex-wrap:wrap">
          <label class="muted"><input type="checkbox" id="mf-premium" ${f.premium ? 'checked' : ''}> 👑 Premium students only</label>
          <label class="muted"><input type="checkbox" id="mf-hidden" ${f.hidden ? 'checked' : ''}> Hidden for now</label>
          <label class="muted"><input type="checkbox" id="mf-notify" ${f.notify ? 'checked' : ''}> 🔔 Notify students</label>
        </div>
        <div class="row" style="gap:8px"><button class="btn btn-sm" type="submit" ${state.mtBusy ? 'disabled' : ''}>${state.mtBusy ? 'Uploading…' : 'Add material'}</button>
          <button class="btn btn-ghost btn-sm" type="button" data-mt-act="cancel">Cancel</button></div>
      </form>` : `<button class="btn btn-sm" style="margin-top:12px" data-mt-act="new">＋ Add material</button>`;

    const row = i => {
      const editing = state.mtEdit === i.id;
      const meta = [i.kind === 'link' ? 'Link' : (i.ext || '').toUpperCase(), mtBytes(i.size), i.level === 'all' ? 'All levels' : i.level, `${i.views} open${i.views === 1 ? '' : 's'} · ${i.students} student${i.students === 1 ? '' : 's'}`].filter(Boolean).join(' · ');
      const edit = editing ? `<form class="mt-edit" data-mt-editform="${esc(i.id)}">
          <div class="row" style="gap:8px;flex-wrap:wrap">
            <input id="me-title" maxlength="140" value="${esc(i.title)}" style="flex:2;min-width:200px" aria-label="Title">
            <input id="me-section" list="mf-sections-${esc(i.id)}" maxlength="60" value="${esc(i.section)}" style="flex:1;min-width:140px" aria-label="Sub-folder" placeholder="Sub-folder">
            <datalist id="mf-sections-${esc(i.id)}">${sectionsFor(i.folder).map(s => `<option value="${esc(s)}">`).join('')}</datalist>
            ${levelSel('me-level', i.level)}
          </div>
          <input id="me-desc" maxlength="400" value="${esc(i.description)}" placeholder="Short description" style="width:100%;margin-top:6px">
          ${i.kind === 'link' ? `<input id="me-url" type="url" value="${esc(i.url)}" style="width:100%;margin-top:6px" aria-label="Link">` : ''}
          <div class="row" style="gap:6px;margin-top:6px"><button class="btn btn-sm" type="submit">Save</button><button class="btn btn-ghost btn-sm" type="button" data-mt-act="edit-cancel">Cancel</button></div>
        </form>` : '';
      return `<div class="mt-arow ${i.hidden ? 'is-hidden' : ''}">
          <span class="mt-aic">${MT_KIND_ICON[i.kind] || '📄'}</span>
          <div class="mt-abody"><strong>${esc(i.title)}</strong>${i.premium ? ' <span class="tag" style="background:#fff6da;color:#a86400">👑 Premium</span>' : ''}${i.hidden ? ' <span class="tag tag-draft">hidden</span>' : ''}${i.isNew ? ' <span class="tag tag-live">new</span>' : ''}
            <div class="muted" style="font-size:12px">${esc(meta)}</div>${edit}</div>
          <div class="mt-aacts">
            ${i.href ? `<a class="btn btn-ghost btn-sm" href="${esc(i.href)}" target="_blank" rel="noopener">Open</a>` : ''}
            <button class="btn btn-ghost btn-sm" data-mt-act="up" data-id="${esc(i.id)}" title="Move up">↑</button>
            <button class="btn btn-ghost btn-sm" data-mt-act="down" data-id="${esc(i.id)}" title="Move down">↓</button>
            <button class="btn btn-ghost btn-sm" data-mt-act="edit" data-id="${esc(i.id)}">Edit</button>
            <button class="btn btn-ghost btn-sm" data-mt-act="${i.hidden ? 'show' : 'hide'}" data-id="${esc(i.id)}">${i.hidden ? 'Show' : 'Hide'}</button>
            <button class="btn btn-ghost btn-sm" data-mt-act="${i.premium ? 'free' : 'premium'}" data-id="${esc(i.id)}" title="${i.premium ? 'Open it to every student' : 'Premium students only'}">${i.premium ? 'Make free' : '👑'}</button>
            <button class="btn btn-ghost btn-sm" data-mt-act="delete" data-id="${esc(i.id)}">Delete</button>
          </div></div>`;
    };
    const lists = d.folders.map(fd => {
      const items = d.items.filter(i => i.folder === fd.key);
      if (!items.length) return '';
      const secs = [...new Set(items.map(i => i.section))];
      return `<div class="mt-afolder"><h3>${fd.icon} ${esc(fd.title)} <span class="muted" style="font-weight:400;font-size:13px">${plural(items.length, 'material')}</span></h3>
        ${secs.map(s => `<div class="mt-asec">${s ? `<div class="mt-asec-t">${esc(s)}</div>` : ''}${items.filter(i => i.section === s).map(row).join('')}</div>`).join('')}</div>`;
    }).join('');
    return `<div class="card" style="margin-top:20px">
        <h2 style="font-size:18px">Materials</h2>
        <p class="muted" style="margin-top:6px;font-size:14px">Students find these under <b>Testlar → Materiallar</b>, in folders by skill. Only signed-in students can open them; 👑 items only Premium students.</p>
        ${form}
        <div class="mt-alist">${lists || '<p class="muted" style="margin-top:12px">No materials yet — add the first one.</p>'}</div>
      </div>`;
  }

  function wireMaterialsAdmin() {
    root.querySelectorAll('[data-mt-act]').forEach(el => el.addEventListener('click', async () => {
      const act = el.dataset.mtAct;
      const id = el.dataset.id;
      if (act === 'new') return setState({ mtForm: { folder: 'speaking', level: 'all' } });
      if (act === 'cancel') return setState({ mtForm: null });
      if (act === 'edit') return setState({ mtEdit: id });
      if (act === 'edit-cancel') return setState({ mtEdit: null });
      const item = state.mtAdmin.items.find(i => i.id === id);
      try {
        if (act === 'up' || act === 'down') state.mtAdmin = await api(`/admin/materials/${id}/move`, { method: 'POST', body: { dir: act } });
        else if (act === 'hide' || act === 'show') state.mtAdmin = await api(`/admin/materials/${id}`, { method: 'PATCH', body: { hidden: act === 'hide' } });
        else if (act === 'premium' || act === 'free') state.mtAdmin = await api(`/admin/materials/${id}`, { method: 'PATCH', body: { premium: act === 'premium' } });
        else if (act === 'delete') {
          if (!window.confirm(`Delete “${item?.title || 'this material'}”? Students will no longer see it.`)) return;
          state.mtAdmin = await api(`/admin/materials/${id}`, { method: 'DELETE' });
        }
        render();
      } catch (error) { setState({ error: error.message }); }
    }));
    // The sub-folder suggestions follow the chosen folder.
    document.getElementById('mf-folder')?.addEventListener('change', e => {
      const keep = id => document.getElementById(id)?.value;
      state.mtForm = { ...state.mtForm, folder: e.target.value, section: '', title: keep('mf-title'), description: keep('mf-desc'), url: keep('mf-url'), level: keep('mf-level') };
      render();
    });
    document.getElementById('mt-form')?.addEventListener('submit', async event => {
      event.preventDefault();
      const v = id => document.getElementById(id);
      const file = v('mf-file')?.files?.[0] || null;        // read before anything redraws the form
      const url = v('mf-url').value.trim();
      const fields = {
        folder: v('mf-folder').value, section: v('mf-section').value, title: v('mf-title').value, description: v('mf-desc').value,
        level: v('mf-level').value, premium: v('mf-premium').checked, hidden: v('mf-hidden').checked, notify: v('mf-notify').checked, url
      };
      if (!file && !url) return setState({ error: 'Choose a file or paste a link.' });
      if (file && file.size > 30 * 1048576) return setState({ error: 'That file is bigger than 30 MB.' });
      const form = new FormData();
      for (const [k, val] of Object.entries(fields)) form.append(k, String(val));
      if (file) form.append('file', file, file.name);
      state.mtForm = fields;
      setState({ mtBusy: true, error: '' });
      try {
        const out = await api('/admin/materials', { method: 'POST', form });
        state.mtAdmin = { folders: out.folders, levels: out.levels, items: out.items };
        setState({ mtBusy: false, mtForm: null, notice: `Added “${out.item.title}”${fields.notify && !fields.hidden ? ' — students are being notified.' : '.'}` });
      } catch (error) { setState({ mtBusy: false, error: error.message }); }
    });
    root.querySelectorAll('[data-mt-editform]').forEach(form => form.addEventListener('submit', async event => {
      event.preventDefault();
      const v = id => form.querySelector(`#${id}`);
      const body = { title: v('me-title').value, section: v('me-section').value, level: v('me-level').value, description: v('me-desc').value };
      if (v('me-url')) body.url = v('me-url').value;
      try { state.mtAdmin = await api(`/admin/materials/${form.dataset.mtEditform}`, { method: 'PATCH', body }); setState({ mtEdit: null }); }
      catch (error) { setState({ error: error.message }); }
    }));
  }

  function newsAdminCard() {
    if (!state.newsAdmin && !state.newsLoading && !state.newsError) loadNewsAdmin();
    const d = state.newsAdmin;
    if (!d) return `<div class="card" style="margin-top:20px">${state.newsError ? `<p class="error">${esc(state.newsError)}</p>` : '<p class="muted">Loading…</p>'}</div>`;
    const f = state.newsEdit;
    const testLinked = state.testAcc?.linked;
    const audience = `<div class="card" style="margin-top:20px">
        <h2 style="font-size:18px">Who sees “Sayt yangiliklari”</h2>
        <div class="na-aud">
          <button class="na-aud-btn ${d.audience === 'test' ? 'is-on' : ''}" data-news-audience="test"><b>🧪 Only my test profile</b><span>${testLinked ? esc(testLinked.email) : 'Link it first: 🧪 Test profile in the top bar'}</span></button>
          <button class="na-aud-btn ${d.audience === 'all' ? 'is-on' : ''}" data-news-audience="all"><b>👥 Every student</b><span>On everyone’s Home screen</span></button>
        </div>
        <p class="muted" style="font-size:13px;margin-top:8px">Try it on your test profile first; when it looks right, choose “Every student”. Admin accounts always see it.</p>
      </div>`;
    const form = f ? `<form class="wa-form" id="news-form" style="margin-top:12px">
        <h3 style="font-size:16px">${f.id ? 'Edit news' : 'New news'}</h3>
        <div class="row" style="gap:10px;flex-wrap:wrap">
          <label class="field" style="width:170px"><span>Type</span><select id="nf-kind">${Object.entries(NEWS_KIND_LABEL).map(([k, l]) => `<option value="${k}" ${f.kind === k ? 'selected' : ''}>${l}</option>`).join('')}</select></label>
          <label class="field" style="flex:1;min-width:220px"><span>Title</span><input id="nf-title" maxlength="140" value="${esc(f.title || '')}" required></label>
        </div>
        <label class="field"><span>Text (Uzbek or English — new lines are kept)</span><textarea id="nf-text" rows="6" maxlength="4000">${esc(f.text || '')}</textarea></label>
        <label class="field"><span>Photo (optional)</span>${f.photo ? `<img class="na-thumb" data-wall-img="${esc(f.photo)}" alt="">` : ''}<input type="file" id="nf-photo" accept="image/*">${f.photo ? `<label class="muted" style="font-size:13px"><input type="checkbox" id="nf-nophoto"> remove the current photo</label>` : ''}</label>
        <div class="row" style="gap:14px;flex-wrap:wrap">
          <label class="muted"><input type="checkbox" id="nf-published" ${f.published !== false ? 'checked' : ''}> Show it</label>
          <label class="muted"><input type="checkbox" id="nf-pinned" ${f.pinned ? 'checked' : ''}> Keep it at the top (pinned)</label>
        </div>
        <div class="row" style="gap:8px"><button class="btn btn-sm" type="submit" ${state.newsSaving ? 'disabled' : ''}>${state.newsSaving ? 'Saving…' : f.id ? 'Save' : 'Publish'}</button>
          <button class="btn btn-ghost btn-sm" type="button" data-news-act="cancel">Cancel</button></div>
      </form>` : `<button class="btn btn-sm" style="margin-top:12px" data-news-act="new">＋ Write news</button>`;
    const rows = d.news.map((n, i) => `<div class="wa-review">
        <div class="wa-review-head"><span class="tag">${esc(NEWS_KIND_LABEL[n.kind] || n.kind)}</span> <strong>${esc(n.title)}</strong>
          ${i === 0 && n.published ? '<span class="tag tag-live">shown open</span>' : ''}${n.pinned ? ' <span class="tag tag-writing">pinned</span>' : ''}${n.published ? '' : ' <span class="tag tag-draft">hidden</span>'}
          <span class="muted" style="font-size:12px;margin-left:6px">${esc(new Date(n.at).toLocaleString())}</span></div>
        ${n.photo ? `<img class="na-thumb" data-wall-img="${esc(n.photo)}" alt="">` : ''}
        ${n.text ? `<p>${esc(n.text.length > 220 ? `${n.text.slice(0, 220)}…` : n.text)}</p>` : ''}
        <div class="row" style="gap:6px"><button class="btn btn-ghost btn-sm" data-news-act="edit" data-id="${esc(n.id)}">Edit</button>
          <button class="btn btn-ghost btn-sm" data-news-act="delete" data-id="${esc(n.id)}">Delete</button></div></div>`).join('');
    return `${audience}
      <div class="card" style="margin-top:20px">
        <h2 style="font-size:18px">News</h2>
        <p class="muted" style="margin-top:6px;font-size:14px">The newest appears open at the top of students’ Home screen; older ones fold into one line each and open on a tap.</p>
        ${form}
        <div class="wa-list">${rows || '<p class="muted">No news yet.</p>'}</div>
      </div>`;
  }

  function wireNewsAdmin() {
    root.querySelectorAll('[data-news-audience]').forEach(el => el.addEventListener('click', async () => {
      const value = el.dataset.newsAudience;
      if (value === 'all' && !window.confirm('Show “Sayt yangiliklari” to every student now?')) return;
      try {
        await api('/admin/news/audience', { method: 'PUT', body: { audience: value } });
        state.newsAdmin.audience = value;
        state.notice = value === 'all' ? 'Every student now sees the news on Home.' : 'Only your test profile sees the news now.';
        render();
      } catch (error) { setState({ error: error.message }); }
    }));
    root.querySelectorAll('[data-news-act]').forEach(el => el.addEventListener('click', async () => {
      const act = el.dataset.newsAct;
      if (act === 'new') return setState({ newsEdit: { kind: 'news', published: true } });
      if (act === 'cancel') return setState({ newsEdit: null });
      const n = state.newsAdmin.news.find(x => x.id === el.dataset.id);
      if (act === 'edit' && n) return setState({ newsEdit: { ...n } });
      if (act === 'delete' && n && window.confirm(`Delete “${n.title}”?`)) {
        try { await api(`/admin/news/${n.id}`, { method: 'DELETE' }); await loadNewsAdmin(); }
        catch (error) { setState({ error: error.message }); }
      }
    }));
    document.getElementById('news-form')?.addEventListener('submit', async event => {
      event.preventDefault();
      const f = state.newsEdit || {};
      const v = id => document.getElementById(id);
      const body = {
        kind: v('nf-kind').value, title: v('nf-title').value, text: v('nf-text').value,
        published: v('nf-published').checked, pinned: v('nf-pinned').checked, removePhoto: Boolean(v('nf-nophoto')?.checked)
      };
      // Read the photo BEFORE anything redraws the form: a redraw empties the file box.
      const file = v('nf-photo')?.files?.[0];
      setState({ newsSaving: true, newsEdit: { ...f, ...body } });
      try {
        if (file) body.photo = await readFileAsShrunkDataUrl(file, 1280);
        await api(f.id ? `/admin/news/${f.id}` : '/admin/news', { method: f.id ? 'PATCH' : 'POST', body });
        state.newsEdit = null;
        state.notice = f.id ? 'News saved.' : (state.newsAdmin.audience === 'test' ? 'Published — open your 🧪 Test profile to see it on Home.' : 'Published — it is on every student’s Home screen.');
        await loadNewsAdmin();
      } catch (error) { state.error = error.message; }
      setState({ newsSaving: false });
    });
  }

  // ============================================================ TEST PROFILE
  //
  // One click from the teacher panel to the site as your own student test
  // account, and one click back (2026-11-03). Linked once with that account's
  // email and password; only this admin account can use the link.

  async function loadTestAccount() {
    try { state.testAcc = await api('/admin/test-account'); render(); } catch { /* the button simply offers to link */ }
  }

  function testPanel() {
    const linked = state.testAcc?.linked;
    return `<div class="tp-panel card">
      <div class="row" style="justify-content:space-between;gap:8px"><h2 style="font-size:17px">🧪 Test profile</h2>
        <button class="btn btn-ghost btn-sm" data-action="test-panel">Close</button></div>
      ${linked ? `<p style="margin-top:8px">Linked to <strong>${esc(linked.email)}</strong>. <em>🧪 Test profile</em> in the top bar opens the site as this student; a bar at the top of the site brings you back here.</p>
        <div class="row" style="gap:8px;margin-top:12px"><button class="btn btn-sm" data-action="test-switch">Open the site as the test profile</button>
        <button class="btn btn-ghost btn-sm" data-action="test-unlink">Unlink</button></div>
        ${pushCheck()}`
        : `<p class="muted" style="margin-top:8px;font-size:14px">Link the student account you test the site with: type its email, then its password — or press “Email me a code” and type the code sent to that inbox. After that, one click switches to it. Only you (this admin account) can use it, and nobody's account can be linked without its password or its inbox.</p>`}
      <form id="tp-form" style="display:flex;flex-direction:column;gap:8px;margin-top:12px" autocomplete="off">
        <input id="tp-email" type="email" placeholder="Test account email" value="${esc(state.testEmail || '')}" required>
        <div class="row" style="gap:8px;flex-wrap:wrap">
          <input id="tp-password" type="password" placeholder="Its password" style="flex:1;min-width:160px" autocomplete="off">
          <span class="muted" style="align-self:center">or</span>
          <button class="btn btn-ghost btn-sm" type="button" data-action="test-code" ${state.testBusy ? 'disabled' : ''}>Email me a code</button>
          ${state.testCodeSent ? `<input id="tp-code" inputmode="numeric" maxlength="6" placeholder="6-digit code" style="width:130px" autocomplete="one-time-code">` : ''}
        </div>
        ${state.testCodeSent ? `<p class="muted" style="font-size:13px">A code was sent to ${esc(state.testEmail)} (check Spam too). Type it above.</p>` : '<p class="muted" style="font-size:13px">If the test account was made with “Sign in with Google”, it has no password you know — use “Email me a code”.</p>'}
        <div><button class="btn btn-sm" type="submit" ${state.testBusy ? 'disabled' : ''}>${linked ? 'Link another account' : 'Link test account'}</button></div>
      </form>
      ${state.testError ? `<p class="error" style="margin-top:8px">${esc(state.testError)}</p>` : ''}
    </div>`;
  }

  // Phone notifications check (2026-11-03): the test profile's signed-up
  // phones and a real test notification, with the push service's answer.
  function pushCheck() {
    const p = state.pushInfo;
    const when = d => (d ? new Date(d).toLocaleString('en-GB', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' }) : '—');
    const devices = p?.test?.devices || [];
    const results = state.pushResults;
    return `<div class="tp-push" style="margin-top:14px;padding-top:12px;border-top:1px solid var(--line)">
      <h3 style="font-size:15px">🔔 Phone notifications</h3>
      ${!p ? '<p class="muted" style="font-size:13px">Checking…</p>' : `
        <p class="muted" style="font-size:13px;margin:4px 0 8px">${p.stats.students} student${p.stats.students === 1 ? '' : 's'} turned notifications on (${p.stats.devices} phone${p.stats.devices === 1 ? '' : 's'}).</p>
        ${devices.length ? devices.map(d => `<div style="font-size:13px;padding:6px 0;border-top:1px dashed var(--line)">
            📱 <b>${esc(d.agent)}</b> <span class="muted">· ${esc(d.service)} · signed up ${esc(when(d.since))}</span><br>
            <span class="muted">Last delivered: ${esc(when(d.lastOkAt))}</span>
            ${d.lastError ? `<br><span class="error">Last refusal (${esc(when(d.lastErrorAt))}): ${esc(d.lastError)}</span>` : ''}
          </div>`).join('')
          : `<p class="error" style="font-size:13px">The test profile has no phone signed up. On the phone: open the app as the test profile, press “Yoqish” on Home and allow notifications. (One phone belongs to the last account that opened the site on it — if another student account was used on that phone afterwards, the phone moved to that account.)</p>`}
        ${(p.problems || []).length ? `<details style="margin-top:8px;font-size:13px" open><summary><b>What phones reported (${p.problems.length})</b></summary>
          ${p.problems.map(x => `<div style="padding:6px 0;border-top:1px dashed var(--line)"><span class="muted">${esc(when(x.at))} · ${esc(x.email)} · ${esc(x.agent)} · permission: ${esc(x.permission || '—')}</span><br>
            <b>${esc(x.stage)}</b>${x.error ? `: <span class="error">${esc(x.error)}</span>` : ''}${x.browser ? `<br><span class="muted" style="font-size:11.5px">${esc(x.browser)}</span>` : ''}</div>`).join('')}
        </details>` : ''}
        <div class="row" style="gap:8px;margin-top:8px"><button class="btn btn-sm" data-action="push-test" ${state.pushBusy || !devices.length ? 'disabled' : ''}>${state.pushBusy ? 'Sending…' : 'Send a test notification'}</button>
          <button class="btn btn-ghost btn-sm" data-action="push-refresh">Refresh</button></div>
        ${results ? `<p style="font-size:13px;margin-top:8px">${results.length ? results.map(r => r.ok ? `✓ Sent to ${esc(r.agent || 'phone')} — close the app and look at the phone.` : `✗ ${esc(r.agent || 'phone')}: ${esc(r.error || 'failed')}${r.removed ? ' (this phone was forgotten — turn notifications on again there)' : ''}`).join('<br>') : 'No phone to send to.'}</p>` : ''}`}
    </div>`;
  }

  async function loadPushInfo() {
    try { state.pushInfo = await api('/admin/push'); } catch (error) { state.pushInfo = { stats: { students: 0, devices: 0 }, test: null }; state.testError = error.message; }
    render();
  }

  async function sendPushTest() {
    setState({ pushBusy: true, pushResults: null });
    try {
      const d = await api('/admin/push/test', { method: 'POST' });
      state.pushInfo = { ...(state.pushInfo || {}), test: { ...(state.pushInfo?.test || {}), devices: d.devices } };
      setState({ pushBusy: false, pushResults: d.results || [] });
    } catch (error) { setState({ pushBusy: false, pushResults: [{ ok: false, error: error.message }] }); }
  }

  async function switchToTest() {
    try {
      const session = await api('/admin/test-account/switch', { method: 'POST' });
      // Whatever the student site was signed in as before comes back on return.
      const before = { token: store.get('token'), user: store.get('user') };
      if (!store.get('testMode')) store.set('preTest', JSON.stringify(before));
      store.set('token', session.accessToken);
      store.set('user', JSON.stringify(session.user));
      store.set('testMode', '1');
      location.href = '/';
    } catch (error) { setState({ error: error.message, testPanel: true }); }
  }

  async function sendTestCode() {
    const email = document.getElementById('tp-email')?.value.trim();
    if (!email) return setState({ testError: 'Write the test account’s email first' });
    setState({ testBusy: true, testError: '', testEmail: email });
    try { await api('/admin/test-account/code', { method: 'POST', body: { email } }); state.testCodeSent = true; }
    catch (error) { state.testError = error.message; }
    setState({ testBusy: false });
    document.getElementById('tp-code')?.focus();
  }

  async function unlinkTest() {
    if (!window.confirm('Unlink the test profile?')) return;
    try { state.testAcc = await api('/admin/test-account', { method: 'DELETE' }); setState({ testPanel: false }); }
    catch (error) { setState({ testError: error.message }); }
  }

  function wireTestPanel() {
    document.getElementById('tp-form')?.addEventListener('submit', async event => {
      event.preventDefault();
      const email = document.getElementById('tp-email').value.trim();
      const password = document.getElementById('tp-password').value;
      const code = document.getElementById('tp-code')?.value.trim() || '';
      if (!password && !code) return setState({ testError: 'Type the password, or press “Email me a code”.', testEmail: email });
      setState({ testBusy: true, testError: '', testEmail: email });
      try {
        await api('/admin/test-account', { method: 'POST', body: { email, ...(code ? { code } : { password }) } });
        state.testAcc = await api('/admin/test-account');
        state.testCodeSent = false;
        state.notice = 'Test profile linked — press 🧪 Test profile in the top bar to open the site as it.';
      } catch (error) { state.testError = error.message; }
      setState({ testBusy: false });
    });
  }

  /**
   * The calibration library.
   *
   * Marked sample answers the examiner is shown while judging the same part, so
   * it compares against this teacher's standard rather than inventing a scale.
   * Without them the marker drifts toward the middle and a candidate who scores
   * 67 in the real exam is handed 52.
   *
   * The card leads with coverage rather than a list, because spread is what
   * teaches a scale: three samples at B1, B2 and C1 are worth more than ten all
   * sitting at C1, and a teacher can only collect what they can see is missing.
   */
  /**
   * Study plan (2026-12-01, STUDY-PLAN.md): the teacher's side of the new
   * dashboard. Pilot first — only students switched on here (and the test
   * profile) see the plan. One table per level; mark a homework for the whole
   * group in one go; open a student to set their start date or pass a unit.
   */
  const SPL_TONE = v => (v === null || v === undefined ? '' : v >= 80 ? 'is-good' : v >= 60 ? 'is-mid' : 'is-low');

  /** From Course students: open one student's results in the Study plan folder (2026-12-14). */
  async function openPlanStudent(id, level) {
    enterFolder('plan');
    state.splTried = true;
    try {
      const [d, det] = await Promise.all([api(`/admin/study-plan?level=${encodeURIComponent(level || 'A2')}`), api(`/admin/study-plan/${id}`)]);
      setState({ spl: d, splDetail: det, splShowContent: false, splTab: 'students', splFilter: 'all' });
      setTimeout(() => document.querySelector('.spl-detail')?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 50);
    } catch (error) { setState({ error: error.message }); }
  }

  /** The rows shown were kept from a while ago (2026-12-23): fetch today's behind the scenes and put them in. */
  async function splFresh(shown) {
    try {
      const d = await api(`/admin/study-plan?level=${encodeURIComponent(shown.level)}&fresh=1`);
      if (state.spl === shown && !typingNow()) setState({ spl: d });
    } catch { /* the kept rows stay */ }
  }

  async function splLoad(level, patch = {}) {
    if (state.splLoading) return;
    state.splLoading = true;
    try {
      const d = await api(`/admin/study-plan?level=${encodeURIComponent(level || state.spl?.level || 'A2')}`);
      setState({ spl: d, splLoading: false, ...patch });
      if (d.stale) splFresh(d);
    } catch (error) { setState({ splLoading: false, error: error.message }); }
  }

  /*
   * Study plan workspace (redesign 2026-12-17, Jamshid: "Admin panel is messy in study plan … everything in one
   * place"; design canvas "Study plan admin redesign"). Group cards across the top; the open group's header with
   * the holiday pause switch; tabs Students · Mark homework · This week's homework · Content · Settings; the
   * Students tab is a heat table with filters, and a student's results open in a panel beside it.
   */
  const SPL_TABS = [['students', 'Students'], ['assign', 'Assign homework'], ['holiday', 'Holiday homework'], ['mark', 'Mark homework'], ['week', 'This week’s homework'], ['content', 'Content'], ['settings', 'Settings']];
  const SPL_FILTERS = [['all', 'All'], ['behind', 'Behind'], ['idle', 'Nothing this week'], ['nogmail', 'No Gmail linked']];
  const splDay = d => (d ? new Date(`${d}T00:00:00`).toLocaleDateString(undefined, { day: 'numeric', month: 'short' }) : '');
  const splAgo = d => {
    if (!d) return 'never';
    const days = Math.round((Date.parse(new Date().toISOString().slice(0, 10)) - Date.parse(d)) / 864e5);
    return days <= 0 ? 'today' : days === 1 ? 'yesterday' : days < 7 ? `${days} days ago` : splDay(d);
  };
  const splIdle = x => !x.lastActive || (Date.parse(new Date().toISOString().slice(0, 10)) - Date.parse(x.lastActive)) / 864e5 >= 7;

  async function splGroupsLoad() {
    if (state.splGroupsLoading) return;
    state.splGroupsLoading = true;
    try { setState({ splGroups: (await api('/admin/study-plan/groups')).groups, splGroupsLoading: false }); }
    catch (error) { setState({ splGroupsLoading: false, error: error.message }); }
  }
  async function splWeekLoad(level) {
    state.splWeek = { level, loading: true };
    try { setState({ splWeek: { level, ...(await api(`/admin/study-plan/week?level=${encodeURIComponent(level)}`)) } }); }
    catch (error) { setState({ splWeek: { level, error: error.message } }); }
  }

  function splGroupCards(d) {
    const groups = state.splGroups;
    if (!groups) {
      if (!state.splGroupsLoading) setTimeout(splGroupsLoad, 0);
      return `<nav class="spw-groups" aria-label="Groups">${d.levels.map(l => `<button class="spw-group ${l === d.level ? 'is-on' : ''}" data-spl-level="${l}"><span class="spw-group-top"><b>${esc(l)}</b></span><span class="muted">…</span></button>`).join('')}</nav>`;
    }
    return `<nav class="spw-groups" aria-label="Groups">${groups.map(g => {
      const status = g.paused ? ['⏸ Paused', 'is-paused'] : g.live ? ['Live', 'is-live'] : ['Pilot', 'is-pilot'];
      const sub = g.paused ? `Paused since ${splDay(g.paused.from)}` : g.onPlan ? (g.behind ? `${g.behind} behind` : 'Nobody behind') : 'Nobody on the plan yet';
      return `<button class="spw-group ${g.level === d.level ? 'is-on' : ''}" data-spl-level="${esc(g.level)}" aria-pressed="${g.level === d.level}">
          <span class="spw-group-top"><b>${esc(g.level)}</b><span class="spw-chip ${status[1]}">${status[0]}</span></span>
          <span class="muted">${g.onPlan} on the plan${g.students > g.onPlan ? ` of ${g.students}` : ''}${g.average === null ? '' : ` · <span title="The average of each student's latest homework %">avg ${g.average}%</span>`}</span>
          <span class="spw-group-sub ${!g.paused && g.behind ? 'is-bad' : ''}">${esc(sub)}</span>
        </button>`;
    }).join('')}</nav>`;
  }

  function splSearch() {
    const q = String(state.splFind || '').trim().toLowerCase();
    if (q.length < 2 || !state.splGroups) return '';
    const hits = state.splGroups.flatMap(g => g.names.filter(n => n.name.toLowerCase().includes(q)).map(n => ({ ...n, level: g.level }))).slice(0, 8);
    return `<div class="spw-hits" role="listbox" aria-label="Students found">${hits.length
      ? hits.map(h => `<button role="option" class="spw-hit" data-spl-find-open="${esc(h.id)}" data-level="${esc(h.level)}"><b>${esc(h.name)}</b><span class="muted">${esc(h.level)}</span></button>`).join('')
      : '<p class="muted" style="margin:0;padding:8px 10px">No student with that name.</p>'}</div>`;
  }

  // Main view columns (Jamshid, 2026-12-18): only the homework set for the latest lesson counts here. Work done ahead
  // never does; the averages over all homework open with the student's name.
  const SPL_HW_COLS = [
    { key: 'vocab', name: 'Lug‘at' }, { key: 'grammar', name: 'Grammar' },
    { key: 'video', name: 'Video', group: 'Listening' }, { key: 'listenwrite', name: 'Listen & write', group: 'Listening', box: 'listening' }, { key: 'typing', name: 'Eshit va yoz', group: 'Listening' },
    { key: 'reading', name: 'Reading' }, { key: 'writing', name: 'Writing', box: 'writing' }, { key: 'speaking', name: 'Speaking', box: 'speaking' },
  ];
  const splPctText = v => (v === null || v === undefined ? '—' : `${v}%`);
  function splHwCell(x, col) {
    const hw = x.homework;
    const part = hw?.parts?.[col.key];
    if (part?.box) {
      const title = `Lesson ${part.lesson}: type the % you checked (empty = not marked yet)`;
      return `<td><span class="spw-box-wrap"><input class="spw-box ${SPL_TONE(part.pct) || ''}" data-spl-box="${esc(x.id)}|${col.box}|${part.lesson}" value="${part.pct ?? ''}" inputmode="numeric" maxlength="3" placeholder="%" title="${esc(title)}" aria-label="${esc(`${x.name}: ${col.name}, lesson ${part.lesson}`)}"></span></td>`;
    }
    if (!part) return `<td><span class="spw-cell is-none" title="Nothing set yet">—</span></td>`;
    const title = [`Set for lesson ${part.lesson}: ${part.label}`, ...(part.items || []).map(i => `${i.label}: ${i.pct === null || i.pct === undefined ? 'not done' : `${i.pct}%`}`)].join('\n');
    return `<td><span class="spw-cell ${SPL_TONE(part.pct) || 'is-none'}" title="${esc(title)}">${splPctText(part.pct)}</span></td>`;
  }

  function splStudentsTab(d) {
    const pilots = d.students.filter(x => x.pilot);
    if (!pilots.length) return `<p style="margin:0">No ${esc(d.level)} student is on the plan yet — add them in <button class="link-btn" data-spl-tab="settings">Settings</button>.</p>`;
    const counts = { all: pilots.length, behind: pilots.filter(x => x.onPlan === false).length, idle: pilots.filter(splIdle).length, nogmail: pilots.filter(x => !x.account).length };
    const f = SPL_FILTERS.some(([k]) => k === state.splFilter) ? state.splFilter : 'all';
    const lessonPct = x => x.homework?.pct ?? null;
    const shown = pilots.filter(x => f === 'all' || (f === 'behind' && x.onPlan === false) || (f === 'idle' && splIdle(x)) || (f === 'nogmail' && !x.account))
      .sort((a, b) => (lessonPct(a) ?? -1) - (lessonPct(b) ?? -1));
    const status = x => (d.paused ? '<span class="spw-chip is-paused">Paused</span>'
      : x.onPlan === false ? `<span class="spw-chip is-bad" title="${esc((x.sections || []).filter(sec => sec.state === 'behind').map(sec => `${sec.name}: ${sec.behind}`).join(', '))}">Behind · ${esc((x.sections || []).filter(sec => sec.state === 'behind').map(sec => sec.behind).join(', ') || '')}</span>`
        : x.onPlan ? '<span class="spw-chip is-live">On plan</span>' : '<span class="spw-chip">Not started</span>');
    // Which columns this level has: a column shows when any student has homework there.
    const cols = SPL_HW_COLS.filter(c => pilots.some(x => x.homework?.parts?.[c.key]));
    const rows = shown.map(x => `<tr class="${state.splDetail?.id === x.id ? 'is-on' : ''}">
        <td><button class="link-btn spw-name" data-spl-open="${esc(x.id)}">${esc(x.name)}</button>${x.auto ? ' <span class="tag">test profile</span>' : ''}${x.homework?.lesson ? `<div class="muted spw-lesson">Lesson ${x.homework.lesson}</div>` : ''}</td>
        ${cols.map(c => splHwCell(x, c)).join('')}
        <td><b data-spl-hw-pct="${esc(x.id)}">${splPctText(lessonPct(x))}</b></td>
        <td>${status(x)}</td>
        <td class="muted">${esc(splAgo(x.lastActive))}</td>
      </tr>`).join('');
    // The group's lesson: the one most of its students are on.
    const lessons = pilots.map(x => x.homework?.lesson).filter(Boolean);
    const L = lessons.sort((a, b) => lessons.filter(v => v === b).length - lessons.filter(v => v === a).length)[0];
    const ref = pilots.find(x => x.homework?.lesson === L)?.homework;
    const set = ref ? cols.map(c => ref.parts?.[c.key]).filter(pt => pt && !pt.box && pt.lesson === L).map(pt => pt.label) : [];
    const head = ref ? `<p class="spw-hw-head"><b>Lesson ${L}</b>${ref.date ? ` · ${esc(splDay(ref.date))}` : ''}${set.length ? ` · <span class="muted">${esc(set.join(' · '))}</span>` : ''}</p>` : '';
    const groups = [];
    cols.forEach(c => { const last = groups[groups.length - 1]; if (c.group && last?.group === c.group) last.n += 1; else groups.push({ group: c.group, n: 1, col: c }); });
    const top = groups.map(g => (g.group ? `<th colspan="${g.n}" class="spw-th-group">${esc(g.group)}</th>` : `<th rowspan="2">${esc(g.col.name)}</th>`)).join('');
    const sub = cols.filter(c => c.group).map(c => `<th>${esc(c.name)}</th>`).join('');
    return `<div class="spw-filters" role="group" aria-label="Filter students">${SPL_FILTERS.map(([k, label]) => `<button class="spw-filter ${k === f ? 'is-on' : ''}" data-spl-filter="${k}" aria-pressed="${k === f}">${label} <b>${counts[k]}</b></button>`).join('')}
        <span class="muted spw-sort">Lowest this-lesson result first</span></div>
      ${head}
      <div class="spw-table-wrap"><table class="spw-table"><thead><tr><th rowspan="2">Student</th>${top}<th rowspan="2">This lesson</th><th rowspan="2">Status</th><th rowspan="2">Last homework</th></tr>${sub ? `<tr>${sub}</tr>` : ''}</thead>
        <tbody>${rows || `<tr><td colspan="${cols.length + 4}" class="muted">Nobody here.</td></tr>`}</tbody></table></div>
      <p class="muted spw-note">Each cell is the homework set for the student's latest lesson only — units done ahead don't count here. Hover a cell to see what was set. Type your % in the white boxes (Listen & write, Writing${pilots.some(x => x.homework?.parts?.speaking?.box) ? ', A1 Speaking' : ''}); it saves when you leave the box. Click a name for the averages over all homework. Green 80%+, yellow 60–79%, red below 60%, grey: nothing set yet.</p>`;
  }

  function splMarkTab(d) {
    const pilots = d.students.filter(x => x.pilot);
    const markKeys = Object.keys(d.marks || {});
    if (!markKeys.length || !pilots.length) return '<p class="muted" style="margin:0">Nobody on the plan to mark yet.</p>';
    const sec = markKeys.includes(state.splSec) ? state.splSec : markKeys[0];
    return `<div class="row" style="gap:6px;flex-wrap:wrap">${markKeys.map(k => `<button class="btn btn-sm ${k === sec ? '' : 'btn-ghost'}" data-spl-sec="${k}">${esc(d.sections.find(x => x.key === k)?.name || k)}</button>`).join('')}</div>
      <div class="row" style="gap:8px;margin-top:12px;flex-wrap:wrap;align-items:center">
        <label class="muted" for="spl-label" style="font-size:13px">Homework</label>
        <input id="spl-label" value="${esc(d.marks[sec] || '')}" style="min-width:220px">
        <label class="muted" for="spl-date" style="font-size:13px">Date</label>
        <input id="spl-date" type="date" value="${new Date().toISOString().slice(0, 10)}">
      </div>
      <div class="spw-marks">${pilots.map(x => `<div class="spw-mark-row"><label for="spl-m-${esc(x.id)}">${esc(x.name)}</label>
          <input id="spl-m-${esc(x.id)}" data-spl-mark="${esc(x.id)}" inputmode="numeric" placeholder="%"><span class="muted">%</span></div>`).join('')}</div>
      <div class="row" style="gap:8px;margin-top:12px;flex-wrap:wrap">
        <button class="btn btn-sm" data-spl-save>Save marks</button>
        <button class="btn btn-ghost btn-sm" data-spl-zero title="Empty boxes become 0% (homework not done)">Empty = not done (0%)</button>
      </div>
      <p class="muted spw-note">One % per homework. The section shows the average; students and parents see each mark. Empty boxes are skipped.</p>`;
  }

  const SPL_SEC_UZ = { vocab: 'Lug‘at', reading: 'Reading', listening: 'Listening', speaking: 'Speaking', grammar: 'Grammar', writing: 'Writing' };
  function splWeekTab(d) {
    const w = state.splWeek;
    if (!w || w.level !== d.level) { setTimeout(() => splWeekLoad(d.level), 0); return '<span class="spinner"></span>'; }
    if (w.loading) return '<span class="spinner"></span>';
    if (w.error) return `<p class="error" style="margin:0">${esc(w.error)}</p>`;
    if (!w.start) return '<p class="muted" style="margin:0">Nobody is on the plan in this group yet, so there is no schedule.</p>';
    const days = w.days.map(day => `<div class="spw-day ${day.items.length ? '' : 'is-empty'}">
        <div class="spw-day-h"><b>${day.date ? esc(new Date(`${day.date}T00:00:00`).toLocaleDateString(undefined, { weekday: 'short', day: 'numeric', month: 'short' })) : `Plan day ${day.day}`}</b><span class="muted">day ${day.day}</span></div>
        ${day.items.length ? `<ul>${day.items.map(it => `<li><span class="spw-sec is-${esc(it.section)}">${esc(SPL_SEC_UZ[it.section] || it.section)}</span>${esc(it.text)}</li>`).join('')}</ul>` : '<p class="muted">Nothing new</p>'}
      </div>`).join('');
    return `${w.paused ? `<p class="spw-paused-note">⏸ Paused since ${esc(splDay(w.paused.from))} — these come once you turn homework back on.</p>` : ''}
      <p class="muted spw-note" style="margin-top:0">What becomes due each day for a student who started on ${esc(splDay(w.start))}. Students who started later are a few days behind this.</p>
      <div class="spw-week">${days}</div>`;
  }

  /*
   * Assign homework (2026-12-19, Jamshid: "Let me assign the homeworks for student for each level of study plan.
   * there should be a window where I assign all the homework make it easy and simple to assign"). One lesson at a
   * time: the plan's homework for it is ticked already; tap to add or take off, write the book homework, Assign.
   */
  const SPA_NOTES = [['writing', 'Writing'], ['listenwrite', 'Listen and Write'], ['speaking', 'Speaking']];
  async function splAssignLoad(level, lesson = null) {
    state.spa = { level, loading: true };
    try {
      const data = await api(`/admin/study-plan/assign?level=${encodeURIComponent(level)}`);
      setState({ spa: spaFor(data, lesson || data.next) });
    } catch (error) { setState({ spa: { level, error: error.message } }); }
  }
  /** The window's state for `lesson`: what is set for it now, ticked. */
  function spaFor(data, lesson) {
    const n = Math.max(1, Math.min(data.lessons.length, lesson));
    const sel = {};
    for (const sec of data.sections) sel[sec.key] = new Set(sec.groups.flatMap(g => g.items).filter(x => x.lesson === n).map(x => x.key));
    const note = data.lessons[n - 1]?.note || {};
    return { level: data.level, data, lesson: n, sel, notes: Object.fromEntries(SPA_NOTES.map(([k]) => [k, note[k] || ''])), dirty: false, all: state.spa?.all || {} };
  }
  const spaDate = d => (d ? new Date(`${d}T00:00:00`).toLocaleDateString(undefined, { weekday: 'short', day: 'numeric', month: 'short' }) : '');
  function spaChip(sec, x, a) {
    const on = a.sel[sec].has(x.key);
    const other = !on && x.lesson > 0 && x.lesson !== a.lesson;
    const cls = on ? 'is-on' : x.lesson === 0 ? 'is-free' : other ? 'is-other' : '';
    const title = `${x.label}${x.title ? ` · ${x.title}` : ''} — ${x.lesson ? `set for lesson ${x.lesson}` : 'not set for any lesson'}${x.def !== x.lesson ? ` (plan: lesson ${x.def})` : ''}`;
    return `<button type="button" class="spa-chip ${cls}" data-spa-chip="${esc(sec)}|${esc(x.key)}" aria-pressed="${on}" title="${esc(title)}">${esc(x.label)}${other ? `<small>L${x.lesson}</small>` : x.lesson === 0 && !on ? '<small>—</small>' : ''}</button>`;
  }
  function splAssignTab(d) {
    const a = state.spa;
    if (!a || a.level !== d.level) { setTimeout(() => splAssignLoad(d.level), 0); return '<span class="spinner"></span>'; }
    if (a.loading) return '<span class="spinner"></span>';
    if (a.error) return `<p class="error" style="margin:0">${esc(a.error)}</p><button class="btn btn-sm" data-spa-reload>Try again</button>`;
    const x = a.data;
    const L = a.lesson;
    const info = x.lessons[L - 1] || {};
    const when = L === x.next ? 'next lesson' : L <= x.held ? 'already held' : 'coming';
    const near = it => a.all.__every || it.lesson === 0 || (it.lesson >= L - 3 && it.lesson <= L + 6);
    const secs = x.sections.map(sec => {
      const items = sec.groups.flatMap(g => g.items);
      const showAll = Boolean(a.all[sec.key]);
      const picked = a.sel[sec.key].size;
      const groups = sec.groups.map(g => {
        const shown = g.items.filter(it => showAll || near(it) || a.sel[sec.key].has(it.key));
        if (!shown.length) return '';
        return `${g.title ? `<p class="spa-group-t">${esc(g.title)}</p>` : ''}<div class="spa-chips">${shown.map(it => spaChip(sec.key, it, a)).join('')}</div>`;
      }).join('');
      const hidden = items.filter(it => !(showAll || near(it) || a.sel[sec.key].has(it.key))).length;
      return `<section class="spa-sec is-${esc(sec.key)}">
        <div class="spa-sec-h"><b>${esc(sec.name)}</b><span class="spa-count" data-spa-count="${esc(sec.key)}">${picked ? `${picked} set` : 'none'}</span>
          ${hidden || showAll ? `<button type="button" class="link-btn spa-more" data-spa-all="${esc(sec.key)}">${showAll ? 'Show fewer' : `Show all ${items.length}`}</button>` : ''}</div>
        ${groups || '<p class="muted" style="margin:0;font-size:13px">Nothing near this lesson — “Show all” lists every item.</p>'}
      </section>`;
    }).join('');
    const notes = SPA_NOTES.map(([k, label]) => `<label class="spa-note"><span>${esc(label)} <small class="muted">${esc(x.noteLabels[k] || '')}</small></span>
        <input data-spa-note="${k}" value="${esc(a.notes[k] || '')}" maxlength="300" placeholder="e.g. page 12, exercises 1–3"></label>`).join('');
    return `<div class="spa">
      <div class="spa-top">
        <div class="spa-lesson" role="group" aria-label="Lesson">
          <button type="button" class="spa-step" data-spa-step="-1" ${L <= 1 ? 'disabled' : ''} aria-label="Previous lesson">‹</button>
          <div class="spa-lesson-t"><b>Lesson ${L}</b><small>${esc([spaDate(info.date), when].filter(Boolean).join(' · '))}</small></div>
          <button type="button" class="spa-step" data-spa-step="1" ${L >= x.lessons.length ? 'disabled' : ''} aria-label="Next lesson">›</button>
          ${L !== x.next ? `<button type="button" class="btn btn-ghost btn-sm" data-spa-go="${x.next}">Go to the next lesson (${x.next})</button>` : ''}
          <label class="spa-jump"><span class="sr-only">Lesson number</span><input type="number" min="1" max="${x.lessons.length}" value="${L}" data-spa-jump aria-label="Lesson number"></label>
        </div>
        <div class="spw-pause ${x.live ? '' : 'is-test'}">
          <span><b>${x.live ? `Every ${esc(x.level)} student follows it` : 'Only your test profile follows it'}</b><small>${x.live ? 'Turn off to try changes on your test profile first' : `Turn on when it looks right for the ${esc(x.level)} group`}</small></span>
          <button type="button" class="spw-switch ${x.live ? 'is-on' : ''}" role="switch" aria-checked="${x.live}" aria-label="Every ${esc(x.level)} student follows the assigned homework" data-spa-live="${x.live ? 'off' : 'on'}"><span></span></button>
        </div>
      </div>
      ${x.paused ? `<p class="spw-paused-note">⏸ ${esc(x.level)} homework is paused — lesson dates show again once you turn it back on.</p>` : ''}
      <p class="muted spw-note" style="margin:0">Homework the students bring to lesson ${L}. The plan's homework is ticked already: tap to add or take off, then Assign. <span class="spa-key is-on">ticked</span> set for this lesson · <span class="spa-key is-other">L7</span> set for another lesson (tap to move it here) · <span class="spa-key is-free">—</span> not set for any lesson.</p>
      <div class="spa-secs">${secs}</div>
      <section class="spa-sec spa-notes"><div class="spa-sec-h"><b>Book homework</b><span class="muted">students read it on their task list</span></div><div class="spa-note-grid">${notes}</div></section>
      <div class="spa-foot">
        <button type="button" class="btn" data-spa-save>Assign to lesson ${L}</button>
        <button type="button" class="btn btn-ghost btn-sm" data-spa-reset>Back to the plan for lesson ${L}</button>
        <span class="muted spa-state" data-spa-state>${a.dirty ? 'Not saved yet' : x.changed ? `${x.changed} item${x.changed === 1 ? '' : 's'} differ from the plan in ${esc(x.level)}` : `Same as the plan`}</span>
        ${x.changed ? '<button type="button" class="link-btn spa-reset-all" data-spa-reset-all>Back to the plan for every lesson</button>' : ''}
      </div>
    </div>`;
  }

  /*
   * Holiday homework (2026-12-26, Jamshid: "Let me put deadline and the set of homework for this deadline. And
   * undone homework should go to those students as reminder to their phone"). A set: first day, deadline, the
   * website homework (ticked like Assign homework) and book homework as text. Its items open for the students; those
   * who haven't finished get a phone reminder. Only the test profile sees a set until its switch is on.
   */
  async function sphLoad(level, patch = {}) {
    state.sph = { level, loading: true, students: {} };
    try { setState({ sph: { level, data: await api(`/admin/study-plan/holiday?level=${encodeURIComponent(level)}`), students: {}, ...patch } }); }
    catch (error) { setState({ sph: { level, error: error.message, students: {} } }); }
  }
  const sphAdd = (d, n) => new Date(Date.parse(`${d}T00:00:00Z`) + n * 864e5).toISOString().slice(0, 10);
  const sphDay = d => (d ? new Date(`${d}T00:00:00`).toLocaleDateString(undefined, { weekday: 'short', day: 'numeric', month: 'short' }) : '');
  function sphEditFor(data, set = null) {
    const sel = {};
    for (const sec of data.catalog) sel[sec.key] = new Set((set?.items || []).filter(x => x.section === sec.key).map(x => x.key));
    return {
      id: set?.id || null, title: set?.title || 'Ta’til vazifasi', from: set?.from || data.today,
      deadline: set?.deadline || sphAdd(data.today, 7), sel, tasks: (set?.tasks || []).join('\n'), dirty: false
    };
  }
  function sphState(set, today) {
    if (today < set.from) return ['is-soon', `Starts ${sphDay(set.from)}`];
    if (today > set.deadline) return ['is-over', 'Deadline passed'];
    const left = Math.round((Date.parse(`${set.deadline}T00:00:00Z`) - Date.parse(`${today}T00:00:00Z`)) / 864e5);
    return ['is-run', left === 0 ? 'Running · last day today' : `Running · ${left} day${left === 1 ? '' : 's'} left`];
  }
  function sphForm(x, e) {
    const secs = x.catalog.map(sec => {
      const items = sec.groups.flatMap(g => g.items);
      const picked = e.sel[sec.key].size;
      const groups = sec.groups.map(g => `${g.title ? `<p class="spa-group-t">${esc(g.title)}</p>` : ''}<div class="spa-chips">${g.items.map(it => {
        const on = e.sel[sec.key].has(it.key);
        return `<button type="button" class="spa-chip ${on ? 'is-on' : ''}" data-sph-chip="${esc(sec.key)}|${esc(it.key)}" aria-pressed="${on}" title="${esc(it.title ? `${it.label} · ${it.title}` : it.label)}">${esc(it.label)}</button>`;
      }).join('')}</div>`).join('');
      return `<details class="spa-sec sph-sec is-${esc(sec.key)}" ${picked ? 'open' : ''}>
        <summary class="spa-sec-h"><b>${esc(sec.name)}</b><span class="spa-count" data-sph-count="${esc(sec.key)}">${picked ? `${picked} ticked` : 'none'}</span><span class="muted" style="font-size:12.5px">${items.length} in all</span></summary>
        ${groups}
      </details>`;
    }).join('');
    return `<section class="sph-form card">
      <h3 style="margin:0">${e.id ? 'Change holiday homework' : `New holiday homework for ${esc(x.level)}`}</h3>
      <div class="sph-fields">
        <label class="spa-note"><span>Title <small class="muted">students see it</small></span><input data-sph-f="title" value="${esc(e.title)}" maxlength="80"></label>
        <label class="spa-note"><span>First day</span><input type="date" data-sph-f="from" value="${esc(e.from)}"></label>
        <label class="spa-note"><span>Deadline <small class="muted">last day to finish</small></span><input type="date" data-sph-f="deadline" value="${esc(e.deadline)}" min="${esc(x.today)}"></label>
      </div>
      <p class="muted spw-note" style="margin:0">Tick the website homework for the holiday (tap a section to open it). Ticked items open for the students even if the ones before them are not done.</p>
      <div class="sph-secs">${secs || '<p class="muted">This group has no website homework to pick yet.</p>'}</div>
      <label class="spa-note"><span>Book homework <small class="muted">one task a line — students read it; the site can't tick it</small></span>
        <textarea data-sph-f="tasks" rows="3" maxlength="4000" placeholder="e.g. Translate &amp; Write, sentences 1–40">${esc(e.tasks)}</textarea></label>
      <div class="spa-foot">
        <button type="button" class="btn" data-sph-save>${e.id ? 'Save changes' : 'Create'}</button>
        <button type="button" class="btn btn-ghost btn-sm" data-sph-cancel>Cancel</button>
        <span class="muted spa-state" data-sph-state>${e.dirty ? 'Not saved yet' : ''}</span>
      </div>
    </section>`;
  }
  function sphStudents(id) {
    const st = state.sph.students[id];
    if (!st) return '';
    if (st.loading) return '<span class="spinner"></span>';
    if (st.error) return `<p class="error" style="margin:0">${esc(st.error)}</p>`;
    if (!st.rows.length) return `<p class="muted" style="margin:0">${st.live ? 'No students with a linked Gmail in this group.' : 'Only your test profile follows it now — it isn’t in this group, or has no linked Gmail.'}</p>`;
    return `<div class="spw-table-wrap"><table class="spw-table sph-table"><thead><tr><th>Student</th><th>Done</th><th>Not done yet</th><th>Reminders</th></tr></thead><tbody>
      ${st.rows.map(r => `<tr><td>${esc(r.name)}</td><td><b class="${r.total && r.done === r.total ? 'sph-ok' : ''}">${r.done} / ${r.total}</b></td>
        <td class="muted" style="font-size:13px">${r.error ? esc(r.error) : r.undone.length ? esc(r.undone.slice(0, 4).join(', ')) + (r.undone.length > 4 ? ` +${r.undone.length - 4}` : '') : '✓ all done'}</td>
        <td style="font-size:13px">${!r.account ? '<span class="muted">no account</span>' : !r.phone ? '<span class="muted">no phone signed up</span>' : r.reminders ? 'On' : '<span class="muted">turned off</span>'}</td></tr>`).join('')}
    </tbody></table></div>`;
  }
  /*
   * The homework race of a set (2026-12-26, Jamshid: "create a race like animated short video everyday … animal
   * character for each student … each homework part should be counted differently. but there should be overal
   * progress as well"). The picture and the 11 s video are drawn here in the browser (public/race.js) from today's
   * counts; he downloads them to post. Students see it on their Ta'til vazifasi screen only once its switch is on.
   */
  function sphRace(set) {
    const rc = state.sph.race?.[set.id];
    const sw = `<div class="spw-pause ${set.raceLive ? '' : 'is-test'}"><span><b>${set.raceLive ? 'Students see the race' : 'Race: only you and your test profile'}</b><small>${set.raceLive ? 'On their Ta’til vazifasi screen, with first names or nicknames' : 'Turn on to show it on the students’ Ta’til vazifasi screen'}</small></span>
      <button type="button" class="spw-switch ${set.raceLive ? 'is-on' : ''}" role="switch" aria-checked="${Boolean(set.raceLive)}" aria-label="Students see the homework race" data-sph-race="${esc(set.id)}|${set.raceLive ? 'off' : 'on'}"><span></span></button></div>`;
    if (!rc) return { sw, body: '' };
    if (rc.loading) return { sw, body: '<span class="spinner"></span>' };
    if (rc.error) return { sw, body: `<p class="error" style="margin:0">${esc(rc.error)}</p>` };
    const r = rc.race;
    const still = rc.played ? '1' : '';
    rc.played = true;
    const canShare = Boolean(navigator.canShare && window.File && navigator.canShare({ files: [new File([''], 'a.png', { type: 'image/png' })] }));
    const animals = r.racers.map(x => `<label class="sph-animal"><select data-sph-animal="${esc(set.id)}|${esc(x.id)}" aria-label="${esc(x.name)}’s animal">${rc.animals.map(a => `<option ${a === x.animal ? 'selected' : ''}>${a}</option>`).join('')}</select><span>${esc(x.name)}</span></label>`).join('');
    const body = `<div class="sph-race">
      <canvas class="sph-race-canvas" data-hub-race="${esc(set.id)}" ${still ? 'data-still="1"' : ''} aria-label="Homework race picture"></canvas>
      <div class="sph-race-side">
        <p class="muted" style="margin:0;font-size:13px">${esc(r.date)} · day ${r.dayNo} · ${r.racers.length} students · ${r.finished} finished. “+N bugun” counts what each student did since yesterday’s count (taken every night at 23:00).</p>
        <div class="sph-acts">
          <button type="button" class="btn btn-sm" data-sph-race-png="${esc(set.id)}">Download picture</button>
          <button type="button" class="btn btn-sm" data-sph-race-video="${esc(set.id)}">Download video (11 s)</button>
          ${canShare ? `<button type="button" class="btn btn-ghost btn-sm" data-sph-race-share="${esc(set.id)}">Share picture</button>` : ''}
          <button type="button" class="btn btn-ghost btn-sm" data-sph-race-replay="${esc(set.id)}">Replay</button>
          <button type="button" class="btn btn-ghost btn-sm" data-sph-race-open="${esc(set.id)}|fresh">Refresh</button>
        </div>
        ${r.racers.length ? `<details class="sph-animals"><summary>Change a student’s animal</summary><div class="sph-animal-list">${animals}</div></details>` : ''}
      </div>
    </div>`;
    return { sw, body };
  }
  if (window.HubRace) window.HubRace.auto(root, id => state.sph?.race?.[id]?.race);

  function splHolidayTab(d) {
    const h = state.sph;
    if (!h || h.level !== d.level) { setTimeout(() => sphLoad(d.level), 0); return '<span class="spinner"></span>'; }
    if (h.loading) return '<span class="spinner"></span>';
    if (h.error) return `<p class="error" style="margin:0">${esc(h.error)}</p><button class="btn btn-sm" data-sph-reload>Try again</button>`;
    const x = h.data;
    const r = x.rules;
    const intro = `<p class="muted spw-note" style="margin:0">Set homework for the holiday with a deadline. Students see it on their Kurs page with what is done and what isn’t. Those who haven’t finished get a phone reminder with a motivating line at ${r.daily.map(n => `${n}:00`).join(' and ')} every day, and also at ${r.lastDays.filter(n => !r.daily.includes(n)).map(n => `${n}:00`).join(', ')} on the deadline day and the day before — never after ${r.quietFrom}:00. Students can turn reminders off in Profil → Bildirishnomalar.</p>`;
    if (h.edit) return `<div class="sph">${intro}${sphForm(x, h.edit)}</div>`;
    const cards = x.sets.map(set => {
      const [cls, label] = sphState(set, x.today);
      const web = set.items.length, book = set.tasks.length;
      const race = sphRace(set);
      return `<section class="sph-card ${cls}">
        <div class="sph-card-h">
          <div><b>${esc(set.title)}</b><small>${esc(sphDay(set.from))} → ${esc(sphDay(set.deadline))} · <span class="sph-tag ${cls}">${esc(label)}</span></small></div>
          <div class="sph-acts">
            <button type="button" class="btn btn-ghost btn-sm" data-sph-edit="${esc(set.id)}">Edit</button>
            <button type="button" class="btn btn-ghost btn-sm" data-sph-del="${esc(set.id)}">Delete</button>
          </div>
        </div>
        <p class="sph-items">${web ? esc(set.items.map(i => i.label).join(' · ')) : '<span class="muted">No website homework</span>'}${book ? `<br><span class="muted">Book: ${esc(set.tasks.join(' · '))}</span>` : ''}</p>
        <div class="sph-switches">
          <div class="spw-pause ${set.live ? '' : 'is-test'}"><span><b>${set.live ? `Every ${esc(set.level)} student` : 'Only your test profile'}</b><small>${set.live ? 'Turn off to keep it on your test profile' : 'Turn on when it looks right'}</small></span>
            <button type="button" class="spw-switch ${set.live ? 'is-on' : ''}" role="switch" aria-checked="${set.live}" aria-label="Every ${esc(set.level)} student gets this holiday homework" data-sph-live="${esc(set.id)}|${set.live ? 'off' : 'on'}"><span></span></button></div>
          <div class="spw-pause"><span><b>Phone reminders ${set.remind ? 'on' : 'off'}</b><small>${set.remind ? (set.next ? `Next: ${esc(set.next)} (Tashkent)` : 'No more rounds') : 'No reminders for this set'}</small></span>
            <button type="button" class="spw-switch ${set.remind ? 'is-on' : ''}" role="switch" aria-checked="${set.remind}" aria-label="Phone reminders for this holiday homework" data-sph-remind="${esc(set.id)}|${set.remind ? 'off' : 'on'}"><span></span></button></div>
          ${race.sw}
        </div>
        <div class="sph-acts">
          <button type="button" class="btn btn-sm" data-sph-students="${esc(set.id)}">${h.students[set.id] ? 'Refresh students’ progress' : 'Students’ progress'}</button>
          <button type="button" class="btn btn-ghost btn-sm" data-sph-test="${esc(set.id)}">Send a reminder to my test profile now</button>
          ${web ? `<button type="button" class="btn btn-ghost btn-sm" data-sph-race-open="${esc(set.id)}">🏁 Today’s race</button>` : ''}
          ${set.sent.length ? `<span class="muted" style="font-size:12.5px">Last round: ${esc(set.sent[set.sent.length - 1].replace('@', ' ') + ':00')}</span>` : ''}
        </div>
        ${h.testResult?.id === set.id ? `<p class="sph-test">${esc(h.testResult.text)}</p>` : ''}
        ${sphStudents(set.id)}
        ${race.body}
      </section>`;
    }).join('');
    return `<div class="sph">${intro}
      <div><button type="button" class="btn" data-sph-new>New holiday homework</button></div>
      ${cards || `<p class="muted" style="margin:0">No holiday homework for ${esc(x.level)} yet.</p>`}
    </div>`;
  }

  function splSettingsTab(d) {
    const pilots = d.students.filter(x => x.pilot);
    const others = d.students.filter(x => !x.pilot);
    const history = (d.pauses || []).slice().reverse();
    return `<div class="spw-settings">
      <div><h3>Who sees the plan</h3>
        <p class="muted">${d.live ? `Live for every ${esc(d.level)} student since ${esc(splDay(d.live))}: their homework results are in this folder, and the daily homework entry in Course students is replaced by the plan.` : 'Pilot: only the students below see “Mening rejam”.'} Your test profile is always in it.</p>
        ${pilots.length ? `<ul class="spw-list">${pilots.map(x => `<li><span>${esc(x.name)}${x.auto ? ' <span class="tag">test profile</span>' : ''}${x.account ? '' : ' <span class="muted">· no Gmail linked</span>'}</span>${x.auto || x.live ? '' : `<button class="btn btn-ghost btn-sm" data-spl-pilot="${esc(x.id)}" data-on="">Remove</button>`}</li>`).join('')}</ul>` : ''}
        ${others.length ? `<div class="row" style="gap:8px;margin-top:10px;flex-wrap:wrap"><label for="spl-add" class="muted" style="font-size:13px">Add to the pilot</label>
          <select id="spl-add">${others.map(x => `<option value="${esc(x.id)}">${esc(x.name)}${x.account ? '' : ' (no Gmail linked)'}</option>`).join('')}</select>
          <button class="btn btn-ghost btn-sm" data-spl-add>Add</button></div>` : ''}
      </div>
      <div><h3>Vocabulary books</h3><p class="muted">${d.books.map(b => `${esc(b.title)} (${b.units} units)`).join(' → ') || 'None'}</p></div>
      <div><h3>Holiday pauses</h3>${history.length ? `<ul class="spw-list">${history.map(p => `<li><span>${esc(splDay(p.from))} → ${p.to ? esc(splDay(p.to)) : '<b>now</b>'}</span></li>`).join('')}</ul>` : '<p class="muted">None yet.</p>'}</div>
    </div>`;
  }

  function studyPlanCard() {
    const d = state.spl;
    if (!d) {
      if (!state.splTried) { state.splTried = true; setTimeout(() => splLoad(), 0); }
      return `<div class="card">${state.splLoading || !state.error ? '<span class="spinner"></span>' : '<button class="btn btn-sm" data-spl-level="A2">Try again</button>'}</div>`;
    }
    const tab = SPL_TABS.some(([k]) => k === state.splTab) ? state.splTab : 'students';
    const g = (state.splGroups || []).find(x => x.level === d.level);
    const meta = [d.live ? `Live since ${splDay(d.live)}` : 'Pilot', g ? `${g.onPlan} on the plan` : '', d.books.length ? d.books.map(b => b.title).join(' → ') : ''].filter(Boolean).join(' · ');
    const body = tab === 'students' ? splStudentsTab(d) : tab === 'assign' ? splAssignTab(d) : tab === 'holiday' ? splHolidayTab(d) : tab === 'mark' ? splMarkTab(d) : tab === 'week' ? splWeekTab(d) : tab === 'settings' ? splSettingsTab(d)
      : `<p class="muted spw-note">Everything the ${esc(d.level)} plan gives, section by section, is below: check it, add stories and videos, upload grammar and Kino videos.</p>`;
    const aside = tab === 'students' && state.splDetail ? `<aside class="spw-aside" aria-label="Selected student">${splDetail(state.splDetail)}</aside>` : '';
    return `<section class="spw">
      <header class="spw-head">
        <div><p class="spw-kicker">Study plan</p><h2 class="spw-title">Groups and homework</h2></div>
        <div class="spw-find"><label for="spl-find" class="sr-only">Find a student</label>
          <input id="spl-find" type="search" placeholder="Find a student in any group" value="${esc(state.splFind || '')}" autocomplete="off">
          ${splSearch()}</div>
      </header>
      ${splGroupCards(d)}
      <div class="spw-body">
        <div class="card spw-main">
          <div class="spw-group-head">
            <div><h3>${esc(d.level)} group</h3><p class="muted">${esc(meta)}</p></div>
            <div class="spw-pause ${d.paused ? 'is-paused' : ''}">
              <span><b>${d.paused ? `Paused since ${esc(splDay(d.paused.from))}` : 'Homework is on'}</b><small>${d.paused ? 'Nothing new becomes due · nobody is “orqada”' : 'Pause for holidays — days stop counting'}</small></span>
              <button class="spw-switch ${d.paused ? '' : 'is-on'}" role="switch" aria-checked="${!d.paused}" aria-label="${d.paused ? `Turn ${esc(d.level)} homework back on` : `Pause ${esc(d.level)} homework`}" data-spl-pause="${d.paused ? 'on' : 'off'}"><span></span></button>
            </div>
          </div>
          <div class="spw-tabs" role="tablist">${SPL_TABS.map(([k, label]) => `<button role="tab" aria-selected="${k === tab}" class="spw-tab ${k === tab ? 'is-on' : ''}" data-spl-tab="${k}">${label}</button>`).join('')}</div>
          <div class="spw-panel">${body}</div>
        </div>
        ${aside}
      </div>
    </section>${tab === 'content' ? splContentCard() : ''}`;
  }

  /*
   * The plan's homework list (2026-12-04): everything the level's plan gives,
   * to check it all landed; stories and videos can be removed (hidden —
   * results kept, Restore brings them back) and new ones added.
   */
  async function splContentLoad(level) {
    try {
      setState({ splContent: await api(`/admin/study-plan/content?level=${encodeURIComponent(level || state.spl?.level || 'A2')}`), splView: null });
    } catch (error) { setState({ error: error.message }); }
  }

  const SPL_SEC_NAME = { reading: 'story', listening: 'video' };
  const splBlankQ = section => ({ type: 'mc', q: '', options: section === 'listening' ? ['', '', ''] : ['', '', '', ''], answer: 0, gap: '' });
  const splNewDraft = section => ({ section, title: '', youtube: '', grammar: '', text: '', words: '', questions: Array.from({ length: 5 }, () => splBlankQ(section)) });

  function splDraftForm(dr) {
    const isVideo = dr.section === 'listening';
    const qs = dr.questions.map((q, i) => `<fieldset class="spl-q">
        <legend><b>Question ${i + 1}</b>
          ${isVideo ? '' : `<select data-dr-q="${i}" data-dr-f="type" aria-label="Question ${i + 1} type"><option value="mc" ${q.type === 'mc' ? 'selected' : ''}>Choose an option</option><option value="gap" ${q.type === 'gap' ? 'selected' : ''}>Type the word (gap)</option></select>`}
          ${!isVideo && dr.questions.length > 5 ? `<button type="button" class="link-btn" data-dr-del="${i}">remove</button>` : ''}</legend>
        <input data-dr-q="${i}" data-dr-f="q" value="${esc(q.q)}" placeholder="${q.type === 'gap' ? 'Sentence with ___ for the gap' : 'Question'}" aria-label="Question ${i + 1}">
        ${q.type === 'gap' ? `<label class="muted" style="font-size:12.5px">Answer <input data-dr-q="${i}" data-dr-f="gap" value="${esc(q.gap)}" style="width:200px"></label>`
          : `<div class="spl-opts">${q.options.map((o, j) => `<label class="spl-opt"><input type="radio" name="dr-a${i}" data-dr-q="${i}" data-dr-f="answer" value="${j}" ${q.answer === j ? 'checked' : ''} aria-label="Option ${j + 1} is right">
            <input data-dr-q="${i}" data-dr-f="o${j}" value="${esc(o)}" placeholder="Option ${j + 1}${j >= 2 && !isVideo ? ' (optional)' : j >= 2 ? '' : ''}"></label>`).join('')}</div>`}
      </fieldset>`).join('');
    return `<div class="spl-draft" id="spl-draft">
      <h4>New ${SPL_SEC_NAME[dr.section]} · added at the end of the ${esc(state.splContent.level)} list</h4>
      <label class="spl-field">Title <input data-dr="title" value="${esc(dr.title)}" maxlength="120"></label>
      ${isVideo ? `<label class="spl-field">YouTube link <input data-dr="youtube" value="${esc(dr.youtube)}" placeholder="https://www.youtube.com/watch?v=…"></label>`
        : `<label class="spl-field">Grammar (optional) <input data-dr="grammar" value="${esc(dr.grammar)}" maxlength="120"></label>
          <label class="spl-field">Story text <small class="muted">— an empty line between paragraphs</small><textarea data-dr="text" rows="8">${esc(dr.text)}</textarea></label>
          <label class="spl-field">Words (optional) <small class="muted">— one per line: <code>remote - chekka, uzoq</code></small><textarea data-dr="words" rows="4">${esc(dr.words)}</textarea></label>`}
      <p class="muted" style="font-size:12.5px">${isVideo ? '5 questions. Tick the right option; the site shuffles the options. 4 of 5 passes.' : '5–10 questions. Tick the right option, or choose “gap” and type the answer (case and final full stop do not matter). 80% passes.'}</p>
      ${qs}
      <div class="row" style="gap:8px;margin-top:10px;flex-wrap:wrap">
        ${!isVideo && dr.questions.length < 10 ? '<button type="button" class="btn btn-ghost btn-sm" data-dr-addq>+ Question</button>' : ''}
        <button type="button" class="btn btn-sm" data-dr-save ${state.splSaving ? 'disabled' : ''}>${state.splSaving ? 'Saving…' : `Add ${SPL_SEC_NAME[dr.section]}`}</button>
        <button type="button" class="btn btn-ghost btn-sm" data-dr-cancel>Cancel</button>
      </div>
    </div>`;
  }

  function splViewBox(v) {
    const it = v.item;
    const qs = (it.questions || []).map((q, i) => `<li>${esc(q.q)}${q.type === 'tfng' ? ` — <b>${{ T: 'TRUE', F: 'FALSE', NG: 'NOT GIVEN' }[q.answer] || esc(q.answer)}</b>` : q.type === 'gap' ? ` — <b>${esc(String(q.answer).split('|').join(' / '))}</b>` : `<ul>${q.options.map((o, j) => `<li ${j === q.answer ? 'style="font-weight:700;color:#166534"' : ''}>${j === q.answer ? '✓ ' : ''}${esc(o)}</li>`).join('')}</ul>`}</li>`).join('');
    return `<div class="spl-view" id="spl-view">
      <div class="row" style="justify-content:space-between;gap:8px"><h4>${v.section === 'listening' ? 'Video' : 'Story'} ${it.n} · ${esc(it.title)}${it.removed ? ' <span class="tag">removed</span>' : ''}</h4><button class="btn btn-ghost btn-sm" data-spl-view-close>Close</button></div>
      ${it.youtube ? `<p><a href="https://www.youtube.com/watch?v=${encodeURIComponent(it.youtube)}" target="_blank" rel="noopener">Open on YouTube ↗</a></p>` : ''}
      ${it.grammar ? `<p class="muted">Grammar: ${esc(it.grammar)}</p>` : ''}
      ${it.topic ? `<p class="muted">Topic: ${esc(it.topic)} · ${it.length || ''} words</p>` : ''}
      ${(it.ideas || []).length ? `<details><summary>Ideas for essays (${it.ideas.length})</summary>${it.ideas.map(x => `<p style="margin-top:6px"><b>${esc(x.label)}:</b> ${esc(x.text)}</p>`).join('')}</details>` : ''}
      ${(it.text || []).length ? `<details><summary>Story text (${it.text.length} paragraphs)</summary>${it.text.map(p => `<p style="margin-top:6px">${esc(p)}</p>`).join('')}</details>` : ''}
      ${(it.words || []).length ? `<p class="muted" style="margin-top:6px">Words: ${it.words.map(w => `${esc(w.en)} – ${esc(w.uz)}`).join(' · ')}</p>` : ''}
      <ol style="margin-top:8px;display:grid;gap:6px">${qs}</ol>
    </div>`;
  }

  /*
   * Homework list (redesign 2026-12-06): pick a level, then one section;
   * only that section shows, as tiles grouped by week (videos, stories),
   * by book (vocabulary units) or by part (speaking). A tile opens a side
   * panel with its details and actions (questions, remove/restore).
   */
  const HW_SECS = [['vocab', 'Vocabulary'], ['grammar', 'Grammar'], ['listening', 'Listening'], ['reading', 'Reading'], ['speaking', 'Speaking'], ['writing', 'Writing'], ['kino', 'Kino']];

  function splHwSection(c, sec) {
    const teacher = (marks, coming) => {
      const tiles = [
        marks && { key: `${sec}:marks`, kind: 'marks', tag: 'Teacher marks', title: marks, meta: 'Marked in the journal' },
        coming && { key: `${sec}:coming`, kind: 'coming', tag: 'Coming soon', title: coming, meta: 'Not on the site yet' }
      ].filter(Boolean);
      return tiles.length ? [{ label: 'Teacher', sub: 'Outside the app', tiles }] : [];
    };
    const teacherCount = (marks, coming) => [marks && 'Marked by teacher', coming && 'Coming soon'].filter(Boolean).join(' · ') || 'Nothing yet';
    if (sec === 'vocab') {
      const units = c.vocab.reduce((a, b) => a + b.units, 0);
      return {
        count: c.vocab.length ? `${plural(c.vocab.length, 'book')} · ${units} units` : 'No books',
        meta: 'One book a month · students unlock the next unit at 80%',
        groups: c.vocab.map((b, i) => ({
          label: b.title, sub: `Month ${i + 1} · ${b.units} units · ${b.words} words`, units: true,
          tiles: (b.list || []).map(u => ({ key: `vocab:${b.key}:${u.n}`, kind: 'unit', tag: 'Unit', title: String(u.title).replace(/^unit\s*/i, ''), meta: plural(u.words, 'word'), item: { book: b.title, unit: u.title, words: u.words, month: i + 1 } }))
        }))
      };
    }
    if (sec === 'listening' || sec === 'reading') {
      const s = c[sec], isVideo = sec === 'listening', noun = isVideo ? 'video' : 'story', nouns = isVideo ? 'videos' : 'stories';
      const weeks = new Map(), months = new Set();
      for (const x of s.items) {
        const month = Math.ceil(x.week / 4);
        months.add(month);
        if (state.splHwMonth && month !== state.splHwMonth) continue;
        if (!weeks.has(x.week)) weeks.set(x.week, { label: `Week ${x.week}`, sub: `Month ${month}`, weeks: true, tiles: [] });
        weeks.get(x.week).tiles.push({ key: `${sec}:${x.n}`, kind: sec, tag: `${isVideo ? 'Video' : 'Story'} ${x.n}`, title: x.title, video: isVideo,
          meta: `${plural(x.questions, 'question')}${x.tries ? ` · ${plural(x.students, 'student')}` : ''}`, flag: x.added ? 'Added' : '', item: { ...x, month } });
      }
      const groups = [...weeks.values()];
      if (state.splHwRemoved && s.removed.length) {
        groups.push({ label: 'Removed', sub: 'Hidden from students', tiles: s.removed.map(x => ({ key: `${sec}:${x.n}`, kind: sec, tag: `#${x.n}`, title: x.title, removed: true,
          meta: x.tries ? `${plural(x.tries, 'try', 'tries')} kept` : 'No tries', item: { ...x, removed: true } })) });
      }
      if (!s.items.length && !s.removed.length) {
        return { count: teacherCount(s.marks), meta: s.marks ? 'Marked by the teacher' : `No ${nouns} at ${c.level} yet`, groups: teacher(s.marks), add: sec, noun };
      }
      if (isVideo && (s.dictation || []).length) {
        const shownD = s.dictation.filter(l => !l.removed || state.splHwRemoved);
        if (shownD.length) groups.push({ label: 'Listen and Write · audio', sub: 'Sentences to play while writing in the book', tiles: shownD.map(l => ({ key: `dict:${l.id}`, kind: 'dict', tag: `Lesson ${l.n}`, title: l.title, removed: l.removed,
          meta: `${plural(l.sentences, 'sentence')}${l.seconds ? ` · ${Math.floor(l.seconds / 60)}:${String(l.seconds % 60).padStart(2, '0')}` : ''}`, item: l })) });
      }
      if (isVideo && s.typing) groups.push({ label: 'Eshit va yoz', sub: 'Listen & type · 3 lessons a week', tiles: [{ key: 'listening:typing', kind: 'typing', tag: 'Eshit va yoz', title: `${s.typing.lessons} lessons · ${s.typing.sentences} sentences`, meta: 'Counts in Listening (Kurs space)', item: s.typing }] });
      groups.push(...teacher(s.marks));
      return {
        count: plural(s.items.length, noun, nouns),
        meta: `${plural(s.items.length, noun, nouns)} · 3 a week · ${isVideo ? '5 questions each' : '5–10 questions each'}${s.added ? ` · ${s.added} added` : ''}${isVideo && s.source ? ` · ${s.source}` : ''}`,
        groups, add: sec, noun, months: months.size > 1 ? [...months].sort((a, b) => a - b) : null,
        removed: s.removed.length + (isVideo ? (s.dictation || []).filter(l => l.removed).length : 0), dictTools: isVideo
      };
    }
    if (sec === 'speaking') {
      const sp = c.speaking, ready = sp.tracks.reduce((a, t) => a + t.ready, 0), planned = sp.tracks.reduce((a, t) => a + t.planned, 0);
      return {
        count: sp.tracks.length ? `${ready} / ${planned} questions` : teacherCount(sp.marks),
        meta: sp.tracks.length ? 'Questions come from your published speaking mocks' : 'Marked by the teacher',
        groups: [...sp.tracks.map(t => ({
          label: t.name, sub: `${t.ready} of ${t.planned} ready`,
          tiles: [...t.items.map(it => ({ key: `speaking:${t.part}:${it.seq}`, kind: 'speak', tag: `Day ${it.lesson}`, title: it.text, meta: it.mock, item: { ...it, track: t.name } })),
            ...(t.ready < t.planned ? [{ key: `speaking:${t.part}:more`, kind: 'coming', tag: 'Needed', title: `${t.planned - t.ready} more questions`, meta: `Publish speaking mocks with Part ${t.part}` }] : [])]
        })), ...teacher(sp.marks)]
      };
    }
    if (sec === 'grammar') {
      const units = c.grammar.units || [];
      const live = units.filter(u => !u.removed), gone = units.filter(u => u.removed);
      const tile = u => ({ key: `grammar:${u.id}`, kind: 'gunit', tag: `Unit ${u.n}`, title: u.title, video: Boolean(u.video), removed: u.removed,
        meta: u.video ? `Video · ${plural(u.questions, 'question')}${u.tries ? ` · ${plural(u.students, 'student')}` : ''}` : 'No video yet', item: u });
      const groups = [];
      if (live.length) groups.push({ label: 'Video units', sub: `${plural(live.length, 'unit')} · in order`, tiles: live.map(tile) });
      if (state.splHwRemoved && gone.length) groups.push({ label: 'Removed', sub: 'Hidden from students', tiles: gone.map(tile) });
      groups.push(...teacher(c.grammar.marks, live.length ? '' : c.grammar.coming));
      return {
        count: live.length ? plural(live.length, 'video unit') : teacherCount(c.grammar.marks, c.grammar.coming),
        meta: live.length ? 'Your video lessons · 5 questions each · 4 of 5 opens the next unit · students see them in the Kurs space (test profile for now)' : 'Add your first video unit',
        groups, gramAdd: true, removed: gone.length
      };
    }
    if (sec === 'kino') {
      const parts = (c.kino?.parts || []);
      const live = parts.filter(p => !p.removed), gone = parts.filter(p => p.removed);
      const ready = live.filter(p => (p.video || p.youtube) && p.lines).length;
      const mmss = x => `${Math.floor(x / 60)}:${String(Math.floor(x % 60)).padStart(2, '0')}`;
      const tile = p => ({ key: `kino:${p.id}`, kind: 'kpart', tag: `Part ${p.n}`, title: p.title || `Part ${p.n}`, video: Boolean(p.video || p.youtube), removed: p.removed,
        meta: `${p.youtube ? `YouTube ${mmss(p.start)}–${mmss(p.end)}` : p.video ? 'Video' : 'No video'} · ${plural(p.lines, 'line')} · ${plural(p.questions, 'question')}${p.tries ? ` · ${plural(p.students, 'student')}` : ''}`, item: p });
      const groups = [];
      for (let m = 0; m < Math.ceil(live.length / 12); m += 1) groups.push({ label: `Month ${m + 1}`, sub: `Parts ${live[m * 12].n}–${live[Math.min(live.length, m * 12 + 12) - 1].n}`, tiles: live.slice(m * 12, m * 12 + 12).map(tile) });
      if (state.splHwRemoved && gone.length) groups.push({ label: 'Removed', sub: 'Hidden from students', tiles: gone.map(tile) });
      return {
        count: live.length ? `${ready} / ${live.length} parts ready` : 'No film yet',
        meta: live.length ? 'The level’s film in parts · watch, write the lines, answer · 80% opens the next part · test profile only for now' : 'Upload the film’s script (JSON) and its part videos',
        groups, kinoTools: true, removed: gone.length
      };
    }
    const g = { marks: c.writing.marks };
    return { count: teacherCount(g.marks, g.coming), meta: g.coming && !g.marks ? 'Not on the site yet' : 'Marked by the teacher', groups: teacher(g.marks, g.coming) };
  }

  function splHwPanel(t, c, sec) {
    if (!t) return '';
    const row = (k, v) => `<dt>${esc(k)}</dt><dd>${v}</dd>`;
    let kind = t.tag, name = t.title, rows = '', actions = '';
    if (t.kind === 'unit') {
      kind = t.item.book; name = t.item.unit;
      rows = row('Words', t.item.words) + row('Month', t.item.month) + row('Pass mark', '80%') + row('Level', esc(c.level));
    } else if (t.kind === 'listening' || t.kind === 'reading') {
      const x = t.item, q = x.questions || 0;
      rows = (x.removed ? row('Status', '<span class="hw-red">Removed</span>') : row('Week', x.week) + row('Month', x.month))
        + row('Questions', q) + (q ? row('Pass mark', `${Math.ceil(q * 0.8)} of ${q}`) : '')
        + row('Results', x.tries ? `${plural(x.students, 'student')} · ${plural(x.tries, 'try', 'tries')}` : '—')
        + (x.added ? row('Source', 'Added by you') : '');
      const viewing = state.splView?.section === t.kind && String(state.splView.item?.n) === String(x.n);
      actions = `${x.youtube ? `<a class="hw-btn is-main" href="https://www.youtube.com/watch?v=${encodeURIComponent(x.youtube)}" target="_blank" rel="noopener">Watch on YouTube ↗</a>` : ''}
        ${viewing ? '' : `<button class="hw-btn ${x.youtube ? '' : 'is-main'}" data-spl-view="${t.kind}|${x.n}">View ${t.kind === 'reading' ? 'story & questions' : 'questions'}</button>`}
        ${x.removed ? `<button class="hw-btn" data-spl-restore="${t.kind}|${x.n}">Restore</button>`
          : `<button class="hw-btn is-danger" data-spl-remove="${t.kind}|${x.n}" data-title="${esc(x.title)}" data-tries="${x.tries || 0}">Remove from homework</button>`}
        ${viewing ? splViewBox(state.splView) : ''}`;
    } else if (t.kind === 'kpart') {
      const p = t.item;
      const fmtT = x => `${Math.floor(x / 60)}:${String(Math.floor(x % 60)).padStart(2, '0')}`;
      const mb = p.video ? `${(p.video.size / 1048576).toFixed(p.video.size < 10485760 ? 1 : 0)} MB` : '';
      rows = (p.removed ? row('Status', '<span class="hw-red">Removed</span>') : '') + row('Part', p.n) + row('Lines to write', p.lines) + row('Plot questions', p.questions)
        + row('Pass mark', '80%') + row('Video', p.youtube ? `YouTube · ${fmtT(p.start)}–${fmtT(p.end)}` : p.video ? `${esc(p.video.name)} · ${mb}` : '<span class="hw-red">none</span>')
        + row('Results', p.tries ? `${plural(p.students, 'student')} · ${plural(p.tries, 'try', 'tries')}` : '—');
      const det = state.kinoDetail?.id === p.id ? state.kinoDetail : null;
      const ytLink = p.youtube ? `https://www.youtube.com/watch?v=${encodeURIComponent(p.youtube)}&t=${Math.floor(p.start)}s` : '';
      const fmt = x => `${Math.floor(x / 60)}:${String(Math.floor(x % 60)).padStart(2, '0')}`;
      actions = `<button class="hw-btn is-main" data-hw-kedit="${esc(p.id)}">Edit sentences &amp; times</button>${ytLink ? `<a class="hw-btn" href="${esc(ytLink)}" target="_blank" rel="noopener">Watch on YouTube ↗</a>` : ''}${state.gramPlay === p.id && p.video ? `<video class="hw-video" src="${esc(p.video.url)}" controls playsinline preload="metadata"></video>` : p.video ? `<button class="hw-btn is-main" data-hw-gplay="${esc(p.id)}">Play part</button>` : ''}
        ${det ? `<div class="hw-klines">${det.lines.map((l, i) => `<p><small>${i + 1} · ${fmt(l.start)}–${fmt(l.end)}</small> ${esc(l.text)}</p>`).join('') || '<p class="muted">No lines.</p>'}
          ${det.questions.map((q, i) => `<p><small>Q${i + 1}</small> ${esc(q.q)} — <b>${esc(q.options[q.answer])}</b></p>`).join('')}</div>`
          : `<button class="hw-btn" data-hw-kdetail="${esc(p.id)}">Show lines &amp; questions</button>`}
        ${p.youtube ? '' : `<label class="hw-btn" style="cursor:pointer">Replace video<input type="file" accept="video/mp4,.mp4,.mov" data-hw-kvideo="${p.n}" hidden></label>`}
        ${p.removed ? `<button class="hw-btn" data-hw-krestore="${esc(p.id)}">Restore</button>`
          : `<button class="hw-btn is-danger" data-hw-kremove="${esc(p.id)}" data-title="${esc(p.title || `Part ${p.n}`)}">Remove part</button>`}`;
    } else if (t.kind === 'gunit') {
      const u = t.item;
      const mb = u.video ? `${(u.video.size / 1048576).toFixed(u.video.size < 10485760 ? 1 : 0)} MB` : '';
      rows = (u.removed ? row('Status', '<span class="hw-red">Removed</span>') : '') + row('Unit', u.n) + row('Questions', u.questions)
        + row('Pass mark', '4 of 5') + row('Video', u.video ? `${esc(u.video.name)} · ${mb}` : '<span class="hw-red">none</span>')
        + row('Results', u.tries ? `${plural(u.students, 'student')} · ${plural(u.tries, 'try', 'tries')}` : '—');
      const playing = state.gramPlay === u.id && u.video;
      actions = `${playing ? `<video class="hw-video" src="${esc(u.video.url)}" controls playsinline preload="metadata"></video>` : u.video ? `<button class="hw-btn is-main" data-hw-gplay="${esc(u.id)}">Play video</button>` : ''}
        <button class="hw-btn ${u.video ? '' : 'is-main'}" data-hw-gedit="${esc(u.id)}">${u.video ? 'Edit unit · questions · video' : 'Add the video'}</button>
        ${u.video ? '' : '<p class="muted" style="font-size:12.5px;margin:4px 0 0">Students don’t see this unit until it has a video.</p>'}
        ${u.removed ? `<button class="hw-btn" data-hw-grestore="${esc(u.id)}">Restore</button>`
          : `<button class="hw-btn is-danger" data-hw-gremove="${esc(u.id)}" data-title="${esc(u.title)}" data-tries="${u.tries || 0}">Remove from homework</button>`}`;
    } else if (t.kind === 'dict') {
      const l = t.item;
      kind = `Listen and Write · Lesson ${l.n}`; name = l.title;
      rows = (l.removed ? row('Status', '<span class="hw-red">Removed</span>') : '') + row('Sentences', l.sentences)
        + row('Length', l.seconds ? `${Math.floor(l.seconds / 60)}:${String(l.seconds % 60).padStart(2, '0')}` : '—') + row('File', esc(l.file || '—'))
        + row('Students', 'Play each sentence, write it in the book') + row('Level', esc(c.level));
      actions = `${state.dictEdit?.id === l.id ? '' : `<button class="hw-btn is-main" data-dict-edit="${esc(l.id)}">Listen &amp; edit sentences</button>`}
        ${l.removed ? `<button class="hw-btn" data-dict-restore="${esc(l.id)}">Restore</button>`
          : `<button class="hw-btn is-danger" data-dict-remove="${esc(l.id)}" data-title="${esc(l.title)}">Remove from homework</button>`}`;
    } else if (t.kind === 'typing') {
      kind = 'Eshit va yoz'; name = `${c.level} · ${t.item.lessons} lessons`;
      rows = row('Lessons', t.item.lessons) + row('Sentences', t.item.sentences) + row('Pace', '3 a week (days 1, 3, 5 of the week)') + row('Score', 'Sentences done without revealing the answer ÷ all (15 of 20 = 75%) · 10 free word reveals a lesson · best run') + row('Level', esc(c.level));
    } else if (t.kind === 'speak') {
      kind = t.item.track; name = t.item.text;
      rows = row('Day', t.item.lesson) + row('From mock', esc(t.item.mock || '—')) + row('Level', esc(c.level));
    } else {
      rows = row('Section', esc(HW_SECS.find(s => s[0] === sec)?.[1] || sec)) + row('Checked by', t.kind === 'coming' ? 'Not on the site yet' : 'Teacher') + row('Level', esc(c.level));
    }
    return `<aside class="hw-side" aria-label="Selected homework">
      <span class="hw-badge">${esc(kind)}</span>
      <h4>${esc(name)}</h4>
      <dl class="hw-dl">${rows}</dl>
      ${actions ? `<div class="hw-actions">${actions}</div>` : ''}
    </aside>`;
  }

  // Grammar unit form: title, MP4 video, 5 questions. The chosen File is kept in the draft, since a redraw empties the file box.
  const gramBlankQ = () => ({ q: '', options: ['', '', '', ''], answer: 0 });
  const gramNewDraft = () => ({ id: null, title: '', file: null, video: null, questions: Array.from({ length: 5 }, gramBlankQ) });

  function splGrammarForm(dr, c) {
    const up = state.gramUpload;
    const qs = dr.questions.map((q, i) => `<fieldset class="spl-q"><legend><b>Question ${i + 1}</b></legend>
        <input data-gd-q="${i}" data-gd-f="q" value="${esc(q.q)}" placeholder="Question" aria-label="Question ${i + 1}">
        <div class="spl-opts">${q.options.map((o, j) => `<label class="spl-opt"><input type="radio" name="gd-a${i}" data-gd-q="${i}" data-gd-f="answer" value="${j}" ${q.answer === j ? 'checked' : ''} aria-label="Option ${j + 1} is right">
          <input data-gd-q="${i}" data-gd-f="o${j}" value="${esc(o)}" placeholder="Option ${j + 1}${j >= 2 ? ' (optional)' : ''}"></label>`).join('')}</div></fieldset>`).join('');
    const chosen = dr.file ? `Chosen: ${esc(dr.file.name)} · ${(dr.file.size / 1048576).toFixed(1)} MB` : dr.video ? `Now: ${esc(dr.video.name)} — choose a file only to replace it` : 'No file chosen';
    return `<div class="spl-draft" id="gram-draft">
      <h4>${dr.id ? `Edit grammar unit ${dr.n}` : `New grammar unit · added at the end of the ${esc(c.level)} list`}</h4>
      <label class="spl-field">Title <input data-gd="title" value="${esc(dr.title)}" maxlength="120" placeholder="e.g. Plurals"></label>
      <label class="spl-field">Video (MP4, up to 800 MB) <input type="file" accept="video/mp4,video/quicktime,.mp4,.mov" data-gd-file></label>
      <p class="muted" style="font-size:12.5px;margin-top:4px">${chosen}</p>
      <p class="muted" style="font-size:12.5px">5 questions. Tick the right option; empty options are dropped and the site shuffles the rest. 4 of 5 passes.</p>
      ${qs}
      ${up ? `<div class="hw-progress" role="progressbar" aria-valuenow="${up.pct}" aria-valuemin="0" aria-valuemax="100"><span style="width:${up.pct}%"></span></div><p class="muted" style="font-size:12.5px">${up.pct < 100 ? `Uploading… ${up.pct}%` : 'Saving…'}</p>` : ''}
      <div class="row" style="gap:8px;margin-top:10px;flex-wrap:wrap">
        <button type="button" class="btn btn-sm" data-gd-save ${up ? 'disabled' : ''}>${dr.id ? 'Save changes' : 'Add grammar unit'}</button>
        <button type="button" class="btn btn-ghost btn-sm" data-gd-cancel ${up ? 'disabled' : ''}>Cancel</button>
      </div>
    </div>`;
  }

  function sendGrammar(dr, level) {
    const form = new FormData();
    form.append('level', level);
    form.append('title', dr.title);
    form.append('questions', JSON.stringify(dr.questions.map(q => {
      const kept = q.options.map((o, j) => ({ o: o.trim(), j })).filter(x => x.o);
      return { q: q.q, options: kept.map(x => x.o), answer: kept.findIndex(x => x.j === q.answer) };
    })));
    if (dr.file) form.append('video', dr.file);
    // XHR, not fetch: a big video needs the upload progress.
    return new Promise((resolve, reject) => {
      const xhr = new XMLHttpRequest();
      xhr.open(dr.id ? 'PUT' : 'POST', `${API}/admin/study-plan/grammar${dr.id ? `/${dr.id}` : ''}`);
      if (state.token) xhr.setRequestHeader('Authorization', `Bearer ${state.token}`);
      let last = -1;
      xhr.upload.onprogress = e => {
        if (!e.lengthComputable) return;
        const pct = Math.min(100, Math.round((e.loaded / e.total) * 100));
        if (pct - last >= 2 || pct === 100) { last = pct; setState({ gramUpload: { pct } }); }
      };
      xhr.onload = () => {
        let payload = {};
        try { payload = JSON.parse(xhr.responseText); } catch {}
        if (xhr.status === 401) { signOut(); return reject(new Error('Session expired — sign in again.')); }
        if (xhr.status < 200 || xhr.status >= 300) return reject(new Error(payload.message || `Upload failed (${xhr.status})`));
        resolve(payload.data);
      };
      xhr.onerror = () => reject(new Error('The upload stopped — check the internet and try again.'));
      xhr.send(form);
    });
  }

  // Kino: one file upload with progress (XHR), used for each part video in turn.
  function sendKinoVideo(level, n, file, onPct) {
    const form = new FormData();
    form.append('video', file);
    return new Promise((resolve, reject) => {
      const xhr = new XMLHttpRequest();
      xhr.open('PUT', `${API}/admin/study-plan/kino/${encodeURIComponent(level)}/${n}`);
      if (state.token) xhr.setRequestHeader('Authorization', `Bearer ${state.token}`);
      xhr.upload.onprogress = e => { if (e.lengthComputable) onPct(e.loaded / e.total); };
      xhr.onload = () => {
        let payload = {};
        try { payload = JSON.parse(xhr.responseText); } catch {}
        if (xhr.status === 401) { signOut(); return reject(new Error('Session expired — sign in again.')); }
        if (xhr.status < 200 || xhr.status >= 300) return reject(new Error(payload.message || `Upload failed (${xhr.status})`));
        resolve(payload.data);
      };
      xhr.onerror = () => reject(new Error('The upload stopped — check the internet and try again.'));
      xhr.send(form);
    });
  }
  const kinoPartNo = name => { const nums = String(name || '').replace(/\.[a-z0-9]+$/i, '').match(/\d+/g); const n = nums ? Number(nums[nums.length - 1]) : NaN; return n >= 1 && n <= 200 ? n : null; };

  async function uploadKinoVideos(files) {
    const level = state.splContent?.level || state.spl?.level;
    const list = [...files].map(f => ({ f, n: kinoPartNo(f.name) })).sort((a, b) => (a.n || 0) - (b.n || 0));
    const bad = list.filter(x => !x.n);
    if (bad.length) return setState({ error: `No part number in: ${bad.map(x => x.f.name).join(', ')}. Name them like part-01.mp4 … part-36.mp4.` });
    let content = null;
    for (let i = 0; i < list.length; i += 1) {
      const { f, n } = list[i];
      const text = `Uploading part ${n} (${i + 1} of ${list.length}) · ${(f.size / 1048576).toFixed(1)} MB`;
      setState({ kinoUp: { pct: Math.round((i / list.length) * 100), text } });
      try {
        content = await sendKinoVideo(level, n, f, frac => {
          const pct = Math.round(((i + frac) / list.length) * 100);
          if (pct !== state.kinoUp?.pct) setState({ kinoUp: { pct, text } });
        });
      } catch (error) { return setState({ kinoUp: null, error: `Part ${n}: ${error.message} — the parts before it are saved; choose the rest again.`, ...(content ? { splContent: content } : {}) }); }
    }
    setState({ kinoUp: null, splContent: content || state.splContent, notice: `${plural(list.length, 'part video')} uploaded.` });
  }

  // ---- Kino line editor (2026-12-06): fix each sentence's words and its start/end while watching the
  // part; Save writes straight to the database, so students get it at once (no push).
  // The player is YouTube's own (with its controls, for scrubbing) steered by messages, or the uploaded video.
  const KE_YT = 'https://www.youtube-nocookie.com';
  const ke = { time: 0, at: 0, playing: false, rate: 1, stopAt: null, tick: null };
  window.addEventListener('message', event => {
    if (event.origin !== KE_YT) return;
    let d; try { d = JSON.parse(event.data); } catch { return; }
    const i = d?.info || {};
    if (typeof i.currentTime === 'number') { ke.time = i.currentTime; ke.at = performance.now(); }
    if (typeof i.playerState === 'number') ke.playing = i.playerState === 1;
    if (typeof i.playbackRate === 'number') ke.rate = i.playbackRate;
  });
  const keFmt = x => { const s = Math.max(0, Number(x) || 0); return `${Math.floor(s / 60)}:${(s % 60).toFixed(1).padStart(4, '0')}`; };
  const keParse = v => {
    const m = String(v).trim().match(/^(?:(\d+):)?(\d+(?:\.\d+)?)$/);
    return m ? Math.round(((Number(m[1] || 0) * 60) + Number(m[2])) * 10) / 10 : null;
  };

  function mountKinoEditor() {
    const box = document.getElementById('kino-editor');
    const ed = state.kinoEdit;
    if (!box || !ed || box.dataset.ready) return;
    box.dataset.ready = '1';
    clearInterval(ke.tick);
    const yt = Boolean(ed.youtube);
    box.innerHTML = `
      <div class="ke-head">
        <b>Part ${ed.n}${yt ? ` · ${keFmt(ed.start)}–${keFmt(ed.end)} of the film` : ''} · ${ed.lines.length} sentence${ed.lines.length === 1 ? '' : 's'}</b>
        <label>Title <input id="ke-title" value="${esc(ed.title || '')}" maxlength="120"></label>
        ${yt ? `<label>Part from <input id="ke-pstart" class="ke-t" value="${keFmt(ed.start)}"></label><label>to <input id="ke-pend" class="ke-t" value="${keFmt(ed.end)}"></label>` : ''}
        <span class="ke-spacer"></span>
        <span class="ke-msg" role="status"></span>
        <button type="button" class="hw-btn is-main" data-ke="save">Save — live at once</button>
        <button type="button" class="hw-btn" data-ke="close">Close</button>
      </div>
      <div class="ke-body">
        <div class="ke-player">
          <div class="ke-stage">${yt
            ? `<iframe src="${KE_YT}/embed/${encodeURIComponent(ed.youtube)}?enablejsapi=1&rel=0&modestbranding=1&playsinline=1&start=${Math.floor(ed.start || 0)}&end=${Math.ceil(ed.end || 0)}&origin=${encodeURIComponent(location.origin)}" allow="autoplay; encrypted-media" referrerpolicy="strict-origin-when-cross-origin"></iframe>`
            : `<video src="${esc(ed.video?.url || '')}" controls playsinline preload="auto"></video>`}</div>
          <div class="ke-ctrl">
            <button type="button" data-ke="play" class="hw-btn">▶ / ❚❚</button>
            <button type="button" data-ke="seek" data-d="-2" class="hw-btn">−2s</button>
            <button type="button" data-ke="seek" data-d="-0.5" class="hw-btn">−0.5</button>
            <button type="button" data-ke="seek" data-d="0.5" class="hw-btn">+0.5</button>
            <button type="button" data-ke="seek" data-d="2" class="hw-btn">+2s</button>
            <select id="ke-rate" aria-label="Speed"><option value="1">1×</option><option value="0.75">0.75×</option><option value="0.5">0.5×</option></select>
            <b class="ke-now">0:00.0</b>
          </div>
          <p class="muted ke-help">Play the film. When a sentence starts, press <b>Start ⏱</b> on its row; when it ends, <b>End ⏱</b>. ◀ ▶ move a time by 0.1 s. <b>▶ line</b> plays just that sentence, as students hear it. Edit the words to match exactly what is said.</p>
        </div>
        <div class="ke-lines"></div>
      </div>
      <button type="button" class="hw-btn" data-ke="add">+ Add a sentence at the current time</button>`;
    const vid = box.querySelector('video');
    const frame = box.querySelector('iframe');
    if (frame) frame.addEventListener('load', () => frame.contentWindow?.postMessage(JSON.stringify({ event: 'listening', id: 'ke', channel: 'widget' }), KE_YT));
    const cmd = (func, args = []) => frame?.contentWindow?.postMessage(JSON.stringify({ event: 'command', func, args }), KE_YT);
    const P = {
      time: () => (vid ? vid.currentTime : ke.playing ? ke.time + ((performance.now() - ke.at) / 1000) * ke.rate : ke.time),
      play: () => (vid ? vid.play() : (cmd('playVideo'), ke.playing = true)),
      pause: () => (vid ? vid.pause() : (cmd('pauseVideo'), ke.playing = false)),
      playing: () => (vid ? !vid.paused : ke.playing),
      seek: t => { if (vid) vid.currentTime = Math.max(0, t); else { cmd('seekTo', [Math.max(0, t), true]); ke.time = t; ke.at = performance.now(); } },
      rate: r => { if (vid) vid.playbackRate = r; else { cmd('setPlaybackRate', [r]); ke.rate = r; } }
    };
    const rowsBox = box.querySelector('.ke-lines');
    const msg = t => { box.querySelector('.ke-msg').textContent = t; };

    const drawRows = () => {
      rowsBox.innerHTML = ed.lines.map((l, i) => `<div class="ke-row" data-i="${i}">
          <span class="ke-n">${i + 1}</span>
          <span class="ke-time"><button type="button" data-ke="nudge" data-f="start" data-d="-0.1" aria-label="Start 0.1 s earlier">◀</button><input class="ke-t" data-f="start" value="${keFmt(l.start)}" aria-label="Start of sentence ${i + 1}"><button type="button" data-ke="nudge" data-f="start" data-d="0.1" aria-label="Start 0.1 s later">▶</button><button type="button" data-ke="now" data-f="start">Start ⏱</button></span>
          <span class="ke-time"><button type="button" data-ke="nudge" data-f="end" data-d="-0.1" aria-label="End 0.1 s earlier">◀</button><input class="ke-t" data-f="end" value="${keFmt(l.end)}" aria-label="End of sentence ${i + 1}"><button type="button" data-ke="nudge" data-f="end" data-d="0.1" aria-label="End 0.1 s later">▶</button><button type="button" data-ke="now" data-f="end">End ⏱</button></span>
          <input class="ke-text" data-f="text" value="${esc(l.text)}" aria-label="Words of sentence ${i + 1}">
          <span class="ke-acts"><button type="button" data-ke="line" data-r="1">▶ line</button><button type="button" data-ke="line" data-r="0.5">0.5×</button><button type="button" data-ke="del" aria-label="Delete sentence ${i + 1}">✕</button></span>
        </div>`).join('') || '<p class="muted">No sentences yet. Play the film and press “+ Add a sentence”.</p>';
    };
    drawRows();

    rowsBox.addEventListener('input', e => {
      const row = e.target.closest('.ke-row'); if (!row) return;
      const l = ed.lines[Number(row.dataset.i)], f = e.target.dataset.f;
      if (f === 'text') l.text = e.target.value;
      else { const t = keParse(e.target.value); if (t !== null) l[f] = t; }
      ed.dirty = true; msg('Not saved yet');
    });
    rowsBox.addEventListener('focusout', e => {
      const row = e.target.closest('.ke-row'); if (!row || !e.target.classList.contains('ke-t')) return;
      e.target.value = keFmt(ed.lines[Number(row.dataset.i)][e.target.dataset.f]);
    });
    box.querySelector('#ke-title').addEventListener('input', e => { ed.title = e.target.value; ed.dirty = true; msg('Not saved yet'); });
    box.querySelectorAll('#ke-pstart, #ke-pend').forEach(inp => inp.addEventListener('change', e => {
      const t = keParse(e.target.value); if (t === null) return;
      ed[e.target.id === 'ke-pstart' ? 'start' : 'end'] = t; e.target.value = keFmt(t); ed.dirty = true; msg('Not saved yet');
    }));
    box.querySelector('#ke-rate').addEventListener('change', e => P.rate(Number(e.target.value)));

    box.addEventListener('click', async e => {
      const b = e.target.closest('[data-ke]'); if (!b) return;
      const row = b.closest('.ke-row'); const i = row ? Number(row.dataset.i) : -1; const l = ed.lines[i];
      const what = b.dataset.ke;
      if (what === 'play') { ke.stopAt = null; P.playing() ? P.pause() : P.play(); return; }
      if (what === 'seek') { P.seek(P.time() + Number(b.dataset.d)); return; }
      if (what === 'now' && l) { l[b.dataset.f] = Math.round(P.time() * 10) / 10; row.querySelector(`.ke-t[data-f="${b.dataset.f}"]`).value = keFmt(l[b.dataset.f]); ed.dirty = true; msg('Not saved yet'); return; }
      if (what === 'nudge' && l) { const f = b.dataset.f; l[f] = Math.max(0, Math.round((l[f] + Number(b.dataset.d)) * 10) / 10); row.querySelector(`.ke-t[data-f="${f}"]`).value = keFmt(l[f]); ed.dirty = true; msg('Not saved yet'); return; }
      if (what === 'line' && l) { P.rate(Number(b.dataset.r)); P.seek(l.start - 0.1); P.play(); ke.stopAt = l.end + 0.15; return; }
      if (what === 'del' && l) { if (!confirm(`Delete sentence ${i + 1}: “${l.text}”?`)) return; ed.lines.splice(i, 1); drawRows(); ed.dirty = true; msg('Not saved yet'); return; }
      if (what === 'add') {
        const t = Math.round(P.time() * 10) / 10;
        ed.lines.push({ start: t, end: Math.round((t + 3) * 10) / 10, text: '' });
        ed.lines.sort((a, b2) => a.start - b2.start);
        drawRows(); ed.dirty = true; msg('Not saved yet');
        const k = ed.lines.findIndex(x => x.start === t && !x.text);
        rowsBox.querySelector(`.ke-row[data-i="${k}"] .ke-text`)?.focus();
        return;
      }
      if (what === 'close') { if (ed.dirty && !confirm('Close without saving your changes?')) return; clearInterval(ke.tick); setState({ kinoEdit: null }); return; }
      if (what === 'save') {
        const bad = ed.lines.findIndex(x => !String(x.text).trim() || !(x.end > x.start));
        if (bad >= 0) { msg(`Sentence ${bad + 1}: write its words and make it end after it starts.`); return; }
        b.disabled = true; msg('Saving…');
        try {
          const body = { title: ed.title, lines: ed.lines.map(x => ({ id: x.id || undefined, start: x.start, end: x.end, text: String(x.text).trim() })) };
          if (yt) Object.assign(body, { start: ed.start, end: ed.end });
          state.splContent = await api(`/admin/study-plan/kino/${encodeURIComponent(ed.level)}/${ed.n}`, { method: 'PUT', body });
          ed.lines.sort((a, b2) => a.start - b2.start); drawRows();
          ed.dirty = false; msg(`Saved ${new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })} — students see it now.`);
        } catch (error) { msg(error.message); }
        b.disabled = false;
      }
    });

    ke.tick = setInterval(() => {
      if (!document.body.contains(box)) { clearInterval(ke.tick); return; }
      const t = P.time();
      box.querySelector('.ke-now').textContent = keFmt(t);
      if (ke.stopAt !== null && t >= ke.stopAt) { P.pause(); ke.stopAt = null; }
      // Only this part of the film: playing past its end stops there; scrubbing before its start goes back to it.
      if (yt && P.playing() && ed.end > ed.start) {
        if (t > ed.end + 0.3) { P.pause(); P.seek(ed.end); }
        else if (t < ed.start - 1) P.seek(ed.start);
      }
      const cur = ed.lines.findIndex(x => t >= x.start && t <= x.end);
      rowsBox.querySelectorAll('.ke-row').forEach(r => r.classList.toggle('is-now', Number(r.dataset.i) === cur));
    }, 80);
  }

  /** Open one part in the editor — only that part's sentences and its stretch of the film. */
  async function openKinoEdit(id, extra = {}) {
    if (state.kinoEdit?.dirty && state.kinoEdit.id !== id && !confirm(`Part ${state.kinoEdit.n} has changes that are not saved. Open the other part without saving them?`)) return;
    try {
      const d = await api(`/admin/study-plan/kino/${id}`);
      clearInterval(ke.tick); ke.stopAt = null;
      setState({ ...extra, kinoEdit: { ...d, lines: d.lines.map(l => ({ id: l.id || '', start: l.start, end: l.end, text: l.text })), dirty: false }, splHwSel: `kino:${id}`, gramPlay: null });
      document.getElementById('kino-editor')?.scrollIntoView({ block: 'start', behavior: 'smooth' });
    } catch (error) { setState({ error: error.message }); }
  }

  function wireKino() {
    const level = () => state.splContent?.level || state.spl?.level;
    root.querySelector('[data-hw-kscript]')?.addEventListener('change', async e => {
      const f = e.target.files?.[0];
      if (!f) return;
      let script;
      try { script = JSON.parse(await f.text()); } catch { return setState({ error: 'That file is not a script (JSON).' }); }
      if (script.level && script.level !== level()) { if (!confirm(`This script is for ${script.level}, but you are on ${level()}. Upload it to ${level()} anyway?`)) return; }
      try { setState({ splContent: await api('/admin/study-plan/kino-script', { method: 'POST', body: { level: level(), youtube: script.youtube || '', parts: script.parts } }), notice: `Script saved: ${plural((script.parts || []).length, 'part')}.` }); }
      catch (error) { setState({ error: error.message }); }
    });
    root.querySelector('[data-hw-kvideos]')?.addEventListener('change', e => { if (e.target.files?.length) uploadKinoVideos(e.target.files); });
    root.querySelectorAll('[data-hw-kvideo]').forEach(el => el.addEventListener('change', e => {
      const f = e.target.files?.[0];
      if (f) uploadKinoVideos([new File([f], `part-${el.dataset.hwKvideo}.mp4`, { type: f.type || 'video/mp4' })]);
    }));
    root.querySelectorAll('[data-hw-kedit]').forEach(el => el.addEventListener('click', () => openKinoEdit(el.dataset.hwKedit)));
    mountKinoEditor();
    root.querySelectorAll('[data-hw-kdetail]').forEach(el => el.addEventListener('click', async () => {
      try { setState({ kinoDetail: await api(`/admin/study-plan/kino/${el.dataset.hwKdetail}`) }); } catch (error) { setState({ error: error.message }); }
    }));
    root.querySelectorAll('[data-hw-kremove]').forEach(el => el.addEventListener('click', async () => {
      if (!confirm(`Remove “${el.dataset.title}” from the film? Students' results are kept; Restore brings it back.`)) return;
      try { setState({ splContent: await api(`/admin/study-plan/kino/${el.dataset.hwKremove}`, { method: 'DELETE' }), notice: 'Part removed.' }); } catch (error) { setState({ error: error.message }); }
    }));
    root.querySelectorAll('[data-hw-krestore]').forEach(el => el.addEventListener('click', async () => {
      try { setState({ splContent: await api(`/admin/study-plan/kino/${el.dataset.hwKrestore}/restore`, { method: 'POST' }), notice: 'Restored.' }); } catch (error) { setState({ error: error.message }); }
    }));
  }

  // Bulk upload (2026-12-13): files named "01_…", "2 …" become unit 1, 2… of this level with the title and
  // test the server keeps ready (content/grammarDrafts.js). A unit that already has that title is given the video
  // if it has none and skipped if it has one, so picking the same files again only fills what is missing.
  async function bulkGrammar(files, level) {
    if (state.gramBulk || state.gramUpload) return;
    const numberOf = f => { const m = /^\s*(\d+)/.exec(f.name); return m ? Number(m[1]) : null; };
    files = files.filter(f => /\.(mp4|mov)$/i.test(f.name)).sort((a, b) => (numberOf(a) ?? 1e9) - (numberOf(b) ?? 1e9) || a.name.localeCompare(b.name));
    if (!files.length) return setState({ error: 'Choose MP4 videos.' });
    let drafts = [];
    try { drafts = await api(`/admin/study-plan/grammar-drafts?level=${encodeURIComponent(level)}`); } catch (error) { return setState({ error: error.message }); }
    const plan = files.map(f => ({ f, d: drafts.find(d => d.n === numberOf(f)) }));
    const missing = plan.filter(p => !p.d).map(p => p.f.name);
    const ready = plan.filter(p => p.d && p.f.size <= 800 * 1048576);
    if (!ready.length) return setState({ error: `No ready ${level} test matches these files (${missing.slice(0, 3).join(', ')}…). Add them one by one with “+ Add grammar unit”.` });
    if (!confirm(`Upload ${ready.length} video(s) to ${level} grammar, each with its ready title and 5-question test?${missing.length ? `\n\nSkipped (no ready test): ${missing.join(', ')}` : ''}\n\nKeep this page open until it finishes.`)) return;
    const done = [], skipped = [], failed = [];
    for (let i = 0; i < ready.length; i++) {
      const { f, d } = ready[i];
      setState({ gramBulk: { text: `${level}: ${i + 1} of ${ready.length} — ${d.title}` }, gramUpload: { pct: 0 }, error: '' });
      try {
        const units = (state.splContent?.level === level ? state.splContent.grammar?.units : null) || [];
        const same = units.find(u => !u.removed && u.title.trim().toLowerCase() === d.title.trim().toLowerCase());
        if (same && same.video) { skipped.push(d.title); continue; }
        const content = await sendGrammar({ id: same?.id || null, title: d.title, file: f, questions: d.questions.map(q => ({ q: q.q, options: q.options, answer: q.answer })) }, level);
        state.splContent = content;
        done.push(d.title);
      } catch (error) { failed.push(`${d.title}: ${error.message}`); if (/sign in/i.test(error.message)) break; }
    }
    setState({ gramBulk: null, gramUpload: null,
      notice: `${level} grammar: ${done.length} uploaded${skipped.length ? `, ${skipped.length} already had a video` : ''}${missing.length ? `, ${missing.length} without a ready test` : ''}.`,
      error: failed.length ? `Not uploaded — ${failed.join(' · ')}. Pick the same files again to retry.` : '' });
  }

  // ---------------------------------------------------------- Listen and Write audio (2026-12-13)
  // Upload a lesson's audio (several at once: the number in the file name is the lesson number); the
  // server cuts it at the pauses. The editor plays each sentence and lets the teacher move its start
  // and end, join it with the next one, split it or delete it, or cut the whole lesson again.

  const dictClock = v => { const t = Math.max(0, Number(v) || 0); return `${Math.floor(t / 60)}:${(t % 60).toFixed(2).padStart(5, '0')}`; };

  function dictEditor(ed) {
    const rows = ed.sentences.map((x, i) => `<div class="dict-row ${x.changed ? 'is-changed' : ''}">
        <b class="dict-n">${i + 1}</b>
        ${x.url && !x.changed ? `<button type="button" class="hw-btn" data-dict-play="${i}" aria-label="Play sentence ${i + 1}">▶</button>` : '<span class="muted" style="font-size:12px;width:44px">save to hear</span>'}
        <label class="dict-t">Start <input type="number" step="0.05" min="0" value="${x.start}" data-dict-t="${i}|start" aria-label="Sentence ${i + 1} start (seconds)"></label>
        <label class="dict-t">End <input type="number" step="0.05" min="0" value="${x.end}" data-dict-t="${i}|end" aria-label="Sentence ${i + 1} end (seconds)"></label>
        <small class="muted">${(x.end - x.start).toFixed(1)} s · ${dictClock(x.start)}</small>
        ${ed.script?.[i] ? `<span class="dict-text" title="From the script (students don’t see it)">${esc(ed.script[i])}</span>` : ''}
        <span class="dict-acts">
          ${i < ed.sentences.length - 1 ? `<button type="button" class="hw-chip" data-dict-join="${i}" title="Join with sentence ${i + 2}">Join ↓</button>` : ''}
          <button type="button" class="hw-chip" data-dict-split="${i}" title="Split this sentence in two">Split</button>
          <button type="button" class="hw-chip" data-dict-del="${i}" aria-label="Delete sentence ${i + 1}">✕</button>
        </span></div>`).join('');
    return `<div class="dict-ed" id="dict-ed">
      <h4>Lesson ${ed.n} · ${ed.sentences.length} sentences${ed.script?.length ? ` (script: ${ed.script.length})` : ''} · ${dictClock(ed.source.duration)} of audio</h4>
      ${ed.script?.length && ed.script.length !== ed.sentences.length ? `<p class="alert alert-error" style="margin:6px 0">The script has ${ed.script.length} sentences but the audio is cut into ${ed.sentences.length}. Use “Cut again by the script”, or join / split below.</p>` : ''}
      <label class="spl-field">Title <input data-dict-title value="${esc(ed.title)}" maxlength="120"></label>
      <div class="row" style="gap:8px;flex-wrap:wrap;align-items:center;margin:8px 0">
        <label class="muted" style="font-size:13px">Cut again where the pause is at least
          <select data-dict-pause>${[0.4, 0.5, 0.7, 1, 1.5, 2, 3].map(v => `<option value="${v}" ${Number(ed.minPause) === v ? 'selected' : ''}>${v} s</option>`).join('')}</select></label>
        <button type="button" class="hw-chip" data-dict-resplit ${ed.busy ? 'disabled' : ''}>Cut again</button>
        ${ed.script?.length ? `<button type="button" class="hw-chip" data-dict-byscript ${ed.busy ? 'disabled' : ''}>Cut again by the script (${ed.script.length})</button>` : ''}
        <label class="muted" style="font-size:13px">or into <input type="number" min="1" max="200" style="width:64px" data-dict-count value="${ed.sentences.length}"> sentences</label>
        <button type="button" class="hw-chip" data-dict-intocount ${ed.busy ? 'disabled' : ''}>Cut</button>
        <span class="muted" style="font-size:12.5px">Too many pieces → longer pause; two sentences stuck together → shorter pause, or Split.</span>
      </div>
      <div class="dict-rows">${rows}</div>
      <div class="row" style="gap:8px;margin-top:10px;flex-wrap:wrap">
        <button type="button" class="btn btn-sm" data-dict-save ${ed.busy ? 'disabled' : ''}>${ed.busy ? 'Saving…' : 'Save'}</button>
        <button type="button" class="btn btn-ghost btn-sm" data-dict-close ${ed.busy ? 'disabled' : ''}>Close</button>
      </div></div>`;
  }

  let dictPlayer = null;
  function sendDictation(file, level, n, title, script = '') {
    const form = new FormData();
    form.append('level', level);
    if (n) form.append('n', String(n));
    if (title) form.append('title', title);
    if (script) form.append('script', script);
    form.append('audio', file);
    return new Promise((resolve, reject) => {
      const xhr = new XMLHttpRequest();
      xhr.open('POST', `${API}/admin/study-plan/dictation`);
      if (state.token) xhr.setRequestHeader('Authorization', `Bearer ${state.token}`);
      let last = -1;
      xhr.upload.onprogress = e => {
        if (!e.lengthComputable) return;
        const pct = Math.min(100, Math.round((e.loaded / e.total) * 100));
        if (pct - last >= 3 || pct === 100) { last = pct; setState({ dictUp: { ...state.dictUp, pct } }); }
      };
      xhr.onload = () => {
        let payload = {};
        try { payload = JSON.parse(xhr.responseText); } catch {}
        if (xhr.status === 401) { signOut(); return reject(new Error('Session expired — sign in again.')); }
        if (xhr.status < 200 || xhr.status >= 300) return reject(Object.assign(new Error(payload.message || `Upload failed (${xhr.status})`), { status: xhr.status }));
        resolve(payload.data);
      };
      xhr.onerror = () => reject(new Error('The upload stopped — check the internet and try again.'));
      xhr.send(form);
    });
  }

  // The lesson number in a file name: "Track 07", else a leading number, else the first number that is not a level (A1…).
  const dictNumber = name => {
    const m = /track\s*0*(\d+)/i.exec(name) || /^\s*0*(\d+)/.exec(name) || /(?:^|[^a-z0-9])0*(\d+)/i.exec(name.replace(/\b[ABC][12]\b/gi, ' '));
    return m ? Number(m[1]) : null;
  };
  const dictTitle = name => name.replace(/\.[a-z0-9]{2,5}$/i, '').replace(/_+/g, ' ').replace(/^\s*(?:[ABC][12]\s*)?(?:track\s*)?\d+\s*[-.):]?\s*/i, '').trim();

  async function uploadDictation(files, level) {
    // A level folder holds, per track, the lesson MP3 and its script .txt, plus copies (ElevenLabs_…, …OLD…,
    // "Upload to Telegram"): one audio file per number is kept, preferring one in its own Track folder.
    const isAudio = f => /\.(mp3|m4a|wav|ogg|aac|flac|opus)$/i.test(f.name);
    const extra = f => /^elevenlabs/i.test(f.name) || /\bold\b/i.test(f.name.replace(/_/g, ' '));
    const pathOf = f => f.webkitRelativePath || f.name;
    const byN = new Map(), scripts = new Map();
    for (const f of files) {
      const n = dictNumber(f.name);
      if (n === null) continue;
      if (/\.txt$/i.test(f.name)) { if (!scripts.has(n) || /script/i.test(f.name)) scripts.set(n, f); continue; }
      if (!isAudio(f) || extra(f)) continue;
      const own = /track\s*\d+/i.test(pathOf(f).split('/').slice(-2, -1)[0] || '');
      if (!byN.has(n) || (own && !byN.get(n).own)) byN.set(n, { f, own });
    }
    const list = [...byN.entries()].sort((a, b) => a[0] - b[0]);
    if (!list.length) return setState({ error: 'No lesson audio found. Pick the level’s folder, or MP3 files with the lesson number in the name.' });
    const done = [], skipped = [], failed = [], noScript = [];
    for (let i = 0; i < list.length; i++) {
      const [n, { f }] = list[i];
      setState({ dictUp: { text: `${level}: ${i + 1} of ${list.length} — ${f.name}`, pct: 0 }, error: '' });
      try {
        const script = scripts.has(n) ? await scripts.get(n).text() : '';
        if (!script) noScript.push(n);
        const r = await sendDictation(f, level, n, dictTitle(f.name) || `Lesson ${n}`, script);
        state.splContent = r.content;
        done.push(`${r.n} (${r.sentences})`);
      } catch (error) {
        if (error.status === 409) skipped.push(n);
        else { failed.push(`${f.name}: ${error.message}`); if (/sign in/i.test(error.message)) break; }
      }
    }
    setState({ dictUp: null,
      notice: `${level} Listen and Write: ${done.length} uploaded${done.length ? ` — lesson (sentences): ${done.join(', ')}` : ''}${skipped.length ? `; ${skipped.length} already there (${skipped.join(', ')})` : ''}${noScript.length ? `; cut by pauses only, no script: ${noScript.join(', ')}` : ''}. Open a lesson to check where it was cut.`,
      error: failed.length ? `Not uploaded — ${failed.join(' · ')}` : '' });
  }

  function wireDictation() {
    const level = () => state.splContent?.level || state.spl?.level;
    root.querySelectorAll('[data-dict-files]').forEach(el => el.addEventListener('change', e => { if (e.target.files?.length) uploadDictation([...e.target.files], level()); }));
    root.querySelectorAll('[data-dict-edit]').forEach(el => el.addEventListener('click', async () => {
      try {
        const v = await api(`/admin/study-plan/dictation/${el.dataset.dictEdit}`);
        setState({ dictEdit: { ...v, sentences: v.sentences.map(x => ({ ...x })) } });
        document.getElementById('dict-ed')?.scrollIntoView({ block: 'start', behavior: 'smooth' });
      } catch (error) { setState({ error: error.message }); }
    }));
    root.querySelectorAll('[data-dict-remove]').forEach(el => el.addEventListener('click', async () => {
      if (!confirm(`Remove “${el.dataset.title}” from the ${level()} Listen and Write lessons? The audio is kept; Restore brings it back.`)) return;
      try { setState({ splContent: await api(`/admin/study-plan/dictation/${el.dataset.dictRemove}`, { method: 'DELETE' }), dictEdit: null, notice: 'Removed.' }); } catch (error) { setState({ error: error.message }); }
    }));
    root.querySelectorAll('[data-dict-restore]').forEach(el => el.addEventListener('click', async () => {
      try { setState({ splContent: await api(`/admin/study-plan/dictation/${el.dataset.dictRestore}/restore`, { method: 'POST' }), notice: 'Restored.' }); } catch (error) { setState({ error: error.message }); }
    }));
    const ed = state.dictEdit;
    if (!ed) return;
    const box = root.querySelector('#dict-ed');
    if (!box) return;
    const touch = () => { ed.dirty = true; };
    box.querySelector('[data-dict-title]')?.addEventListener('input', e => { ed.title = e.target.value; touch(); });
    box.querySelectorAll('[data-dict-t]').forEach(el => el.addEventListener('change', () => {
      const [i, k] = el.dataset.dictT.split('|');
      const x = ed.sentences[Number(i)];
      x[k] = Math.round(Math.max(0, Number(el.value) || 0) * 100) / 100; x.changed = true; touch(); setState({});
    }));
    box.querySelectorAll('[data-dict-play]').forEach(el => el.addEventListener('click', () => {
      const x = ed.sentences[Number(el.dataset.dictPlay)];
      if (!dictPlayer) dictPlayer = new Audio();
      dictPlayer.pause(); dictPlayer.src = x.url; dictPlayer.play().catch(() => {});
    }));
    box.querySelectorAll('[data-dict-join]').forEach(el => el.addEventListener('click', () => {
      const i = Number(el.dataset.dictJoin), a = ed.sentences[i], b = ed.sentences[i + 1];
      ed.sentences.splice(i, 2, { start: a.start, end: b.end, changed: true }); touch(); setState({});
    }));
    box.querySelectorAll('[data-dict-split]').forEach(el => el.addEventListener('click', () => {
      const i = Number(el.dataset.dictSplit), x = ed.sentences[i];
      const mid = Math.round(((x.start + x.end) / 2) * 100) / 100;
      const at = Number(prompt(`Split sentence ${i + 1} (${x.start}–${x.end} s) at which second?`, String(mid)));
      if (!Number.isFinite(at) || at <= x.start + 0.2 || at >= x.end - 0.2) return;
      ed.sentences.splice(i, 1, { start: x.start, end: at, changed: true }, { start: at, end: x.end, changed: true }); touch(); setState({});
    }));
    box.querySelectorAll('[data-dict-del]').forEach(el => el.addEventListener('click', () => {
      if (ed.sentences.length < 2) return;
      ed.sentences.splice(Number(el.dataset.dictDel), 1); touch(); setState({});
    }));
    box.querySelector('[data-dict-pause]')?.addEventListener('change', e => { ed.minPause = Number(e.target.value); });
    const resplit = async body => {
      if (ed.dirty && !confirm('Cutting again replaces your changes. Go on?')) return;
      ed.busy = true; setState({});
      try {
        const v = await api(`/admin/study-plan/dictation/${ed.id}/resplit`, { method: 'POST', body });
        setState({ dictEdit: { ...v, sentences: v.sentences.map(x => ({ ...x })) }, notice: `Cut again: ${v.sentences.length} sentences.` });
        splContentLoad(level());
      } catch (error) { ed.busy = false; setState({ error: error.message }); }
    };
    box.querySelector('[data-dict-resplit]')?.addEventListener('click', () => resplit({ minPause: ed.minPause }));
    box.querySelector('[data-dict-byscript]')?.addEventListener('click', () => resplit({ script: true }));
    box.querySelector('[data-dict-intocount]')?.addEventListener('click', () => {
      const n = Number(box.querySelector('[data-dict-count]')?.value);
      if (!Number.isInteger(n) || n < 1 || n > 200) return setState({ error: 'Write a number of sentences from 1 to 200.' });
      resplit({ sentences: n });
    });
    box.querySelector('[data-dict-close]')?.addEventListener('click', () => {
      if (ed.dirty && !confirm('Close without saving?')) return;
      dictPlayer?.pause(); setState({ dictEdit: null });
    });
    box.querySelector('[data-dict-save]')?.addEventListener('click', async () => {
      if (!ed.title.trim()) return setState({ error: 'Write the lesson title.' });
      ed.busy = true; setState({});
      try {
        const v = await api(`/admin/study-plan/dictation/${ed.id}`, { method: 'PUT', body: { title: ed.title, sentences: ed.sentences.map(x => ({ start: x.start, end: x.end })) } });
        setState({ dictEdit: { ...v, sentences: v.sentences.map(x => ({ ...x })) }, notice: 'Saved — the changed sentences were cut again.' });
        splContentLoad(level());
      } catch (error) { ed.busy = false; setState({ error: error.message }); }
    });
  }

  function wireGrammarUnits() {
    const level = () => state.splContent?.level || state.spl?.level;
    root.querySelector('[data-hw-gnew]')?.addEventListener('click', () => setState({ gramDraft: gramNewDraft(), gramPlay: null }));
    root.querySelectorAll('[data-hw-gplay]').forEach(el => el.addEventListener('click', () => setState({ gramPlay: el.dataset.hwGplay })));
    root.querySelectorAll('[data-hw-gedit]').forEach(el => el.addEventListener('click', async () => {
      try {
        const u = await api(`/admin/study-plan/grammar/${el.dataset.hwGedit}`);
        const questions = u.questions.map(q => ({ q: q.q, options: [...q.options, '', '', ''].slice(0, 4), answer: q.answer }));
        setState({ gramDraft: { id: u.id, n: u.n, title: u.title, file: null, video: u.video, questions }, gramPlay: null });
        document.getElementById('gram-draft')?.scrollIntoView({ block: 'start', behavior: 'smooth' });
      } catch (error) { setState({ error: error.message }); }
    }));
    root.querySelectorAll('[data-hw-gremove]').forEach(el => el.addEventListener('click', async () => {
      const tries = Number(el.dataset.tries || 0);
      if (!confirm(`Remove “${el.dataset.title}” from the ${level()} grammar units?${tries ? `\n\nIt has ${tries} student attempt(s): they are kept and come back if you restore it.` : ''}\n\nThe video is kept; Restore brings the unit back.`)) return;
      try { setState({ splContent: await api(`/admin/study-plan/grammar/${el.dataset.hwGremove}`, { method: 'DELETE' }), notice: 'Removed from the grammar units.' }); } catch (error) { setState({ error: error.message }); }
    }));
    root.querySelectorAll('[data-hw-grestore]').forEach(el => el.addEventListener('click', async () => {
      try { setState({ splContent: await api(`/admin/study-plan/grammar/${el.dataset.hwGrestore}/restore`, { method: 'POST' }), notice: 'Restored.' }); } catch (error) { setState({ error: error.message }); }
    }));
    root.querySelector('[data-hw-gbulk]')?.addEventListener('change', e => { if (e.target.files?.length) bulkGrammar([...e.target.files], level()); });
    const dr = state.gramDraft;
    if (!dr) return;
    root.querySelectorAll('#gram-draft [data-gd]').forEach(el => el.addEventListener('input', () => { dr[el.dataset.gd] = el.value; }));
    root.querySelector('#gram-draft [data-gd-file]')?.addEventListener('change', e => {
      const f = e.target.files?.[0] || null;
      if (f && !/\.(mp4|mov)$/i.test(f.name) && !/^video\/(mp4|quicktime)$/.test(f.type)) { setState({ error: 'Choose an MP4 video.' }); return; }
      if (f && f.size > 800 * 1048576) { setState({ error: 'The video is too big: at most 800 MB.' }); return; }
      dr.file = f; setState({});
    });
    root.querySelectorAll('#gram-draft [data-gd-q]').forEach(el => {
      const q = dr.questions[Number(el.dataset.gdQ)];
      const f = el.dataset.gdF;
      el.addEventListener(el.type === 'radio' ? 'change' : 'input', () => {
        if (f === 'q') q.q = el.value;
        else if (f === 'answer') q.answer = Number(el.value);
        else if (/^o\d$/.test(f)) q.options[Number(f.slice(1))] = el.value;
      });
    });
    root.querySelector('[data-gd-cancel]')?.addEventListener('click', () => {
      if ((dr.title || dr.file || dr.questions.some(q => q.q)) && !confirm('Discard this unit?')) return;
      setState({ gramDraft: null });
    });
    root.querySelector('[data-gd-save]')?.addEventListener('click', async () => {
      if (!dr.title.trim()) return setState({ error: 'Write the unit title.' });
      if (!dr.id && !dr.file && !confirm('Add this unit without a video? Students see it only after you add the video (Edit).')) return;
      const bad = dr.questions.findIndex(q => !q.q.trim() || q.options.filter(o => o.trim()).length < 2 || !q.options[q.answer]?.trim());
      if (bad >= 0) return setState({ error: `Question ${bad + 1}: write it, give at least 2 options and tick the right one.` });
      setState({ gramUpload: { pct: 0 }, error: '' });
      try {
        const content = await sendGrammar(dr, level());
        setState({ splContent: content, gramDraft: null, gramUpload: null, notice: dr.id ? 'Grammar unit saved.' : `Grammar unit added to ${content.level}.` });
      } catch (error) { setState({ gramUpload: null, error: error.message }); }
    });
  }

  function splContentCard() {
    const c = state.splContent;
    if (!c || c.level !== state.spl?.level) {
      // one try per level; a failed load shows a button instead of retrying in a loop
      if (state.splContentTried !== state.spl?.level) { state.splContentTried = state.spl?.level; setTimeout(() => splContentLoad(), 0); }
      else return '<div class="card" style="margin-top:16px"><button class="btn btn-sm" data-spl-content-reload>Load the homework list</button></div>';
      return '<div class="card" style="margin-top:16px"><span class="spinner"></span></div>';
    }
    const sec = state.splHwSec || 'vocab';
    const name = HW_SECS.find(s => s[0] === sec)[1];
    const m = splHwSection(c, sec);
    const flat = m.groups.flatMap(g => g.tiles);
    const cur = flat.find(t => t.key === state.splHwSel) || flat[0];
    const tabs = HW_SECS.map(([k, label]) => `<button class="hw-tab hw-c-${k} ${k === sec ? 'is-on' : ''}" role="tab" aria-selected="${k === sec}" data-hw-sec="${k}">
        <span class="hw-tab-name"><i class="hw-dot" aria-hidden="true"></i>${label}</span><small>${esc(splHwSection(c, k).count)}</small></button>`).join('');
    const months = m.months ? `<div class="hw-months" role="group" aria-label="Month">${[0, ...m.months].map(n => `<button class="hw-chip ${(state.splHwMonth || 0) === n ? 'is-on' : ''}" aria-pressed="${(state.splHwMonth || 0) === n}" data-hw-month="${n}">${n ? `Month ${n}` : 'All'}</button>`).join('')}</div>` : '';
    const tile = t => `<button class="hw-tile ${t.kind === 'unit' ? 'is-unit' : ''} ${t.kind === 'coming' ? 'is-coming' : ''} ${t.removed ? 'is-removed' : ''} ${t === cur ? 'is-on' : ''}" aria-pressed="${t === cur}" data-hw-sel="${esc(t.key)}">
        <span class="hw-tile-top"><span class="hw-badge">${esc(t.tag)}</span>${t.flag ? `<span class="hw-flag">${esc(t.flag)}</span>` : t.video ? '<svg width="14" height="14" viewBox="0 0 16 16" aria-hidden="true"><path d="M5 3.5v9l7.5-4.5z" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/></svg>' : ''}</span>
        <span class="hw-tile-title">${esc(t.title)}</span>
        <small>${esc(t.meta || '')}</small></button>`;
    const groups = m.groups.length ? m.groups.map(g => `<div class="hw-group">
        <div class="hw-glabel"><b>${esc(g.label)}</b><small>${esc(g.sub)}</small></div>
        <div class="hw-grid ${g.units ? 'is-units' : g.weeks ? 'is-weeks' : ''}">${g.tiles.map(tile).join('') || '<span class="muted">Nothing here.</span>'}</div></div>`).join('')
      : `<p class="muted" style="padding:18px 0">Nothing in ${esc(name)} at ${esc(c.level)} yet.</p>`;
    const draft = m.add && state.splDraft?.section === sec ? splDraftForm(state.splDraft) : m.gramAdd && state.gramDraft ? splGrammarForm(state.gramDraft, c) : '';
    return `<div class="card hw" style="margin-top:16px">
      <div class="hw-head">
        <div><h2>Homework list</h2><p class="muted">What the ${esc(c.level)} plan gives, as the live server has it. Pick a level, then a section.</p></div>
        <div class="hw-levels" role="group" aria-label="Level">${(c.levels || []).map(l => `<button class="hw-level ${l === c.level ? 'is-on' : ''}" aria-pressed="${l === c.level}" data-spl-level="${l}">${l}</button>`).join('')}</div>
      </div>
      <div class="hw-tabs" role="tablist" aria-label="Section">${tabs}</div>
      <section class="hw-box hw-c-${sec}">
        <div class="hw-bar">
          <div><h3>${esc(name)} · ${esc(c.level)}</h3><span class="muted">${esc(m.meta)}</span></div>
          <div class="hw-tools">${months}
            ${m.removed ? `<button class="hw-chip" data-hw-removed>${state.splHwRemoved ? 'Hide removed' : `Removed · ${m.removed}`}</button>` : ''}
            <button class="hw-chip" data-spl-content-reload>Refresh</button>
            ${m.add && !draft ? `<button class="hw-btn is-main" data-spl-new="${sec}">+ Add ${m.noun}</button>` : ''}
            ${m.gramAdd && !draft && !state.gramBulk ? `<label class="hw-chip" style="cursor:pointer" title="Pick several videos named 01_…, 02_…: each becomes that unit with its ready title and test">Bulk upload videos<input type="file" accept="video/mp4,video/quicktime,.mp4,.mov" multiple data-hw-gbulk hidden></label>` : ''}
            ${m.gramAdd && !draft ? '<button class="hw-btn is-main" data-hw-gnew>+ Add grammar unit</button>' : ''}
            ${m.dictTools && !state.dictUp ? `<label class="hw-chip" style="cursor:pointer" title="Pick the level's Listen and Write folder (with the Track folders inside): each track's MP3 is cut into sentences, using its script .txt to find where each sentence ends">Listen and Write · upload ${esc(c.level)} folder<input type="file" webkitdirectory directory multiple data-dict-files hidden></label>
              <label class="hw-chip" style="cursor:pointer" title="Pick lesson audio files (and their script .txt files, if you have them). The number in the name is the lesson number: “A1 Track 07 - …”, “07_…”">…or files<input type="file" accept="audio/*,.mp3,.m4a,.wav,.ogg,.aac,.flac,.opus,.txt,text/plain" multiple data-dict-files hidden></label>` : ''}
            ${m.kinoTools ? `<label class="hw-chip" style="cursor:pointer">Upload script (JSON)<input type="file" accept="application/json,.json" data-hw-kscript hidden></label>
              <label class="hw-btn is-main" style="cursor:pointer">Upload part videos<input type="file" accept="video/mp4,.mp4,.mov" multiple data-hw-kvideos hidden></label>` : ''}</div>
        </div>
        ${draft ? `<div class="hw-draft">${draft}</div>` : ''}
        ${sec === 'grammar' && state.gramBulk ? `<div class="hw-draft"><div class="hw-progress" role="progressbar" aria-valuenow="${state.gramUpload?.pct || 0}" aria-valuemin="0" aria-valuemax="100"><span style="width:${state.gramUpload?.pct || 0}%"></span></div>
          <p class="muted" style="font-size:12.5px">${esc(state.gramBulk.text)}${state.gramUpload ? ` · ${state.gramUpload.pct < 100 ? `${state.gramUpload.pct}%` : 'saving…'}` : ''}. Keep this page open.</p></div>` : ''}
        ${sec === 'kino' && state.kinoEdit ? '<div class="hw-draft"><div id="kino-editor" class="ke"></div></div>' : ''}
        ${sec === 'listening' && state.dictUp ? `<div class="hw-draft"><div class="hw-progress" role="progressbar" aria-valuenow="${state.dictUp.pct}" aria-valuemin="0" aria-valuemax="100"><span style="width:${state.dictUp.pct}%"></span></div>
          <p class="muted" style="font-size:12.5px">${esc(state.dictUp.text)} · ${state.dictUp.pct < 100 ? `uploading ${state.dictUp.pct}%` : 'cutting into sentences…'}. Keep this page open.</p></div>` : ''}
        ${sec === 'listening' && state.dictEdit ? `<div class="hw-draft">${dictEditor(state.dictEdit)}</div>` : ''}
        ${sec === 'kino' && state.kinoUp ? `<div class="hw-draft"><div class="hw-progress" role="progressbar" aria-valuenow="${state.kinoUp.pct}" aria-valuemin="0" aria-valuemax="100"><span style="width:${state.kinoUp.pct}%"></span></div>
          <p class="muted" style="font-size:12.5px">${esc(state.kinoUp.text)}</p></div>` : ''}
        <div class="hw-body"><div class="hw-groups">${groups}</div>${splHwPanel(cur, c, sec)}</div>
      </section>
    </div>`;
  }

  /**
   * One student's study plan results (2026-12-14: "when I open the student name I should see his
   * study plan homework results, all of them"): every section of the level in order, the website
   * homework the level has (vocabulary units, grammar lessons, videos, Eshit va yoz, passages, Kino,
   * speaking), and the teacher's own % — the only result where the level has no website homework yet.
   */
  function splDetail(p) {
    const v = p.vocab || { books: [] };
    const chip = (cls, title, text, pass) => `<span class="spl-unit is-${cls}" title="${esc(title)}">${text}${pass || ''}</span>`;
    const chips = list => `<div class="spl-chips">${list.join('')}</div>`;
    const tried = x => (x.attempts?.length ? ` — attempts: ${x.attempts.join('%, ')}%` : '');
    const best = x => (x.best === null || x.best === undefined ? '' : ` ${x.best}%`);
    const state = x => (x.passed ? 'passed' : x.attempts?.length ? 'retake' : x.state);
    const block = (title, note, body) => `<div class="spl-block"><div class="spl-block-h"><b>${title}</b>${note ? `<span class="muted">${note}</span>` : ''}</div>${body}</div>`;

    // Website homework per section (only what the level really has).
    const online = { vocab: [], grammar: [], listening: [], reading: [], writing: [], speaking: [] };
    if (v.books.length) {
      online.vocab.push(v.books.map((b, i) => `<details ${i === v.current ? 'open' : ''} class="spl-book"><summary><b>${esc(b.title)}</b> · ${b.units.filter(u => u.passed).length} / ${b.units.length} passed</summary>
        ${chips(b.units.map(u => chip(u.state, `${u.attempts.join('%, ')}${u.attempts.length ? '%' : ''}`, `U${u.n}${u.current === null ? '' : ` ${u.current}%`}`, u.passed ? '' : ` <button class="link-btn" data-spl-pass="${esc(b.key)}|${u.n}">pass</button>`)))}</details>`).join('')
        + '<p class="muted spl-hint">Green = passed (85%+ or by you) · amber = Xatolarim / retake · red = two attempts, still under 85% · "pass" opens the next unit.</p>');
    }
    if ((p.otherBooks || []).length) {
      online.vocab.push(block('Other books — not counted', 'results of books that are not in this level\'s plan',
        p.otherBooks.map(b => `<div class="spl-other"><span><b>${esc(b.title)}</b> <small class="muted">${esc(b.levels.join(', '))} · ${b.units.length} unit${b.units.length === 1 ? '' : 's'}${b.average === null ? '' : ` · avg ${b.average}%`}</small></span>
          ${chips(b.units.map(u => chip(u.percent >= 85 ? 'passed' : u.percent >= 60 ? 'retake' : 'stuck', `${u.date}${u.via === 'online' ? ' · on the website' : ''}`, `U${u.unit} ${u.percent}%`)))}</div>`).join('')));
    }
    const gu = p.grammar?.units || [];
    if (gu.length) online.grammar.push(block('Video lessons', `${gu.filter(g => g.passed).length} / ${gu.length} passed · tried lessons count`,
      chips(gu.map(g => chip(state(g), `${g.title}${tried(g)}`, `G${g.n}${best(g)}${g.teacher ? ' (you)' : ''}`, g.passed ? '' : ` <button class="link-btn" data-spl-pass-sec="grammar|${g.n}">pass</button>`)))));
    const vids = p.listening?.videos || [];
    if (vids.length) online.listening.push(block('Short videos', `${vids.filter(x => x.passed).length} / ${vids.length} passed`,
      chips(vids.map(x => chip(state(x), `${x.title}${tried(x)}`, `V${x.n}${best(x)}`, x.passed ? '' : ` <button class="link-btn" data-spl-pass-video="${x.n}">pass</button>`)))));
    const ty = p.listening?.typing;
    if (ty?.lessons?.length) online.listening.push(block('Eshit va yoz', `${ty.done} / ${ty.total} done · ${ty.due} due by today`,
      chips(ty.lessons.map(t => chip(t.done ? 'passed' : t.plays ? 'retake' : t.state, `${t.title}${t.plays ? ` — played ${t.plays} times` : ''}`, `L${t.n}${t.pct === null || t.pct === undefined ? '' : ` ${t.pct}%`}`)))));
    const dict = p.listening?.dictation || [];
    if (dict.length) online.listening.push(block('Listen and Write', `${dict.length} lesson${dict.length === 1 ? '' : 's'} of audio on the website`, '<p class="muted spl-hint">Students write in the book — check it and type the % below.</p>'));
    const st = p.reading?.stories || [];
    if (st.length) online.reading.push(block('Reading passages', `${st.filter(x => x.passed).length} / ${st.length} passed`,
      chips(st.map(x => chip(state(x), `${x.title}${tried(x)}`, `P${x.n}${best(x)}`, x.passed ? '' : ` <button class="link-btn" data-spl-pass-story="${x.n}">pass</button>`)))));
    const kp = p.kino?.parts || [];
    if (kp.length) online.writing.push(block('Kino', `${kp.filter(k => k.passed).length} / ${kp.length} passed · tried parts count`,
      chips(kp.map(k => chip(state(k), `${k.title}${tried(k)}`, `K${k.n}${best(k)}${k.teacher ? ' (you)' : ''}`, k.passed ? '' : ` <button class="link-btn" data-spl-pass-sec="kino|${k.n}">pass</button>`)))));
    if ((p.speaking?.tracks || []).length) {
      online.speaking.push(block('Speaking practice', `${p.speaking.tracks.map(t => `${esc(t.name)}: ${t.passed} / ${t.total} passed (${t.due} open)`).join(' · ')} · a question passes at ${p.speaking.pass}`,
        (p.speakingTries || []).length ? `<div class="spl-tries">${p.speakingTries.map(t => `<div class="spl-try">
          <div class="row" style="gap:8px;align-items:center;flex-wrap:wrap"><b>Part ${esc(t.part)} · Q${t.item}</b><span class="muted">${esc(t.date)}</span><b style="color:${t.band >= p.speaking.pass ? '#15803d' : '#b91c1c'}">${t.band}/${t.max}</b>
            ${t.band >= p.speaking.pass ? '' : `<button class="link-btn" data-spl-pass-speak="${esc(t.key)}">pass</button>`}
            ${t.audioKey ? (state.splAudio?.[t.audioKey] ? `<audio controls src="${state.splAudio[t.audioKey]}" style="height:32px"></audio>` : `<button class="btn btn-ghost btn-sm" data-spl-listen="${esc(t.audioKey)}">▶ Listen</button>`) : ''}</div>
          ${t.transcript ? `<div style="margin-top:4px;font-style:italic">“${esc(t.transcript)}”</div>` : ''}
          ${t.feedback ? `<div class="muted" style="margin-top:2px">${esc(t.feedback)}</div>` : ''}</div>`).join('')}</div>` : '<p class="muted spl-hint">No answers yet.</p>'));
    }
    if (p.speaking?.lesley) online.speaking.push(splLesley(p));

    const today = new Date().toISOString().slice(0, 10);
    const yourPct = sec => {
      const marks = sec.marks || [];
      const none = !online[sec.key].length;
      return `<div class="spl-block spl-yours">
        <div class="spl-block-h"><b>Your %</b><span class="muted">${none ? `No website homework for ${esc(sec.name)} at ${esc(p.level)} yet — type the % you checked yourself.` : 'Homework you checked yourself; it is averaged with the website homework.'}</span></div>
        ${marks.length ? `<div class="spl-marks">${marks.map(m => `<div class="spl-mark"><span>${esc(m.date)} · ${esc(m.label || sec.name)}</span><b class="spl-pct ${SPL_TONE(m.percent)}">${m.percent}%</b><button class="link-btn" data-spl-unmark="${esc(m.id)}">delete</button></div>`).join('')}</div>` : ''}
        <form class="spl-addmark" data-spl-addmark="${esc(sec.key)}">
          <label>Homework <input name="label" maxlength="80" value="${esc(p.markLabels?.[sec.key] || `${sec.name} homework`)}"></label>
          <label>Date <input name="date" type="date" value="${today}" max="${today}"></label>
          <label>Result <span class="spl-pctin"><input name="percent" type="number" min="0" max="100" step="1" inputmode="numeric" required><span>%</span></span></label>
          <button class="btn btn-sm" type="submit">Add</button>
        </form>
      </div>`;
    };

    const sections = (p.sections || []).map(sec => {
      const stateText = sec.state === 'behind' ? `<span class="spl-state is-behind">${esc(sec.behind || 'Behind')}</span>` : sec.state === 'on' ? '<span class="spl-state is-on">On plan</span>' : '';
      const body = online[sec.key].join('') + (sec.key === 'vocab' ? '' : yourPct(sec));
      // Folded (2026-12-17 redesign): a section opens when it is behind, or when the teacher opened it.
      const open = state.splOpenSecs?.has(sec.key) ?? sec.state === 'behind';
      return `<details class="spl-sec" style="--sec:${esc(sec.color)}" data-spl-sec-key="${esc(sec.key)}" ${open ? 'open' : ''}>
        <summary class="spl-sec-h"><h4>${esc(sec.name)}</h4><span class="spl-pct ${SPL_TONE(sec.pct)}">${sec.pct === null || sec.pct === undefined ? '—' : `${sec.pct}%`}</span>${stateText}
          <small class="muted">${esc(sec.now || (sec.coming || []).join(', ') || (sec.pct === null ? 'Not counted yet' : ''))}</small></summary>
        ${body || '<p class="muted spl-hint">Nothing here yet.</p>'}
      </details>`;
    }).join('');

    return `<div class="card spl-detail" style="margin-top:16px">
      <div class="row" style="justify-content:space-between;flex-wrap:wrap;gap:8px"><h3 style="font-size:16px">${esc(p.name)} · ${esc(p.level)} · month ${p.month} of ${p.months}</h3>
        <div class="row" style="gap:8px;align-items:center">${(() => { // the general % = the latest homework only (Jamshid, 2026-12-22)
          const v = p.homework?.pct ?? null;
          return `<span class="muted" style="font-size:12.5px">${p.homework?.lesson ? `Lesson ${p.homework.lesson} homework` : 'Latest homework'}</span><span class="spl-pct ${SPL_TONE(v)}" title="The latest homework's result (the averages over all homework are below)">${splPctText(v)}</span>`; })()}
        ${p.onPlan === null || p.onPlan === undefined ? '' : `<span class="spl-state ${p.onPlan ? 'is-on' : 'is-behind'}">${p.onPlan ? 'On plan' : 'Behind'}</span>`}
        <button class="btn btn-ghost btn-sm" data-spl-close>Close</button></div></div>
      <div class="row" style="gap:8px;margin-top:10px;align-items:center;flex-wrap:wrap">
        <label for="spl-start" class="muted" style="font-size:13px">Level plan started</label>
        <input id="spl-start" type="date" value="${esc(p.start)}">
        <button class="btn btn-ghost btn-sm" data-spl-start>Save date</button>
        <span class="muted" style="font-size:12.5px">(empty = the start of their current level) · not done = 0% · the % at the top is the latest homework only</span>
      </div>
      ${splDetailHomework(p)}
      ${sections}
    </div>`;
  }

  /** This lesson's homework and the averages over all homework (2026-12-18), above the folded sections. */
  function splDetailHomework(p) {
    const hw = p.homework;
    const cols = SPL_HW_COLS.filter(c => hw?.parts?.[c.key]);
    const lesson = cols.length ? `<div class="spl-block"><div class="spl-block-h"><b>Lesson ${hw.lesson} homework</b><span class="muted">${hw.date ? `${esc(splDay(hw.date))} · ` : ''}only what was set for the lesson counts${hw.pct === null || hw.pct === undefined ? '' : ` · ${hw.pct}%`}</span></div>
      <div class="spl-marks">${cols.map(c => { const pt = hw.parts[c.key]; return `<div class="spl-mark"><span><b>${esc(c.name)}</b>${pt.box ? ' · your %' : ` · ${pt.lesson === hw.lesson ? '' : `lesson ${pt.lesson} · `}${esc(pt.label)}`}</span><b class="spl-pct ${SPL_TONE(pt.pct)}">${splPctText(pt.pct)}</b></div>`; }).join('')}</div></div>` : '';
    const avgs = [...(p.sections || []).filter(sec => sec.key !== 'listening').map(sec => [sec.name, sec.pct]), ...(p.listeningParts || []).map(x => [`Listening · ${x.name}`, x.pct])];
    const all = avgs.length ? `<div class="spl-block"><div class="spl-block-h"><b>All homework averages</b><span class="muted">every unit, lesson and mark set so far · not done = 0%</span></div>
      <div class="spl-marks">${avgs.map(([name, v]) => `<div class="spl-mark"><span>${esc(name)}</span><b class="spl-pct ${SPL_TONE(v)}">${splPctText(v)}</b></div>`).join('')}</div></div>` : '';
    return lesson + all;
  }

  /** Speaking with Lesley (2026-12-11): the level's mocks in order (A2 Part 1.1; B1 Part 1.2 then Part 2; B2 Part 2 then Part 3), 60% opens the next; each finished attempt with its answers. */
  function splLesley(p) {
    const L = p.speaking.lesley;
    const tries = p.lesleyMocks || [];
    const parts = [...new Set((L.list || []).map(m => m.part))];
    const chips = parts.map(part => `<div style="margin-top:8px"><b style="font-size:12.5px">Part ${esc(part)}</b>
      <div style="display:flex;flex-wrap:wrap;gap:6px;margin-top:4px">${L.list.filter(m => m.part === part).map(m => {
        const b = m.best;
        return `<span class="spl-unit is-${m.passed ? 'passed' : b !== null ? 'retake' : m.n <= L.due ? 'open' : 'locked'}">M${m.mock}${b === null ? '' : ` ${b}/${m.max}`}${m.teacher ? ' (you)' : ''}${m.passed ? '' : ` <button class="link-btn" data-spl-pass-mock="${m.n}">pass</button>`}</span>`;
      }).join('')}</div></div>`).join('');
    const rows = tries.map(a => `<details style="padding:8px 10px;border:1px solid var(--line, #e5e7eb);border-radius:10px;font-size:13.5px">
        <summary class="row" style="gap:8px;align-items:center;flex-wrap:wrap;cursor:pointer"><b>Part ${esc(a.part)} · Mock ${a.mock}</b><span class="muted">${esc(a.date || '')} · ${a.by === 'page' ? 'recorded on the page' : 'with Lesley'}</span><b style="color:${a.passed ? '#15803d' : '#b91c1c'}">${a.score}/${a.answers[0]?.max || L.max}</b></summary>
        ${a.answers.map(x => `<div style="margin-top:8px"><div class="row" style="gap:8px;align-items:center;flex-wrap:wrap"><b>Q${x.i}</b><b>${x.band}/${x.max}</b>
          ${x.audioKey ? (state.splAudio?.[x.audioKey] ? `<audio controls src="${state.splAudio[x.audioKey]}" style="height:32px"></audio>` : `<button class="btn btn-ghost btn-sm" data-spl-listen="${esc(x.audioKey)}">▶ Listen</button>`) : ''}</div>
          ${x.transcript ? `<div style="margin-top:4px;font-style:italic">“${esc(x.transcript)}”</div>` : ''}
          ${x.feedback ? `<div class="muted" style="margin-top:2px">${esc(x.feedback)}</div>` : ''}</div>`).join('')}
      </details>`).join('');
    return `<div class="spl-block"><div class="spl-block-h"><b>Speaking with Lesley (mocks)</b></div>
      <p class="muted" style="font-size:12.5px">${L.passed} / ${L.total} mocks passed · ${L.due} due by today · a mock passes at an average of ${L.pass} out of ${L.max} (Part 3: 3.6 of 6); "pass" opens the next one. Part 2 opens after every mock before it is passed.</p>
      ${chips}
      ${rows ? `<div style="display:flex;flex-direction:column;gap:6px;margin-top:8px">${rows}</div>` : '<p class="muted" style="font-size:13px">No mocks submitted yet.</p>'}</div>`;
  }

  function wireSplContent() {
    wireGrammarUnits();
    wireDictation();
    wireKino();
    const c = state.splContent;
    const level = () => state.splContent?.level || state.spl?.level;
    root.querySelector('[data-spl-content]')?.addEventListener('click', () => setState({ splShowContent: !state.splShowContent }));
    root.querySelectorAll('[data-spl-content-reload]').forEach(el => el.addEventListener('click', () => splContentLoad()));
    root.querySelectorAll('[data-hw-sec]').forEach(el => el.addEventListener('click', () => setState({ splHwSec: el.dataset.hwSec, splHwSel: null, splHwMonth: 0, splView: null, gramPlay: null, dictEdit: null, gramDraft: state.gramUpload ? state.gramDraft : null })));
    root.querySelectorAll('[data-hw-sel]').forEach(el => el.addEventListener('click', () => {
      // Kino: with the editor open, picking another part opens that part in it (it used to stay on the part opened first).
      const k = el.dataset.hwSel.match(/^kino:(.+)$/);
      if (k && state.kinoEdit && state.kinoEdit.id !== k[1]) return openKinoEdit(k[1]);
      return setState({ splHwSel: el.dataset.hwSel, gramPlay: null });
    }));
    root.querySelectorAll('[data-hw-month]').forEach(el => el.addEventListener('click', () => setState({ splHwMonth: Number(el.dataset.hwMonth) || 0, splHwSel: null })));
    root.querySelector('[data-hw-removed]')?.addEventListener('click', () => setState({ splHwRemoved: !state.splHwRemoved }));
    root.querySelectorAll('[data-spl-view]').forEach(el => el.addEventListener('click', async () => {
      const [section, n] = el.dataset.splView.split('|');
      try {
        const item = await api(`/admin/study-plan/content/${section}/${n}?level=${encodeURIComponent(level())}`);
        setState({ splView: { section, item } });
        document.getElementById('spl-view')?.scrollIntoView({ block: 'nearest' });
      } catch (error) { setState({ error: error.message }); }
    }));
    root.querySelector('[data-spl-view-close]')?.addEventListener('click', () => setState({ splView: null }));
    root.querySelectorAll('[data-spl-remove]').forEach(el => el.addEventListener('click', async () => {
      const [section, n] = el.dataset.splRemove.split('|');
      const tries = Number(el.dataset.tries || 0);
      if (!confirm(`Remove “${el.dataset.title}” from the ${level()} plan?${tries ? `\n\nIt has ${tries} student attempt(s): they are kept and come back if you restore it.` : ''}\n\nThe ${SPL_SEC_NAME[section]}s after it move up (3 a week).`)) return;
      try { setState({ splContent: await api(`/admin/study-plan/content/${section}/${n}?level=${encodeURIComponent(level())}`, { method: 'DELETE' }), splView: null, notice: 'Removed from the plan.' }); splLoad(); } catch (error) { setState({ error: error.message }); }
    }));
    root.querySelectorAll('[data-spl-restore]').forEach(el => el.addEventListener('click', async () => {
      const [section, n] = el.dataset.splRestore.split('|');
      try { setState({ splContent: await api(`/admin/study-plan/content/${section}/${n}/restore`, { method: 'POST', body: { level: level() } }), splView: null, notice: 'Restored.' }); splLoad(); } catch (error) { setState({ error: error.message }); }
    }));
    root.querySelectorAll('[data-spl-new]').forEach(el => el.addEventListener('click', () => setState({ splDraft: splNewDraft(el.dataset.splNew), splView: null })));
    const dr = state.splDraft;
    if (!c || !dr) return;
    // Typing only updates the draft (no redraw, so the cursor stays); the redraws keep what was typed.
    root.querySelectorAll('#spl-draft [data-dr]').forEach(el => el.addEventListener('input', () => { dr[el.dataset.dr] = el.value; }));
    root.querySelectorAll('#spl-draft [data-dr-q]').forEach(el => {
      const q = dr.questions[Number(el.dataset.drQ)];
      const f = el.dataset.drF;
      el.addEventListener(el.tagName === 'SELECT' || el.type === 'radio' ? 'change' : 'input', () => {
        if (f === 'q') q.q = el.value;
        else if (f === 'gap') q.gap = el.value;
        else if (f === 'answer') q.answer = Number(el.value);
        else if (f === 'type') { q.type = el.value; setState({}); }
        else if (/^o\d$/.test(f)) q.options[Number(f.slice(1))] = el.value;
      });
    });
    root.querySelector('[data-dr-addq]')?.addEventListener('click', () => { dr.questions.push(splBlankQ(dr.section)); setState({}); });
    root.querySelectorAll('[data-dr-del]').forEach(el => el.addEventListener('click', () => { dr.questions.splice(Number(el.dataset.drDel), 1); setState({}); }));
    root.querySelector('[data-dr-cancel]')?.addEventListener('click', () => {
      if ((dr.title || dr.text || dr.questions.some(q => q.q)) && !confirm('Discard this draft?')) return;
      setState({ splDraft: null });
    });
    root.querySelector('[data-dr-save]')?.addEventListener('click', async () => {
      const item = {
        title: dr.title, youtube: dr.youtube, grammar: dr.grammar, text: dr.text, words: dr.words,
        questions: dr.questions.map(q => {
          if (q.type === 'gap') return { type: 'gap', q: q.q, answer: q.gap };
          // empty option boxes are dropped; the right answer moves with them
          const kept = q.options.map((o, j) => ({ o: o.trim(), j })).filter(x => x.o);
          return { type: 'mc', q: q.q, options: kept.map(x => x.o), answer: kept.findIndex(x => x.j === q.answer) };
        })
      };
      setState({ splSaving: true });
      try {
        const content = await api(`/admin/study-plan/content/${dr.section}`, { method: 'POST', body: { level: level(), item } });
        setState({ splContent: content, splDraft: null, splSaving: false, notice: `${dr.section === 'listening' ? 'Video' : 'Story'} added to the ${content.level} plan.` });
        splLoad();
      } catch (error) { setState({ splSaving: false, error: error.message }); }
    });
  }

  function wireStudyPlan() {
    wireSplContent();
    const reloadDetail = async id => {
      try { const det = await api(`/admin/study-plan/${id}`); if (state.splDetail?.id !== det.id) state.splOpenSecs = null; setState({ splDetail: det }); } catch (error) { setState({ error: error.message }); }
    };
    root.querySelectorAll('[data-spl-pause]').forEach(el => el.addEventListener('click', async () => {
      const on = el.dataset.splPause === 'on';
      const level = state.spl?.level;
      if (!level) return;
      if (!on && !confirm(`Pause ${level} homework from today? Nothing new becomes due until you turn it back on.`)) return;
      el.disabled = true;
      try {
        setState({ spl: await api('/admin/study-plan/pause', { method: 'POST', body: { level, on } }), splWeek: null, notice: on ? `${level} homework is back on.` : `${level} homework is paused.` });
        splGroupsLoad();
      } catch (error) { el.disabled = false; setState({ error: error.message }); }
    }));
    root.querySelectorAll('[data-spl-tab]').forEach(el => el.addEventListener('click', () => setState({ splTab: el.dataset.splTab })));
    // Assign homework (2026-12-19).
    const spaTo = n => { const a = state.spa; if (!a?.data) return; if (a.dirty && !confirm(`Lesson ${a.lesson} is not assigned yet. Leave it without saving?`)) return; setState({ spa: spaFor(a.data, n) }); };
    root.querySelectorAll('[data-spa-step]').forEach(el => el.addEventListener('click', () => spaTo(state.spa.lesson + Number(el.dataset.spaStep))));
    root.querySelectorAll('[data-spa-go]').forEach(el => el.addEventListener('click', () => spaTo(Number(el.dataset.spaGo))));
    root.querySelector('[data-spa-jump]')?.addEventListener('change', e => { const n = Number(e.target.value); if (Number.isInteger(n) && n >= 1) spaTo(n); });
    root.querySelector('[data-spa-reload]')?.addEventListener('click', () => splAssignLoad(state.spl?.level));
    root.querySelectorAll('[data-spa-all]').forEach(el => el.addEventListener('click', () => {
      const a = state.spa;
      a.all = { ...a.all, [el.dataset.spaAll]: !a.all[el.dataset.spaAll] };
      setState({ spa: a });
    }));
    const spaMark = () => {
      state.spa.dirty = true;
      const st = root.querySelector('[data-spa-state]');
      if (st) st.textContent = 'Not saved yet';
    };
    root.querySelectorAll('[data-spa-chip]').forEach(el => el.addEventListener('click', () => {
      const [sec, key] = el.dataset.spaChip.split('|');
      const set = state.spa.sel[sec];
      const on = !set.has(key);
      if (on) set.add(key); else set.delete(key);
      el.setAttribute('aria-pressed', String(on));
      el.classList.toggle('is-on', on);
      if (on) { el.classList.remove('is-other', 'is-free'); el.querySelector('small')?.remove(); }
      const c = root.querySelector(`[data-spa-count="${CSS.escape(sec)}"]`);
      if (c) c.textContent = set.size ? `${set.size} set` : 'none';
      spaMark();
    }));
    root.querySelectorAll('[data-spa-note]').forEach(el => el.addEventListener('input', () => { state.spa.notes[el.dataset.spaNote] = el.value; spaMark(); }));
    root.querySelector('[data-spa-save]')?.addEventListener('click', async e => {
      const a = state.spa;
      e.target.disabled = true;
      try {
        const items = Object.fromEntries(Object.entries(a.sel).map(([k, v]) => [k, [...v]]));
        const data = await api('/admin/study-plan/assign', { method: 'POST', body: { level: a.level, lesson: a.lesson, items, notes: a.notes } });
        setState({ spa: spaFor(data, a.lesson), notice: `Lesson ${a.lesson} homework assigned for ${a.level}${data.live ? '' : ' (your test profile sees it; turn on the switch for every student)'}.`, splWeek: null });
      } catch (error) { e.target.disabled = false; setState({ error: error.message }); }
    });
    root.querySelector('[data-spa-reset]')?.addEventListener('click', async e => {
      const a = state.spa;
      if (!confirm(`Put lesson ${a.lesson} back to the plan's own homework?`)) return;
      e.target.disabled = true;
      try { const data = await api('/admin/study-plan/assign/reset', { method: 'POST', body: { level: a.level, lesson: a.lesson } }); setState({ spa: spaFor(data, a.lesson), notice: `Lesson ${a.lesson} is back to the plan.`, splWeek: null }); }
      catch (error) { e.target.disabled = false; setState({ error: error.message }); }
    });
    root.querySelector('[data-spa-reset-all]')?.addEventListener('click', async () => {
      const a = state.spa;
      if (!confirm(`Put every ${a.level} lesson back to the plan's own homework? Your book homework notes go too.`)) return;
      try { const data = await api('/admin/study-plan/assign/reset', { method: 'POST', body: { level: a.level } }); setState({ spa: spaFor(data, a.lesson), notice: `Every ${a.level} lesson is back to the plan.`, splWeek: null }); }
      catch (error) { setState({ error: error.message }); }
    });
    root.querySelector('[data-spa-live]')?.addEventListener('click', async e => {
      const a = state.spa;
      const on = e.currentTarget.dataset.spaLive === 'on';
      if (on && !confirm(`Every ${a.level} student will follow the homework you assigned. Go ahead?`)) return;
      e.currentTarget.disabled = true;
      try { const data = await api('/admin/study-plan/assign/live', { method: 'POST', body: { level: a.level, on } }); setState({ spa: { ...spaFor(data, a.lesson), sel: a.sel, notes: a.notes, dirty: a.dirty }, notice: on ? `Every ${a.level} student follows the assigned homework now.` : `Only your test profile follows the ${a.level} assigned homework now.` }); }
      catch (error) { setState({ error: error.message }); }
    });
    // Holiday homework (2026-12-26).
    const sph = () => state.sph;
    root.querySelector('[data-sph-reload]')?.addEventListener('click', () => sphLoad(state.spl?.level));
    root.querySelector('[data-sph-new]')?.addEventListener('click', () => { const h = sph(); h.edit = sphEditFor(h.data); setState({ sph: h }); });
    root.querySelectorAll('[data-sph-edit]').forEach(el => el.addEventListener('click', () => {
      const h = sph(); h.edit = sphEditFor(h.data, h.data.sets.find(x => x.id === el.dataset.sphEdit)); setState({ sph: h });
    }));
    root.querySelector('[data-sph-cancel]')?.addEventListener('click', () => {
      const h = sph(); if (h.edit?.dirty && !confirm('Leave without saving?')) return; h.edit = null; setState({ sph: h });
    });
    const sphMark = () => { sph().edit.dirty = true; const st = root.querySelector('[data-sph-state]'); if (st) st.textContent = 'Not saved yet'; };
    root.querySelectorAll('[data-sph-f]').forEach(el => el.addEventListener('input', () => { sph().edit[el.dataset.sphF] = el.value; sphMark(); }));
    root.querySelectorAll('[data-sph-chip]').forEach(el => el.addEventListener('click', () => {
      const [sec, key] = el.dataset.sphChip.split('|');
      const set = sph().edit.sel[sec];
      const on = !set.has(key);
      if (on) set.add(key); else set.delete(key);
      el.setAttribute('aria-pressed', String(on));
      el.classList.toggle('is-on', on);
      const c = root.querySelector(`[data-sph-count="${CSS.escape(sec)}"]`);
      if (c) c.textContent = set.size ? `${set.size} ticked` : 'none';
      sphMark();
    }));
    root.querySelector('[data-sph-save]')?.addEventListener('click', async e => {
      const h = sph(), ed = h.edit;
      e.target.disabled = true;
      try {
        const items = Object.fromEntries(Object.entries(ed.sel).map(([k, v]) => [k, [...v]]));
        const data = await api('/admin/study-plan/holiday', { method: 'POST', body: { id: ed.id, level: h.level, title: ed.title, from: ed.from, deadline: ed.deadline, items, tasks: ed.tasks.split('\n') } });
        const saved = data.sets.find(x => x.id === data.saved);
        setState({ sph: { level: h.level, data, students: {} }, notice: ed.id ? 'Holiday homework saved.' : `Holiday homework made for ${h.level}${saved?.live ? '' : ' — only your test profile sees it until you turn on “Every student”'}.` });
      } catch (error) { e.target.disabled = false; setState({ error: error.message }); }
    });
    const sphSwitch = (attr, path, ask) => root.querySelectorAll(`[${attr}]`).forEach(el => el.addEventListener('click', async () => {
      const [id, v] = el.getAttribute(attr).split('|');
      const on = v === 'on';
      if (ask && on && !confirm(ask)) return;
      el.disabled = true;
      try { setState({ sph: { ...sph(), data: await api(`/admin/study-plan/holiday/${id}/${path}`, { method: 'POST', body: { on } }) } }); }
      catch (error) { el.disabled = false; setState({ error: error.message }); }
    }));
    sphSwitch('data-sph-live', 'live', 'Every student of this group will see this holiday homework and get its reminders. Go ahead?');
    sphSwitch('data-sph-remind', 'remind', '');
    sphSwitch('data-sph-race', 'race/live', 'The students of this group will see the race on their Ta’til vazifasi screen: every classmate’s animal, first name or nickname and how much they have done. Go ahead?');
    // The homework race (2026-12-26).
    const sphRaceOf = id => state.sph.race?.[id]?.race;
    const sphSave = (blob, name) => {
      const a = document.createElement('a');
      a.href = URL.createObjectURL(blob); a.download = name; document.body.appendChild(a); a.click();
      setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 5000);
    };
    const sphRaceName = (r, ext) => `tatil-poygasi-${r.level}-${r.today}.${ext}`;
    root.querySelectorAll('[data-sph-race-open]').forEach(el => el.addEventListener('click', async () => {
      const [id, fresh] = el.dataset.sphRaceOpen.split('|');
      const h = sph();
      h.race = { ...(h.race || {}), [id]: { loading: true } };
      setState({ sph: h });
      try { const d = await api(`/admin/study-plan/holiday/${id}/race${fresh ? '?fresh=1' : ''}`); sph().race[id] = { race: d.race, animals: d.animals }; }
      catch (error) { sph().race[id] = { error: error.message }; }
      setState({ sph: sph() });
    }));
    root.querySelectorAll('[data-sph-race-replay]').forEach(el => el.addEventListener('click', () => {
      const cv = el.closest('.sph-race')?.querySelector('canvas');
      const r = sphRaceOf(el.dataset.sphRaceReplay);
      if (cv && r) window.HubRace.play(cv, r);
    }));
    root.querySelectorAll('[data-sph-race-png]').forEach(el => el.addEventListener('click', async () => {
      const r = sphRaceOf(el.dataset.sphRacePng);
      if (r) sphSave(await window.HubRace.png(r), sphRaceName(r, 'png'));
    }));
    root.querySelectorAll('[data-sph-race-share]').forEach(el => el.addEventListener('click', async () => {
      const r = sphRaceOf(el.dataset.sphRaceShare);
      if (!r) return;
      const file = new File([await window.HubRace.png(r)], sphRaceName(r, 'png'), { type: 'image/png' });
      try { await navigator.share({ files: [file], title: 'Tatil poygasi' }); } catch { /* closed */ }
    }));
    root.querySelectorAll('[data-sph-race-video]').forEach(el => el.addEventListener('click', async () => {
      const r = sphRaceOf(el.dataset.sphRaceVideo);
      if (!r || el.disabled) return;
      el.disabled = true;
      const label = el.textContent;
      try {
        const v = await window.HubRace.video(r, { onProgress: p => { el.textContent = `Recording… ${Math.round(p * 100)}%`; } });
        sphSave(v.blob, sphRaceName(r, v.ext));
        el.textContent = label;
      } catch (error) { el.textContent = label; setState({ error: error.message }); }
      el.disabled = false;
    }));
    root.querySelectorAll('[data-sph-animal]').forEach(el => el.addEventListener('change', async () => {
      const [id, student] = el.dataset.sphAnimal.split('|');
      el.disabled = true;
      try { const d = await api(`/admin/study-plan/holiday/${id}/race/animal`, { method: 'POST', body: { student, animal: el.value } }); sph().race[id] = { race: d.race, animals: d.animals, played: true }; setState({ sph: sph() }); }
      catch (error) { el.disabled = false; setState({ error: error.message }); }
    }));
    root.querySelectorAll('[data-sph-del]').forEach(el => el.addEventListener('click', async () => {
      if (!confirm('Delete this holiday homework? Students stop seeing it and no more reminders go.')) return;
      el.disabled = true;
      try { setState({ sph: { level: sph().level, data: await api(`/admin/study-plan/holiday/${el.dataset.sphDel}`, { method: 'DELETE' }), students: {} }, notice: 'Holiday homework deleted.' }); }
      catch (error) { el.disabled = false; setState({ error: error.message }); }
    }));
    root.querySelectorAll('[data-sph-students]').forEach(el => el.addEventListener('click', async () => {
      const id = el.dataset.sphStudents;
      const h = sph();
      h.students = { ...h.students, [id]: { loading: true } };
      setState({ sph: h });
      try { const d = await api(`/admin/study-plan/holiday/${id}/students`); sph().students[id] = { rows: d.students, live: d.live }; }
      catch (error) { sph().students[id] = { error: error.message }; }
      setState({ sph: sph() });
    }));
    root.querySelectorAll('[data-sph-test]').forEach(el => el.addEventListener('click', async () => {
      const id = el.dataset.sphTest;
      el.disabled = true;
      try {
        const r = await api(`/admin/study-plan/holiday/${id}/test`, { method: 'POST' });
        const one = r.results[0];
        const text = !r.students ? 'Your test profile doesn’t follow this set: link a Gmail to it, or switch it to this level.'
          : r.noPhone ? 'Your test profile has no phone signed up: open the site on your phone as the test profile and turn on notifications in Profil.'
            : one ? `${one.ok ? `Sent to ${one.ok} phone${one.ok === 1 ? '' : 's'}` : 'Not delivered'}: “${one.title}” — ${one.body}${one.errors?.length ? ` (${one.errors.join('; ')})` : ''}`
              : 'Nothing was sent.';
        setState({ sph: { ...sph(), testResult: { id, text } } });
      } catch (error) { el.disabled = false; setState({ error: error.message }); }
    }));
    root.querySelectorAll('details[data-spl-sec-key]').forEach(el => el.addEventListener('toggle', () => {
      if (!state.splOpenSecs) state.splOpenSecs = new Set([...root.querySelectorAll('details[data-spl-sec-key][open]')].map(x => x.dataset.splSecKey));
      if (el.open) state.splOpenSecs.add(el.dataset.splSecKey); else state.splOpenSecs.delete(el.dataset.splSecKey);
    }));
    root.querySelectorAll('[data-spl-filter]').forEach(el => el.addEventListener('click', () => setState({ splFilter: el.dataset.splFilter })));
    const find = root.querySelector('#spl-find');
    find?.addEventListener('input', () => {
      state.splFind = find.value;
      const box = root.querySelector('.spw-hits');
      const html = splSearch();
      if (box) box.outerHTML = html || '<span hidden class="spw-hits"></span>'; else if (html) find.insertAdjacentHTML('afterend', html);
      root.querySelectorAll('[data-spl-find-open]').forEach(wireFindHit);
    });
    const wireFindHit = el => el.addEventListener('click', async () => {
      state.splFind = '';
      await splLoad(el.dataset.level, { splTab: 'students', splFilter: 'all', splDetail: null });
      reloadDetail(el.dataset.splFindOpen);
    });
    root.querySelectorAll('[data-spl-find-open]').forEach(wireFindHit);
    root.querySelectorAll('[data-spl-level]').forEach(el => el.addEventListener('click', () => splLoad(el.dataset.splLevel, { splDetail: null, splDraft: null, splView: null, splHwSel: null, splHwMonth: 0, gramDraft: null, gramPlay: null, dictEdit: null })));
    root.querySelectorAll('[data-spl-sec]').forEach(el => el.addEventListener('click', () => setState({ splSec: el.dataset.splSec })));
    root.querySelectorAll('[data-spl-open]').forEach(el => el.addEventListener('click', () => reloadDetail(el.dataset.splOpen)));
    root.querySelector('[data-spl-close]')?.addEventListener('click', () => setState({ splDetail: null }));
    root.querySelectorAll('[data-spl-pilot]').forEach(el => el.addEventListener('click', async () => {
      try { setState({ spl: await api(`/admin/study-plan/${el.dataset.splPilot}/pilot`, { method: 'POST', body: { on: Boolean(el.dataset.on) } }) }); } catch (error) { setState({ error: error.message }); }
    }));
    root.querySelector('[data-spl-add]')?.addEventListener('click', async () => {
      const id = root.querySelector('#spl-add')?.value;
      if (!id) return;
      try { setState({ spl: await api(`/admin/study-plan/${id}/pilot`, { method: 'POST', body: { on: true } }), notice: 'Added to the pilot.' }); } catch (error) { setState({ error: error.message }); }
    });
    root.querySelectorAll('[data-spl-box]').forEach(el => {
      el.addEventListener('keydown', e => { if (e.key === 'Enter') el.blur(); });
      el.addEventListener('change', async () => {
        const [id, section, lesson] = el.dataset.splBox.split('|');
        const raw = el.value.trim().replace('%', '');
        const n = Number(raw);
        if (raw && (!Number.isFinite(n) || n < 0 || n > 100)) { el.classList.add('is-low'); el.title = 'Type a number from 0 to 100'; return; }
        el.disabled = true;
        try {
          await api('/admin/study-plan/marks', { method: 'POST', body: { section, lesson: Number(lesson), quiet: true, clear: true, marks: [{ id, percent: raw }] } });
          // Keep the table as it is (no redraw, so the next box keeps its place); refresh the numbers quietly.
          el.className = `spw-box ${raw ? SPL_TONE(Math.round(n)) || '' : ''}`;
          const x = state.spl?.students?.find(st => String(st.id) === id);
          const key = section === 'listening' ? 'listenwrite' : section;
          if (x?.homework?.parts?.[key]) {
            x.homework.parts[key].pct = raw ? Math.round(n) : null;
            const vals = Object.values(x.homework.parts).map(pt => pt.pct).filter(v => v !== null && v !== undefined);
            x.homework.pct = vals.length ? Math.round(vals.reduce((a, b) => a + b, 0) / vals.length) : null;
            const tot = root.querySelector(`[data-spl-hw-pct="${CSS.escape(id)}"]`);
            if (tot) tot.textContent = splPctText(x.homework.pct);
          }
          if (state.splDetail?.id === id) reloadDetail(id);
        } catch (error) { setState({ error: error.message }); }
        finally { el.disabled = false; }
      });
    });
    root.querySelector('[data-spl-zero]')?.addEventListener('click', () => root.querySelectorAll('[data-spl-mark]').forEach(i => { if (!i.value.trim()) i.value = '0'; }));
    root.querySelector('[data-spl-save]')?.addEventListener('click', async () => {
      const d = state.spl;
      const sec = Object.keys(d.marks || {}).includes(state.splSec) ? state.splSec : Object.keys(d.marks || {})[0];
      const marks = [...root.querySelectorAll('[data-spl-mark]')].map(i => ({ id: i.dataset.splMark, percent: i.value.trim() }));
      try {
        const date = root.querySelector('#spl-date')?.value;
        // A mark typed for today is this lesson's homework, the same as the boxes in the Students table (2026-12-18).
        const boxSec = sec === 'listening' || sec === 'writing' || (sec === 'speaking' && d.level === 'A1');
        const lesson = boxSec && date === new Date().toISOString().slice(0, 10) ? { lesson: 'current' } : {};
        const out = await api('/admin/study-plan/marks', { method: 'POST', body: { section: sec, label: root.querySelector('#spl-label')?.value || '', date, marks, ...lesson } });
        setState({ spl: out.students ? out : d, notice: `${out.saved} mark(s) saved.` });
      } catch (error) { setState({ error: error.message }); }
    });
    root.querySelector('[data-spl-start]')?.addEventListener('click', async () => {
      const id = state.splDetail?.id;
      try { setState({ spl: await api(`/admin/study-plan/${id}/start`, { method: 'POST', body: { date: root.querySelector('#spl-start')?.value || null } }) }); reloadDetail(id); } catch (error) { setState({ error: error.message }); }
    });
    root.querySelectorAll('[data-spl-pass]').forEach(el => el.addEventListener('click', async () => {
      const [book, unit] = el.dataset.splPass.split('|');
      const id = state.splDetail?.id;
      try { await api(`/admin/study-plan/${id}/passed`, { method: 'POST', body: { book, unit: Number(unit) } }); await reloadDetail(id); splLoad(); } catch (error) { setState({ error: error.message }); }
    }));
    root.querySelectorAll('[data-spl-pass-story]').forEach(el => el.addEventListener('click', async () => {
      const id = state.splDetail?.id;
      try { await api(`/admin/study-plan/${id}/passed`, { method: 'POST', body: { section: 'reading', unit: Number(el.dataset.splPassStory) } }); await reloadDetail(id); splLoad(); } catch (error) { setState({ error: error.message }); }
    }));
    root.querySelectorAll('[data-spl-pass-video]').forEach(el => el.addEventListener('click', async () => {
      const id = state.splDetail?.id;
      try { await api(`/admin/study-plan/${id}/passed`, { method: 'POST', body: { section: 'listening', unit: Number(el.dataset.splPassVideo) } }); await reloadDetail(id); splLoad(); } catch (error) { setState({ error: error.message }); }
    }));
    root.querySelectorAll('[data-spl-pass-sec]').forEach(el => el.addEventListener('click', async () => {
      const [section, unit] = el.dataset.splPassSec.split('|');
      const id = state.splDetail?.id;
      try { await api(`/admin/study-plan/${id}/passed`, { method: 'POST', body: { section, unit: Number(unit) } }); await reloadDetail(id); splLoad(); } catch (error) { setState({ error: error.message }); }
    }));
    root.querySelectorAll('[data-spl-addmark]').forEach(form => form.addEventListener('submit', async e => {
      e.preventDefault();
      const id = state.splDetail?.id;
      const f = new FormData(form);
      try {
        await api('/admin/study-plan/marks', { method: 'POST', body: { section: form.dataset.splAddmark, label: f.get('label'), date: f.get('date'), marks: [{ id, percent: String(f.get('percent') || '').trim() }] } });
        await reloadDetail(id); splLoad();
        setState({ notice: 'Saved.' });
      } catch (error) { setState({ error: error.message }); }
    }));
    root.querySelectorAll('[data-spl-pass-speak]').forEach(el => el.addEventListener('click', async () => {
      const id = state.splDetail?.id;
      try { await api(`/admin/study-plan/${id}/passed`, { method: 'POST', body: { section: 'speaking', key: el.dataset.splPassSpeak } }); await reloadDetail(id); splLoad(); } catch (error) { setState({ error: error.message }); }
    }));
    root.querySelectorAll('[data-spl-pass-mock]').forEach(el => el.addEventListener('click', async () => {
      const id = state.splDetail?.id;
      try { await api(`/admin/study-plan/${id}/passed`, { method: 'POST', body: { section: 'speaking', mock: Number(el.dataset.splPassMock) } }); await reloadDetail(id); splLoad(); } catch (error) { setState({ error: error.message }); }
    }));
    root.querySelectorAll('[data-spl-listen]').forEach(el => el.addEventListener('click', async () => {
      const key = el.dataset.splListen;
      try {
        const res = await fetch(`${API}/exam/audio/${key}`, { headers: { Authorization: `Bearer ${state.token}` } });
        if (!res.ok) throw new Error(`Recording could not be loaded (${res.status})`);
        setState({ splAudio: { ...(state.splAudio || {}), [key]: URL.createObjectURL(await res.blob()) } });
      } catch (error) { setState({ error: error.message }); }
    }));
    root.querySelectorAll('[data-spl-unmark]').forEach(el => el.addEventListener('click', async () => {
      const id = state.splDetail?.id;
      try { await api(`/admin/study-plan/${id}/marks/${el.dataset.splUnmark}`, { method: 'DELETE' }); await reloadDetail(id); splLoad(); } catch (error) { setState({ error: error.message }); }
    }));
  }

  /**
   * Transcription check (2026-11-22): the Part 2 and Part 3 answers of a few
   * recent mocks, transcribed again with another model, beside what the marker
   * read — with the recording, so the teacher can hear which text is right.
   * Nothing is saved.
   */
  const tcWords = t => String(t || '').split(/\s+/).filter(Boolean);
  const tcNorm = w => w.toLowerCase().replace(/[^a-z0-9']/g, '');
  /** Both texts with the words the other text does not have marked. */
  function tcDiff(a, b) {
    const x = tcWords(a), y = tcWords(b);
    const m = x.length, n = y.length;
    const dp = Array.from({ length: m + 1 }, () => new Array(n + 1).fill(0));
    for (let i = m - 1; i >= 0; i -= 1) for (let j = n - 1; j >= 0; j -= 1) dp[i][j] = tcNorm(x[i]) === tcNorm(y[j]) ? dp[i + 1][j + 1] + 1 : Math.max(dp[i + 1][j], dp[i][j + 1]);
    const left = [], right = [];
    let i = 0, j = 0;
    while (i < m || j < n) {
      if (i < m && j < n && tcNorm(x[i]) === tcNorm(y[j])) { left.push(esc(x[i])); right.push(esc(y[j])); i += 1; j += 1; }
      else if (j < n && (i >= m || dp[i][j + 1] >= dp[i + 1][j])) { right.push(`<mark class="tc-add">${esc(y[j])}</mark>`); j += 1; }
      else { left.push(`<mark class="tc-del">${esc(x[i])}</mark>`); i += 1; }
    }
    return [left.join(' '), right.join(' ')];
  }

  function transcriptionCheckCard() {
    const d = state.tc;
    if (!state.tcOpen) {
      return `<div class="card" style="margin-top:28px">
        <h2 style="font-size:18px">Transcription check</h2>
        <p class="muted" style="margin-top:6px">Is the transcription mishearing students? Compare the current model with a stronger one on recent Part 2 and Part 3 answers. Nothing is saved.</p>
        <button class="btn btn-ghost btn-sm" style="margin-top:12px" data-tc-open>Open</button>
      </div>`;
    }
    const last = d?.last;
    const items = last?.items || [];
    const avg = items.filter(i => i.candidate).length ? Math.round(items.filter(i => i.candidate).reduce((a, i) => a + i.difference, 0) / items.filter(i => i.candidate).length) : null;
    const rows = items.map((it, k) => {
      const [left, right] = it.candidate ? tcDiff(it.current, it.candidate) : [esc(it.current), `<span class="muted">${esc(it.error || 'failed')}</span>`];
      return `<div class="tc-item">
        <div class="row" style="justify-content:space-between;gap:8px;flex-wrap:wrap">
          <strong>${esc(it.exam)} · Part ${esc(it.part)} <span class="muted" style="font-weight:400">· ${esc(new Date(it.at).toLocaleDateString())} · score ${esc(it.score ?? '—')}</span></strong>
          <span class="row" style="gap:8px">${it.candidate ? `<span class="tag">${it.difference}% different</span>` : ''}
            ${state.tcAudio?.[k] ? `<audio controls src="${state.tcAudio[k]}" style="height:32px"></audio>` : `<button class="btn btn-ghost btn-sm" data-tc-listen="${k}">▶ Listen</button>`}</span>
        </div>
        <p class="muted" style="font-size:12.5px;margin-top:4px">${esc(it.question)}</p>
        <div class="tc-cols">
          <div><div class="tc-h">Now (${esc(last.current || d.current)}) — what the marker read</div><p>${left}</p></div>
          <div><div class="tc-h">${esc(last.model)}</div><p>${right}</p></div>
        </div>
      </div>`;
    }).join('');
    return `<div class="card" style="margin-top:28px">
      <div class="row" style="justify-content:space-between"><h2 style="font-size:18px">Transcription check</h2><button class="btn btn-ghost btn-sm" data-tc-close>Close</button></div>
      <p class="muted" style="margin-top:6px">Students' answers are transcribed now with <strong>${esc(d?.current || '…')}</strong>. Pick another model to compare it on the Part 2 and Part 3 answers of recent mocks. Listen and judge which text matches what the student said. About $0.02 per mock; nothing is saved.</p>
      <div class="row" style="gap:8px;margin-top:12px;flex-wrap:wrap">
        <select id="tc-model" aria-label="Model to compare">${(d?.models || ['gpt-4o-transcribe']).filter(m => m !== d?.current).map(m => `<option ${m === 'gpt-4o-transcribe' ? 'selected' : ''}>${esc(m)}</option>`).join('')}</select>
        <select id="tc-mocks" aria-label="How many mocks">${[3, 5, 8].map(n => `<option value="${n}" ${n === 5 ? 'selected' : ''}>${n} mocks</option>`).join('')}</select>
        <button class="btn btn-sm" data-tc-run ${d?.running ? 'disabled' : ''}>${d?.running ? 'Checking… (1–2 min)' : 'Run the check'}</button>
      </div>
      ${last?.error ? `<p class="error" style="margin-top:10px">${esc(last.error)}</p>` : ''}
      ${items.length ? `<p style="margin-top:12px"><strong>${items.length} answers compared</strong> · on average ${avg ?? '—'}% of the words differ. <mark class="tc-del">Struck</mark> = only in the current text · <mark class="tc-add">Highlighted</mark> = only in the new one.</p>${rows}
        <p class="muted" style="margin-top:12px;font-size:13px">If the new model is clearly closer to what the students said: Railway → Variables → set <code>WHISPER_MODEL</code> to <code>${esc(last.model)}</code>. New answers then use it.</p>` : ''}
    </div>`;
  }

  async function tcLoad() {
    try {
      const d = await api('/admin/transcription-check');
      setState({ tc: d });
      if (d.running) setTimeout(() => { if (state.tcOpen) tcLoad(); }, 5000);
    } catch (error) { setState({ error: error.message }); }
  }

  function wireTranscriptionCheck() {
    root.querySelector('[data-tc-open]')?.addEventListener('click', () => { setState({ tcOpen: true }); tcLoad(); });
    root.querySelector('[data-tc-close]')?.addEventListener('click', () => setState({ tcOpen: false }));
    root.querySelector('[data-tc-run]')?.addEventListener('click', async () => {
      try {
        const d = await api('/admin/transcription-check', { method: 'POST', body: { model: root.querySelector('#tc-model')?.value, mocks: Number(root.querySelector('#tc-mocks')?.value) || 5 } });
        setState({ tc: d, tcAudio: {} });
        setTimeout(tcLoad, 5000);
      } catch (error) { setState({ error: error.message }); }
    });
    root.querySelectorAll('[data-tc-listen]').forEach(el => el.addEventListener('click', async () => {
      const k = Number(el.dataset.tcListen);
      const it = state.tc?.last?.items?.[k];
      if (!it) return;
      try {
        const res = await fetch(`${API}/exam/audio/${it.audioKey}`, { headers: { Authorization: `Bearer ${state.token}` } });
        if (!res.ok) throw new Error(`Recording could not be loaded (${res.status})`);
        setState({ tcAudio: { ...(state.tcAudio || {}), [k]: URL.createObjectURL(await res.blob()) } });
      } catch (error) { setState({ error: error.message }); }
    }));
  }

  /**
   * Expert calibration pack (2026-11-21): 15 mocks for a certified examiner to
   * mark blind in a Google Form. Picks them across the levels, downloads the
   * ZIP for Google Drive (codes only) and the teacher's key.
   */
  function expertPackCard() {
    const b = state.xp;
    if (!state.xpOpen) {
      return `<div class="card" style="margin-top:28px">
        <h2 style="font-size:18px">Expert calibration pack</h2>
        <p class="muted" style="margin-top:6px">15 mocks across the levels for a certified examiner to mark blind (Google Form + Drive).</p>
        <button class="btn btn-ghost btn-sm" style="margin-top:12px" data-xp-open>Open</button>
      </div>`;
    }
    const rows = (b?.items || []).map(i => `<tr>
        <td><strong>${esc(i.code)}</strong></td><td>${esc(i.stratum)}</td>
        <td>${esc(i.aiScore ?? '—')} <span class="muted">${esc(i.aiLevel || '')}</span></td>
        <td class="muted">${['part11', 'part12', 'part2', 'part3'].map(k => i.aiBands?.[k] ?? '—').join(' / ')}</td>
        <td>${esc(i.student)}</td><td class="muted">${esc(i.exam)}</td>
        <td><button class="btn btn-ghost btn-sm" data-xp-swap="${esc(i.code)}" title="Replace with another mock from the same level">Swap</button></td></tr>`).join('');
    return `<div class="card" style="margin-top:28px">
      <div class="row" style="justify-content:space-between">
        <h2 style="font-size:18px">Expert calibration pack</h2>
        <button class="btn btn-ghost btn-sm" data-xp-close>Close</button>
      </div>
      <p class="muted" style="margin-top:6px">Full mocks marked since 12 October, spread across the levels (2 below B1, 4 B1, 4 low B2, 3 high B2, 2 C1), one per student. The examiner sees codes only — no names, no AI scores, no transcripts.</p>
      <div class="row" style="gap:8px;margin-top:12px;flex-wrap:wrap">
        <button class="btn btn-sm" data-xp-new>${b ? 'Pick a new 15' : 'Pick 15 mocks'}</button>
        ${b ? `<button class="btn btn-sm" data-xp-zip>${state.xpBusy === 'zip' ? 'Preparing the ZIP… (1–3 min)' : '⬇ Examiner pack (ZIP for Google Drive)'}</button>
        <button class="btn btn-ghost btn-sm" data-xp-key>${state.xpBusy === 'key' ? 'Preparing…' : '⬇ Key — keep private'}</button>` : ''}
      </div>
      ${b ? `<div style="margin-top:12px;padding:12px 14px;border-radius:10px;background:var(--ground);border:1px solid var(--line)">
        <strong>Private link for the Google script</strong>
        <p class="muted" style="font-size:13px;margin-top:4px">The script uses it to copy the recordings and pictures to your Google Drive and build the form. Codes and questions only. Valid for 5 days; stop it when the form is ready.</p>
        ${b.link ? `<div class="row" style="gap:8px;margin-top:8px;flex-wrap:wrap"><input type="text" readonly value="${esc(b.link)}" style="flex:1;min-width:260px" id="xp-link" aria-label="Private link">
          <button class="btn btn-ghost btn-sm" data-xp-copy>Copy</button><button class="btn btn-ghost btn-sm" data-xp-unlink>Stop link</button></div>
          <p class="muted" style="font-size:12px;margin-top:6px">Valid until ${esc(new Date(b.linkUntil).toLocaleString())}</p>`
        : `<button class="btn btn-sm" style="margin-top:8px" data-xp-link>Make the link</button>`}
      </div>
      <p class="muted" style="margin-top:10px;font-size:13px">Picked ${esc(new Date(b.createdAt).toLocaleString())} from ${esc(b.available)} usable mocks. Listen to any you are unsure of first: use Swap for a bad recording.</p>
      <div style="overflow-x:auto;margin-top:8px"><table class="table"><thead><tr><th>Code</th><th>Level band</th><th>AI score</th><th>AI bands 1.1 / 1.2 / 2 / 3</th><th>Student</th><th>Mock</th><th></th></tr></thead><tbody>${rows}</tbody></table></div>` : ''}
    </div>`;
  }

  async function xpLoad() {
    try { setState({ xp: await api('/admin/expert-pack') }); } catch (error) { setState({ error: error.message }); }
  }

  async function xpDownload(path, kind) {
    if (state.xpBusy) return;
    setState({ xpBusy: kind, error: '', notice: '' });
    try {
      const res = await fetch(`${API}/admin/expert-pack/${path}`, { headers: { Authorization: `Bearer ${state.token}` } });
      if (res.status === 401) { signOut(); throw new Error('Session expired — sign in again.'); }
      if (!res.ok) { let m = ''; try { m = (await res.json()).message; } catch {} throw new Error(m || `Download failed (${res.status})`); }
      const name = (res.headers.get('Content-Disposition') || '').match(/filename="([^"]+)"/)?.[1] || path;
      const url = URL.createObjectURL(await res.blob());
      const a = Object.assign(document.createElement('a'), { href: url, download: name });
      document.body.appendChild(a); a.click(); a.remove();
      setTimeout(() => URL.revokeObjectURL(url), 30000);
      setState({ xpBusy: '', notice: `${name} downloaded.` });
    } catch (error) { setState({ xpBusy: '', error: error.message }); }
  }

  function wireExpertPack() {
    root.querySelector('[data-xp-open]')?.addEventListener('click', () => { setState({ xpOpen: true }); xpLoad(); });
    root.querySelector('[data-xp-close]')?.addEventListener('click', () => setState({ xpOpen: false }));
    root.querySelector('[data-xp-new]')?.addEventListener('click', async () => {
      if (state.xp && !confirm('Pick a new set of 15? The current list (and its key) is replaced.')) return;
      setState({ loading: true, error: '' });
      try { setState({ loading: false, xp: await api('/admin/expert-pack', { method: 'POST' }) }); } catch (error) { setState({ loading: false, error: error.message }); }
    });
    root.querySelectorAll('[data-xp-swap]').forEach(el => el.addEventListener('click', async () => {
      setState({ loading: true, error: '' });
      try { setState({ loading: false, xp: await api(`/admin/expert-pack/swap/${el.dataset.xpSwap}`, { method: 'POST' }), notice: `${el.dataset.xpSwap} replaced.` }); } catch (error) { setState({ loading: false, error: error.message }); }
    }));
    root.querySelector('[data-xp-zip]')?.addEventListener('click', () => xpDownload('pack.zip', 'zip'));
    root.querySelector('[data-xp-link]')?.addEventListener('click', async () => {
      try { setState({ xp: await api('/admin/expert-pack/link', { method: 'POST' }), notice: 'Link made — valid for 5 days.' }); } catch (error) { setState({ error: error.message }); }
    });
    root.querySelector('[data-xp-unlink]')?.addEventListener('click', async () => {
      try { setState({ xp: await api('/admin/expert-pack/link', { method: 'DELETE' }), notice: 'Link stopped.' }); } catch (error) { setState({ error: error.message }); }
    });
    root.querySelector('[data-xp-copy]')?.addEventListener('click', async () => {
      try { await navigator.clipboard.writeText(state.xp?.link || ''); setState({ notice: 'Link copied.' }); } catch { root.querySelector('#xp-link')?.select(); }
    });
    root.querySelector('[data-xp-key]')?.addEventListener('click', () => xpDownload('key.csv', 'key'));
  }

  function calibrationCard() {
    const cal = state.calibration;

    if (!state.calibrationOpen) {
      return `<div class="card" style="margin-top:28px">
        <h2 style="font-size:18px">Calibration samples</h2>
        <p class="muted" style="margin-top:6px">
          Marked example answers that teach the examiner your standard. Without them
          it guesses the scale and marks low.
        </p>
        <button class="btn btn-ghost btn-sm" style="margin-top:12px" data-action="calibration-open">
          Open calibration
        </button>
      </div>`;
    }

    const coverage = (cal?.coverage || []).map(c => `
      <div class="row" style="justify-content:space-between;padding:8px 0;border-bottom:1px solid var(--line)">
        <strong>Part ${esc(c.part)}</strong>
        <span class="muted">${c.total} sample${c.total === 1 ? '' : 's'}${
          c.levels.length ? ` · ${c.levels.join(', ')}` : ''
        }</span>
        ${c.missing.length
          ? `<span class="tag tag-draft">needs ${c.missing.join(', ')}</span>`
          : '<span class="tag tag-live">covered</span>'}
      </div>`).join('');

    const check = state.calibrationCheck;
    const checkBlock = check ? `
      <div style="margin-top:14px;padding:12px 14px;border-radius:10px;background:var(--ground);border:1px solid var(--line)">
        <strong>${check.averageGap === null
          ? 'Nothing could be checked.'
          : `The examiner is ${check.averageGap > 0 ? 'above' : 'below'} your marks by ${Math.abs(check.averageGap)} on average.`}</strong>
        <p class="muted" style="margin-top:4px">
          Each sample was marked against the others, never itself.
        </p>
        <div style="margin-top:10px">
          ${(check.checked || []).map(c => `
            <div class="row" style="justify-content:space-between;font-size:13px;padding:4px 0">
              <span>Part ${esc(c.part)} · ${esc(c.level || '')}</span>
              ${c.error
                ? `<span class="muted">${esc(c.error)}</span>`
                : `<span>you ${c.teacherScore} · examiner ${c.examinerScore}
                     <strong style="color:${Math.abs(c.gap) <= 4 ? 'var(--green)' : 'var(--red)'}">
                       ${c.gap > 0 ? '+' : ''}${c.gap}</strong></span>`}
            </div>`).join('')}
        </div>
      </div>` : '';

    return `<div class="card" style="margin-top:28px">
      <div class="row" style="justify-content:space-between">
        <h2 style="font-size:18px">Calibration samples</h2>
        <button class="btn btn-ghost btn-sm" data-action="calibration-close">Close</button>
      </div>
      <p class="muted" style="margin-top:6px">
        Example answers with the mark you would give them. The examiner sees the samples
        for the part it is judging and matches your standard instead of guessing.
        Spread matters more than number — one at B1, B2 and C1 beats ten at C1.
      </p>

      <h3 style="font-size:15px;margin-top:18px">Coverage</h3>
      ${coverage || '<p class="muted">No samples yet.</p>'}

      <div class="row" style="gap:10px;margin-top:16px">
        <button class="btn btn-sm" data-action="sample-add">+ Add a sample</button>
        <button class="btn btn-ghost btn-sm" data-action="calibration-check" ${state.loading ? 'disabled' : ''}>
          ${state.loading ? 'Checking…' : 'Check calibration'}
        </button>
      </div>
      ${checkBlock}
      ${state.addingSample ? sampleForm() : ''}
      ${(cal?.samples || []).length ? `<h3 style="font-size:15px;margin-top:22px">Samples</h3>
        ${cal.samples.map(sampleRow).join('')}` : ''}
    </div>`;
  }

  function sampleForm() {
    return `<form id="sample-form" class="card" style="margin-top:16px;background:var(--ground)">
      <h3 style="font-size:15px;margin-bottom:12px">New sample</h3>

      <div class="row" style="gap:12px;flex-wrap:wrap;align-items:flex-end">
        <label style="display:flex;flex-direction:column;gap:4px">
          <span class="muted" style="font-size:13px">Part</span>
          <select name="part" required>
            <option value="1.1">1.1</option><option value="1.2">1.2</option>
            <option value="2">2</option><option value="3" selected>3</option>
          </select>
        </label>
        <label style="display:flex;flex-direction:column;gap:4px">
          <span class="muted" style="font-size:13px">Level</span>
          <select name="level" required>
            <option>A2</option><option>B1</option><option selected>B2</option><option>C1</option>
          </select>
        </label>
        <label style="display:flex;flex-direction:column;gap:4px">
          <span class="muted" style="font-size:13px">Score / 75</span>
          <input name="score" type="number" min="0" max="75" required style="width:90px" />
        </label>
        <label style="display:flex;flex-direction:column;gap:4px">
          <span class="muted" style="font-size:13px">Score is</span>
          <select name="scoreSource">
            <option value="teacher-estimate">my estimate</option>
            <option value="real-exam">a real exam result</option>
          </select>
        </label>
      </div>

      <label style="display:block;margin-top:12px">
        <span class="muted" style="font-size:13px">Question the answer responds to (optional)</span>
        <input name="question" placeholder="e.g. Some people believe technology isolates us…" />
      </label>

      <label style="display:block;margin-top:12px">
        <span class="muted" style="font-size:13px">Recording (optional — it will be transcribed for you)</span>
        <input name="audio" type="file" accept="audio/*" />
      </label>

      <label style="display:block;margin-top:12px">
        <span class="muted" style="font-size:13px">Or paste the transcript</span>
        <textarea name="transcription" rows="5" placeholder="Leave empty if you uploaded a recording."></textarea>
      </label>

      <label style="display:block;margin-top:12px">
        <span class="muted" style="font-size:13px">Why it earns this mark (optional, but it is what the examiner reads)</span>
        <input name="notes" placeholder="e.g. clear position, developed reasons, a few slips under pressure" />
      </label>

      <div class="row" style="gap:10px;margin-top:14px">
        <button class="btn btn-sm" type="submit" ${state.loading ? 'disabled' : ''}>
          ${state.loading ? 'Saving…' : 'Save sample'}
        </button>
        <button class="btn btn-ghost btn-sm" type="button" data-action="sample-cancel">Cancel</button>
      </div>
    </form>`;
  }

  function sampleRow(s) {
    return `<div class="card" style="margin-top:10px;${s.isActive ? '' : 'opacity:.55'}">
      <div class="row" style="justify-content:space-between;flex-wrap:wrap;gap:8px">
        <div>
          <strong>Part ${esc(s.part)} · ${esc(s.level)} · ${s.score}/75</strong>
          <span class="muted" style="font-size:13px">
            ${s.scoreSource === 'real-exam' ? ' — confirmed by the real exam' : ' — your estimate'}
            ${s.hasAudio ? ' · has recording' : ''}
          </span>
        </div>
        <div class="row" style="gap:8px">
          <button class="btn btn-ghost btn-sm" data-sample-toggle="${esc(s.id)}" data-active="${s.isActive}">
            ${s.isActive ? 'Deactivate' : 'Activate'}
          </button>
          <button class="btn btn-ghost btn-sm btn-quiet" data-sample-delete="${esc(s.id)}">Delete</button>
        </div>
      </div>
      ${s.question ? `<p class="muted" style="font-size:13px;margin-top:6px">Q: ${esc(s.question)}</p>` : ''}
      <p style="font-size:14px;margin-top:6px">${esc(s.transcription.slice(0, 400))}${s.transcription.length > 400 ? '…' : ''}</p>
      ${s.notes ? `<p class="muted" style="font-size:13px;margin-top:6px">Why: ${esc(s.notes)}</p>` : ''}
      ${s.audioUrl ? `<audio controls src="${esc(s.audioUrl)}" style="margin-top:8px;width:100%;max-width:420px"></audio>` : ''}
    </div>`;
  }

  /**
   * Marking existing attempts again with the current scoring.
   *
   * Not the same as the rescue below, and the difference matters: a rescue is
   * for recordings that were never transcribed, this is for attempts whose
   * transcripts were always fine but whose score came from marking that has
   * since changed. Nothing is re-transcribed and no audio is touched.
   *
   * Scoped to one account on purpose. A full attempt costs nine AI calls, so
   * re-marking a whole class to check one change spends a lot of quota to
   * answer a question a single attempt can answer — and the count is shown
   * before anything runs, because it is the teacher's bill.
   */
  function remarkCard() {
    const r = state.remark || {};

    return `<div class="card" style="margin-top:28px">
      <h2 style="font-size:18px">Mark attempts again</h2>
      <p class="muted" style="margin-top:6px">
        Runs completed attempts through the current marking. Use this after the scoring
        changes, to see the new result on work that has already been recorded. Pauses are
        measured from the saved recordings either way.
      </p>

      <div class="row" style="gap:12px;margin-top:14px;flex-wrap:wrap;align-items:flex-end">
        <label style="display:flex;flex-direction:column;gap:4px;flex:1 1 260px">
          <span class="muted" style="font-size:13px">Whose attempts (leave empty for your own)</span>
          <input id="remark-email" type="email" placeholder="student@example.com"
                 value="${esc(r.email || '')}" />
        </label>
        <button class="btn btn-ghost btn-sm" data-action="remark-check" ${r.checking ? 'disabled' : ''}>
          ${r.checking ? 'Checking…' : 'Check'}
        </button>
      </div>

      ${r.counted !== undefined ? (r.counted === 0
        ? '<p class="muted" style="margin-top:14px">No completed attempts found for that account.</p>'
        : `<div style="margin-top:14px;padding:12px 14px;border-radius:10px;background:var(--indigo-50);border:1px solid var(--indigo-500)">
             <strong>${r.counted} attempt${r.counted === 1 ? '' : 's'}</strong> for ${esc(r.who)}
             — about ${r.aiCalls} AI calls.
             <p class="muted" style="margin-top:6px">
               Scores will change. The old ones are replaced, not kept.
             </p>
             <label style="display:flex;gap:8px;align-items:flex-start;margin-top:10px;font-size:14px">
               <input type="checkbox" id="remark-retranscribe" ${r.retranscribe === false ? '' : 'checked'} />
               <span>Also read the recordings again, so "umm", "eee" and "mmm" are counted.
                 <span class="muted">Needed for attempts recorded before fillers were kept.
                 Adds about 2 US cents of transcription per full mock.</span></span>
             </label>
             <button class="btn btn-sm" style="margin-top:10px"
                     data-action="remark-run" ${r.running ? 'disabled' : ''}>
               ${r.running ? 'Started…' : `Mark ${r.counted} attempt${r.counted === 1 ? '' : 's'} again`}
             </button>
           </div>`) : ''}
    </div>`;
  }

  async function checkRemark() {
    const email = document.getElementById('remark-email')?.value.trim() || '';
    setState({ remark: { email, checking: true }, error: '' });
    try {
      const query = email ? `?email=${encodeURIComponent(email)}` : '';
      const data = await api('/admin/results/remark' + query);
      setState({
        remark: { email, counted: data.attempts, aiCalls: data.aiCalls, who: data.email }
      });
    } catch (error) {
      setState({ remark: { email }, error: error.message });
    }
  }

  async function runRemark() {
    const r = state.remark || {};
    const retranscribe = document.getElementById('remark-retranscribe')?.checked !== false;
    setState({ remark: { ...r, retranscribe, running: true }, error: '' });
    try {
      const data = await api('/admin/results/remark', {
        method: 'POST',
        body: { email: r.email || undefined, retranscribe }
      });
      state.notice = `${data.started} attempt(s) are being marked again. Open the result in a few minutes to see the new score.`;
      setState({ remark: {} });
    } catch (error) {
      setState({ remark: { ...r, running: false }, error: error.message });
    }
  }

  /**
   * Recovering attempts nobody ever read.
   *
   * Students were handed zeros because their recordings arrived with no words:
   * most mobile browsers have no speech recognition, and at the time that was
   * the only transcriber. The audio was always fine. Server-side transcription
   * fixed the cause, and the recordings are still stored — so these attempts can
   * be turned into real scores rather than thrown away.
   *
   * Deliberately placed above the clear-attempts panel: given a zero, recovering
   * it is almost always the better answer, and the destructive option should not
   * be the first one a teacher meets.
   */
  function rescueCard() {
    const r = state.rescue || {};

    return `<div class="card" style="margin-top:28px">
      <h2 style="font-size:18px">Re-read unmarked recordings</h2>
      <p class="muted" style="margin-top:6px">
        Some attempts scored zero because the recording was never turned into text —
        older phones could not do it. That is fixed, and the recordings are still here,
        so those attempts can be read and marked properly instead of deleted.
      </p>

      <div class="row" style="gap:12px;margin-top:14px">
        <button class="btn btn-ghost btn-sm" data-action="rescue-check" ${r.checking ? 'disabled' : ''}>
          ${r.checking ? 'Checking…' : 'Check what can be recovered'}
        </button>
      </div>

      ${r.counted !== undefined ? (r.counted === 0
        ? '<p class="muted" style="margin-top:14px">Nothing to recover — every attempt with a recording has been read.</p>'
        : `<div style="margin-top:14px;padding:12px 14px;border-radius:10px;background:var(--green-bg);border:1px solid var(--green)">
             <strong>${r.counted} attempt${r.counted === 1 ? '' : 's'}</strong>
             from ${r.students} student${r.students === 1 ? '' : 's'},
             holding ${r.answers} unread recording${r.answers === 1 ? '' : 's'}.
             <p class="muted" style="margin-top:6px">
               Nothing is deleted. Each attempt is read again and re-marked, and the
               score updates itself when it finishes.
             </p>
             <button class="btn btn-sm" style="margin-top:10px"
                     data-action="rescue-run" ${r.running ? 'disabled' : ''}>
               ${r.running ? 'Started…' : `Re-read these ${r.counted} attempts`}
             </button>
           </div>`) : ''}
    </div>`;
  }

  /**
   * Clearing old attempts.
   *
   * Attempts marked before the scale changed, and the zeros left when phones
   * captured no words, feed every student's best score and skills chart. This
   * removes them — and their recordings, permanently.
   *
   * Nothing is deleted until the teacher has been shown the exact count. The
   * button carries that number, and the server refuses the delete if the number
   * has moved since — a student finishing a mock between the check and the click
   * must not be swept up in it.
   */
  function purgeCard() {
    const p = state.purge || {};

    return `<div class="card" style="margin-top:28px;border-color:#fecaca">
      <h2 style="font-size:18px">Clear old attempts</h2>
      <p class="muted" style="margin-top:6px">
        Attempts marked before the 75-point scale, and ones that scored zero because
        no words were captured, still count towards students' averages and levels.
        Removing them also deletes their recordings, permanently.
      </p>

      <div class="row" style="gap:14px;margin-top:14px;flex-wrap:wrap;align-items:flex-end">
        <label style="display:flex;flex-direction:column;gap:4px">
          <span class="muted" style="font-size:13px">Completed before</span>
          <input type="date" id="purge-before" value="${esc(p.before || '')}" />
        </label>
        <label class="row" style="gap:6px">
          <input type="checkbox" id="purge-zeros" ${p.onlyZeros ? 'checked' : ''} />
          <span class="muted" style="font-size:13px">Only attempts that scored 0</span>
        </label>
        <button class="btn btn-ghost btn-sm" data-action="purge-check" ${p.checking ? 'disabled' : ''}>
          ${p.checking ? 'Checking…' : 'Check what matches'}
        </button>
      </div>

      ${p.counted !== undefined ? (p.counted === 0
        ? '<p class="muted" style="margin-top:14px">Nothing matches — there is nothing to clear.</p>'
        : `<div style="margin-top:14px;padding:12px 14px;border-radius:10px;background:#fef2f2;border:1px solid #dc2626">
             <strong>${p.counted} attempt${p.counted === 1 ? '' : 's'}</strong>
             from ${p.students} student${p.students === 1 ? '' : 's'},
             including ${p.recordings} recording${p.recordings === 1 ? '' : 's'}.
             <p class="muted" style="margin-top:6px">This cannot be undone.</p>
             <button class="btn btn-danger btn-sm" style="margin-top:10px"
                     data-action="purge-run" ${p.running ? 'disabled' : ''}>
               ${p.running ? 'Deleting…' : `Delete these ${p.counted} attempts`}
             </button>
           </div>`) : ''}
    </div>`;
  }

  function newTestForm() {
    return `
      <div class="card">
        <h3 style="margin-bottom:14px">New test</h3>
        <form id="new-test-form" class="q-form">
          <div class="two">
            <div>
              <label for="nt-title">Title</label>
              <input id="nt-title" name="title" placeholder="Multilevel Speaking — Test 2" required />
            </div>
            <div>
              <label for="nt-module">Module</label>
              <select id="nt-module" name="module">
                <option value="speaking">Speaking</option>
                <option value="writing">Writing</option>
              </select>
            </div>
          </div>
          <div>
            <label for="nt-desc">Description (optional)</label>
            <input id="nt-desc" name="description" placeholder="Shown to students on the dashboard" />
          </div>
          <div class="row">
            <button class="btn btn-sm" type="submit">Create</button>
            <button class="btn btn-ghost btn-sm" type="button" data-action="cancel-new-test">Cancel</button>
          </div>
        </form>
      </div>`;
  }

  function testCard(test) {
    const open = state.openTestId === test.id;
    const isWriting = test.module === 'writing';
    const count = isWriting ? test.totalTasks : (test.totalQuestions || 0);

    return `
      <div class="card">
        <div class="test-row">
          <div>
            <div class="q-meta">
              <span class="tag ${isWriting ? 'tag-writing' : ''}">${esc(test.module)}</span>
              <span class="tag ${test.isPublished ? 'tag-live' : 'tag-draft'}">${test.isPublished ? 'published' : 'draft'}</span>
            </div>
            <h3>${esc(test.title)}</h3>
            <p class="muted">${count} question${count === 1 ? '' : 's'}${test.description ? ' · ' + esc(test.description) : ''}</p>
          </div>
          <div class="q-actions">
            <button class="btn btn-ghost btn-sm" data-toggle="${esc(test.id)}">${open ? 'Hide' : 'Questions'}</button>
            <button class="btn btn-ghost btn-sm" data-publish="${esc(test.id)}" data-value="${test.isPublished ? 'false' : 'true'}">
              ${test.isPublished ? 'Unpublish' : 'Publish'}
            </button>
            <button class="btn btn-ghost btn-sm" data-delete-test="${esc(test.id)}">Delete</button>
          </div>
        </div>

        ${open ? (isWriting ? legacyTaskList(test) : sectionList(test)) : ''}
      </div>`;
  }

  /** Writing tests still use the flat task list. */
  function legacyTaskList(test) {
    return `<div style="margin-top:18px">
      ${test.tasks.length === 0 ? '<p class="muted">No tasks yet.</p>' : test.tasks.map(t => questionItem(test, t)).join('')}
      ${state.addingTo === test.id
        ? questionForm(test, null)
        : `<button class="btn btn-sm" data-add="${esc(test.id)}" style="margin-top:8px">+ Add task</button>`}
    </div>`;
  }

  // ---------------------------------------------------- speaking sections

  const PARTS = [
    ['1.1', 'Part 1.1 — three short personal questions (5s think / 30s answer)'],
    ['1.2', 'Part 1.2 — two pictures, then three questions (10s/45s then 5s/30s)'],
    ['2', 'Part 2 — topic with two follow-ups (60s think / 120s answer)'],
    ['3', 'Part 3 — topic with advantages and disadvantages (60s / 120s)']
  ];

  function sectionList(test) {
    return `<div style="margin-top:18px">
      ${(test.sections || []).map(section => sectionCard(test, section)).join('')}
      ${state.addingSectionTo === test.id
        ? sectionForm(test, null)
        : `<button class="btn btn-sm" data-add-section="${esc(test.id)}" style="margin-top:8px">+ Add a part</button>`}
    </div>`;
  }

  function sectionCard(test, section) {
    const editing = state.editingSection === `${test.id}:${section.index}`;
    if (editing) return sectionForm(test, section);

    return `
      <div class="q-item" style="background:var(--ground)">
        <div class="q-head">
          <div style="flex:1">
            <div class="q-meta">
              <span class="tag">Part ${esc(section.part)}</span>
              <span class="muted">${section.questions.length} question${section.questions.length === 1 ? '' : 's'}</span>
            </div>
            ${section.instructions ? `<p class="muted">${esc(section.instructions)}</p>` : ''}
            ${section.topic ? `<div class="q-text" style="margin-top:6px"><strong>Topic:</strong> ${esc(section.topic)}</div>` : ''}
            ${section.images.length ? `<div class="thumbs">${section.images.map(u => `<img src="${esc(u)}" alt="" />`).join('')}</div>` : ''}
            ${(section.pros.length || section.cons.length) ? `
              <div class="muted" style="margin-top:8px">
                ${section.pros.length ? `<div>+ ${section.pros.map(esc).join(' · ')}</div>` : ''}
                ${section.cons.length ? `<div>− ${section.cons.map(esc).join(' · ')}</div>` : ''}
              </div>` : ''}
          </div>
          <div class="q-actions">
            <button class="btn btn-ghost btn-sm" data-edit-section="${esc(test.id)}" data-index="${section.index}">Edit part</button>
            <button class="btn btn-ghost btn-sm" data-delete-section="${esc(test.id)}" data-index="${section.index}">Delete</button>
          </div>
        </div>

        <div style="margin-top:12px">
          ${section.questions.map((q, i) => `
            <div class="q-item" style="margin-bottom:8px">
              <div class="q-head">
                <div style="flex:1">
                  <div class="q-meta">
                    <span class="q-num">${i + 1}</span>
                    <span class="muted">${q.prepTime}s think · ${q.answerTime}s answer</span>
                  </div>
                  <div class="q-text">${esc(q.text)}</div>
                </div>
                <div class="q-actions">
                  <button class="btn btn-ghost btn-sm" data-edit-q="${esc(test.id)}" data-index="${section.index}" data-q="${i}">Edit</button>
                  <button class="btn btn-ghost btn-sm" data-delete-q="${esc(test.id)}" data-index="${section.index}" data-q="${i}">Delete</button>
                </div>
              </div>
              ${state.editingQuestion === `${test.id}:${section.index}:${i}` ? sectionQuestionForm(test, section, i, q) : ''}
            </div>`).join('')}

          ${state.addingQuestionTo === `${test.id}:${section.index}`
            ? sectionQuestionForm(test, section, null, null)
            : `<button class="btn btn-ghost btn-sm" data-add-q="${esc(test.id)}" data-index="${section.index}">+ Add question to Part ${esc(section.part)}</button>`}
        </div>
      </div>`;
  }

  function sectionForm(test, section) {
    const isEdit = Boolean(section);
    const sec = section || {};
    return `
      <div class="q-item" style="border-color:var(--indigo-500)">
        <h4 style="margin-bottom:12px">${isEdit ? `Edit Part ${esc(sec.part)}` : 'Add a part'}</h4>
        <form class="q-form" data-section-form="${isEdit ? 'edit' : 'add'}" data-test="${esc(test.id)}" data-index="${isEdit ? sec.index : ''}">
          <div>
            <label>Part</label>
            <select name="part" ${isEdit ? 'disabled' : ''}>
              ${PARTS.map(([v, label]) => `<option value="${v}" ${sec.part === v ? 'selected' : ''}>${esc(label)}</option>`).join('')}
            </select>
          </div>

          <div>
            <label>Instructions shown to the student (optional)</label>
            <input name="instructions" value="${esc(sec.instructions || '')}" placeholder="e.g. Look at the two pictures and answer the questions." />
          </div>

          <div>
            <label>Topic (Parts 2 and 3)</label>
            <textarea name="topic" placeholder="The topic the questions are about">${esc(sec.topic || '')}</textarea>
          </div>

          <div class="two">
            <div>
              <label>Advantages — one per line (Part 3)</label>
              <textarea name="pros">${esc((sec.pros || []).join('\n'))}</textarea>
            </div>
            <div>
              <label>Disadvantages — one per line (Part 3)</label>
              <textarea name="cons">${esc((sec.cons || []).join('\n'))}</textarea>
            </div>
          </div>

          <div>
            <label>Pictures (Part 1.2 — upload two)</label>
            <div class="thumbs" id="sec-thumbs">${(sec.images || []).map(u => `<img src="${esc(u)}" alt="" />`).join('')}</div>
            <input type="hidden" name="images" value="${esc((sec.images || []).join(','))}" />
            <input type="file" accept="image/*" multiple data-upload-images />
            <p class="hint">JPEG, PNG, WebP or GIF, up to 5MB each. Uploading replaces the list above.</p>
          </div>

          <div class="row">
            <button class="btn btn-sm" type="submit">${isEdit ? 'Save part' : 'Add part'}</button>
            <button class="btn btn-ghost btn-sm" type="button" data-action="cancel-form">Cancel</button>
          </div>
        </form>
      </div>`;
  }

  function sectionQuestionForm(test, section, qIndex, q) {
    const isEdit = q !== null && q !== undefined;
    const defaults = { '1.1': [5, 30], '1.2': [5, 30], '2': [60, 120], '3': [60, 120] }[section.part] || [5, 30];
    return `
      <div class="q-item" style="border-color:var(--indigo-500);margin-top:8px">
        <form class="q-form" data-q-form="${isEdit ? 'edit' : 'add'}" data-test="${esc(test.id)}" data-index="${section.index}" data-q="${isEdit ? qIndex : ''}">
          <div>
            <label>Question</label>
            <textarea name="text" required placeholder="What the student is asked">${esc(q?.text || '')}</textarea>
          </div>
          <div class="two">
            <div>
              <label>Think time (seconds)</label>
              <input name="prepTime" type="number" min="0" value="${q?.prepTime ?? defaults[0]}" />
            </div>
            <div>
              <label>Answer time (seconds)</label>
              <input name="answerTime" type="number" min="5" value="${q?.answerTime ?? defaults[1]}" />
            </div>
          </div>
          <div class="row">
            <button class="btn btn-sm" type="submit">${isEdit ? 'Save' : 'Add question'}</button>
            <button class="btn btn-ghost btn-sm" type="button" data-action="cancel-form">Cancel</button>
          </div>
        </form>
      </div>`;
  }

  function questionItem(test, task) {
    if (state.openTestId === test.id && state.editingTask === task.taskNumber) {
      return questionForm(test, task);
    }
    return `
      <div class="q-item">
        <div class="q-head">
          <div style="flex:1">
            <div class="q-meta">
              <span class="q-num">${task.taskNumber}</span>
              ${task.part ? `<span class="tag">Part ${esc(task.part)}</span>` : ''}
              <span class="muted">${esc(typeLabel(task.type))}</span>
              ${task.timeLimit ? `<span class="muted">· ${Math.round(task.timeLimit / 60)} min</span>` : ''}
              ${task.minWords ? `<span class="muted">· ${task.minWords}+ words</span>` : ''}
            </div>
            <div class="q-text">${esc(task.question)}</div>
            ${task.followUpQuestions?.length
              ? `<ul class="pill-list">${task.followUpQuestions.map(q => `<li>${esc(q)}</li>`).join('')}</ul>`
              : ''}
          </div>
          <div class="q-actions">
            <button class="btn btn-ghost btn-sm" data-edit="${esc(test.id)}" data-task="${task.taskNumber}">Edit</button>
            <button class="btn btn-ghost btn-sm" data-delete-task="${esc(test.id)}" data-task="${task.taskNumber}">Delete</button>
          </div>
        </div>
      </div>`;
  }

  function questionForm(test, task) {
    const isEdit = Boolean(task);
    const types = test.module === 'writing' ? WRITING_TYPES : SPEAKING_TYPES;
    const t = task || {};
    return `
      <div class="q-item" style="border-color:var(--indigo-500)">
        <h4 style="margin-bottom:12px">${isEdit ? `Edit question ${task.taskNumber}` : 'New question'}</h4>
        <form class="q-form" data-form="${isEdit ? 'edit' : 'add'}" data-test="${esc(test.id)}" data-task="${t.taskNumber || ''}">
          <div class="two">
            <div>
              <label>Type</label>
              <select name="type">
                ${types.map(([value, label]) =>
                  `<option value="${value}" ${t.type === value ? 'selected' : ''}>${esc(label)}</option>`).join('')}
              </select>
            </div>
            <div>
              <label>Part label</label>
              <input name="part" value="${esc(t.part || '')}" placeholder="1.1, 2, 3, Task 1" />
            </div>
          </div>

          <div>
            <label>Question</label>
            <textarea name="question" required placeholder="What the student is asked">${esc(t.question || '')}</textarea>
          </div>

          <div>
            <label>Instructions (optional)</label>
            <input name="instructions" value="${esc(t.instructions || '')}" placeholder="Shown above the question" />
          </div>

          <div class="two">
            <div>
              <label>Time limit (seconds)</label>
              <input name="timeLimit" type="number" min="10" value="${t.timeLimit || (test.module === 'writing' ? 1200 : 120)}" />
            </div>
            <div>
              <label>${test.module === 'writing' ? 'Minimum words' : 'Image URLs (comma separated)'}</label>
              ${test.module === 'writing'
                ? `<input name="minWords" type="number" min="0" value="${t.minWords || ''}" placeholder="150" />`
                : `<input name="images" value="${esc((t.images || []).join(', '))}" placeholder="https://… , https://…" />`}
            </div>
          </div>

          <div>
            <label>Follow-up questions (one per line, optional)</label>
            <textarea name="followUpQuestions" placeholder="Used for Part 3 style tasks">${esc((t.followUpQuestions || []).join('\n'))}</textarea>
          </div>

          <div class="row">
            <button class="btn btn-sm" type="submit">${isEdit ? 'Save changes' : 'Add question'}</button>
            <button class="btn btn-ghost btn-sm" type="button" data-action="cancel-form">Cancel</button>
          </div>
        </form>
      </div>`;
  }

  const typeLabel = value =>
    [...SPEAKING_TYPES, ...WRITING_TYPES].find(([v]) => v === value)?.[1] || value;

  // ------------------------------------------------------------------ wiring

  /**
   * Attempts handed in but never marked — e.g. while the AI balance was empty.
   * Shown only when there are any, at the top, because each is a student
   * waiting for a result. The server also retries recent ones by itself.
   */
  function unmarkedCard() {
    const list = state.unmarked || [];
    if (!list.length) return '';
    const rows = list.map(a => `
      <div class="row" style="justify-content:space-between;gap:10px;padding:10px 0;border-bottom:1px solid var(--line);flex-wrap:wrap">
        <div style="min-width:0;flex:1">
          <strong>${esc(a.name || a.email)}</strong>
          <span class="muted" style="font-size:13px"> ${esc(a.email)} · ${esc(a.kind === 'speaking' ? 'Speaking' : 'Writing')} · ${esc(a.title)} · ${esc(a.detail)} · ${new Date(a.at).toLocaleString()}</span>
          ${a.kind === 'speaking' && !a.transcribed ? '<div class="muted" style="font-size:13px">No words were captured in any answer — retrying cannot mark it; use "Rescue" below or ask the student to retake.</div>' : ''}
          ${a.reason ? `<div class="muted" style="font-size:13px;overflow-wrap:anywhere">Last error: ${esc(a.reason.slice(0, 160))}</div>` : ''}
        </div>
        <button class="btn btn-sm" data-unmarked-retry="${esc(a.kind)}:${esc(a.id)}" ${a.kind === 'speaking' && !a.transcribed ? 'disabled' : ''}>Mark now</button>
      </div>`).join('');
    return `<div class="card" style="border-color:#fde68a;background:#fffbeb">
      <div class="row" style="justify-content:space-between;gap:10px;flex-wrap:wrap">
        <h2 style="font-size:18px">Not marked yet (${list.length})</h2>
        <div class="row" style="gap:8px">
          <button class="btn btn-ghost btn-sm" data-action="unmarked-reload">Refresh</button>
          <button class="btn btn-sm" data-action="unmarked-all">Mark all now</button>
        </div>
      </div>
      <p class="muted" style="margin-top:6px">Handed in, but marking failed (for example while the AI balance was empty).
        The site retries recent ones by itself every 20 minutes; "Mark now" does it straight away. Students are not charged again.</p>
      ${rows}
    </div>`;
  }

  async function loadUnmarked() {
    try {
      const data = await api('/admin/unmarked');
      setState({ unmarked: data.attempts || [] });
    } catch (error) {
      setState({ error: error.message });
    }
  }

  async function retryUnmarked(body) {
    try {
      const data = await api('/admin/unmarked/retry', { method: 'POST', body });
      state.notice = body.all
        ? `Marking started for ${data.started} attempt(s). Results appear in a minute or two — press Refresh.`
        : (data.started ? 'Marking started. Press Refresh in a minute.' : 'That attempt is already being marked.');
      setTimeout(loadUnmarked, 1500);
      render();
    } catch (error) {
      setState({ error: error.message });
    }
  }

  function wire() {
    root.querySelectorAll('[data-folder]').forEach(el => el.addEventListener('click', () => enterFolder(el.dataset.folder || null)));
    wireUsage();
    wireCourseAdmin();
    wireMessagesAdmin();
    wireSupportAdmin();
    wireAccuracy();
    wireVoiceAdmin();
    wireChatAdmin();
    wireTestPanel();
    if (state.folder === 'marking') { wireExpertPack(); wireTranscriptionCheck(); }
    if (state.folder === 'news') { wireNewsAdmin(); paintWallImages(); }
    if (state.folder === 'materials') wireMaterialsAdmin();
    if (state.folder === 'plan') wireStudyPlan();
    if (state.folder === 'wall') wireWallAdmin();
    if (state.folder === 'friends') { wireSocialAdmin(); paintWallImages(); }
    root.querySelectorAll('[data-unmarked-retry]').forEach(el =>
      el.addEventListener('click', () => {
        const [kind, id] = el.dataset.unmarkedRetry.split(':');
        el.disabled = true;
        retryUnmarked({ kind, id });
      }));
    wirePicturesAdmin();
    wireSponsorsAdmin();
    document.getElementById('login-form')?.addEventListener('submit', handleLogin);
    document.getElementById('new-test-form')?.addEventListener('submit', handleNewTest);
    document.getElementById('sample-form')?.addEventListener('submit', handleNewSample);

    root.querySelectorAll('[data-sample-toggle]').forEach(el =>
      el.addEventListener('click', () =>
        toggleSample(el.dataset.sampleToggle, el.dataset.active === 'true')));

    root.querySelectorAll('[data-sample-delete]').forEach(el =>
      el.addEventListener('click', () => deleteSample(el.dataset.sampleDelete)));

    root.querySelectorAll('[data-action]').forEach(el =>
      el.addEventListener('click', () => handleAction(el.dataset.action)));

    root.querySelectorAll('[data-toggle]').forEach(el =>
      el.addEventListener('click', () => setState({
        openTestId: state.openTestId === el.dataset.toggle ? null : el.dataset.toggle,
        editingTask: null, addingTo: null, error: '', notice: ''
      })));

    root.querySelectorAll('[data-add]').forEach(el =>
      el.addEventListener('click', () => setState({ addingTo: el.dataset.add, editingTask: null })));

    root.querySelectorAll('[data-edit]').forEach(el =>
      el.addEventListener('click', () => setState({
        editingTask: Number(el.dataset.task), addingTo: null
      })));

    root.querySelectorAll('[data-publish]').forEach(el =>
      el.addEventListener('click', () => togglePublish(el.dataset.publish, el.dataset.value === 'true')));

    root.querySelectorAll('[data-delete-task]').forEach(el =>
      el.addEventListener('click', () => deleteTask(el.dataset.deleteTask, Number(el.dataset.task))));

    root.querySelectorAll('[data-delete-test]').forEach(el =>
      el.addEventListener('click', () => deleteTest(el.dataset.deleteTest)));

    root.querySelectorAll('form[data-form]').forEach(form =>
      form.addEventListener('submit', event => handleQuestionSubmit(event, form)));

    // ---- sections ----
    root.querySelectorAll('[data-add-section]').forEach(el =>
      el.addEventListener('click', () => setState({
        addingSectionTo: el.dataset.addSection, editingSection: null, addingQuestionTo: null, editingQuestion: null
      })));

    root.querySelectorAll('[data-edit-section]').forEach(el =>
      el.addEventListener('click', () => setState({
        editingSection: `${el.dataset.editSection}:${el.dataset.index}`, addingSectionTo: null
      })));

    root.querySelectorAll('[data-delete-section]').forEach(el =>
      el.addEventListener('click', () => deleteSection(el.dataset.deleteSection, el.dataset.index)));

    root.querySelectorAll('[data-add-q]').forEach(el =>
      el.addEventListener('click', () => setState({
        addingQuestionTo: `${el.dataset.addQ}:${el.dataset.index}`, editingQuestion: null
      })));

    root.querySelectorAll('[data-edit-q]').forEach(el =>
      el.addEventListener('click', () => setState({
        editingQuestion: `${el.dataset.editQ}:${el.dataset.index}:${el.dataset.q}`, addingQuestionTo: null
      })));

    root.querySelectorAll('[data-delete-q]').forEach(el =>
      el.addEventListener('click', () => deleteSectionQuestion(el.dataset.deleteQ, el.dataset.index, el.dataset.q)));

    root.querySelectorAll('form[data-section-form]').forEach(form =>
      form.addEventListener('submit', event => handleSectionSubmit(event, form)));

    root.querySelectorAll('form[data-q-form]').forEach(form =>
      form.addEventListener('submit', event => handleSectionQuestionSubmit(event, form)));

    root.querySelectorAll('[data-upload-images]').forEach(el =>
      el.addEventListener('change', event => uploadImages(event.target)));

    // ---- students ----
    root.querySelectorAll('[data-access]').forEach(el =>
      el.addEventListener('click', () => changeAccess(el.dataset.id, el.dataset.access)));
    wireTempPw();
    root.querySelectorAll('[data-attempts-of]').forEach(el =>
      el.addEventListener('click', () => toggleAttempts(el.dataset.attemptsOf)));

    root.querySelectorAll('[data-review-filter]').forEach(el =>
      el.addEventListener('click', () => loadReview({ only: el.dataset.reviewFilter })));
    root.querySelectorAll('[data-review-module]').forEach(el =>
      el.addEventListener('click', () => { state.reviewModule = el.dataset.reviewModule; state.review = null; loadReview({}); }));

    root.querySelectorAll('[data-student-filter]').forEach(el =>
      el.addEventListener('click', () => loadStudents({ only: el.dataset.studentFilter })));

    const search = document.getElementById('student-search');
    if (search) {
      // Searching re-renders the whole card, so the box would lose focus and the
      // caret on every keystroke if it queried as you type. It searches on Enter.
      search.addEventListener('keydown', event => {
        if (event.key === 'Enter') {
          event.preventDefault();
          loadStudents({ search: search.value });
        }
      });
    }
  }

  function handleAction(action) {
    if (action === 'signout') return signOut();
    if (action === 'test-switch') return switchToTest();
    if (action === 'test-panel') { if (!state.testPanel) loadPushInfo(); return setState({ testPanel: !state.testPanel, testError: '', pushResults: null }); }
    if (action === 'push-test') return sendPushTest();
    if (action === 'push-refresh') { state.pushInfo = null; render(); return loadPushInfo(); }
    if (action === 'test-unlink') return unlinkTest();
    if (action === 'test-code') return sendTestCode();
    if (action === 'new-test') return setState({ screen: 'new-test' });
    if (action === 'cancel-new-test') return setState({ screen: 'tests' });
    if (action === 'cancel-form') return setState({
      editingTask: null, addingTo: null,
      addingSectionTo: null, editingSection: null, addingQuestionTo: null, editingQuestion: null
    });
    if (action === 'purge-check') return checkPurge();
    if (action === 'purge-run') return runPurge();
    if (action === 'remark-check') return checkRemark();
    if (action === 'remark-run') return runRemark();
    if (action === 'rescue-check') return checkRescue();
    if (action === 'rescue-run') return runRescue();
    if (action === 'calibration-open') return openCalibration();
    if (action === 'calibration-close') return setState({ calibrationOpen: false, addingSample: false });
    if (action === 'calibration-check') return runCalibrationCheck();
    if (action === 'sample-add') return setState({ addingSample: true, error: '' });
    if (action === 'sample-cancel') return setState({ addingSample: false });
    if (action === 'acc-open') return loadAccuracy({ open: true });
    if (action === 'acc-reload') return loadAccuracy({});
    if (action === 'acc-close') return setState({ accOpen: false });
    if (action === 'sp-open') return loadSupportAdmin({ open: true });
    if (action === 'sp-close') return setState({ spOpen: false });
    if (action === 'msg-open') return loadMessages({ open: true });
    if (action === 'msg-close') return setState({ msgOpen: false });
    if (action === 'review-open') return loadReview({ open: true });
    if (action === 'review-close') return setState({ reviewOpen: false });
    if (action === 'review-reload') return loadReview({});
    if (action === 'students-open') return loadStudents({ open: true });
    if (action === 'students-close') return setState({ studentsOpen: false });
    if (action === 'students-reload') return loadStudents({});
    if (action === 'students-clear') return loadStudents({ search: '', only: '' });
    if (action === 'voice-open') return loadVoice({ open: true });
    if (action === 'voice-close') return setState({ voiceOpen: false });
    if (action === 'voice-reload') return loadVoice({});
    if (action === 'unmarked-reload') return loadUnmarked();
    if (action === 'unmarked-all') return retryUnmarked({ all: true });
    if (action === 'chat-open') return loadChat({ open: true });
    if (action === 'chat-close') return setState({ chatOpen: false });
    if (action === 'chat-reload') return loadChat({});
    if (action === 'pictures-open') return loadPictures({ open: true });
    if (action === 'pictures-close') return setState({ picturesOpen: false });
    if (action === 'pictures-reload') return loadPictures({});
    if (action === 'sponsors-open') return loadSponsors({ open: true });
    if (action === 'sponsors-close') return setState({ sponsorsOpen: false });
    if (action === 'refresh') return refreshAll();
    if (action === 'cs-open') return loadCourse({ open: true });
    if (action === 'cs-close') return setState({ csOpen: false, csSel: null });
    if (action === 'block-all') return changeAccessForAll('block');
    if (action === 'unblock-all') return changeAccessForAll('unblock');
  }

  // ----------------------------------------------- parents' page: course students

  /**
   * The children in the course, as their parents see them on /ota-ona.
   * One table per level; click a child to enter today's homework (tick the
   * types given, type the percent of each, Save), change their details, or
   * remove them. Brothers and sisters share one family code. The ranking is
   * per level, this month, by the average of all homework percents.
   */
  const CS_SKILLS = [
    ['vocabulary', 'Vocabulary', 'Lug‘at'], ['grammar', 'Grammar', 'Grammatika'], ['listening', 'Listening', 'Tinglab tushunish'],
    ['reading', 'Reading', 'O‘qib tushunish'], ['speaking', 'Speaking', 'Gapirish'], ['writing', 'Writing', 'Yozish']
  ];
  const CS_MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
  const csPhotos = new Map();   // "id:version" -> blob URL

  const csInitials = name => String(name || '').split(/\s+/).filter(Boolean).slice(0, 2).map(w => w[0]).join('').toUpperCase();
  /** The homework form filled with what is already saved for that day (one day = one result). */
  const csFormFor = (s, date) => {
    const had = s?.results.find(r => r.day === date);
    return {
      csDate: date,
      csTypes: new Set(had ? Object.keys(had.skills).filter(k => had.skills[k] !== null) : []),
      csVals: had ? Object.fromEntries(Object.entries(had.skills).filter(([, v]) => v !== null).map(([k, v]) => [k, String(v)])) : {},
      csTitle: had?.title || ''
    };
  };
  const csToday = () => new Date(Date.now() - new Date().getTimezoneOffset() * 60000).toISOString().slice(0, 10);
  const csDaysAgo = n => new Date(Date.now() - n * 864e5 - new Date().getTimezoneOffset() * 60000).toISOString().slice(0, 10);
  // The homework date chosen by hand (e.g. yesterday), kept while moving from student to student.
  let csHwDay = '';
  const csMonthName = ym => { const [y, m] = String(ym || '').split('-'); return `${CS_MONTHS[Number(m) - 1] || ''} ${y || ''}`; };
  const csPct = v => (v === null || v === undefined ? '—' : `${Number.isInteger(v) ? v : v.toFixed(1)}%`);
  const csBand = v => (v === null || v === undefined ? '' : v >= 75 ? 'is-good' : v >= 50 ? 'is-mid' : 'is-low');
  const csMoney = n => `${Math.round(n || 0).toLocaleString('en-US').replace(/,/g, ' ')} so‘m`;
  const CS_MARKS = [['present', 'Came'], ['late', 'Late'], ['absent', 'Missed']];
  const CS_PAY = {
    paid: ['is-paid', '✓ Paid'], partial: ['is-partial', 'Part paid'], due: ['is-due', 'Not yet'], overdue: ['is-overdue', '✗ Not paid'],
    advance: ['is-paid', '✓ Paid ahead'], upcoming: ['is-upcoming', '—'], free: ['is-free', 'Free']
  };
  const CS_SHORT = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  const csAddMonths = (ym, n) => { const [y, m] = ym.split('-').map(Number); return new Date(Date.UTC(y, m - 1 + n, 1)).toISOString().slice(0, 7); };
  /**
   * One month of a student's payments, worked out from the full record (the
   * same rules as the server): voided payments never count; due by the 10th.
   */
  /** The fee of the membership period a month falls in (the server's rule): later fee changes never rewrite it. */
  /** A month the student studies for free (2026-12-28, the server's rule): they owe nothing for it. */
  const csIsFree = (s, ym) => (s.freePeriods || []).some(f => f.from <= ym && (!f.to || ym <= f.to));
  const csFeeFor = (s, ym) => {
    if (csIsFree(s, ym)) return null;
    const p = (s.periods || []).find(x => x.from <= ym && (!x.to || ym <= x.to));
    const fee = p ? p.fee : s.monthlyFee;
    return fee > 0 ? fee : null;
  };
  /** The last month an archived student was in the course. */
  const csLastMonth = s => (s.removedAt ? (s.periods || []).map(p => p.to).filter(Boolean).sort().pop() || null : null);
  const csMonthPay = (s, ym) => {
    const today = csToday();
    const thisMonth = today.slice(0, 7);
    const entries = (s.ledger || []).filter(p => p.month === ym);
    const live = entries.filter(p => !p.voidedAt);
    const paid = live.reduce((a, p) => a + p.amount, 0);
    const fee = csFeeFor(s, ym);
    const future = ym > thisMonth;
    const pastDue = !future && (ym < thisMonth || Number(today.slice(8, 10)) > 10);
    let status = paid > 0 && (fee === null || paid >= fee) ? (future ? 'advance' : 'paid') : paid > 0 ? 'partial' : csIsFree(s, ym) ? 'free' : future ? 'upcoming' : pastDue ? 'overdue' : 'due';
    if (status === 'overdue' && ym < (s.joinedMonth || '')) status = 'before';
    if (!paid && csLastMonth(s) && ym > csLastMonth(s)) status = 'gone';
    return { month: ym, paid, fee, left: fee !== null ? Math.max(0, fee - paid) : null, status, entries };
  };
  const csPayBadge = p => { const [cls, text] = CS_PAY[p?.status] || CS_PAY.due; return `<span class="cs-pay ${cls}">${text}</span>`; };
  const csFace = (s, size = 40) => {
    const url = s?.hasPhoto ? csPhotos.get(`${s.id}:${s.photoVersion}`) : '';
    return `<span class="cs-face" style="width:${size}px;height:${size}px">${url ? `<img src="${esc(url)}" alt="">` : esc(csInitials(s?.name))}</span>`;
  };

  /**
   * A parent code, hidden as dots unless the teacher shows it: students often
   * see the teacher's screen. Tapping one shows just that code for 15 seconds.
   */
  function csCode(s, big = false, kind = 'parent') {
    // kind 'login': the student's own sign-in code (2026-12-04), revealed on its own key
    const key = kind === 'login' ? `L:${s.id}` : s.id;
    const code = (kind === 'login' ? s.loginCode : s.parentCode) || '';
    if (!code) return '<span class="muted">—</span>';
    const shown = state.csShowCodes || state.csReveal === key;
    const text = shown ? `${code.slice(0, 3)} ${code.slice(3)}` : '••• •••';
    const what = kind === 'login' ? 'sign-in code' : 'parent code';
    return `<button type="button" class="cs-code-btn ${big ? 'is-big' : ''} ${shown ? 'is-shown' : ''}" data-cs-reveal="${esc(key)}"
      title="${shown ? 'Hide the code' : 'Show this code'}" aria-label="${shown ? `Hide ${what}` : `Show ${what}`}">
      <span class="cs-code-text">${esc(text)}</span><span class="cs-code-eye" aria-hidden="true">${shown ? '🙈' : '👁'}</span></button>`;
  }

  function courseCard() {
    if (!state.csOpen) {
      return `<div class="card" style="margin-top:28px">
        <h2 style="font-size:18px">Course students &amp; homework</h2>
        <p class="muted" style="margin-top:6px">
          Your course students by level, their daily homework results and the monthly ranking.
          Parents type their family's 6-digit code at <strong>${esc(location.host)}/ota-ona</strong> to see their children.
        </p>
        <button class="btn btn-ghost btn-sm" style="margin-top:12px" data-action="cs-open">Open course students</button>
      </div>`;
    }
    const data = state.cs || { students: [], levels: ['A1', 'A2', 'B1', 'B2', 'C1'], leaderboards: [], month: '' };
    const levels = data.levels;
    const byId = new Map(data.students.map(s => [s.id, s]));
    const familySize = fam => data.students.filter(s => s.family === fam).length;
    const levelOptions = sel => levels.map(l => `<option ${l === sel ? 'selected' : ''}>${l}</option>`).join('');
    // For a student already in a family, their brother or sister is shown as chosen.
    const familyOptions = (exceptId, selected = '') => {
      const me = exceptId ? byId.get(exceptId) : null;
      const sibling = me ? data.students.find(s => s.id !== me.id && s.family === me.family) : null;
      const chosen = selected || sibling?.id || '';
      const first = !me ? 'New family (new code)' : sibling ? 'Leave the family (own new code)' : 'Own family (own code)';
      return `<option value="">${first}</option>` + data.students
        .filter(s => s.id !== exceptId)
        .map(s => `<option value="${esc(s.id)}" ${chosen === s.id ? 'selected' : ''}>Same family as ${esc(s.name)}${state.csShowCodes ? ` (code ${esc(s.parentCode)})` : ''}</option>`).join('');
    };

    // --- adding a child
    const add = state.csNew;
    const addForm = `<form id="cs-add" class="cs-add">
      <label class="cs-add-photo" title="Add a photo">
        ${add.photo ? `<img src="${esc(add.photo)}" alt="">` : '<span>+ Photo</span>'}
        <input type="file" accept="image/jpeg,image/png,image/webp" id="cs-add-photo" style="display:none">
      </label>
      <div class="cs-add-fields">
        <input id="cs-add-name" type="text" maxlength="80" placeholder="Child's full name" value="${esc(add.name)}" required>
        <div class="cs-add-row">
          <select id="cs-add-level" aria-label="Level">${levelOptions(add.level)}</select>
          <select id="cs-add-family" aria-label="Family">${familyOptions('', add.family)}</select>
          <button class="btn btn-sm" type="submit">Add student</button>
        </div>
      </div>
    </form>`;

    // --- one table per level
    const tables = levels.map(level => {
      const list = data.students.filter(s => s.level === level);
      if (!list.length) return '';
      const isOpen = state.csGroups.has(level);
      // On the study plan the row shows the latest homework % (2026-12-22), so the group average uses that too.
      const scored = list.map(s => (s.plan ? s.plan.latest : s.month.percent)).filter(v => typeof v === 'number');
      const avg = scored.length ? Math.round(scored.reduce((a, b) => a + b, 0) / scored.length) : null;
      const toPay = list.filter(s => s.active && (s.payment?.status === 'due' || s.payment?.status === 'overdue' || s.payment?.status === 'partial')).length;
      const linked = list.filter(s => s.accountEmail);
      const mocked = linked.filter(s => s.speaking?.thisMonth > 0).length;
      return `<div class="cs-level ${isOpen ? 'is-open' : ''}">
        <div class="cs-level-head">
          <button type="button" class="cs-group-toggle" data-cs-group="${level}" aria-expanded="${isOpen}" aria-controls="cs-group-${level}">
            <span class="cs-chev" aria-hidden="true">▸</span>
            <span class="tag">${level}</span>
            <span class="cs-group-count">${list.length} student${list.length === 1 ? '' : 's'}</span>
            <span class="cs-group-meta">${avg === null ? '' : `<span class="${csBand(avg)}">avg ${avg}%</span>`}${toPay ? `<span class="cs-miss">${toPay} to pay</span>` : ''}${linked.length ? `<span class="cs-spk-meta" title="Students who handed in a speaking mock this month">🎙 ${mocked}/${linked.length} mocked</span>` : ''}</span>
          </button>
          ${isOpen ? `<button class="btn btn-sm ${state.csRoll === level ? 'btn-ghost' : ''}" data-cs-roll="${level}">${state.csRoll === level ? 'Close attendance' : '✓ Take attendance'}</button>` : ''}
        </div>
        ${isOpen ? `<div id="cs-group-${level}" class="cs-group-body">
        ${state.csRoll === level ? rollCall(level, list) : ''}
        <div class="cs-table-wrap"><table class="cs-table">
          <thead><tr><th></th><th>Name</th><th>${esc(csMonthName(data.month).split(' ')[0])} average</th><th>Homeworks</th><th>Speaking mocks</th><th>Attendance</th><th>Payment</th><th>Parent code</th><th title="The student signs in with their Gmail and this code">Sign-in code</th></tr></thead>
          <tbody>${list.map(s => {
            const open = state.csSel === s.id;
            return `<tr class="cs-tr ${open ? 'is-open' : ''} ${s.active ? '' : 'is-paused'}" data-cs-sel="${esc(s.id)}" tabindex="0">
                <td>${csFace(s, 36)}</td>
                <td><strong>${esc(s.name)}</strong> ${giftToggle(`cs-${s.id}`)}${s.active ? '' : ' <span class="tag">paused</span>'}${s.free ? ' <span class="cs-free-tag" title="Doesn\'t pay: left out of the payment counts">free</span>' : ''}${familySize(s.family) > 1 ? ' <span class="cs-fam" title="Shares the parent code with brothers/sisters">family</span>' : ''}${csNoteLine(s.teacherNote)}</td>
                ${s.plan ? `<td class="cs-num ${csBand(s.plan.latest)}" title="${s.plan.lesson ? `Lesson ${s.plan.lesson} homework` : 'Latest homework'} (study plan)">${csPct(s.plan.latest)}<span class="cs-plantag">plan</span></td>
                <td class="cs-num"><span class="muted">plan</span></td>` : `<td class="cs-num ${csBand(s.month.percent)}">${csPct(s.month.percent)}</td>
                <td class="cs-num">${s.month.homeworks}</td>`}
                <td>${csSpeakingCell(s)}</td>
                <td class="cs-num">${s.attendance.lessons ? `${s.attendance.attended}/${s.attendance.lessons}${s.attendance.absent ? ` <span class="cs-miss">${s.attendance.absent} missed</span>` : ''}` : '<span class="muted">—</span>'}</td>
                <td>${csPayBadge(s.payment)}</td>
                <td class="cs-code-cell">${csCode(s)}</td>
                <td class="cs-code-cell">${s.accountEmail ? csCode(s, false, 'login') : '<span class="muted" title="Link the student\'s Gmail first">no Gmail</span>'}</td>
              </tr>
              ${open ? `<tr class="cs-panel-row"><td colspan="9">${studentPanel(s, { levelOptions, familyOptions, byId })}</td></tr>` : ''}`;
          }).join('')}</tbody>
        </table></div>
        </div>` : ''}
      </div>`;
    }).join('');

    // The ranking under the groups was removed from the panel (Jamshid, 2026-11-22).

    return `<div class="card" style="margin-top:28px">
      <div class="row" style="justify-content:space-between">
        <h2 style="font-size:18px">Course students &amp; homework (${state.cs ? data.students.length : '…'})</h2>
        <div class="row" style="gap:8px">
          <button class="btn btn-ghost btn-sm" data-cs-excel title="Download every student as an Excel file: summary, groups, payments, speaking mocks">${state.csExcelBusy ? 'Preparing…' : '⬇ Excel'}</button>
          <button class="btn btn-ghost btn-sm" data-cs-report title="Emails who has paid and who hasn't, by group">✉ Payment report</button>
          <button class="btn btn-ghost btn-sm ${state.csUnitsOpen ? 'is-on' : ''}" data-cs-unitsopen aria-expanded="${state.csUnitsOpen}">Units per level</button>
          <button class="btn btn-ghost btn-sm" data-cs-newgroup title="Add a group besides A1–C1, e.g. SAT or IELTS">+ New group</button>
          <button class="btn btn-ghost btn-sm cs-codes-toggle ${state.csShowCodes ? 'is-on' : ''}" data-cs-codes aria-pressed="${state.csShowCodes}">${state.csShowCodes ? '🙈 Hide codes' : '👁 Show codes'}</button>
          <button class="btn btn-ghost btn-sm" data-action="cs-close">Close</button>
        </div>
      </div>
      ${csTabs(data)}
      ${state.csView === 'month' ? registerView() : state.csView === 'archive' ? archiveView() : `
      <p class="muted" style="margin-top:6px">Parents open <strong>${esc(location.host)}/ota-ona</strong> and type their family's code. Click a group to see its students, then click a student to enter today's homework.</p>
      ${state.csUnitsOpen ? `<form class="cs-units-set" id="cs-units-set">
        <strong>Vocabulary books and units per level</strong>
        <span class="muted">Choose the books each level studies — up to 20. A student's results stay with each book, so when they move up, a book that is also on the new level's list keeps their results (e.g. A2 = A1's 3 books + 3 new). Their units open in your students' accounts under <em>Vocabulary test → Uyga vazifani topshirish</em>, book by book, and the results come here by themselves. Each book has its own general test. With no book, type the number of units yourself.</span>
        <div class="cs-units-books">${levels.map(l => {
          const chosen = state.csBooksDraft?.[l] ?? (data.books?.[l] || []).map(b => b.key);
          const title = key => (data.bookChoices || []).find(b => b.key === key);
          return `<div class="cs-units-book-row"><span class="tag">${l}</span>
            <span class="cs-book-chips">${chosen.map((k, i) => `<span class="cs-book-chip">${i + 1}. ${esc(title(k)?.title || k)} <small>${title(k)?.units ?? ''} units</small>
              <button type="button" data-cs-bookrm="${l}:${esc(k)}" aria-label="Remove ${esc(title(k)?.title || k)} from ${l}">×</button></span>`).join('')}</span>
            ${(() => {
              // Results go up with the student (2026-12-13): a level can take the level below's books, so A2 = A1's books + its own.
              const order = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'], prev = order[order.indexOf(l) - 1];
              if (!prev) return '';
              const below = state.csBooksDraft?.[prev] ?? (data.books?.[prev] || []).map(b => b.key);
              const missing = below.filter(k => !chosen.includes(k));
              return missing.length && chosen.length + missing.length <= 20 ? `<button type="button" class="btn btn-ghost btn-sm" data-cs-bookprev="${l}:${prev}" title="Put ${prev}'s books first in ${l}, so students who move up keep their ${prev} results">+ ${prev}'s ${missing.length} book${missing.length === 1 ? '' : 's'}</button>` : '';
            })()}
            ${chosen.length < 20 ? `<select data-cs-bookadd="${l}" aria-label="Add a book to ${l}"><option value="">${chosen.length ? '+ Add another book' : '+ Add a book'}</option>${(data.bookChoices || []).filter(b => !chosen.includes(b.key)).map(b => `<option value="${esc(b.key)}">${esc(b.title)} (${b.units} units)</option>`).join('')}</select>` : ''}
            ${chosen.length ? '' : `<label class="cs-units-n">units <input type="number" min="1" max="60" step="1" data-cs-unitsn="${l}" value="${esc(data.unitsPerLevel?.[l] ?? 20)}" required></label>`}</div>`;
        }).join('')}</div>
        <div><button class="btn btn-sm" type="submit">Save</button></div>
      </form>` : ''}
      ${(data.customGroups || []).length ? `<div class="cs-groups-own"><span class="muted">Your groups:</span>${data.customGroups.map(g => {
        const n = data.students.filter(s => s.level === g).length;
        return `<span class="cs-book-chip"><span class="tag">${esc(g)}</span> <small>${n ? `${n} student${n === 1 ? '' : 's'}` : 'empty'}</small><button type="button" data-cs-mvgroup="${esc(g)}" aria-label="Rename the group ${esc(g)}" title="Rename">✎</button>${n ? '' : `<button type="button" data-cs-rmgroup="${esc(g)}" aria-label="Remove the group ${esc(g)}">×</button>`}</span>`;
      }).join('')}</div>` : ''}
      ${addForm}
      ${tables || (state.cs ? '<p class="muted" style="margin-top:12px">No students yet. Add the first one above.</p>' : '<p class="muted" style="margin-top:12px"><span class="spinner"></span> Loading the students…</p>')}`}
    </div>`;
  }

  // ---------------------------------------------------------- by month
  //
  // The course by month (Jamshid, 2026-10-27). Each student has membership
  // periods — from a month, to a month, in one group at one fee — so any month
  // can be read back as it was: the register shows every group of that month,
  // including students who have since left, with fee, payment and attendance.
  // Removed students move to the Archive with everything kept.

  function csTabs(data) {
    const tab = (id, label) => `<button type="button" class="seg-btn ${state.csView === id ? 'is-current' : ''}" data-cs-view="${id}" aria-pressed="${state.csView === id}">${label}</button>`;
    const archived = state.csArch ? state.csArch.students.length : data.archived;
    return `<div class="seg cs-views" role="group" aria-label="Course view">
      ${tab('groups', `Groups <small>${data.students.length}</small>`)}
      ${tab('month', 'By month')}
      ${tab('archive', `Archive${archived ? ` <small>${archived}</small>` : ''}`)}
    </div>`;
  }

  /** "In the course since Sep 2026", and each earlier group or fee when there were changes. */
  function csPeriodsLine(s) {
    const periods = s.periods || [];
    if (!periods.length) return '';
    const short = ym => `${CS_SHORT[Number(ym.slice(5)) - 1]} ${ym.slice(0, 4)}`;
    const since = `<span class="muted cs-since">In the course since <strong>${esc(short(periods[0].from))}</strong></span>`;
    if (periods.length < 2) return since;
    return `${since}<ul class="cs-periods">${periods.map(p => `<li><span class="tag">${esc(p.level)}</span>
      ${esc(short(p.from))} – ${p.to ? esc(short(p.to)) : 'now'} · ${p.fee ? esc(csMoney(p.fee)) : 'no fee set'}</li>`).join('')}</ul>`;
  }

  const csStatusWord = r => (r.status === 'paid' || r.status === 'advance') ? csPayBadge({ status: 'paid' })
    : r.status === 'partial' ? csPayBadge({ status: 'partial' })
    : r.status === 'upcoming' ? csPayBadge({ status: 'upcoming' })
    : csPayBadge({ status: r.status });

  /** What happened to a student in the register's month, as small labels. */
  function csEvents(r) {
    const out = [];
    if (r.joined) out.push('<span class="cs-ev is-new">new</span>');
    if (r.returned) out.push('<span class="cs-ev is-new">came back</span>');
    const lv = state.cs?.levels || ['A1', 'A2', 'B1', 'B2', 'C1'];
    const arrow = (a, b) => (lv.indexOf(b) > lv.indexOf(a) ? '⬆' : '⬇');
    if (r.movedFrom) out.push(`<span class="cs-ev">${arrow(r.movedFrom, r.level)} from ${esc(r.movedFrom)}</span>`);
    if (r.feeChanged) out.push('<span class="cs-ev">new fee</span>');
    if (r.movedTo) out.push(`<span class="cs-ev">${arrow(r.level, r.movedTo)} to ${esc(r.movedTo)}</span>`);
    if (r.leftNow) out.push(`<span class="cs-ev is-left">left${r.leftReason ? `: ${esc(r.leftReason)}` : ''}</span>`);
    else if (r.removed) out.push('<span class="cs-ev is-gone">in archive</span>');
    if (r.paused) out.push('<span class="tag">paused</span>');
    if (r.free) out.push('<span class="cs-free-tag" title="Doesn\'t pay: not counted in fees or owed">free</span>');
    return out.join(' ');
  }

  function registerView() {
    const month = state.csMonth || csToday().slice(0, 7);
    const reg = state.csReg;
    if (!reg || reg.month !== month) return '<p class="muted" style="margin-top:14px">Loading the register…</p>';
    const months = reg.months || [month];
    const i = months.indexOf(month);
    const t = reg.totals;
    const tile = (label, value, note = '', cls = '') => `<div class="cs-mtile ${cls}"><span>${label}</span><strong>${value}</strong>${note ? `<small>${note}</small>` : ''}</div>`;
    // Students in the archive show only in the Archive (2026-11-08) — here only on request.
    const showArch = Boolean(state.csShowArchived);
    const archivedCount = reg.groups.reduce((n, g) => n + g.rows.filter(r => r.removed).length, 0);
    const groups = reg.groups.map(g => ({ ...g, all: g.rows, rows: showArch ? g.rows : g.rows.filter(r => !r.removed) }))
      .filter(g => g.rows.length)
      .map(g => `<div class="cs-mgroup">
        <div class="cs-mgroup-head">
          <span class="tag">${esc(g.level)}</span>
          <strong>${g.rows.length} student${g.rows.length === 1 ? '' : 's'}</strong>${!showArch && g.all.length > g.rows.length ? ` <span class="muted" style="font-size:12px">(+${g.all.length - g.rows.length} in archive)</span>` : ''}
          <span class="muted">${csMoney(g.totals.paid)}${g.totals.fees ? ` of ${csMoney(g.totals.fees)}` : ''} collected</span>
          ${g.totals.owed ? `<span class="cs-miss">${csMoney(g.totals.owed)} owed</span>` : ''}
          ${g.totals.attendance !== null ? `<span class="muted">attendance ${g.totals.attendance}%</span>` : ''}
        </div>
        <div class="cs-table-wrap"><table class="cs-table cs-mtable">
          <thead><tr><th>Student</th><th class="cs-num">Fee</th><th class="cs-num">Paid</th><th>Payment</th><th class="cs-num">Came</th><th class="cs-num">Late</th><th class="cs-num">Missed</th><th class="cs-num">Homework</th></tr></thead>
          <tbody>${g.rows.map(r => `<tr class="cs-tr ${r.removed && !r.leftNow ? 'is-gone' : ''}" data-cs-goto="${esc(r.id)}" data-removed="${r.removed ? '1' : ''}" tabindex="0" title="Open ${esc(r.name)}">
              <td><strong>${esc(r.name)}</strong> ${csEvents(r)}${csNoteLine(r.teacherNote)}</td>
              <td class="cs-num">${r.fee ? esc(csMoney(r.fee).replace(' so‘m', '')) : '<span class="muted">—</span>'}</td>
              <td class="cs-num">${r.paid ? esc(csMoney(r.paid).replace(' so‘m', '')) : '<span class="muted">—</span>'}</td>
              <td>${csStatusWord(r)}${r.left && r.paid ? ` <span class="cs-miss">${esc(csMoney(r.left).replace(' so‘m', ''))} left</span>` : ''}</td>
              <td class="cs-num">${r.lessons ? `${r.present + r.late}/${r.lessons}` : '<span class="muted">—</span>'}</td>
              <td class="cs-num">${r.late || '<span class="muted">0</span>'}</td>
              <td class="cs-num ${r.absent ? 'is-low' : ''}">${r.absent || '<span class="muted">0</span>'}</td>
              <td class="cs-num ${csBand(r.homework)}">${csPct(r.homework)}</td>
            </tr>`).join('')}</tbody>
        </table></div>
      </div>`).join('');
    return `<div class="cs-mreg">
      <div class="cs-mreg-pick">
        <button type="button" class="btn btn-ghost btn-sm" data-cs-mstep="1" ${i >= months.length - 1 ? 'disabled' : ''} aria-label="Previous month">‹</button>
        <select id="cs-month-pick" aria-label="Month">${months.map(m => `<option value="${m}" ${m === month ? 'selected' : ''}>${esc(csMonthName(m))}</option>`).join('')}</select>
        <button type="button" class="btn btn-ghost btn-sm" data-cs-mstep="-1" ${i <= 0 ? 'disabled' : ''} aria-label="Next month">›</button>
        <span class="muted">Every group as it was in ${esc(csMonthName(month))}. Tap a student to open them.</span>
        ${archivedCount ? `<button type="button" class="btn btn-ghost btn-sm" data-cs-showarch>${showArch ? 'Hide students in the archive' : `Show ${archivedCount} student${archivedCount === 1 ? '' : 's'} in the archive`}</button>` : ''}
      </div>
      <div class="cs-mtiles">
        ${tile('Students', showArch ? t.students : t.students - archivedCount, [t.joined ? `+${t.joined} new` : '', t.left ? `${t.left} left` : '', !showArch && archivedCount ? `+${archivedCount} in archive` : ''].filter(Boolean).join(' · '))}
        ${tile('Collected', esc(csMoney(t.paid)), t.fees ? `of ${esc(csMoney(t.fees))} in fees` : 'no fees set')}
        ${tile('Still owed', esc(csMoney(t.owed)), [t.unpaid ? `${t.unpaid} student${t.unpaid === 1 ? '' : 's'} not fully paid` : 'everyone has paid', t.free ? `${t.free} free, not counted` : ''].filter(Boolean).join(' · '), t.owed ? 'is-warn' : 'is-ok')}
        ${tile('Attendance', t.attendance === null ? '—' : `${t.attendance}%`, t.attendance === null ? 'no attendance taken' : 'of all lessons')}
      </div>
      ${groups || `<p class="muted" style="margin-top:12px">Nobody was in the course in ${esc(csMonthName(month))}.</p>`}
    </div>`;
  }

  function archiveView() {
    const arch = state.csArch;
    if (!arch) return '<p class="muted" style="margin-top:14px">Loading the archive…</p>';
    if (!arch.students.length) return '<p class="muted" style="margin-top:14px">Nobody has left yet. When you remove a student, they come here with every month of payments and attendance kept.</p>';
    const short = ym => (ym ? `${CS_SHORT[Number(ym.slice(5)) - 1]} ${ym.slice(0, 4)}` : 'now');
    return `<p class="muted" style="margin-top:10px">Students who have left, newest first. Everything is kept: open one to see each month, add a late payment, or bring them back to their group (same card and parent code).</p>
      <div class="cs-arch">${arch.students.map(s => {
        const open = state.csArchSel === s.id;
        const first = s.periods?.[0]?.from;
        const last = csLastMonth(s);
        return `<div class="cs-arch-item ${open ? 'is-open' : ''}">
          <div class="cs-arch-row">
            ${csFace(s, 40)}
            <div class="cs-arch-who">
              <strong>${esc(s.name)}</strong> <span class="tag">${esc(s.lastLevel)}</span>
              <span class="muted">${esc(short(first))} → ${esc(short(last))}${s.leftReason ? ` · ${esc(s.leftReason)}` : ''}</span>
            </div>
            <div class="cs-arch-money">
              <span>${esc(csMoney(s.totalPaid))} paid</span>
              ${s.owed ? `<span class="cs-miss">${esc(csMoney(s.owed))} owed</span>` : '<span class="muted">nothing owed</span>'}
            </div>
            <div class="row" style="gap:6px">
              <button type="button" class="btn btn-ghost btn-sm" data-cs-archsel="${esc(s.id)}" aria-expanded="${open}">${open ? 'Close' : 'Open'}</button>
              <button type="button" class="btn btn-sm" data-cs-restore="${esc(s.id)}" data-name="${esc(s.name)}">Bring back</button>
            </div>
          </div>
          ${open ? `<div class="cs-arch-body">
            ${csPeriodsLine(s)}
            <div class="cs-table-wrap"><table class="cs-table cs-table-sm">
              <thead><tr><th>Month</th><th>Group</th><th class="cs-num">Fee</th><th class="cs-num">Paid</th><th>Payment</th><th class="cs-num">Came</th><th class="cs-num">Missed</th><th class="cs-num">Homework</th></tr></thead>
              <tbody>${s.months.map(m => `<tr>
                <td>${esc(csMonthName(m.month))}</td><td><span class="tag">${esc(m.level)}</span></td>
                <td class="cs-num">${m.fee ? esc(csMoney(m.fee).replace(' so‘m', '')) : '—'}</td>
                <td class="cs-num">${m.paid ? esc(csMoney(m.paid).replace(' so‘m', '')) : '—'}</td>
                <td>${csStatusWord(m)}</td>
                <td class="cs-num">${m.lessons ? `${m.present + m.late}/${m.lessons}` : '—'}</td>
                <td class="cs-num ${m.absent ? 'is-low' : ''}">${m.absent || 0}</td>
                <td class="cs-num ${csBand(m.homework)}">${csPct(m.homework)}</td></tr>`).join('')}</tbody>
            </table></div>
            ${paymentYear(s)}
          </div>` : ''}
        </div>`;
      }).join('')}</div>`;
  }

  async function loadRegister(month) {
    const ym = month || state.csMonth || csToday().slice(0, 7);
    state.csMonth = ym;
    try {
      const data = await api(`/admin/course-students/months/${ym}`);
      if (state.csMonth === ym) setState({ csReg: data });
    } catch (error) {
      setState({ error: error.message });
    }
  }

  async function loadArchive() {
    try {
      setState({ csArch: await api('/admin/course-students/archive') });
    } catch (error) {
      setState({ error: error.message });
    }
  }

  /** Open a student from the register: the group panel for one still here, the archive for one who left. */
  function csGoto(id, removed, month) {
    if (removed) {
      setState({ csView: 'archive', csArchSel: id, csPayMonth: month, csPayAmount: undefined });
      if (!state.csArch) loadArchive();
      return;
    }
    const st = state.cs?.students.find(x => x.id === id);
    if (!st) return;
    state.csGroups.add(st.level);
    const y = Number(month.slice(0, 4)), m = Number(month.slice(5));
    setState({ csView: 'groups', csSel: id, ...csFormFor(st, csHwDay || csToday()), csUnit: null, csSpk: null, csName: undefined, csAccount: undefined, csNote: undefined,
      csPayAmount: undefined, csPayDate: '', csPayNote: '', csPayMonth: month, csPayYear: m >= 9 ? y : y - 1, csFee: undefined });
    setTimeout(() => document.querySelector(`[data-cs-sel="${CSS.escape(id)}"]`)?.scrollIntoView({ block: 'start', behavior: 'smooth' }), 50);
  }

  /**
   * Attendance for one level: everyone starts as "Came" (or as already saved
   * for that date); tap who was late or missed, then Save.
   */
  function rollCall(level, list) {
    const date = state.csRollDate || csToday();
    const saved = list.some(s => s.marks?.[date]);
    const markOf = s => state.csRollMarks[s.id] || s.marks?.[date] || 'present';
    const counts = { present: 0, late: 0, absent: 0 };
    list.filter(s => s.active).forEach(s => { counts[markOf(s)] += 1; });
    return `<div class="cs-roll">
      <div class="cs-roll-top">
        <strong>Attendance — ${level}</strong>
        <label>Date <input type="date" id="cs-roll-date" value="${esc(date)}" max="${csToday()}"></label>
        ${list.some(s => s.autoMarks?.includes(date))
          ? '<span class="cs-saved">filled in from the homework: a result = Came, no result = Missed. Change anyone and Save.</span>'
          : saved ? '<span class="cs-saved">already saved for this date — saving again replaces it</span>' : ''}
      </div>
      <div class="cs-roll-list">${list.filter(s => s.active).map(s => `<div class="cs-roll-row">
          ${csFace(s, 32)}<span class="cs-roll-name">${esc(s.name)}</span>
          <div class="cs-seg" role="radiogroup" aria-label="${esc(s.name)}">${CS_MARKS.map(([k, label]) => `
            <button type="button" class="cs-seg-btn is-${k} ${markOf(s) === k ? 'is-on' : ''}" role="radio" aria-checked="${markOf(s) === k}" data-cs-mark="${esc(s.id)}:${k}">${label}</button>`).join('')}
          </div></div>`).join('')}
      </div>
      <div class="cs-roll-foot">
        <span class="muted">${counts.present} came · ${counts.late} late · ${counts.absent} missed</span>
        <div class="row" style="gap:8px">
          ${saved ? `<button class="btn btn-ghost btn-sm" data-cs-rollclear="${level}">No lesson this day</button>` : ''}
          <button class="btn btn-sm" data-cs-rollsave="${level}">Save attendance</button>
        </div>
      </div>
    </div>`;
  }

  /**
   * Vocabulary units: one chip per unit with its current result, then the
   * general test. Tap a unit to enter its result; tap "General test" to enter
   * the end-of-units test, which replaces the units' current results.
   */
  /** The book of a student's level whose units are on screen (several books per level since 2026-10-24). */
  function csTrack(s) {
    const all = s?.vocab;
    if (!all) return null;
    const tracks = all.tracks?.length ? all.tracks : [all];
    return tracks.find(t => t.key === state.csBook) || tracks[0];
  }

  function vocabUnits(s) {
    const all = s.vocab;
    if (!all) return '';
    const tracks = all.tracks?.length ? all.tracks : [all];
    const v = { ...csTrack(s), level: all.level };
    const sel = state.csUnit;
    const today = csToday();
    const fmt = d => new Date(`${d}T12:00:00`).toLocaleDateString(undefined, { day: 'numeric', month: 'short' });
    const chips = v.list.map(u => `<button type="button" class="cs-unit ${csBand(u.percent)} ${u.percent === null ? 'is-empty' : ''} ${sel === u.unit ? 'is-sel' : ''} ${u.percent !== null && u.percent < 60 ? 'is-weak' : ''}"
        data-cs-unit="${u.unit}" aria-pressed="${sel === u.unit}">
        <span class="cs-unit-no">Unit ${u.unit}${u.via === 'online' ? ' <span class="cs-online" title="The student took this test on the website">🌐</span>' : ''}</span>
        ${u.title ? `<span class="cs-unit-title">${esc(u.title)}</span>` : ''}
        <strong>${u.percent === null ? '—' : `${u.percent}%`}</strong>
        ${u.before !== null ? `<small>was ${u.before}%</small>` : u.source === 'general' ? '<small>general test</small>' : ''}
      </button>`).join('');
    const gen = v.latestTest;
    const genChip = `<button type="button" class="cs-unit cs-unit-gen ${csBand(gen?.percent)} ${sel === 'general' ? 'is-sel' : ''}" data-cs-unit="general" aria-pressed="${sel === 'general'}">
        <span class="cs-unit-no">General test</span><strong>${gen ? `${gen.percent}%` : 'All units'}</strong>${gen ? `<small>${esc(fmt(gen.date))}</small>` : ''}</button>`;

    let form = '';
    if (typeof sel === 'number') {
      const u = v.list.find(x => x.unit === sel);
      form = `<form class="cs-unit-form" id="cs-unit-form">
        <div class="cs-unit-form-top">
          <strong>Unit ${sel}</strong>
          <label>Date <input type="date" id="cs-unit-date" value="${esc(state.csUnitDate || today)}" max="${today}"></label>
          <label>Result <span class="cs-pct"><input type="number" id="cs-unit-pct" min="0" max="100" step="1" inputmode="numeric" value="${esc(state.csUnitVal)}" required><span>%</span></span></label>
          <button class="btn btn-sm" type="submit">Save Unit ${sel}</button>
        </div>
        ${u?.history.length ? `<ul class="cs-unit-hist">${u.history.map((h, i) => `<li class="${i === 0 ? 'is-now' : ''}">
            <span>${esc(fmt(h.date))}</span><strong class="${csBand(h.percent)}">${h.percent}%</strong>
            <span class="muted">${h.source === 'general' ? 'general test' : 'unit test'}${h.via === 'online' ? ' · on the website' : ''}${i === 0 ? ' · current' : ''}</span>
            ${h.source === 'unit' ? `<button type="button" class="cs-link" data-cs-unitdel="${esc(h.id)}">delete</button>` : ''}</li>`).join('')}</ul>`
          : '<p class="muted" style="font-size:13px">No result for this unit yet.</p>'}
      </form>`;
    } else if (sel === 'general') {
      form = `<form class="cs-unit-form" id="cs-gen-form">
        <div class="cs-unit-form-top">
          <strong>General test — all ${v.units} units</strong>
          <label>Date <input type="date" id="cs-gen-date" value="${esc(state.csGenDate || today)}" max="${today}"></label>
          <label>Overall <span class="cs-pct"><input type="number" id="cs-gen-overall" min="0" max="100" step="1" inputmode="numeric" value="${esc(state.csGenOverall)}" placeholder="auto"><span>%</span></span></label>
        </div>
        <p class="muted" style="font-size:13px">Type each unit's result from the test — or only the overall result, to give every unit that score. It replaces the units' current results; their earlier results stay in each unit's history.</p>
        <div class="cs-gen-grid">${v.list.map(u => `<label><span>Unit ${u.unit}</span><span class="cs-pct"><input type="number" min="0" max="100" step="1" inputmode="numeric" data-cs-gen="${u.unit}" value="${esc(state.csGenVals[u.unit] ?? '')}"><span>%</span></span></label>`).join('')}</div>
        <div class="row" style="gap:8px;flex-wrap:wrap"><button class="btn btn-sm" type="submit">Save general test</button></div>
        ${v.tests.length ? `<ul class="cs-unit-hist">${v.tests.map((t, i) => `<li class="${i === 0 ? 'is-now' : ''}">
            <span>${esc(fmt(t.date))}</span><strong class="${csBand(t.percent)}">${t.percent}%</strong>
            <span class="muted">${t.perUnit ? 'result per unit' : 'one result for all units'}${i === 0 ? ' · latest' : ''}</span>
            <button type="button" class="cs-link" data-cs-gendel="${esc(t.id)}">delete</button></li>`).join('')}</ul>` : ''}
      </form>`;
    }

    return `<div class="cs-vocab">
      <div class="cs-vocab-head">
        <strong>Vocabulary units — ${esc(v.level)}${v.book?.title && tracks.length === 1 ? ` · ${esc(v.book.title)}` : ''}</strong>
        <span class="cs-vocab-stats">
          <span>${v.done}/${v.units} units</span>
          ${v.unitAverage !== null ? `<span>Units average <b class="${csBand(v.unitAverage)}">${v.unitAverage}%</b></span>` : ''}
          ${gen ? `<span>General test <b class="${csBand(gen.percent)}">${gen.percent}%</b></span>` : ''}
          ${v.average !== null && gen ? `<span>Now <b class="${csBand(v.average)}">${v.average}%</b></span>` : ''}
        </span>
      </div>
      ${tracks.length > 1 ? `<div class="cs-book-tabs" role="tablist">${tracks.map(t => `<button type="button" role="tab" class="cs-book-tab ${t.key === v.key ? 'is-on' : ''}" aria-selected="${t.key === v.key}" data-cs-book-tab="${esc(t.key)}">
          📘 ${esc(t.book?.title || '')}<small>${t.done}/${t.units}${t.average !== null ? ` · ${t.average}%` : ''}</small></button>`).join('')}</div>` : ''}
      ${v.weak.length ? `<p class="cs-vocab-weak"><span class="cs-miss">Not learnt yet (below 60%):</span> ${v.weak.map(w => `Unit ${w.unit} (${w.percent}%)`).join(', ')}</p>` : ''}
      <div class="cs-units">${chips}${genChip}</div>
      ${form}
    </div>`;
  }

  /** Attendance and payment of one student, in their panel. */
  function moneyAndDays(s) {
    const a = s.attendance;
    const p = s.payment;
    const monthWord = csMonthName(p.month).split(' ')[0];
    const fmt = d => new Date(`${d}T12:00:00`).toLocaleDateString(undefined, { day: 'numeric', month: 'short', weekday: 'short' });
    return `<div class="cs-two">
      <div class="cs-box">
        <div class="cs-box-head"><strong>Attendance — ${esc(monthWord)}</strong>
          ${a.lessons ? `<span class="cs-num">${a.attended}/${a.lessons} · ${a.percent}%</span>` : ''}</div>
        ${a.lessons ? `
          <div class="cs-att-dots">${a.days.map(d => `<span class="cs-dot is-${d.status}" title="${esc(fmt(d.date))}: ${d.status === 'present' ? 'came' : d.status === 'late' ? 'late' : 'missed'}"></span>`).join('')}</div>
          ${a.missed.length ? `<p class="cs-att-line"><span class="cs-miss">Missed:</span> ${a.missed.map(fmt).map(esc).join(', ')}</p>` : '<p class="cs-att-line muted">No missed lessons this month.</p>'}
          ${a.lateDays.length ? `<p class="cs-att-line"><span class="cs-late">Late:</span> ${a.lateDays.map(fmt).map(esc).join(', ')}</p>` : ''}`
        : '<p class="muted" style="font-size:13px">No attendance taken this month yet. Use "Take attendance" above the level table.</p>'}
      </div>
    </div>
    ${paymentYear(s)}`;
  }

  /**
   * Free students (Jamshid, 2026-12-28): "Mark as free" from a month on — the student then owes nothing and is
   * left out of "to pay", "still owed" and the payment email — and "Make paying" from this or next month.
   * Free months before stay free; payments are never touched.
   */
  function csFreeSwitch(s, thisMonth) {
    const next = csAddMonths(thisMonth, 1);
    const name = ym => esc(csMonthName(ym));
    if (s.free) {
      const span = (s.freePeriods || []).find(f => f.from <= thisMonth && (!f.to || thisMonth <= f.to));
      const ends = span?.to ? ` until ${name(span.to)}` : '';
      return `<div class="cs-free-box is-free">
        <span><span class="cs-free-tag">free</span> <strong>Doesn't pay</strong> <span class="muted">since ${name(span?.from || thisMonth)}${ends} — not counted on the payment page.</span></span>
        <span class="row" style="gap:6px">
          <select id="cs-paying-from" aria-label="Pays from">
            <option value="${thisMonth}">from ${name(thisMonth)}</option>
            <option value="${next}">from ${name(next)}</option>
          </select>
          <button type="button" class="btn btn-sm" data-cs-paying="${esc(s.id)}">Make paying</button>
        </span>
      </div>`;
    }
    const plannedFree = (s.freePeriods || []).find(f => f.from > thisMonth);
    const first = s.joinedMonth && s.joinedMonth < thisMonth ? s.joinedMonth : thisMonth;
    const months = [];
    for (let m = next; m >= first && months.length < 36; m = csAddMonths(m, -1)) months.push(m);
    return `<div class="cs-free-box">
      <span class="muted">${plannedFree ? `<span class="cs-free-tag">free</span> from ${name(plannedFree.from)}. ` : ''}A student who doesn't pay can be marked free: they leave "to pay", "still owed" and the payment email.</span>
      <span class="row" style="gap:6px">
        <select id="cs-free-from" aria-label="Free from">${months.map(m => `<option value="${m}" ${m === thisMonth ? 'selected' : ''}>from ${name(m)}${m === first && first < thisMonth ? ' (joined)' : ''}</option>`).join('')}</select>
        <button type="button" class="btn btn-ghost btn-sm" data-cs-free="${esc(s.id)}">Mark as free</button>
      </span>
    </div>`;
  }

  /**
   * Payments by month for one school year (Sentabr → Avgust): tap a month to
   * enter a payment for it — this month, an earlier one, or one still to come.
   * Payments are never deleted; one typed by mistake is marked as a mistake
   * (kept, crossed out, not counted).
   */
  function paymentYear(s) {
    const year = state.csPayYear ?? state.cs?.schoolYear ?? Number(csToday().slice(0, 4));
    const months = Array.from({ length: 12 }, (_, i) => csAddMonths(`${year}-09`, i));
    const sel = state.csPayMonth && months.includes(state.csPayMonth) ? state.csPayMonth : null;
    const thisMonth = csToday().slice(0, 4) + '-' + csToday().slice(5, 7);
    const cells = months.map(ym => {
      const m = csMonthPay(s, ym);
      const [cls, label] = m.status === 'before' ? ['is-upcoming', 'not joined'] : m.status === 'gone' ? ['is-upcoming', 'left'] : CS_PAY[m.status] || CS_PAY.due;
      const voided = m.entries.some(e => e.voidedAt);
      return `<button type="button" class="cs-pm ${cls} ${ym === sel ? 'is-sel' : ''} ${ym === thisMonth ? 'is-now' : ''}" data-cs-pm="${ym}" aria-pressed="${ym === sel}">
        <span class="cs-pm-name">${CS_SHORT[Number(ym.slice(5)) - 1]} <small>${ym.slice(0, 4)}</small></span>
        <strong>${m.paid ? csMoney(m.paid).replace(' so‘m', '') : '—'}</strong>
        <span class="cs-pm-st">${label}${voided ? ' · mistake' : ''}</span>
      </button>`;
    }).join('');

    let form = '';
    if (sel) {
      const m = csMonthPay(s, sel);
      const amount = state.csPayAmount ?? (m.left || m.fee || '');
      form = `<form class="cs-pm-form" data-cs-pay="${esc(s.id)}" data-month="${sel}">
        <div class="cs-pm-form-top">
          <strong>${esc(csMonthName(sel))}</strong>
          ${m.fee ? `<span class="muted">${m.paid ? `${csMoney(m.paid)} of ${csMoney(m.fee)}${m.left ? ` · <span class="cs-miss">${csMoney(m.left)} left</span>` : ''}` : `fee ${csMoney(m.fee)}`}</span>` : csIsFree(s, sel) ? '<span class="muted"><span class="cs-free-tag">free</span> Nothing owed this month. A payment saved here still counts as paid.</span>' : '<span class="muted">Set the monthly fee below to see what is left.</span>'}
          ${sel > thisMonth ? '<span class="cs-pay is-paid">paying ahead</span>' : ''}
        </div>
        <div class="cs-pm-fields">
          <label>Amount <span class="cs-sum"><input type="number" min="1" step="any" inputmode="numeric" id="cs-pay-amount" value="${esc(amount)}" required><span>so‘m</span></span></label>
          <label>Paid on <input type="date" id="cs-pay-date" value="${esc(state.csPayDate || csToday())}" max="${csToday()}"></label>
          <label>Note <input type="text" id="cs-pay-note" maxlength="80" placeholder="optional, e.g. cash, Click" value="${esc(state.csPayNote || '')}"></label>
          <button class="btn btn-sm" type="submit">Save payment</button>
        </div>
        ${m.entries.length ? `<ul class="cs-pay-list">${m.entries.map(x => `<li class="${x.voidedAt ? 'is-void' : ''}">
            <span class="cs-pay-amt">${csMoney(x.amount)}</span>
            <span class="muted">paid ${esc(new Date(x.paidAt).toLocaleDateString())}${x.note ? ` · ${esc(x.note)}` : ''}</span>
            ${x.voidedAt
              ? `<span class="cs-void-why">mistake (${esc(new Date(x.voidedAt).toLocaleDateString())}): ${esc(x.voidReason)}</span>`
              : `<button type="button" class="cs-link" data-cs-void="${esc(s.id)}:${esc(x.id)}">mark as mistake</button>`}
          </li>`).join('')}</ul>` : '<p class="muted" style="font-size:13px">No payment for this month yet.</p>'}
      </form>`;
    }

    const ahead = (s.paidAhead || []).filter(a => a.status === 'advance' || a.status === 'partial');
    return `<div class="cs-box cs-pay-year">
      <div class="cs-box-head">
        <strong>Payments — school year ${year}–${String(year + 1).slice(2)}</strong>
        <span class="row" style="gap:6px">
          <button type="button" class="btn btn-ghost btn-sm" data-cs-py="-1" aria-label="Previous school year">‹ ${year - 1}</button>
          <button type="button" class="btn btn-ghost btn-sm" data-cs-py="1" aria-label="Next school year">${year + 1} ›</button>
        </span>
      </div>
      ${s.removedAt ? '' : `<p class="cs-att-line">This month: ${csPayBadge(s.payment)}${ahead.length ? ` · <span class="cs-ahead">Paid ahead: ${ahead.map(a => esc(csMonthName(a.month).split(' ')[0]) + (a.status === 'partial' ? ' (part)' : '')).join(', ')}</span>` : ''}</p>`}
      ${csFreeSwitch(s, thisMonth)}
      <div class="cs-pm-grid">${cells}</div>
      ${form || '<p class="muted" style="font-size:13px">Tap a month to enter a payment for it — including months still to come.</p>'}
      ${s.removedAt ? '' : `<form class="cs-fee-form" data-cs-fee="${esc(s.id)}">
        <label>Monthly fee <span class="cs-sum"><input type="number" min="0" step="any" inputmode="numeric" id="cs-fee" value="${esc(state.csFee ?? (s.monthlyFee ?? ''))}" placeholder="e.g. 500000"><span>so‘m</span></span></label>
        <button class="btn btn-ghost btn-sm" type="submit">Save fee</button>
      </form>`}
      <p class="muted" style="font-size:12px;margin:0">A new fee counts from this month — earlier months keep the fee they had. Payments are never deleted: a wrong one is marked as a mistake and stays in the record.</p>
    </div>
      </div>`;
  }

  // ------------------------------------------------- speaking mocks (2026-11-10)
  //
  // Every speaking mock the student's linked website account hands in, kept on
  // the card like vocabulary: each mock with its current score and the one it
  // replaced, every attempt under it, and how the score has moved.

  const CS_SPK_PARTS = [['part11', '1.1'], ['part12', '1.2'], ['part2', '2'], ['part3', '3']];
  // the exam's own levels on the 75-point scale: B2 from 51, B1 from 38
  const spkBand = v => (v === null || v === undefined ? '' : v >= 51 ? 'is-good' : v >= 38 ? 'is-mid' : 'is-low');
  const spkDay = d => (d ? new Date(d).toLocaleDateString(undefined, { day: 'numeric', month: 'short' }) : '');
  const spkShort = t => String(t || 'Mock').replace(/^Speaking\s+/i, '');
  const spkBands = b => CS_SPK_PARTS.filter(([k]) => typeof b?.[k] === 'number').map(([k, n]) => `${n}: ${b[k]}`).join(' · ');

  /** In the group table: how many mocks, and the latest score. */
  function csSpeakingCell(s) {
    const sp = s.speaking;
    if (!s.accountEmail) return '<span class="muted" title="Website account not linked">—</span>';
    if (!sp?.submitted) return '<span class="muted">0</span>';
    const last = sp.latestScore;
    return `<span class="cs-spk-cell" title="${sp.submitted} handed in · ${sp.thisMonth} this month${last ? ` · latest ${last.score} ${esc(last.level)}` : ''}"><span>${sp.submitted} mock${sp.submitted === 1 ? '' : 's'}${last ? ` · <b class="${spkBand(last.score)}">${last.score}</b> <small>${esc(last.level)}</small>` : ''}</span>${sp.thisMonth ? `<span class="cs-spk-new">+${sp.thisMonth} this month</span>` : ''}${sp.marking ? '<span class="cs-spk-mark">⏳ marking</span>' : ''}</span>`;
  }

  function csSpeaking(s) {
    const sp = s.speaking || { submitted: 0, mocks: [], progress: [], practice: { count: 0, thisMonth: 0, recent: [] } };
    const head = (stats = '') => `<div class="cs-box-head"><strong>🎙 Speaking mocks</strong>${stats}</div>`;
    if (!s.accountEmail) {
      return `<div class="cs-box cs-spk">${head()}<p class="muted" style="font-size:13px;margin:0">Link ${esc(s.name)}’s website account (Gmail) in the details below — every speaking mock they hand in then shows here by itself.</p></div>`;
    }
    if (!sp.submitted && !sp.practice.count) {
      return `<div class="cs-box cs-spk">${head()}<p class="muted" style="font-size:13px;margin:0">${s.accountFound
        ? 'No speaking mock handed in yet. Each one shows here as soon as it is submitted, and its score once it is marked.'
        : `No website account with ${esc(s.accountEmail)} yet — mocks show here once the student signs up with it.`}</p></div>`;
    }
    const month = csMonthName(state.cs?.month || csToday().slice(0, 7)).split(' ')[0];
    const stats = `<span class="cs-vocab-stats">
        <span><b>${sp.submitted}</b> handed in</span>
        <span><b>${sp.thisMonth}</b> in ${esc(month)}</span>
        <span>${sp.mocksTaken} different mock${sp.mocksTaken === 1 ? '' : 's'}</span>
        ${sp.best ? `<span>Best <b class="${spkBand(sp.best.score)}">${sp.best.score}</b> ${esc(sp.best.level)}</span>` : ''}
        ${sp.marking ? `<span>⏳ ${sp.marking} being marked</span>` : ''}
      </span>`;
    const progress = sp.progress.length > 1
      ? `<p class="cs-spk-progress"><span class="muted">Progress:</span> ${sp.progress.map(p => `<b class="${spkBand(p.score)}" title="${esc(`${p.title} · ${spkDay(p.at)} · ${p.level}`)}">${p.score}</b>`).join('<span class="cs-spk-arrow">→</span>')}</p>`
      : '';
    const sel = state.csSpk;
    const chips = sp.mocks.map(m => {
      const key = m.exam || m.title;
      const cur = m.current;
      const marking = m.latest.status === 'marking';
      return `<button type="button" class="cs-unit cs-spk-chip ${spkBand(cur?.score)} ${cur ? '' : 'is-empty'} ${sel === key ? 'is-sel' : ''}" data-cs-spk="${esc(key)}" aria-pressed="${sel === key}">
        <span class="cs-unit-no">${esc(spkShort(m.title))}${m.attempts.length > 1 ? ` <span class="cs-spk-times">×${m.attempts.length}</span>` : ''}</span>
        <strong>${cur ? `${cur.score} <small class="cs-spk-lvl">${esc(cur.level)}</small>` : '—'}</strong>
        <small>${marking ? '⏳ new attempt being marked' : m.previous ? `was ${m.previous.score} · ${esc(spkDay(m.latest.at))}` : esc(spkDay(m.latest.at))}</small>
      </button>`;
    }).join('');
    const open = sp.mocks.find(m => (m.exam || m.title) === sel);
    const list = open ? `<div class="cs-unit-form cs-spk-open">
        <div class="cs-unit-form-top"><strong>${esc(open.title)}</strong><span class="muted">${open.attempts.length} attempt${open.attempts.length === 1 ? '' : 's'}, newest first</span></div>
        <ul class="cs-unit-hist">${open.attempts.map((t, i) => `<li class="${i === 0 ? 'is-now' : ''}">
          <span>${esc(new Date(t.at).toLocaleDateString(undefined, { day: 'numeric', month: 'short', year: 'numeric' }))}</span>
          <strong class="${spkBand(t.score)}">${t.score ?? '—'}</strong>
          <span>${esc(t.level || (t.status === 'marking' ? 'being marked' : ''))}</span>
          <span class="muted">${esc(spkBands(t.bands))}${t.expert ? ' · ✓ expert' : ''}${t.deleted ? ' · deleted by the student' : ''}${i === 0 ? ' · latest' : ''}</span>
          ${t.deleted ? '' : `<a class="cs-link" href="/?result=${esc(t.id)}" target="_blank" rel="noopener">open</a>`}</li>`).join('')}</ul>
      </div>` : '';
    const pr = sp.practice;
    const practice = pr.count ? `<p class="cs-att-line"><span class="muted">Part practice:</span> ${pr.count} part${pr.count === 1 ? '' : 's'}${pr.thisMonth ? ` (${pr.thisMonth} in ${esc(month)})` : ''} — ${pr.recent.slice(0, 5).map(p => {
        const name = (CS_SPK_PARTS.find(([k]) => k === p.part) || [])[1] || p.part || '?';
        const band = typeof p.bands?.[p.part] === 'number' ? p.bands[p.part] : null;
        return `<span class="cs-spk-pp">Part ${esc(name)}${band !== null ? ` <b>${band}</b>` : p.status === 'marking' ? ' ⏳' : ''} <small>${esc(spkDay(p.at))}</small></span>`;
      }).join(' ')}</p>` : '';
    return `<div class="cs-box cs-spk">
      ${head(stats)}
      ${progress}
      ${sp.mocks.length ? `<div class="cs-units cs-spk-units">${chips}</div>` : '<p class="muted" style="font-size:13px;margin:0">No full mock yet.</p>'}
      ${list || (sp.mocks.length ? '<p class="muted" style="font-size:12px;margin:0">Tap a mock to see every attempt. A retaken mock shows its newest score, with the one before it.</p>' : '')}
      ${practice}
      <div><button type="button" class="btn btn-ghost btn-sm" data-cs-spk-refresh>↻ Refresh</button></div>
    </div>`;
  }

  /**
   * "Xatolarim" of the student's linked website account (2026-10-28): the
   * words they got wrong in vocabulary tests and have not learnt yet, per
   * book, and the ones they miss most.
   */
  function csMistakes(s) {
    if (!s.accountEmail) return '';
    const m = s.mistakes;
    if (!m || (!m.open && !m.learnt)) {
      return `<div class="cs-box cs-mist"><div class="cs-box-head"><strong>Mistaken words (Xatolarim)</strong></div>
        <p class="muted" style="font-size:13px;margin:0">${s.accountFound ? 'No mistakes saved yet — they appear here as the student does vocabulary tests on the website.' : 'Shown once the student signs in with the linked account and does vocabulary tests.'}</p></div>`;
    }
    return `<div class="cs-box cs-mist">
      <div class="cs-box-head"><strong>Mistaken words (Xatolarim)</strong>
        <span class="cs-num">${m.open} to learn · ${m.learnt} learnt</span></div>
      <div class="cs-mist-books">${m.books.map(b => `<span class="cs-mist-book">${esc(b.title)} <strong class="${b.open ? 'cs-miss' : ''}">${b.open}</strong><small> left · ${b.learnt} learnt</small></span>`).join('')}</div>
      ${m.hardest.length ? `<p class="cs-att-line"><strong>Hardest words:</strong></p>
        <ul class="cs-mist-hard">${m.hardest.map(w => `<li><span><strong>${esc(w.word)}</strong> — ${esc(w.uz)}</span><span class="cs-miss">×${w.misses}</span></li>`).join('')}</ul>` : '<p class="muted" style="font-size:13px;margin:0">Everything learnt.</p>'}
    </div>`;
  }

  /**
   * Upgrade / downgrade (2026-10-29): the student's group (level), with a move
   * up or down from this month or next month. Everything on the card stays;
   * the register keeps earlier months in the old group.
   */
  function csGroupBox(s) {
    const levels = state.cs?.levels || ['A1', 'A2', 'B1', 'B2', 'C1'];
    const i = levels.indexOf(s.level);
    const up = levels[i + 1], down = levels[i - 1];
    const thisMonth = csToday().slice(0, 7);
    const nextMonth = csAddMonths(thisMonth, 1);
    const mon = ym => csMonthName(ym).split(' ')[0];
    const mv = state.csMove?.id === s.id ? state.csMove : null;
    const planned = s.plannedMove;
    const dir = l => (levels.indexOf(l) > i ? 'up' : 'down');
    const form = mv ? `<div class="cs-move-form">
        <strong>${dir(mv.level) === 'up' ? '⬆ Upgrade' : '⬇ Downgrade'} ${esc(s.name)}: ${esc(s.level)} → ${esc(mv.level)}</strong>
        <div class="cs-move-when" role="radiogroup" aria-label="From which month">
          <label><input type="radio" name="cs-move-month" value="${thisMonth}" ${mv.month === thisMonth ? 'checked' : ''}> From this month (${esc(mon(thisMonth))})</label>
          <label><input type="radio" name="cs-move-month" value="${nextMonth}" ${mv.month === nextMonth ? 'checked' : ''}> From next month (${esc(mon(nextMonth))})</label>
        </div>
        <p class="muted">${mv.month === thisMonth
          ? `${esc(mon(thisMonth))} and everything after it counts in ${esc(mv.level)}. Earlier months stay in ${esc(s.level)} in the register.`
          : `${esc(s.name)} stays in ${esc(s.level)} until the end of ${esc(mon(thisMonth))} and moves to ${esc(mv.level)} on 1 ${esc(mon(nextMonth))} by themselves.`}
          Payments, attendance, homework and vocabulary results all stay with the student.</p>
        <div class="row" style="gap:8px">
          <button type="button" class="btn btn-sm" data-cs-moveok="${esc(s.id)}">Move to ${esc(mv.level)}</button>
          <button type="button" class="btn btn-ghost btn-sm" data-cs-movecancel>Cancel</button>
        </div>
      </div>` : '';
    return `<div class="cs-group-box">
      <div class="cs-group-now">
        <span class="muted">Group</span> <span class="tag cs-group-tag">${esc(s.level)}</span>
        ${planned ? `<span class="cs-planned">→ ${esc(planned.level)} from 1 ${esc(mon(planned.from))}
          <button type="button" class="cs-link" data-cs-moveundo="${esc(s.id)}">cancel</button></span>` : ''}
      </div>
      ${csPeriodsLine(s)}
      ${mv ? form : `<div class="cs-move-btns">
        ${up ? `<button type="button" class="btn btn-ghost btn-sm" data-cs-move="${esc(s.id)}:${up}">⬆ Upgrade to ${up}</button>` : ''}
        ${down ? `<button type="button" class="btn btn-ghost btn-sm" data-cs-move="${esc(s.id)}:${down}">⬇ Downgrade to ${down}</button>` : ''}
        <select data-cs-moveto="${esc(s.id)}" aria-label="Move to another group"><option value="">Move to…</option>${levels.filter(l => l !== s.level).map(l => `<option value="${l}">${l}</option>`).join('')}</select>
      </div>`}
      ${(s.vocabHistory || []).length ? `<div class="cs-prev-vocab"><span class="muted">Vocabulary in earlier groups:</span>
        ${s.vocabHistory.map(v => `<span class="cs-prev-chip"><span class="tag">${esc(v.level)}</span> ${v.done}/${v.units} units${v.average !== null && v.average !== undefined ? ` · avg ${v.average}%` : ''}</span>`).join('')}</div>` : ''}
    </div>`;
  }

  // The teacher's own note about a student (2026-11-08): one line in the lists, editable in the panel.
  const csNoteLine = note => (note ? `<div class="cs-note-line" title="${esc(note)}">📝 ${esc(note.length > 110 ? `${note.slice(0, 110)}…` : note)}</div>` : '');

  /** The panel under a clicked student: today's homework, then details. */
  function studentPanel(s, { levelOptions, familyOptions }) {
    const types = state.csTypes;
    const vals = state.csVals;
    const hwDate = state.csDate || csToday();
    const savedDay = s.results.some(r => r.day === hwDate);
    return `<div class="cs-panel">
      <div class="cs-panel-head">
        <label class="cs-face-edit" title="Change photo">
          ${csFace(s, 72)}
          <span class="cs-face-cam">${s.photoFrom === 'teacher' ? 'Change' : '+ Photo'}</span>
          <input type="file" accept="image/jpeg,image/png,image/webp" data-cs-photo="${esc(s.id)}" style="display:none">
        </label>
        <div class="cs-panel-who">
          <form class="cs-name-form" data-cs-rename="${esc(s.id)}">
            <input type="text" id="cs-name-input" maxlength="80" value="${esc(state.csName ?? s.name)}" aria-label="Student's name" required>
            <button class="btn btn-sm" type="submit" ${state.csName === undefined || state.csName.trim() === s.name ? 'disabled' : ''}>Save name</button>
          </form>
          ${s.photoFrom === 'teacher' ? `<button type="button" class="cs-link" data-cs-unphoto="${esc(s.id)}">Remove photo</button>` : ''}
          ${s.photoFrom === 'account' ? `<span class="muted" style="font-size:12px">Photo from their website account</span>` : ''}
          <div class="muted" style="font-size:13px">${s.results.length} homework${s.results.length === 1 ? '' : 's'} in total · parents ${s.lastParentVisit ? `last opened ${esc(new Date(s.lastParentVisit).toLocaleDateString())}` : 'have not opened it yet'}</div>
        </div>
      </div>
      <form class="cs-tnote" data-cs-note="${esc(s.id)}">
        <label for="cs-note-input">📝 My note about ${esc(s.name)} <span class="muted">— only you see this, never the parents</span></label>
        <textarea id="cs-note-input" rows="2" maxlength="1000" placeholder="e.g. Weak in Part 3 — practise linkers. Pays on the 15th. Mother: +998 …">${esc(state.csNote ?? s.teacherNote ?? '')}</textarea>
        <div class="cs-tnote-foot">
          <button class="btn btn-sm" type="submit" ${state.csNote === undefined || state.csNote.trim() === (s.teacherNote || '') ? 'disabled' : ''}>Save note</button>
          ${s.teacherNote && (state.csNote === undefined || state.csNote.trim() === s.teacherNote) ? `<button class="btn btn-ghost btn-sm" type="button" data-cs-note-clear="${esc(s.id)}">Clear</button>` : ''}
          <span class="muted" style="font-size:12px">${s.teacherNoteAt ? `Saved ${esc(new Date(s.teacherNoteAt).toLocaleString(undefined, { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' }))}` : ''}</span>
        </div>
      </form>
      ${state.giftOpen?.[`cs-${s.id}`] ? giftBox({
        key: `cs-${s.id}`, name: s.name, email: s.accountEmail,
        blocked: !s.accountEmail ? 'Link this student’s website account (Gmail) in the details below first — the gift goes to that account.'
          : !s.accountFound ? `No website account with ${s.accountEmail} yet. Once the student signs up with it, you can send the gift.` : ''
      }) : ''}

      ${s.plan ? `<div class="cs-planbox">
        <span>📘 <b>On the study plan</b> · ${s.plan.lesson ? `lesson ${s.plan.lesson} homework` : 'latest homework'} <b class="${csBand(s.plan.latest)}">${csPct(s.plan.latest)}</b><br><span class="muted" style="font-size:13px">Homework results — website homework and the % you type in — are in the Study plan. The monthly ranking and the parents' page use the average over all homework.</span></span>
        <button type="button" class="btn btn-sm" data-cs-plan="${esc(s.id)}" data-level="${esc(s.level)}">Open in Study plan</button>
      </div>` : `<form class="cs-hw" id="cs-hw">
        <div class="cs-hw-top">
          <strong>Homework results</strong>
          <label>Date <input type="date" id="cs-hw-date" value="${esc(hwDate)}" max="${csToday()}"></label>
          <span class="cs-day-quick">
            <button type="button" class="cs-type ${hwDate === csToday() ? 'is-on' : ''}" data-cs-hwday="0">Today</button>
            <button type="button" class="cs-type ${hwDate === csDaysAgo(1) ? 'is-on' : ''}" data-cs-hwday="1">Yesterday</button>
          </span>
          <label>Note <input type="text" id="cs-hw-title" maxlength="80" placeholder="optional, e.g. Unit 5" value="${esc(state.csTitle || '')}"></label>
        </div>
        ${hwDate !== csToday() ? `<p class="cs-hw-past">📅 Entering homework for <strong>${esc(new Date(`${hwDate}T12:00:00`).toLocaleDateString(undefined, { weekday: 'long', day: 'numeric', month: 'long' }))}</strong> — attendance is marked for that day. The date stays chosen for the next students; press <em>Today</em> to go back.</p>` : ''}
        <p class="muted" style="font-size:13px">${savedDay
          ? '<span class="cs-saved">Already saved for this day</span> — add or change any type below; it stays one result for the day.'
          : 'Choose the homework types you gave, then type each result in percent. You can add more types for the same day later.'}</p>
        <div class="cs-types">${CS_SKILLS.map(([k, en, uz]) => `<button type="button" class="cs-type ${types.has(k) ? 'is-on' : ''}" data-cs-type="${k}" aria-pressed="${types.has(k)}">${en}<small>${uz}</small></button>`).join('')}
          <button type="button" class="cs-type cs-type-all" data-cs-type="all">${types.size === CS_SKILLS.length ? 'Clear all' : 'Choose all'}</button>
        </div>
        ${types.size ? `<div class="cs-vals">${CS_SKILLS.filter(([k]) => types.has(k)).map(([k, en]) => `
          <label>${en}<span class="cs-pct"><input type="number" min="0" max="100" step="1" inputmode="numeric" data-cs-val="${k}" value="${esc(vals[k] ?? '')}" required><span>%</span></span></label>`).join('')}
        </div>
        <button class="btn" type="submit">${savedDay ? 'Update this day' : 'Save homework'}</button>` : ''}
      </form>`}

      ${vocabUnits(s)}

      ${csSpeaking(s)}

      ${csMistakes(s)}

      ${moneyAndDays(s)}

      <div class="cs-details">
        ${csGroupBox(s)}
        <label>Family <select data-cs-family="${esc(s.id)}">${familyOptions(s.id, '')}</select></label>
        <div class="cs-code-box"><span class="muted">Parent code</span>${csCode(s, true)}</div>
        <div class="cs-code-box"><span class="muted">Student sign-in (Gmail + code)</span>${s.accountEmail
          ? `<span style="font-weight:600">${esc(s.accountEmail)}</span> ${csCode(s, true, 'login')}${plainGmail(s.accountEmail) !== s.accountEmail ? `<span class="muted" style="display:block;font-size:12px">Sibling on ${esc(plainGmail(s.accountEmail))} — signs in with that Gmail and this code, or switches account on the shared phone.</span>` : ''}`
          : '<span class="muted">Link the student\'s Gmail below first.</span>'}</div>
        <form class="cs-account" data-cs-account="${esc(s.id)}">
          <label>Student's website account (Gmail)
            <input type="email" id="cs-account-input" maxlength="120" placeholder="student@gmail.com" value="${esc(state.csAccount ?? s.accountEmail ?? '')}" autocomplete="off"></label>
          <button class="btn btn-sm" type="submit" ${state.csAccount === undefined || state.csAccount.trim().toLowerCase() === (s.accountEmail || '') ? 'disabled' : ''}>Save</button>
          <span class="cs-account-state ${s.accountEmail ? (s.accountFound ? 'is-ok' : 'is-warn') : ''}">${!s.accountEmail
            ? 'Not linked — the student cannot hand in vocabulary homework on the website.'
            : s.accountFound ? '✓ Linked: “Uyga vazifani topshirish” shows in this account.'
            : 'No account with this email yet — it links by itself once the student signs up with it.'}</span>
        </form>
        <div class="row" style="gap:6px;flex-wrap:wrap">
          <button class="btn btn-ghost btn-sm" data-cs-copy="${esc(s.parentCode)}" data-name="${esc(s.name)}">Copy message for parents</button>
          <button class="btn btn-ghost btn-sm" data-cs-newcode="${esc(s.id)}" data-name="${esc(s.name)}">New parent code</button>
          ${s.accountEmail && s.loginCode ? `<button class="btn btn-ghost btn-sm" data-cs-copylogin="${esc(s.loginCode)}" data-email="${esc(s.accountEmail)}">Copy sign-in message for the student</button>
          <button class="btn btn-ghost btn-sm" data-cs-newlogin="${esc(s.id)}" data-name="${esc(s.name)}">New sign-in code</button>` : ''}
          <button class="btn btn-ghost btn-sm" data-cs-active="${esc(s.id)}" data-active="${s.active ? '1' : ''}">${s.active ? 'Pause' : 'Turn back on'}</button>
          <button class="btn btn-ghost btn-sm cs-danger" data-cs-delete="${esc(s.id)}" data-name="${esc(s.name)}">Remove student</button>
        </div>
      </div>

      ${s.results.length ? `<details class="cs-history" ${state.csHistory ? 'open' : ''}>
        <summary>${s.plan ? 'Homework before the study plan' : 'Homework history'} (${s.results.length})</summary>
        <div class="cs-table-wrap"><table class="cs-table cs-table-sm">
          <thead><tr><th>Date</th><th>Note</th><th>Level</th>${CS_SKILLS.map(([, en]) => `<th>${en}</th>`).join('')}<th></th></tr></thead>
          <tbody>${[...s.results].reverse().map(r => `<tr>
            <td>${esc(new Date(r.date).toLocaleDateString())}</td><td>${esc(r.title || '—')}</td><td>${esc(r.level)}</td>
            ${CS_SKILLS.map(([k]) => `<td class="cs-num ${csBand(r.skills[k])}">${r.skills[k] ?? '—'}</td>`).join('')}
            <td><button class="btn btn-ghost btn-sm" data-cs-deltest="${esc(s.id)}:${esc(r.id)}">Delete</button></td></tr>`).join('')}
          </tbody></table></div>
      </details>` : ''}
    </div>`;
  }

  async function loadCourse({ open } = {}) {
    setState({ csOpen: open || state.csOpen, loading: true, error: '' });
    try {
      const data = await api('/admin/course-students');
      setState({ cs: data, loading: false });
      loadCoursePhotos();
      csPlansLater();
    } catch (error) {
      setState({ loading: false, error: error.message });
    }
  }

  /**
   * The study-plan % of some students is still being worked out on the server (the first open after a
   * restart, 2026-12-22): the list shows at once and asks again a little later. It never redraws while the
   * teacher is typing in a box, so nothing typed is lost — it waits and tries again.
   */
  /** Is something typed or chosen on the page that a redraw would lose? */
  function typingNow() {
    if (/^(INPUT|TEXTAREA|SELECT)$/.test(document.activeElement?.tagName || '')) return true;
    return [...root.querySelectorAll('input, textarea, select')].some(el => {
      if (el.tagName === 'SELECT') { const own = [...el.options].findIndex(o => o.defaultSelected); return el.selectedIndex !== Math.max(0, own) && el.options.length > 0; }
      return el.type === 'checkbox' || el.type === 'radio' ? el.checked !== el.defaultChecked : el.type === 'file' ? el.files?.length > 0 : el.value !== el.defaultValue;
    });
  }
  let csPlansTimer = null, csPlansTries = 0;
  function csPlansLater() {
    clearTimeout(csPlansTimer);
    if (!state.cs?.plansPending) { csPlansTries = 0; return; }
    if (csPlansTries >= 12) return;
    csPlansTimer = setTimeout(async () => {
      csPlansTries += 1;
      if (!state.csOpen) return;
      const before = state.cs;
      if (!state.loading && !typingNow()) {
        try {
          const data = await api('/admin/course-students');
          // A save meanwhile brought a newer list; typing meanwhile must not be lost.
          if (state.cs === before && !typingNow()) { setState({ cs: data }); loadCoursePhotos(); }
        } catch { /* the next save or refresh brings it */ }
      }
      csPlansLater();
    }, 2500);
  }

  /** Photos need the admin's sign-in, so they are fetched and shown from memory. */
  async function loadCoursePhotos() {
    const missing = (state.cs?.students || []).filter(s => s.hasPhoto && !csPhotos.has(`${s.id}:${s.photoVersion}`));
    // Six at a time (2026-12-23); with its version in the address the browser keeps each photo.
    const queue = [...missing];
    const next = async () => { for (let s = queue.shift(); s; s = queue.shift()) {
      try {
        const res = await fetch(`${API}/admin/course-students/${s.id}/photo?v=${encodeURIComponent(s.photoVersion)}`, { headers: { Authorization: `Bearer ${state.token}` } });
        if (res.ok) csPhotos.set(`${s.id}:${s.photoVersion}`, URL.createObjectURL(await res.blob()));
      } catch { /* initials stay */ }
    } };
    await Promise.all(Array.from({ length: 6 }, next));
    if (missing.length && !typingNow()) render();
  }

  /** Make the photo small and square before upload: 480 px, JPEG, centred a little above the middle (faces). */
  function shrinkPhoto(file) {
    return new Promise((resolve, reject) => {
      const img = new Image();
      img.onload = () => {
        const side = Math.min(img.naturalWidth, img.naturalHeight);
        const sx = (img.naturalWidth - side) / 2;
        const sy = Math.max(0, (img.naturalHeight - side) / 2 - side * 0.08);
        const c = document.createElement('canvas');
        c.width = c.height = Math.min(480, side);
        c.getContext('2d').drawImage(img, sx, sy, side, side, 0, 0, c.width, c.height);
        URL.revokeObjectURL(img.src);
        resolve(c.toDataURL('image/jpeg', 0.86));
      };
      img.onerror = () => reject(new Error('That file could not be read as a picture.'));
      img.src = URL.createObjectURL(file);
    });
  }

  /** Every change returns the whole list again, so the tables and ranking update at once. */
  /** A sibling's "+" alias → the Gmail they actually type: ali+aziz@gmail.com → ali@gmail.com. */
  const plainGmail = v => String(v || '').replace(/^([^@+]+)\+[^@]*@/, '$1@');

  async function csCall(path, opts, notice, extra = {}) {
    try {
      const data = await api(path, opts);
      setState({ cs: data, notice: notice || '', error: '', ...extra });
      loadCoursePhotos();
      csPlansLater();
      if (state.csView === 'archive') loadArchive();
      if (state.csView === 'month') loadRegister(state.csMonth);
      return true;
    } catch (error) {
      setState({ error: error.message });
      return false;
    }
  }

  let csRevealTimer = null;
  function wireCourseAdmin() {
    if (!state.csOpen) return;
    const $ = id => document.getElementById(id);

    // tabs: groups, monthly register, archive
    root.querySelectorAll('[data-cs-view]').forEach(el => el.addEventListener('click', () => {
      const view = el.dataset.csView;
      setState({ csView: view, csSel: view === 'groups' ? state.csSel : null });
      if (view === 'month') loadRegister(state.csMonth);
      if (view === 'archive') loadArchive();
    }));
    $('cs-month-pick')?.addEventListener('change', e => { setState({ csMonth: e.target.value }); loadRegister(e.target.value); });
    root.querySelector('[data-cs-showarch]')?.addEventListener('click', () => setState({ csShowArchived: !state.csShowArchived }));
    root.querySelectorAll('[data-cs-mstep]').forEach(el => el.addEventListener('click', () => {
      const months = state.csReg?.months || [];
      const next = months[months.indexOf(state.csMonth) + Number(el.dataset.csMstep)];
      if (next) { setState({ csMonth: next }); loadRegister(next); }
    }));
    root.querySelectorAll('[data-cs-goto]').forEach(el => {
      const go = () => csGoto(el.dataset.csGoto, Boolean(el.dataset.removed), state.csMonth);
      el.addEventListener('click', go);
      el.addEventListener('keydown', e => { if (e.key === 'Enter') go(); });
    });
    root.querySelectorAll('[data-cs-archsel]').forEach(el => el.addEventListener('click', () => {
      const id = el.dataset.csArchsel;
      setState(state.csArchSel === id ? { csArchSel: null } : { csArchSel: id, csPayMonth: null, csPayAmount: undefined, csPayDate: '', csPayNote: '' });
    }));
    root.querySelectorAll('[data-cs-restore]').forEach(el => el.addEventListener('click', async () => {
      if (!confirm(`Bring ${el.dataset.name} back to their group from this month? Their old months, payments and parent code stay as they were.`)) return;
      if (await csCall(`/admin/course-students/${el.dataset.csRestore}/restore`, { method: 'POST' }, `${el.dataset.name} is back in the group.`, { csArchSel: null })) loadArchive();
    }));

    // adding a child (the typed name is kept in state so a re-draw never loses it)
    $('cs-add-name')?.addEventListener('input', e => { state.csNew.name = e.target.value; });
    $('cs-add-level')?.addEventListener('change', e => { state.csNew.level = e.target.value; });
    $('cs-add-family')?.addEventListener('change', e => {
      state.csNew.family = e.target.value;
      const sib = state.cs?.students.find(s => s.id === e.target.value);
      if (sib) { state.csNew.level = state.csNew.level || sib.level; }
    });
    $('cs-add-photo')?.addEventListener('change', async e => {
      const file = e.target.files?.[0];
      if (!file) return;
      try { state.csNew.photo = await shrinkPhoto(file); render(); } catch (error) { setState({ error: error.message }); }
    });
    $('cs-add')?.addEventListener('submit', async e => {
      e.preventDefault();
      const n = state.csNew;
      if (!n.name.trim()) return setState({ error: 'Type the child’s name.' });
      const ok = await csCall('/admin/course-students', {
        method: 'POST', body: { name: n.name, level: n.level, photo: n.photo || undefined, sameFamilyAs: n.family || undefined }
      }, `${n.name.trim()} added — open them below to copy the parent code.`);
      if (ok) { state.csNew = { name: '', level: n.level, family: '', photo: '' }; state.csGroups = new Set([...state.csGroups, n.level]); render(); }
    });

    // the students as an Excel file (2026-11-19)
    root.querySelector('[data-cs-excel]')?.addEventListener('click', async () => {
      if (state.csExcelBusy) return;
      setState({ csExcelBusy: true, error: '', notice: '' });
      try {
        const res = await fetch(`${API}/admin/course-students/export.xlsx`, { headers: { Authorization: `Bearer ${state.token}` } });
        if (res.status === 401) { signOut(); throw new Error('Session expired — sign in again.'); }
        if (!res.ok) { let m = ''; try { m = (await res.json()).message; } catch {} throw new Error(m || `Download failed (${res.status})`); }
        const name = (res.headers.get('Content-Disposition') || '').match(/filename="([^"]+)"/)?.[1] || 'English-Hub-students.xlsx';
        const url = URL.createObjectURL(await res.blob());
        const a = Object.assign(document.createElement('a'), { href: url, download: name });
        document.body.appendChild(a); a.click(); a.remove();
        setTimeout(() => URL.revokeObjectURL(url), 10000);
        setState({ csExcelBusy: false, notice: `${name} downloaded.` });
      } catch (error) { setState({ csExcelBusy: false, error: error.message }); }
    });

    // the payment email, on demand
    // The teacher's own groups besides A1–C1 (2026-12-08).
    root.querySelector('[data-cs-newgroup]')?.addEventListener('click', async () => {
      const name = prompt('Name of the new group (e.g. SAT, IELTS, Kids 1):', '');
      if (name === null || !name.trim()) return;
      try {
        const data = await api('/admin/course-students/groups', { method: 'POST', body: { name } });
        setState({ cs: data, notice: `Group ${name.trim()} added. Choose it when you add or move a student, and give it books under “Units per level”.`, error: '' });
      } catch (error) { setState({ error: error.message }); }
    });
    root.querySelectorAll('[data-cs-mvgroup]').forEach(el => el.addEventListener('click', async () => {
      const g = el.dataset.csMvgroup;
      const name = prompt(`New name for the group ${g}:`, g);
      if (name === null || !name.trim() || name.trim() === g) return;
      try {
        const data = await api(`/admin/course-students/groups/${encodeURIComponent(g)}`, { method: 'PUT', body: { name } });
        state.csGroups.delete(g); state.csBooksDraft = null;
        setState({ cs: data, notice: `Group ${g} is now ${name.trim()} — its students, results and books moved with it.`, error: '' });
      } catch (error) { setState({ error: error.message }); }
    }));
    root.querySelectorAll('[data-cs-rmgroup]').forEach(el => el.addEventListener('click', async () => {
      const g = el.dataset.csRmgroup;
      if (!confirm(`Remove the group ${g}? It has no students.`)) return;
      try { setState({ cs: await api(`/admin/course-students/groups/${encodeURIComponent(g)}`, { method: 'DELETE' }), notice: `Group ${g} removed.` }); }
      catch (error) { setState({ error: error.message }); }
    }));
    root.querySelector('[data-cs-report]')?.addEventListener('click', async () => {
      setState({ loading: true, error: '', notice: '' });
      try {
        const r = await api('/admin/course-students/payments/report', { method: 'POST' });
        setState({ loading: false, notice: `Payment report emailed to ${r.to.join(', ')} — ${r.counts.paid} paid, ${r.counts.notPaid} not paid this month.` });
      } catch (error) { setState({ loading: false, error: error.message }); }
    });

    // vocabulary units
    root.querySelector('[data-cs-unitsopen]')?.addEventListener('click', () => setState({ csUnitsOpen: !state.csUnitsOpen, csBooksDraft: null }));
    // the books chosen in the form, per level, before Save
    const booksDraft = () => {
      if (!state.csBooksDraft) state.csBooksDraft = Object.fromEntries((state.cs?.levels || []).map(l => [l, (state.cs?.books?.[l] || []).map(b => b.key)]));
      return state.csBooksDraft;
    };
    root.querySelectorAll('[data-cs-bookadd]').forEach(el => el.addEventListener('change', () => {
      if (!el.value) return;
      const d = booksDraft();
      d[el.dataset.csBookadd] = [...d[el.dataset.csBookadd], el.value];
      render();
    }));
    root.querySelectorAll('[data-cs-bookprev]').forEach(el => el.addEventListener('click', () => {
      const [l, prev] = el.dataset.csBookprev.split(':');
      const d = booksDraft();
      d[l] = [...new Set([...(d[prev] || []), ...d[l]])];
      render();
    }));
    root.querySelectorAll('[data-cs-bookrm]').forEach(el => el.addEventListener('click', () => {
      const [l, key] = el.dataset.csBookrm.split(':');
      const d = booksDraft();
      d[l] = d[l].filter(k => k !== key);
      render();
    }));
    $('cs-units-set')?.addEventListener('submit', e => {
      e.preventDefault();
      const body = {};
      root.querySelectorAll('[data-cs-unitsn]').forEach(el => { body[el.dataset.csUnitsn] = Number(el.value); });
      body.books = booksDraft();
      csCall('/admin/course-students/settings/units', { method: 'PUT', body }, 'Books per level saved.', { csUnitsOpen: false, csBooksDraft: null });
    });
    $('cs-account-input')?.addEventListener('input', e => {
      state.csAccount = e.target.value;
      const btn = e.target.closest('form')?.querySelector('button[type=submit]');
      const st = state.cs?.students.find(x => x.id === state.csSel);
      if (btn) btn.disabled = e.target.value.trim().toLowerCase() === (st?.accountEmail || '');
    });
    root.querySelector('[data-cs-account]')?.addEventListener('submit', async e => {
      e.preventDefault();
      const id = e.currentTarget.dataset.csAccount;
      const email = String(state.csAccount ?? '').trim();
      const st = state.cs?.students.find(x => x.id === id);
      const ok = await csCall(`/admin/course-students/${id}`, { method: 'PATCH', body: { accountEmail: email } },
        email ? `${st?.name || 'Student'} linked to ${email}.` : `${st?.name || 'Student'} unlinked from the website account.`, { csAccount: undefined });
      // A sibling on an already used Gmail gets a "+" alias of it (2026-12-15): say so.
      if (ok && state.cs?.aliasNote) setState({ notice: state.cs.aliasNote });
    });
    root.querySelectorAll('[data-cs-spk]').forEach(el => el.addEventListener('click', () => {
      const key = el.dataset.csSpk;
      setState({ csSpk: state.csSpk === key ? null : key });
    }));
    root.querySelector('[data-cs-spk-refresh]')?.addEventListener('click', () => loadCourse({}));
    root.querySelectorAll('[data-cs-unit]').forEach(el => el.addEventListener('click', () => {
      const raw = el.dataset.csUnit;
      const unit = raw === 'general' ? 'general' : Number(raw);
      setState(state.csUnit === unit ? { csUnit: null } : { csUnit: unit, csUnitVal: '', csUnitDate: '', csGenVals: {}, csGenOverall: '', csGenDate: '' });
      if (unit !== 'general') document.getElementById('cs-unit-pct')?.focus();
    }));
    $('cs-unit-pct')?.addEventListener('input', e => { state.csUnitVal = e.target.value; });
    $('cs-unit-date')?.addEventListener('change', e => { state.csUnitDate = e.target.value; });
    $('cs-unit-form')?.addEventListener('submit', async e => {
      e.preventDefault();
      const unit = state.csUnit;
      const st = state.cs.students.find(x => x.id === state.csSel);
      await csCall(`/admin/course-students/${state.csSel}/vocab`, {
        method: 'POST', body: { book: csTrack(st)?.key || undefined, unit, percent: state.csUnitVal, date: state.csUnitDate || csToday() }
      }, `Unit ${unit} saved for ${st?.name || 'the student'}.`, { csUnitVal: '' });
    });
    root.querySelectorAll('[data-cs-unitdel]').forEach(el => el.addEventListener('click', () => {
      if (!confirm('Delete this unit result?')) return;
      csCall(`/admin/course-students/${state.csSel}/vocab/${el.dataset.csUnitdel}`, { method: 'DELETE' }, 'Result deleted.');
    }));
    root.querySelectorAll('[data-cs-gen]').forEach(el => el.addEventListener('input', () => { state.csGenVals[el.dataset.csGen] = el.value; }));
    $('cs-gen-overall')?.addEventListener('input', e => { state.csGenOverall = e.target.value; });
    $('cs-gen-date')?.addEventListener('change', e => { state.csGenDate = e.target.value; });
    root.querySelectorAll('[data-cs-book-tab]').forEach(el => el.addEventListener('click', () => setState({ csBook: el.dataset.csBookTab, csUnit: null })));
    $('cs-gen-form')?.addEventListener('submit', async e => {
      e.preventDefault();
      const units = Object.fromEntries(Object.entries(state.csGenVals).filter(([, v]) => String(v).trim() !== ''));
      if (!Object.keys(units).length && String(state.csGenOverall).trim() === '') return setState({ error: 'Type the overall result, or a result for each unit.' });
      const st = state.cs.students.find(x => x.id === state.csSel);
      const ok = await csCall(`/admin/course-students/${state.csSel}/vocab/general`, {
        method: 'POST', body: { book: csTrack(st)?.key || undefined, date: state.csGenDate || csToday(), units, percent: state.csGenOverall === '' ? undefined : state.csGenOverall }
      }, `General test saved for ${st?.name || 'the student'} — the units now show its results.`);
      if (ok) setState({ csGenVals: {}, csGenOverall: '' });
    });
    root.querySelectorAll('[data-cs-gendel]').forEach(el => el.addEventListener('click', () => {
      if (!confirm('Delete this general test? The units go back to their earlier results.')) return;
      csCall(`/admin/course-students/${state.csSel}/vocab-tests/${el.dataset.csGendel}`, { method: 'DELETE' }, 'General test deleted.');
    }));

    // parent codes: all at once, or one for 15 seconds
    root.querySelector('[data-cs-codes]')?.addEventListener('click', () => setState({ csShowCodes: !state.csShowCodes, csReveal: null }));
    root.querySelectorAll('[data-cs-reveal]').forEach(el => el.addEventListener('click', ev => {
      ev.stopPropagation();   // inside a student's row: don't open/close the student
      const sid = el.dataset.csReveal;
      if (state.csShowCodes) return setState({ csShowCodes: false, csReveal: null });
      if (state.csReveal === sid) return setState({ csReveal: null });
      setState({ csReveal: sid });
      clearTimeout(csRevealTimer);
      csRevealTimer = setTimeout(() => { if (state.csReveal === sid) setState({ csReveal: null }); }, 15000);
    }));
    root.querySelectorAll('[data-cs-reveal]').forEach(el => el.addEventListener('keydown', ev => ev.stopPropagation()));

    // opening and closing a group (level)
    root.querySelectorAll('[data-cs-group]').forEach(el => el.addEventListener('click', () => {
      const level = el.dataset.csGroup;
      const groups = new Set(state.csGroups);
      const patch = { csGroups: groups };
      if (groups.has(level)) {
        groups.delete(level);
        if (state.csRoll === level) patch.csRoll = null;
        if (state.cs?.students.find(s => s.id === state.csSel)?.level === level) patch.csSel = null;
      } else groups.add(level);
      setState(patch);
    }));

    // the teacher's note
    document.getElementById('cs-note-input')?.addEventListener('input', e => {
      state.csNote = e.target.value;
      const st = state.cs?.students.find(x => x.id === state.csSel);
      const btn = e.target.closest('form')?.querySelector('button[type="submit"]');
      if (btn) btn.disabled = e.target.value.trim() === (st?.teacherNote || '');
    });
    root.querySelectorAll('[data-cs-note]').forEach(form => form.addEventListener('submit', async event => {
      event.preventDefault();
      const id = form.dataset.csNote;
      const text = form.querySelector('#cs-note-input').value;
      await csCall(`/admin/course-students/${id}`, { method: 'PATCH', body: { teacherNote: text } }, 'Note saved.', { csNote: undefined });
    }));
    root.querySelectorAll('[data-cs-note-clear]').forEach(el => el.addEventListener('click', async () => {
      if (!window.confirm('Clear this note?')) return;
      await csCall(`/admin/course-students/${el.dataset.csNoteClear}`, { method: 'PATCH', body: { teacherNote: '' } }, 'Note cleared.', { csNote: undefined });
    }));

    // opening a student
    root.querySelectorAll('[data-cs-sel]').forEach(el => {
      const open = () => {
        const id = el.dataset.csSel;
        const st = state.cs?.students.find(x => x.id === id);
        setState(state.csSel === id ? { csSel: null, csMove: null } : { csSel: id, ...csFormFor(st, csHwDay || csToday()), csUnit: null, csSpk: null, csName: undefined, csAccount: undefined, csNote: undefined, csPayAmount: undefined, csPayDate: '', csPayNote: '', csPayMonth: null, csFee: undefined, csMove: null });
      };
      el.addEventListener('click', open);
      el.addEventListener('keydown', ev => { if (ev.key === 'Enter') open(); });
    });

    // today's homework
    const id = state.csSel;
    root.querySelectorAll('[data-cs-type]').forEach(el => el.addEventListener('click', () => {
      const k = el.dataset.csType;
      const types = new Set(state.csTypes);
      if (k === 'all') { if (types.size === CS_SKILLS.length) types.clear(); else CS_SKILLS.forEach(([s]) => types.add(s)); }
      else if (types.has(k)) types.delete(k); else types.add(k);
      setState({ csTypes: types });
      root.querySelector(`[data-cs-val="${k}"]`)?.focus();
    }));
    root.querySelectorAll('[data-cs-val]').forEach(el => el.addEventListener('input', () => { state.csVals[el.dataset.csVal] = el.value; }));
    const pickHwDay = value => {
      const day = value && value <= csToday() ? value : csToday();
      csHwDay = day === csToday() ? '' : day;
      const st = state.cs?.students.find(x => x.id === id);
      setState(csFormFor(st, day));
    };
    root.querySelectorAll('[data-cs-plan]').forEach(el => el.addEventListener('click', () => openPlanStudent(el.dataset.csPlan, el.dataset.level)));
    $('cs-hw-date')?.addEventListener('change', e => pickHwDay(e.target.value));
    root.querySelectorAll('[data-cs-hwday]').forEach(el => el.addEventListener('click', () => pickHwDay(csDaysAgo(Number(el.dataset.csHwday)))));
    $('cs-hw-title')?.addEventListener('input', e => { state.csTitle = e.target.value; });
    $('cs-hw')?.addEventListener('submit', async e => {
      e.preventDefault();
      const skills = {};
      for (const [k] of CS_SKILLS) skills[k] = state.csTypes.has(k) ? Number(state.csVals[k]) : null;
      const s = state.cs.students.find(x => x.id === id);
      const date = state.csDate || csToday();
      const ok = await csCall(`/admin/course-students/${id}/results`, {
        method: 'POST', body: { date, title: state.csTitle, level: s?.level, skills, replace: true }
      }, `Saved — ${s?.name || 'the student'} is marked as came that day, and their parents can see it now.`);
      if (ok) setState(csFormFor(state.cs.students.find(x => x.id === id), date));
    });

    // details
    // upgrade / downgrade: choose the group, then the month, then confirm
    const openMove = (id, level) => setState({ csMove: { id, level, month: csToday().slice(0, 7) } });
    root.querySelectorAll('[data-cs-move]').forEach(el => el.addEventListener('click', () => {
      const [id, level] = el.dataset.csMove.split(':');
      openMove(id, level);
    }));
    root.querySelectorAll('[data-cs-moveto]').forEach(el => el.addEventListener('change', () => { if (el.value) openMove(el.dataset.csMoveto, el.value); }));
    root.querySelectorAll('input[name="cs-move-month"]').forEach(el => el.addEventListener('change', () => setState({ csMove: { ...state.csMove, month: el.value } })));
    root.querySelectorAll('[data-cs-movecancel]').forEach(el => el.addEventListener('click', () => setState({ csMove: null })));
    root.querySelectorAll('[data-cs-moveok]').forEach(el => el.addEventListener('click', async () => {
      const mv = state.csMove;
      const st = state.cs.students.find(x => x.id === el.dataset.csMoveok);
      if (!mv || !st) return;
      const now = mv.month === csToday().slice(0, 7);
      const ok = await csCall(`/admin/course-students/${st.id}/move`, { method: 'POST', body: { level: mv.level, month: mv.month } },
        now ? `${st.name} moved to ${mv.level}.` : `${st.name} moves to ${mv.level} on 1 ${csMonthName(mv.month).split(' ')[0]}.`, { csMove: null });
      // a move from this month takes the student to their new group's table: keep their panel open there
      if (ok && now) { state.csGroups.add(mv.level); setState({ csSel: st.id }); }
    }));
    root.querySelectorAll('[data-cs-moveundo]').forEach(el => el.addEventListener('click', () => {
      const st = state.cs.students.find(x => x.id === el.dataset.csMoveundo);
      csCall(`/admin/course-students/${el.dataset.csMoveundo}/move`, { method: 'POST', body: { cancel: true } }, `${st?.name || 'The'} planned move cancelled.`);
    }));
    root.querySelectorAll('[data-cs-family]').forEach(el => el.addEventListener('change', () => {
      const sib = el.value ? state.cs.students.find(s => s.id === el.value) : null;
      const me = state.cs.students.find(s => s.id === el.dataset.csFamily);
      if (sib && me && sib.family === me.family) return render();   // already together
      const msg = sib ? `Join ${sib.name}'s family? They will share one parent code.` : 'Give this student a family of their own, with a new code?';
      if (!confirm(msg)) return render();
      csCall(`/admin/course-students/${el.dataset.csFamily}/family`, { method: 'POST', body: { sameFamilyAs: el.value || null } }, 'Family changed — send the parents the new code if it changed.');
    }));
    root.querySelectorAll('[data-cs-active]').forEach(el => el.addEventListener('click', () =>
      csCall(`/admin/course-students/${el.dataset.csActive}`, { method: 'PATCH', body: { active: !el.dataset.active } })));
    root.querySelectorAll('[data-cs-newcode]').forEach(el => el.addEventListener('click', () => {
      if (!confirm(`Give ${el.dataset.name}'s family a new parent code? Phones that remember the old code will be signed out.`)) return;
      csCall(`/admin/course-students/${el.dataset.csNewcode}/code`, { method: 'POST' }, 'New code made — send it to the parents.');
    }));
    root.querySelectorAll('[data-cs-delete]').forEach(el => el.addEventListener('click', () => {
      const reason = prompt(`Remove ${el.dataset.name} from the group?\n\nThey move to the Archive with every month of payments and attendance kept, and leave the group lists. You can bring them back later.\n\nWhy are they leaving? (optional — e.g. moved, finished the course)`, '');
      if (reason === null) return;
      csCall(`/admin/course-students/${el.dataset.csDelete}`, { method: 'DELETE', body: { reason } }, `${el.dataset.name} moved to the Archive.`, { csSel: null, csArch: null });
    }));
    root.querySelectorAll('[data-cs-copylogin]').forEach(el => el.addEventListener('click', async () => {
      const text = `Assalomu alaykum! Saytga kirish: ${location.origin}\nGmail: ${plainGmail(el.dataset.email)}\nKod (parol o‘rniga): ${el.dataset.csCopylogin}\nKodni hech kimga bermang.`;
      try { await navigator.clipboard.writeText(text); setState({ notice: 'Sign-in message copied — send it to the student.' }); }
      catch { prompt('Copy this message for the student:', text); }
    }));
    root.querySelectorAll('[data-cs-newlogin]').forEach(el => el.addEventListener('click', () => {
      if (!confirm(`Give ${el.dataset.name} a new sign-in code? The old code stops working at once (phones already signed in stay signed in).`)) return;
      csCall(`/admin/course-students/${el.dataset.csNewlogin}/login-code`, { method: 'POST' }, 'New sign-in code made — send it to the student.');
    }));
    root.querySelectorAll('[data-cs-copy]').forEach(el => el.addEventListener('click', async () => {
      const text = `Assalomu alaykum! Farzandingizning ingliz tilidagi natijalarini shu yerda kuzatishingiz mumkin: ${location.origin}/ota-ona\nKod: ${el.dataset.csCopy}`;
      try { await navigator.clipboard.writeText(text); setState({ notice: 'Message with the link and code copied — paste it to the parents (Telegram, SMS).' }); }
      catch { prompt('Copy this message for the parents:', text); }
    }));
    root.querySelectorAll('[data-cs-deltest]').forEach(el => el.addEventListener('click', () => {
      const [sid, rid] = el.dataset.csDeltest.split(':');
      if (!confirm('Delete this homework result?')) return;
      csCall(`/admin/course-students/${sid}/results/${rid}`, { method: 'DELETE' }, 'Homework deleted.', { csHistory: true });
    }));
    root.querySelectorAll('[data-cs-photo]').forEach(el => el.addEventListener('change', async () => {
      const file = el.files?.[0];
      if (!file) return;
      try {
        const photo = await shrinkPhoto(file);
        await csCall(`/admin/course-students/${el.dataset.csPhoto}/photo`, { method: 'POST', body: { photo } }, 'Photo saved.');
      } catch (error) { setState({ error: error.message }); }
    }));
    root.querySelector('.cs-history')?.addEventListener('toggle', e => { state.csHistory = e.target.open; });

    // attendance roll call
    root.querySelectorAll('[data-cs-roll]').forEach(el => el.addEventListener('click', () =>
      setState(state.csRoll === el.dataset.csRoll ? { csRoll: null } : { csRoll: el.dataset.csRoll, csRollDate: csToday(), csRollMarks: {} })));
    $('cs-roll-date')?.addEventListener('change', e => setState({ csRollDate: e.target.value, csRollMarks: {} }));
    root.querySelectorAll('[data-cs-mark]').forEach(el => el.addEventListener('click', () => {
      const [sid, mark] = el.dataset.csMark.split(':');
      setState({ csRollMarks: { ...state.csRollMarks, [sid]: mark } });
    }));
    root.querySelectorAll('[data-cs-rollsave]').forEach(el => el.addEventListener('click', () => {
      const level = el.dataset.csRollsave;
      const date = state.csRollDate || csToday();
      const list = state.cs.students.filter(s => s.level === level && s.active);
      const marks = Object.fromEntries(list.map(s => [s.id, state.csRollMarks[s.id] || s.marks?.[date] || 'present']));
      const missed = list.filter(s => marks[s.id] === 'absent').length;
      csCall('/admin/course-students/attendance', { method: 'POST', body: { date, level, marks } },
        `Attendance saved for ${level}: ${list.length - missed} came, ${missed} missed. Parents can see it now.`, { csRoll: null, csRollMarks: {} });
    }));
    root.querySelectorAll('[data-cs-rollclear]').forEach(el => el.addEventListener('click', () => {
      const date = state.csRollDate || csToday();
      if (!confirm(`Remove the attendance of ${el.dataset.csRollclear} on ${date}?`)) return;
      csCall(`/admin/course-students/attendance?date=${encodeURIComponent(date)}&level=${encodeURIComponent(el.dataset.csRollclear)}`, { method: 'DELETE' }, 'That day’s attendance was removed.', { csRollMarks: {} });
    }));

    // payments and the monthly fee
    $('cs-pay-amount')?.addEventListener('input', e => { state.csPayAmount = e.target.value; });
    $('cs-pay-date')?.addEventListener('change', e => { state.csPayDate = e.target.value; });
    $('cs-pay-note')?.addEventListener('input', e => { state.csPayNote = e.target.value; });
    root.querySelectorAll('[data-cs-pm]').forEach(el => el.addEventListener('click', () => {
      const ym = el.dataset.csPm;
      setState(state.csPayMonth === ym ? { csPayMonth: null } : { csPayMonth: ym, csPayAmount: undefined, csPayDate: '', csPayNote: '' });
    }));
    root.querySelectorAll('[data-cs-py]').forEach(el => el.addEventListener('click', () => {
      const year = (state.csPayYear ?? state.cs?.schoolYear ?? Number(csToday().slice(0, 4))) + Number(el.dataset.csPy);
      setState({ csPayYear: year, csPayMonth: null });
    }));
    root.querySelectorAll('[data-cs-void]').forEach(el => el.addEventListener('click', () => {
      const [sid, pid] = el.dataset.csVoid.split(':');
      const reason = prompt('Why is this payment a mistake? (It stays in the record, crossed out, and is no longer counted.)');
      if (!reason || !reason.trim()) return;
      csCall(`/admin/course-students/${sid}/payments/${pid}/void`, { method: 'POST', body: { reason: reason.trim() } }, 'Marked as a mistake — kept in the record, not counted.');
    }));
    // free students (2026-12-28): mark as free from a month, or make paying again
    root.querySelectorAll('[data-cs-free]').forEach(el => el.addEventListener('click', () => {
      const from = $('cs-free-from')?.value || state.cs.month;
      csCall(`/admin/course-students/${el.dataset.csFree}/free`, { method: 'POST', body: { free: true, from } },
        `Marked as free from ${csMonthName(from)} — left out of the payment counts.`);
    }));
    root.querySelectorAll('[data-cs-paying]').forEach(el => el.addEventListener('click', () => {
      const from = $('cs-paying-from')?.value || state.cs.month;
      csCall(`/admin/course-students/${el.dataset.csPaying}/free`, { method: 'POST', body: { free: false, from } },
        `Pays again from ${csMonthName(from)}. The free months before stay free.`);
    }));
    $('cs-fee')?.addEventListener('input', e => { state.csFee = e.target.value; });
    root.querySelectorAll('[data-cs-pay]').forEach(form => form.addEventListener('submit', e => {
      e.preventDefault();
      const amount = Number(form.querySelector('#cs-pay-amount').value);
      if (!amount) return;
      const month = form.dataset.month || state.cs.month;
      csCall(`/admin/course-students/${form.dataset.csPay}/payments`, {
        method: 'POST', body: { month, amount, paidAt: state.csPayDate || csToday(), note: state.csPayNote || '' }
      }, `Payment of ${csMoney(amount)} for ${csMonthName(month)} saved — parents see it now.`, { csPayAmount: undefined, csPayDate: '', csPayNote: '' });
    }));
    root.querySelectorAll('[data-cs-fee]').forEach(form => form.addEventListener('submit', e => {
      e.preventDefault();
      const v = form.querySelector('#cs-fee').value;
      csCall(`/admin/course-students/${form.dataset.csFee}`, { method: 'PATCH', body: { monthlyFee: v === '' ? null : Number(v) } }, 'Monthly fee saved.', { csFee: undefined });
    }));

    // renaming: the typed name is kept in state, the Save button lights up when it differs
    const nameInput = $('cs-name-input');
    nameInput?.addEventListener('input', () => {
      state.csName = nameInput.value;
      const btn = nameInput.form.querySelector('button');
      const s = state.cs.students.find(x => x.id === state.csSel);
      btn.disabled = !nameInput.value.trim() || nameInput.value.trim() === s?.name;
    });
    root.querySelectorAll('[data-cs-rename]').forEach(form => form.addEventListener('submit', e => {
      e.preventDefault();
      const name = (state.csName ?? '').trim();
      if (!name) return;
      csCall(`/admin/course-students/${form.dataset.csRename}`, { method: 'PATCH', body: { name } }, `Name changed to ${name}.`, { csName: undefined });
    }));
    root.querySelectorAll('[data-cs-unphoto]').forEach(el => el.addEventListener('click', () => {
      if (!confirm('Remove this photo? Parents will see the initials instead.')) return;
      csCall(`/admin/course-students/${el.dataset.csUnphoto}/photo`, { method: 'DELETE' }, 'Photo removed.');
    }));
  }

  // ----------------------------------------------------------- website use

  /**
   * How many people used the website: today, right now, by hour and over the
   * last 30 days. Asks the server again every 2 minutes. Only this card is
   * redrawn, so a form being filled in elsewhere on the page is not touched.
   */
  const USAGE_EVERY_MS = 2 * 60 * 1000;
  let usageTimer = null;

  const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  const shortDay = day => `${Number(day.slice(8, 10))} ${MONTHS[Number(day.slice(5, 7)) - 1]}`;
  const niceMax = max => {
    if (max <= 4) return 4;
    const step = Math.pow(10, Math.floor(Math.log10(max)));
    for (const m of [1, 2, 2.5, 5, 10]) if (m * step >= max) return m * step;
    return 10 * step;
  };

  /** A bar chart in SVG: one series, a faint grid, the highlighted bar labelled. */
  function barChart({ values, labelAt, tip, highlight, hatched = () => false, width = 640, height = 170 }) {
    const W = width, H = height, L = 34, R = 8, T = 18, B = 24;
    const pw = W - L - R, ph = H - T - B;
    const max = niceMax(Math.max(1, ...values));
    const slot = pw / values.length;
    const bw = Math.max(3, slot - 3);
    const y = v => T + ph - (v / max) * ph;
    const grid = [0, max / 2, max].map(v => `
      <line x1="${L}" x2="${W - R}" y1="${y(v)}" y2="${y(v)}" class="u-grid" />
      <text x="${L - 6}" y="${y(v) + 4}" text-anchor="end" class="u-axis">${Number.isInteger(v) ? v : v.toFixed(1)}</text>`).join('');
    const bars = values.map((v, i) => {
      const x = L + i * slot + (slot - bw) / 2;
      const h = Math.max(v > 0 ? 3 : 0, (v / max) * ph);
      const cls = i === highlight ? 'u-bar is-now' : hatched(i) ? 'u-bar is-est' : 'u-bar';
      const label = labelAt(i);
      return `<g class="u-col"><title>${esc(tip(i))}</title>
        <rect x="${L + i * slot}" y="${T}" width="${slot}" height="${ph + B}" fill="transparent" />
        ${h ? `<path class="${cls}" d="M${x},${T + ph} v${-(h - Math.min(4, h / 2))} q0,${-Math.min(4, h / 2)} ${Math.min(4, bw / 2)},${-Math.min(4, h / 2)} h${bw - 2 * Math.min(4, bw / 2)} q${Math.min(4, bw / 2)},0 ${Math.min(4, bw / 2)},${Math.min(4, h / 2)} v${h - Math.min(4, h / 2)} z" />` : ''}
        ${i === highlight ? `<text x="${x + bw / 2}" y="${y(v) - 5}" text-anchor="middle" class="u-val">${v}</text>` : ''}
        ${label ? `<text x="${x + bw / 2}" y="${H - 6}" text-anchor="middle" class="u-axis">${esc(label)}</text>` : ''}
      </g>`;
    }).join('');
    return `<svg class="u-chart" viewBox="0 0 ${W} ${H}" role="img" preserveAspectRatio="xMidYMid meet">${grid}${bars}</svg>`;
  }

  function usageCard() {
    const u = state.usage;
    if (!u) {
      return `<div class="card usage-card" id="usage-card">
        <div class="usage-head"><h2 style="font-size:18px">Website use</h2></div>
        <p class="muted">${state.usageError ? esc(state.usageError) : '<span class="spinner"></span>'}</p>
      </div>`;
    }

    const updated = new Date(u.updatedAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    // Compare with yesterday up to the same time, not with all of yesterday:
    // otherwise every morning looks like a drop.
    const diff = u.yesterdaySoFar == null ? null : u.activeToday - u.yesterdaySoFar;
    const vsYesterday = u.activeYesterday == null ? 'Counting started today'
      : u.yesterdaySoFar == null ? `Yesterday ${u.activeYesterday}${u.yesterdayEstimated ? ' (estimate)' : ''}`
      : `${u.yesterdaySoFar} by this time yesterday (${u.activeYesterday} all day)`;

    // Every tile opens the list of people behind its number (2026-10-24).
    const tile = (label, value, note = '', cls = '', kind = '') => `
      <button type="button" class="u-tile ${cls} ${kind && state.uList?.kind === kind && !state.uList?.day ? 'is-open' : ''}" ${kind ? `data-u-list="${kind}"` : 'disabled'} aria-expanded="${kind && state.uList?.kind === kind}">
        <div class="u-label">${label}</div>
        <div class="u-value">${value}</div>
        ${note ? `<div class="u-note">${note}</div>` : ''}
        ${kind ? '<span class="u-more">See who ›</span>' : ''}
      </button>`;

    const days = u.days || [];
    const todayIndex = days.length - 1;
    const hasEstimates = days.some(d => d.estimated);
    const monthChart = barChart({
      values: days.map(d => d.users),
      highlight: todayIndex,
      hatched: i => days[i].estimated,
      labelAt: i => (i === todayIndex ? 'Today' : (todayIndex - i) % 7 === 0 && todayIndex - i >= 7 ? shortDay(days[i].day) : ''),
      tip: i => {
        const d = days[i];
        return `${shortDay(d.day)}: ${d.users} student${d.users === 1 ? '' : 's'}${d.estimated ? '' : ' — click to see who'}`
          + (d.estimated ? ' (estimate from mocks, writing and chat)' : d.guests ? `, ${d.guests} visitor${d.guests === 1 ? '' : 's'} not signed in` : '');
      }
    });

    const hourChart = barChart({
      values: u.hours,
      width: 420,
      height: 190,
      highlight: u.currentHour,
      labelAt: h => (h % 3 === 0 ? String(h).padStart(2, '0') : ''),
      tip: h => `${String(h).padStart(2, '0')}:00–${String(h).padStart(2, '0')}:59: ${u.hours[h]} student${u.hours[h] === 1 ? '' : 's'}`
    });

    return `<div class="card usage-card" id="usage-card">
      <div class="usage-head">
        <h2 style="font-size:18px">Website use today</h2>
        <div class="row" style="gap:10px">
          <span class="muted u-updated">Updated ${esc(updated)} · refreshes every 2 min</span>
          <button class="btn btn-ghost btn-sm" data-usage-refresh>Refresh</button>
        </div>
      </div>

      <div class="u-tiles">
        ${tile('<span class="u-live"></span>Online now', u.onlineNow, 'active in the last 5 min', '', 'online')}
        ${tile('Students today', u.activeToday,
          `${esc(vsYesterday)}${diff ? ` <span class="${diff > 0 ? 'u-up' : 'u-down'}">${diff > 0 ? '▲' : '▼'} ${Math.abs(diff)}</span>` : ''}`, 'is-main', 'students')}
        ${tile('Visitors not signed in', u.guestsToday, 'opened the site, no account', '', 'guests')}
        ${tile('New sign-ups', u.newSignups, '', '', 'signups')}
        ${tile('Speaking mocks', u.speakingToday, 'started today', '', 'speaking')}
        ${tile('Writing', u.writingToday, 'checks and mocks', '', 'writing')}
        ${tile('AI Ustoz', u.aiSessionsToday, `${u.aiPeopleToday} student${u.aiPeopleToday === 1 ? '' : 's'}`, '', 'ai')}
        ${u.weekAverage != null ? tile('7-day average', u.weekAverage, 'students a day', '', 'week') : ''}
      </div>
      ${usageListPanel(u)}

      <div class="u-charts">
        <figure class="u-fig">
          <figcaption>Students per day, last 30 days</figcaption>
          ${monthChart}
          ${hasEstimates ? `<div class="u-key"><span class="u-swatch is-est"></span>Before ${esc(shortDay(u.trackedFrom))}: estimate — students who did a mock, writing or chat (people who only looked around were not counted then)</div>` : ''}
        </figure>
        <figure class="u-fig">
          <figcaption>Today by hour (Tashkent time)</figcaption>
          ${hourChart}
        </figure>
      </div>
    </div>`;
  }

  /** The list under the tiles: who is behind the number that was clicked. */
  function usageListPanel(u) {
    const l = state.uList;
    if (!l) return '';
    const close = '<button type="button" class="btn btn-ghost btn-sm" data-u-close>Close</button>';
    if (l.kind === 'week') {
      const week = (u.days || []).slice(-8, -1);
      return `<div class="u-list">
        <div class="u-list-head"><strong>Last 7 days</strong>${close}</div>
        <div class="u-week">${week.map(d => `<button type="button" class="u-week-day" data-u-day="${esc(d.day)}" ${d.estimated ? 'disabled' : ''}>
          <span>${esc(new Date(`${d.day}T12:00:00`).toLocaleDateString(undefined, { weekday: 'short', day: 'numeric', month: 'short' }))}</span>
          <b>${d.users}</b><small>${d.estimated ? 'estimate' : 'students ›'}</small></button>`).join('')}</div>
      </div>`;
    }
    const d = l.data;
    const rows = d?.rows || [];
    return `<div class="u-list">
      <div class="u-list-head"><strong>${esc(d?.title || 'Loading…')}${d ? ` <span class="muted">· ${rows.length}</span>` : ''}</strong>${close}</div>
      ${l.busy ? '<span class="spinner"></span>' : l.error ? `<p class="u-err">${esc(l.error)}</p>`
        : rows.length ? `${d.note ? `<p class="muted" style="font-size:13px;margin:0 0 8px">${esc(d.note)}</p>` : ''}<ol class="u-people">${rows.map(r => `<li>
            <span class="u-who"><strong>${esc(r.name)}</strong>${r.email && r.email !== r.name ? `<span class="u-mail">${esc(r.email)}</span>` : ''}${r.role && r.role !== 'student' ? `<span class="tag">${esc(r.role)}</span>` : ''}</span>
            <span class="u-detail">${r.doing !== undefined ? `<span class="u-doing">${r.doing ? `${esc(r.doing)}${r.since ? ` <small>since ${esc(r.since)}</small>` : ''}` : '<span class="muted">—</span>'}</span>` : ''}${esc(r.detail || '')}</span>
            <span class="u-acts">${r.link ? `<a class="btn btn-ghost btn-sm" href="${esc(r.link)}" target="_blank" rel="noopener">Open</a>` : ''}${r.email && r.role === 'student' ? `<button type="button" class="btn btn-ghost btn-sm" data-u-msg="${esc(r.id)}" data-name="${esc(r.name)}" data-email="${esc(r.email)}">✉</button>` : ''}</span>
          </li>`).join('')}</ol>`
        : '<p class="muted">Nobody yet.</p>'}
    </div>`;
  }

  // The Online now list refreshes itself every 10 s while it is open ("Doing now").
  let onlineTimer = null;
  function watchOnline() {
    clearInterval(onlineTimer);
    onlineTimer = setInterval(async () => {
      if (state.uList?.kind !== 'online' || !document.getElementById('usage-card')) { clearInterval(onlineTimer); onlineTimer = null; return; }
      if (document.hidden) return;
      try { const data = await api('/admin/usage/list?kind=online'); if (state.uList?.kind === 'online') { state.uList = { kind: 'online', day: null, data }; if (state.usage) state.usage.onlineNow = data.rows.length; refreshUsageCard(); } } catch { /* next time */ }
    }, 10_000);
  }

  async function openUsageList(kind, day = null) {
    if (state.uList?.kind === kind && (state.uList?.day || null) === day) { state.uList = null; return refreshUsageCard(); }
    if (kind === 'online') watchOnline();
    if (kind === 'week') { state.uList = { kind }; return refreshUsageCard(); }
    state.uList = { kind, day, busy: true };
    refreshUsageCard();
    try {
      const data = await api(`/admin/usage/list?${new URLSearchParams(day ? { kind, day } : { kind })}`);
      if (state.uList?.kind === kind) state.uList = { kind, day, data };
    } catch (error) { if (state.uList?.kind === kind) state.uList = { kind, day, error: error.message }; }
    refreshUsageCard();
  }

  function refreshUsageCard() {
    const card = document.getElementById('usage-card');
    if (!card) return;
    card.outerHTML = usageCard();
    wireUsage();
  }

  async function refreshUsage() {
    if (!state.token || state.screen === 'login') return;
    try {
      state.usage = await api('/admin/usage');
      state.usageError = '';
    } catch (error) {
      state.usageError = `Could not load the numbers: ${error.message}`;
    }
    if (!state.folder && state.screen !== 'login') render(); else refreshUsageCard();
  }

  function wireUsage() {
    document.querySelector('[data-usage-refresh]')?.addEventListener('click', e => {
      e.currentTarget.disabled = true;
      refreshUsage();
    });
    const card = document.getElementById('usage-card');
    card?.querySelectorAll('[data-u-list]').forEach(el => el.addEventListener('click', () => openUsageList(el.dataset.uList)));
    card?.querySelectorAll('[data-u-day]').forEach(el => el.addEventListener('click', () => openUsageList('students', el.dataset.uDay)));
    card?.querySelector('[data-u-close]')?.addEventListener('click', () => { state.uList = null; refreshUsageCard(); });
    card?.querySelectorAll('[data-u-msg]').forEach(el => el.addEventListener('click', () => {
      state.msgDraft.to = 'pick';
      if (!state.msgDraft.picked.some(p => p.id === el.dataset.uMsg)) state.msgDraft.picked.push({ id: el.dataset.uMsg, name: el.dataset.name, email: el.dataset.email });
      loadMessages({ open: true }).then(() => document.getElementById('msg-card')?.scrollIntoView({ behavior: 'smooth', block: 'start' }));
    }));
    // the 30-day chart: a day's bar opens that day's students
    const days = state.usage?.days || [];
    card?.querySelectorAll('.u-fig:first-child .u-col').forEach((g, i) => {
      const d = days[i];
      if (!d || d.estimated) return;
      g.style.cursor = 'pointer';
      g.addEventListener('click', () => openUsageList('students', d.day === state.usage.today ? null : d.day));
    });
    if (!usageTimer) {
      usageTimer = setInterval(() => { if (!document.hidden) refreshUsage(); }, USAGE_EVERY_MS);
      // Coming back to the tab after a while: catch up straight away.
      document.addEventListener('visibilitychange', () => {
        if (document.hidden || !state.usage) return;
        if (Date.now() - new Date(state.usage.updatedAt).getTime() > USAGE_EVERY_MS) refreshUsage();
      });
    }
  }

  // ------------------------------------------------------ speaking rooms

  /**
   * Speaking rooms, from the teacher's side: who is talking right now, the
   * sessions of the last week (reported ones first when filtered), the
   * recordings behind them, and the two actions a teacher needs — remove a
   * student from a call now, and delete a session.
   *
   * Recordings are fetched with the token and played from a blob: they sit
   * behind authentication and a plain <audio src> cannot send it.
   */
  function voiceCard() {
    if (!state.voiceOpen) {
      return `<div class="card" style="margin-top:28px">
        <h2 style="font-size:18px">Speaking rooms</h2>
        <p class="muted" style="margin-top:6px">
          Who is talking right now, reports from students, and call recordings
          (kept ${esc(state.voice?.retentionDays || 7)} days, then deleted automatically).
        </p>
        <button class="btn btn-ghost btn-sm" style="margin-top:12px" data-action="voice-open">Open speaking rooms</button>
      </div>`;
    }

    const live = state.voice || {};
    const sessions = state.voiceSessions || [];
    const reportedCount = sessions.filter(s => s.reported).length;

    const liveRooms = (live.rooms || []).map(r => `
      <div style="padding:10px 0;border-bottom:1px solid var(--line)">
        <strong>${esc(r.name)}</strong> <span class="muted" style="font-size:13px">${esc(r.topic?.text || '')}</span>
        <div class="row" style="gap:8px;flex-wrap:wrap;margin-top:6px">
          ${r.members.map(m => `<span class="tag">${esc(m.name)}
            <button class="btn btn-ghost btn-sm" style="padding:0 6px;margin-left:4px" data-voice-kick="${esc(m.id)}" title="Remove from the call now">✕</button></span>`).join('')}
        </div>
      </div>`).join('');

    const sessionRows = sessions.map(s => `
      <div style="padding:12px 0;border-bottom:1px solid var(--line)">
        <div class="row" style="justify-content:space-between;gap:10px;flex-wrap:wrap">
          <div>
            <strong>${esc(s.kind === 'pair' ? 'Partner' : s.roomName)}</strong>
            ${s.reported ? '<span class="tag tag-draft">reported</span>' : ''}
            <span class="muted" style="font-size:13px"> · ${new Date(s.startedAt).toLocaleString()}</span>
            <div class="muted" style="font-size:13px">${esc(s.participants.map(p => p.name).join(', ') || '—')}</div>
          </div>
          <div class="row" style="gap:6px">
            <button class="btn btn-ghost btn-sm" data-voice-toggle="${esc(s.id)}">${state.voiceShown === s.id ? 'Hide' : 'Details'}</button>
            <button class="btn btn-ghost btn-sm" data-voice-delete="${esc(s.id)}">Delete</button>
          </div>
        </div>
        ${state.voiceShown === s.id ? `<div style="margin-top:10px">
          ${s.topic ? `<p class="muted" style="font-size:13px">Topic: ${esc(s.topic)}</p>` : ''}
          ${s.reports.map(r => `<div class="alert alert-error" style="margin-top:8px">
              <strong>${esc(r.byName || 'A student')}</strong> reported <strong>${esc(r.againstName || 'someone')}</strong>:
              ${esc(r.reason)} <span class="muted">(${new Date(r.at).toLocaleString()})</span></div>`).join('')}
          ${s.recordings.length
            ? s.recordings.map(rec => `<div style="margin-top:8px">
                <div class="muted" style="font-size:13px">${esc(rec.name || 'Student')} — ${new Date(rec.at).toLocaleTimeString()}</div>
                <audio controls preload="none" data-voice-audio="${esc(rec.audioKey)}" style="width:100%"></audio>
              </div>`).join('')
            : '<p class="muted" style="margin-top:8px">No recordings for this session.</p>'}
        </div>` : ''}
      </div>`).join('');

    return `<div class="card" style="margin-top:28px">
      <div class="row" style="justify-content:space-between">
        <h2 style="font-size:18px">Speaking rooms</h2>
        <div class="row" style="gap:8px">
          <button class="btn btn-ghost btn-sm" data-action="voice-reload">Refresh</button>
          <button class="btn btn-ghost btn-sm" data-action="voice-close">Close</button>
        </div>
      </div>

      <p class="muted" style="margin-top:6px">
        ${live.online || 0} online · ${(live.waiting || []).length} waiting for a partner.
        ${live.relay ? '' : `<br><strong>No relay configured.</strong> Calls on mobile data may fail to connect.
          Add <code>TURN_URLS</code>, <code>TURN_USERNAME</code> and <code>TURN_CREDENTIAL</code> in Railway when you have a relay service.`}
      </p>

      <h3 style="font-size:15px;margin-top:16px">Talking now</h3>
      ${liveRooms || '<p class="muted" style="margin-top:6px">Nobody is in a room right now.</p>'}

      <div class="row" style="justify-content:space-between;margin-top:18px;gap:10px;flex-wrap:wrap">
        <h3 style="font-size:15px">Sessions (last ${esc(live.retentionDays || 7)} days)</h3>
        <div class="row" style="gap:6px">
          <button class="btn btn-sm ${state.voiceReported ? 'btn-ghost' : ''}" data-voice-filter="">All</button>
          <button class="btn btn-sm ${state.voiceReported ? '' : 'btn-ghost'}" data-voice-filter="1">Reported${reportedCount ? ` (${reportedCount})` : ''}</button>
        </div>
      </div>
      ${sessionRows || '<p class="muted" style="margin-top:6px">No sessions yet.</p>'}
    </div>`;
  }

  async function loadVoice({ open, reported } = {}) {
    const nextReported = reported === undefined ? state.voiceReported : reported;
    setState({ voiceOpen: open || state.voiceOpen, voiceReported: nextReported, loading: true, error: '' });
    try {
      const [live, sessions] = await Promise.all([
        api('/voice/admin/live'),
        api(`/voice/admin/sessions${nextReported ? '?reported=1' : ''}`)
      ]);
      setState({ voice: live, voiceSessions: sessions, loading: false });
    } catch (error) {
      setState({ loading: false, error: error.message });
    }
  }

  // ------------------------------------------------------------ sponsors

  /**
   * Sponsor banners sold to local businesses. Each shows on the screens
   * ticked, one banner per screen at a time (turns taken at random when
   * several are live), after the main content — never in a test, a call or
   * a result. Views and clicks are what to show the sponsor.
   */
  const PLACE_NAMES = { home: 'Home', tests: 'Tests', club: 'Club', rank: 'Ranking' };

  function sponsorsCard() {
    if (!state.sponsorsOpen) {
      return `<div class="card" style="margin-top:28px">
        <h2 style="font-size:18px">Sponsor banners</h2>
        <p class="muted" style="margin-top:6px">
          Banners you sell to local businesses: shown on Home, Tests, Club and Ranking, with view and click counts.
        </p>
        <button class="btn btn-ghost btn-sm" style="margin-top:12px" data-action="sponsors-open">Open sponsor banners</button>
      </div>`;
    }
    const list = state.sponsors?.sponsors || [];
    const places = state.sponsors?.places || Object.keys(PLACE_NAMES);
    const rows = list.map(sp => {
      const ctr = sp.views ? ((sp.clicks / sp.views) * 100).toFixed(1) : '0.0';
      const ended = sp.endsAt && new Date(sp.endsAt) < new Date();
      return `<div style="padding:14px 0;border-bottom:1px solid var(--line);display:flex;gap:14px;flex-wrap:wrap;align-items:flex-start">
        ${sp.image ? `<img src="${esc(sp.image)}" alt="" style="width:240px;max-width:100%;aspect-ratio:16/5;object-fit:cover;border-radius:10px;border:1px solid var(--line)">` : ''}
        <div style="flex:1;min-width:220px;display:flex;flex-direction:column;gap:6px">
          <div><strong>${esc(sp.name)}</strong>
            ${sp.active && !ended ? '<span class="tag tag-live">live</span>' : `<span class="tag">${ended ? 'ended' : 'paused'}</span>`}</div>
          <a href="${esc(sp.link)}" target="_blank" rel="noopener noreferrer" style="font-size:13px;overflow-wrap:anywhere">${esc(sp.link)}</a>
          <div style="font-size:14px"><strong>${sp.views}</strong> views · <strong>${sp.clicks}</strong> clicks · ${ctr}% clicked
            ${sp.endsAt ? ` · <span class="muted">until ${esc(new Date(sp.endsAt).toLocaleDateString())}</span>` : ''}</div>
          <div class="row" style="gap:10px;flex-wrap:wrap;font-size:14px">
            ${places.map(pl => `<label style="display:inline-flex;gap:4px;align-items:center">
              <input type="checkbox" data-sp-place="${esc(sp.id)}" value="${esc(pl)}" ${sp.places.includes(pl) ? 'checked' : ''}> ${esc(PLACE_NAMES[pl] || pl)}</label>`).join('')}
          </div>
          <div class="row" style="gap:6px;flex-wrap:wrap">
            <button class="btn btn-ghost btn-sm" data-sp-toggle="${esc(sp.id)}" data-active="${sp.active ? '1' : ''}">${sp.active ? 'Pause' : 'Show again'}</button>
            <label class="btn btn-ghost btn-sm" style="cursor:pointer">Replace picture
              <input type="file" accept="image/gif,image/png,image/jpeg,image/webp" data-sp-image="${esc(sp.id)}" style="display:none"></label>
            <button class="btn btn-ghost btn-sm" data-sp-delete="${esc(sp.id)}" data-name="${esc(sp.name)}">Delete</button>
          </div>
        </div>
      </div>`;
    }).join('');

    return `<div class="card" style="margin-top:28px">
      <div class="row" style="justify-content:space-between">
        <h2 style="font-size:18px">Sponsor banners</h2>
        <button class="btn btn-ghost btn-sm" data-action="sponsors-close">Close</button>
      </div>
      <p class="muted" style="margin-top:6px">
        Picture <strong>1280 × 400 px</strong> (or 640 × 200), GIF, PNG, JPG or WEBP, up to 1 MB. Everyone sees banners, Premium students too.
        Several live banners on one screen take turns.
      </p>
      <form id="sponsor-form" style="display:grid;gap:10px;margin-top:14px;padding:14px;border:1px dashed var(--line);border-radius:12px">
        <strong>Add a banner</strong>
        <input name="name" placeholder="Sponsor name (e.g. the learning centre)" maxlength="80" required>
        <input name="link" placeholder="https://their-site.uz or t.me/their_channel" maxlength="500" required>
        <input name="image" type="file" accept="image/gif,image/png,image/jpeg,image/webp" required>
        <div class="row" style="gap:12px;flex-wrap:wrap;font-size:14px">
          ${places.map(pl => `<label style="display:inline-flex;gap:4px;align-items:center"><input type="checkbox" name="places" value="${esc(pl)}" checked> ${esc(PLACE_NAMES[pl] || pl)}</label>`).join('')}
        </div>
        <label style="font-size:14px">Show until (optional) <input type="date" name="endsAt"></label>
        <button class="btn btn-sm" type="submit" style="justify-self:start">Add banner</button>
      </form>
      ${rows || '<p class="muted" style="margin-top:12px">No banners yet.</p>'}
    </div>`;
  }

  async function loadSponsors({ open } = {}) {
    setState({ sponsorsOpen: open || state.sponsorsOpen, loading: true, error: '' });
    try {
      setState({ sponsors: await api('/admin/sponsors'), loading: false });
    } catch (error) {
      setState({ loading: false, error: error.message });
    }
  }

  function wireSponsorsAdmin() {
    const form = document.getElementById('sponsor-form');
    form?.addEventListener('submit', async event => {
      event.preventDefault();
      try {
        await api('/admin/sponsors', { method: 'POST', form: new FormData(form) });
        state.notice = 'Banner added — it shows straight away.';
        loadSponsors({});
      } catch (error) { setState({ error: error.message }); }
    });
    const update = async (id, body) => {
      try { await api(`/admin/sponsors/${id}`, { method: 'PUT', body }); loadSponsors({}); }
      catch (error) { setState({ error: error.message }); }
    };
    root.querySelectorAll('[data-sp-toggle]').forEach(el =>
      el.addEventListener('click', () => update(el.dataset.spToggle, { active: !el.dataset.active })));
    root.querySelectorAll('[data-sp-place]').forEach(el =>
      el.addEventListener('change', () => {
        const id = el.dataset.spPlace;
        const places = [...root.querySelectorAll(`[data-sp-place="${id}"]`)].filter(c => c.checked).map(c => c.value);
        update(id, { places });
      }));
    root.querySelectorAll('[data-sp-image]').forEach(el =>
      el.addEventListener('change', async () => {
        const file = el.files?.[0];
        if (!file) return;
        const data = new FormData();
        data.append('image', file);
        try { await api(`/admin/sponsors/${el.dataset.spImage}/image`, { method: 'POST', form: data }); loadSponsors({}); }
        catch (error) { setState({ error: error.message }); }
      }));
    root.querySelectorAll('[data-sp-delete]').forEach(el =>
      el.addEventListener('click', async () => {
        if (!window.confirm(`Delete the banner "${el.dataset.name}"? Its view and click counts go with it.`)) return;
        try { await api(`/admin/sponsors/${el.dataset.spDelete}`, { method: 'DELETE' }); loadSponsors({}); }
        catch (error) { setState({ error: error.message }); }
      }));
  }

  // ------------------------------------------------------------ pictures

  /**
   * Every Premium picture, newest first. Pictures go live as soon as they are
   * uploaded, so this is where the teacher looks them over: Remove deletes
   * one; Remove + stop uploads also stops that student putting up another.
   */
  function picturesCard() {
    if (!state.picturesOpen) {
      return `<div class="card" style="margin-top:28px">
        <h2 style="font-size:18px">Student pictures</h2>
        <p class="muted" style="margin-top:6px">
          Premium students can put up a still photo (JPG, PNG or WEBP, no GIFs). They appear at once;
          look them over here and remove anything unsuitable.
        </p>
        <button class="btn btn-ghost btn-sm" style="margin-top:12px" data-action="pictures-open">Open pictures</button>
      </div>`;
    }
    const data = state.pictures || { pictures: [], blocked: [] };
    const tiles = data.pictures.map(p => `
      <div style="display:flex;flex-direction:column;align-items:center;gap:6px;text-align:center;padding:10px;border:1px solid var(--line);border-radius:12px">
        <img src="${esc(p.url)}" alt="" loading="lazy" style="width:88px;height:88px;border-radius:50%;object-fit:cover;background:var(--ground)">
        <strong style="font-size:14px;max-width:100%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">${esc(p.name)}</strong>
        <span class="muted" style="font-size:12px;max-width:100%;overflow-wrap:anywhere">${esc(p.email)}</span>
        <span class="muted" style="font-size:12px">${p.at ? new Date(p.at).toLocaleDateString() : ''}${p.live ? '' : ' · hidden (Premium ended)'}</span>
        <div class="row" style="gap:4px;flex-wrap:wrap;justify-content:center">
          <button class="btn btn-ghost btn-sm" data-pic-remove="${esc(p.id)}">Remove</button>
          <button class="btn btn-ghost btn-sm" data-pic-block="${esc(p.id)}" title="Remove and stop this student uploading another">Remove + stop</button>
        </div>
      </div>`).join('');
    const blocked = data.blocked.length
      ? `<h3 style="font-size:15px;margin-top:18px">Stopped from uploading</h3>
         ${data.blocked.map(b => `<div class="row" style="justify-content:space-between;padding:6px 0;border-bottom:1px solid var(--line)">
            <span>${esc(b.name)} <span class="muted" style="font-size:13px">${esc(b.email)}</span></span>
            <button class="btn btn-ghost btn-sm" data-pic-allow="${esc(b.id)}">Allow again</button></div>`).join('')}`
      : '';
    return `<div class="card" style="margin-top:28px">
      <div class="row" style="justify-content:space-between">
        <h2 style="font-size:18px">Student pictures</h2>
        <div class="row" style="gap:8px">
          <button class="btn btn-ghost btn-sm" data-action="pictures-reload">Refresh</button>
          <button class="btn btn-ghost btn-sm" data-action="pictures-close">Close</button>
        </div>
      </div>
      ${tiles
        ? `<div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(160px,1fr));gap:10px;margin-top:12px">${tiles}</div>`
        : '<p class="muted" style="margin-top:10px">No pictures yet.</p>'}
      ${blocked}
    </div>`;
  }

  async function loadPictures({ open } = {}) {
    setState({ picturesOpen: open || state.picturesOpen, loading: true, error: '' });
    try {
      setState({ pictures: await api('/admin/avatars'), loading: false });
    } catch (error) {
      setState({ loading: false, error: error.message });
    }
  }

  function wirePicturesAdmin() {
    const act = (selector, path, body, confirmText) =>
      root.querySelectorAll(selector).forEach(el =>
        el.addEventListener('click', async () => {
          const id = el.getAttribute(selector.slice(1, -1));
          if (confirmText && !window.confirm(confirmText)) return;
          try {
            await api(`/admin/avatars/${id}/${path}`, { method: 'POST', body });
            loadPictures({});
          } catch (error) { setState({ error: error.message }); }
        }));
    act('[data-pic-remove]', 'remove', { block: false });
    act('[data-pic-block]', 'remove', { block: true }, 'Remove this picture and stop this student uploading another?');
    act('[data-pic-allow]', 'allow', {});
  }

  // ---------------------------------------------------------------- chat

  /**
   * Text chat, from the teacher's side: the newest messages from every room
   * and from inside calls, with what the filter removed shown in full, who
   * wrote each one, and the reports. Delete takes a message off every screen
   * at once; Block stops the student using the site at all.
   */
  const CHAT_ROOM_NAMES = { 'text-general': 'General', 'text-b1': 'B1 chat', 'text-b2': 'B2 chat', 'text-c1': 'C1 chat' };
  const chatRoomName = (room, name) => CHAT_ROOM_NAMES[room] ||
    (String(room).startsWith('voice:') ? 'In a call' : String(room).startsWith('room-') ? `Room "${name || '…'}"` : room);

  function chatCard() {
    if (!state.chatOpen) {
      return `<div class="card" style="margin-top:28px">
        <h2 style="font-size:18px">Text chat</h2>
        <p class="muted" style="margin-top:6px">
          Messages (typed and voice) from the General, B1, B2 and C1 chat rooms, the rooms Premium
          students open, and from inside speaking calls, with student reports (kept ${esc(state.chat?.retentionDays || 30)} days, then deleted automatically).
        </p>
        <button class="btn btn-ghost btn-sm" style="margin-top:12px" data-action="chat-open">Open text chat</button>
      </div>`;
    }

    const data = state.chat || {};
    const messages = data.messages || [];
    const filterBtn = (value, label) =>
      `<button class="btn btn-sm ${state.chatFilter === value ? '' : 'btn-ghost'}" data-chat-filter="${esc(value)}">${label}</button>`;

    const rows = messages.map(m => `
      <div style="padding:10px 0;border-bottom:1px solid var(--line)${m.deleted ? ';opacity:.6' : ''}">
        <div class="row" style="justify-content:space-between;gap:10px;flex-wrap:wrap;align-items:flex-start">
          <div style="min-width:0;flex:1">
            <strong>${esc(m.name)}</strong>
            <span class="muted" style="font-size:13px"> ${esc(m.email)} · ${esc(chatRoomName(m.room, m.roomName))} · ${new Date(m.at).toLocaleString()}</span>
            ${m.reported ? '<span class="tag tag-draft">reported</span>' : ''}
            ${m.filtered ? '<span class="tag" title="The filter changed this message before anyone saw it">filtered</span>' : ''}
            ${m.deleted ? `<span class="tag">deleted${m.deletedBy ? ` by ${esc(m.deletedBy)}` : ''}</span>` : ''}
            ${m.kind === 'voice'
              ? `<div style="margin-top:6px"><span class="tag">voice ${esc(m.seconds || 0)}s</span>
                  <button class="btn btn-ghost btn-sm" data-chat-audio="${esc(m.audio || '')}">▶ Play</button></div>`
              : `<div style="margin-top:4px;overflow-wrap:anywhere">${esc(m.text)}</div>`}
            ${m.original ? `<div class="muted" style="margin-top:2px;font-size:13px;overflow-wrap:anywhere">Before the filter: ${esc(m.original)}</div>` : ''}
            ${m.reports.map(r => `<div class="alert alert-error" style="margin-top:6px;padding:6px 10px">
              <strong>${esc(r.byName || 'A student')}</strong> reported this${r.reason ? `: ${esc(r.reason)}` : ''}
              <span class="muted">(${new Date(r.at).toLocaleString()})</span></div>`).join('')}
          </div>
          <div class="row" style="gap:6px">
            ${m.deleted ? '' : `<button class="btn btn-ghost btn-sm" data-chat-delete="${esc(m.id)}">Delete</button>`}
            <button class="btn btn-ghost btn-sm" data-chat-block="${esc(m.user)}" data-chat-name="${esc(m.name)}">Block</button>
          </div>
        </div>
      </div>`).join('');

    const reportedCount = messages.filter(m => m.reported).length;
    const openRooms = (data.community || []).map(r => `
      <div class="row" style="justify-content:space-between;gap:10px;padding:8px 0;border-bottom:1px solid var(--line);flex-wrap:wrap">
        <div style="min-width:0;flex:1"><strong>${esc(r.name)}</strong>
          <span class="muted" style="font-size:13px"> · ${esc(r.level || 'All levels')} · host ${esc(r.host?.name || '')} · ${r.count}/${r.max} inside</span>
          ${r.topic ? `<div class="muted" style="font-size:13px">${esc(r.topic)}</div>` : ''}</div>
        <div class="row" style="gap:6px">
          <button class="btn btn-ghost btn-sm" data-chat-filter="${esc(r.id)}">Messages</button>
          <button class="btn btn-ghost btn-sm" data-chat-room-close="${esc(r.id)}" data-chat-name="${esc(r.name)}">Close room</button>
        </div>
      </div>`).join('');
    return `<div class="card" style="margin-top:28px">
      <div class="row" style="justify-content:space-between">
        <h2 style="font-size:18px">Text chat</h2>
        <div class="row" style="gap:8px">
          <button class="btn btn-ghost btn-sm" data-action="chat-reload">Refresh</button>
          <button class="btn btn-ghost btn-sm" data-action="chat-close">Close</button>
        </div>
      </div>
      <p class="muted" style="margin-top:6px">
        Links, phone numbers and swear words are removed before students see a message.
        Where the filter changed something, you also see what was typed. Newest first, up to 150.
      </p>
      <div class="row" style="gap:6px;margin-top:12px;flex-wrap:wrap">
        ${filterBtn('', 'All')}
        ${filterBtn('reported', `Reported${state.chatFilter === 'reported' && reportedCount ? ` (${reportedCount})` : ''}`)}
        ${Object.entries(CHAT_ROOM_NAMES).map(([id, name]) => filterBtn(id, name)).join('')}
      </div>
      ${openRooms ? `<h3 style="font-size:15px;margin-top:16px">Open student rooms</h3>${openRooms}` : ''}
      ${rows || '<p class="muted" style="margin-top:10px">No messages.</p>'}
    </div>`;
  }

  async function loadChat({ open, filter } = {}) {
    const next = filter === undefined ? state.chatFilter || '' : filter;
    setState({ chatOpen: open || state.chatOpen, chatFilter: next, loading: true, error: '' });
    try {
      const query = next === 'reported' ? '?reported=1' : next ? `?room=${encodeURIComponent(next)}` : '';
      const chat = await api(`/chat/admin/messages${query}`);
      setState({ chat, loading: false });
    } catch (error) {
      setState({ loading: false, error: error.message });
    }
  }

  function wireChatAdmin() {
    root.querySelectorAll('[data-chat-filter]').forEach(el =>
      el.addEventListener('click', () => loadChat({ filter: el.dataset.chatFilter })));
    root.querySelectorAll('[data-chat-room-close]').forEach(el =>
      el.addEventListener('click', async () => {
        if (!window.confirm(`Close the room "${el.dataset.chatName}"? Everyone inside goes back to the room list.`)) return;
        try {
          await api(`/chat/rooms/${encodeURIComponent(el.dataset.chatRoomClose)}/close`, { method: 'POST' });
          state.notice = `Room "${el.dataset.chatName}" closed.`;
          loadChat({});
        } catch (error) { setState({ error: error.message }); }
      }));
    // Voice messages are fetched with the sign-in token, only when played.
    root.querySelectorAll('[data-chat-audio]').forEach(el =>
      el.addEventListener('click', async () => {
        el.disabled = true;
        try {
          const res = await fetch(el.dataset.chatAudio, { headers: { Authorization: `Bearer ${state.token}` } });
          if (!res.ok) throw new Error(String(res.status));
          const audio = Object.assign(document.createElement('audio'), { controls: true, src: URL.createObjectURL(await res.blob()) });
          audio.style.cssText = 'display:block;margin-top:6px;width:100%;max-width:360px';
          el.replaceWith(audio);
          audio.play().catch(() => {});
        } catch {
          el.replaceWith(Object.assign(document.createElement('p'), { className: 'muted', textContent: 'Voice message unavailable.' }));
        }
      }));
    root.querySelectorAll('[data-chat-delete]').forEach(el =>
      el.addEventListener('click', async () => {
        try {
          await api(`/chat/admin/messages/${el.dataset.chatDelete}`, { method: 'DELETE' });
          loadChat({});
        } catch (error) { setState({ error: error.message }); }
      }));
    root.querySelectorAll('[data-chat-block]').forEach(el =>
      el.addEventListener('click', async () => {
        if (!window.confirm(`Block ${el.dataset.chatName}? They will be removed from chat and calls and cannot use the site until you unblock them in Students.`)) return;
        try {
          await api(`/admin/students/${el.dataset.chatBlock}/access`, { method: 'POST', body: { action: 'block' } });
          state.notice = `${el.dataset.chatName} blocked. Unblock them in Students.`;
          loadChat({});
        } catch (error) { setState({ error: error.message }); }
      }));
  }

  function wireVoiceAdmin() {
    root.querySelectorAll('[data-voice-filter]').forEach(el =>
      el.addEventListener('click', () => loadVoice({ reported: el.dataset.voiceFilter === '1' })));
    root.querySelectorAll('[data-voice-toggle]').forEach(el =>
      el.addEventListener('click', () =>
        setState({ voiceShown: state.voiceShown === el.dataset.voiceToggle ? null : el.dataset.voiceToggle })));
    root.querySelectorAll('[data-voice-kick]').forEach(el =>
      el.addEventListener('click', async () => {
        try {
          await api('/voice/admin/kick', { method: 'POST', body: { userId: el.dataset.voiceKick } });
          state.notice = 'Removed from the call. To stop them joining again, block them in Students.';
          loadVoice({});
        } catch (error) { setState({ error: error.message }); }
      }));
    root.querySelectorAll('[data-voice-delete]').forEach(el =>
      el.addEventListener('click', async () => {
        try {
          await api(`/voice/admin/sessions/${el.dataset.voiceDelete}`, { method: 'DELETE' });
          loadVoice({});
        } catch (error) { setState({ error: error.message }); }
      }));
    root.querySelectorAll('[data-voice-audio]').forEach(async el => {
      try {
        const res = await fetch(`${API}/voice/admin/recordings/${el.dataset.voiceAudio}`, {
          headers: { Authorization: `Bearer ${state.token}` }
        });
        if (!res.ok) throw new Error(String(res.status));
        el.src = URL.createObjectURL(await res.blob());
      } catch {
        el.replaceWith(Object.assign(document.createElement('p'), { className: 'muted', textContent: 'Recording unavailable.' }));
      }
    });
  }

  // --------------------------------------------------------------- review

  async function loadReview({ open, only } = {}) {
    const nextOnly = only === undefined ? state.reviewOnly : only;
    setState({ reviewOpen: open || state.reviewOpen, reviewOnly: nextOnly, loading: true, error: '' });
    try {
      const query = new URLSearchParams();
      if (nextOnly) query.set('only', nextOnly);
      const data = await api(`/admin/${state.reviewModule === 'writing' ? 'writing-results' : 'results'}?${query}`);
      setState({ review: data, loading: false });
    } catch (error) {
      setState({ loading: false, error: error.message });
    }
  }


  // ------------------------------------------------------------- marking accuracy

  const ACC_PARTS = [['part11', '1.1'], ['part12', '1.2'], ['part2', '2'], ['part3', '3']];

  /**
   * How the AI marker compares with the expert reviews (2026-10-24): each
   * reviewed attempt, the AI's original bands next to the expert's, the
   * average gap per part, and a "Try the current marker" check that marks the
   * attempt again WITHOUT saving — so a marking change can be tested against
   * the teacher's own judgement before anyone relies on it.
   */
  function accuracyCard() {
    if (!state.accOpen) {
      return `<div class="card" style="margin-top:28px">
        <h2 style="font-size:18px">Marking accuracy</h2>
        <p class="muted" style="margin-top:6px">Compares the AI's speaking bands with your expert reviews, part by part, so you can see where it marks too low or too high — and test the current marker on those attempts without changing anything.</p>
        <button class="btn btn-ghost btn-sm" style="margin-top:12px" data-action="acc-open">Open marking accuracy</button>
      </div>`;
    }
    const d = state.acc;
    const sign = v => (v === null || v === undefined ? '—' : `${v > 0 ? '+' : ''}${v}`);
    const tone = v => (v === null || v === undefined || Math.abs(v) < 0.25 ? '' : v > 0 ? 'is-low' : 'is-high');
    const cell = (ai, ex) => {
      if (ai === null && ex === null) return '<td>—</td>';
      const diff = ai !== null && ex !== null ? ex - ai : null;
      return `<td class="acc-cell ${diff > 0 ? 'is-under' : diff < 0 ? 'is-over' : ''}"><span class="muted">${ai ?? '—'}</span> → <b>${ex ?? '—'}</b></td>`;
    };
    const trialCell = r => {
      const t = state.accTrial[r.id];
      if (!t) return `<button class="btn btn-ghost btn-sm" data-acc-trial="${esc(r.id)}" title="Marks it again with today's marker — nothing is saved. Costs AI calls like one marking.">Try current marker</button>`;
      if (t === 'busy') return '<span class="spinner"></span>';
      if (t.error) return `<span class="acc-err">${esc(t.error)}</span>`;
      return `<span class="acc-trial">${ACC_PARTS.map(([k]) => t.bands?.[k] ?? '—').join(' / ')} = <b>${t.score ?? '—'}</b> ${esc(t.level || '')}</span>`;
    };
    const rows = (d?.rows || []).map(r => `<tr>
        <td><strong>${esc(r.studentName || r.student)}</strong><div class="muted acc-sub">${esc(r.student)} · ${esc(r.exam)}</div></td>
        ${ACC_PARTS.map(([k]) => cell(r.ai[k], r.expert[k])).join('')}
        <td class="acc-cell ${r.expertScore > r.aiScore ? 'is-under' : r.expertScore < r.aiScore ? 'is-over' : ''}"><span class="muted">${r.aiScore ?? '—'}</span> → <b>${r.expertScore ?? '—'}</b></td>
        <td>${trialCell(r)}</td>
      </tr>`).join('');
    return `<div class="card" id="acc-card" style="margin-top:28px">
      <div class="row" style="justify-content:space-between">
        <h2 style="font-size:18px">Marking accuracy</h2>
        <div class="row" style="gap:6px"><button class="btn btn-ghost btn-sm" data-action="acc-reload">Refresh</button><button class="btn btn-ghost btn-sm" data-action="acc-close">Close</button></div>
      </div>
      <p class="muted" style="margin-top:6px">Each attempt whose score you changed with an <em>Expert score</em>: the AI's band → yours. Green = the AI was too low, red = too high.
        <em>Try current marker</em> marks it again with today's marker and shows what it would give now — nothing is saved, it only costs the AI calls of one marking.</p>
      ${d ? `<div class="acc-gaps">
        <span>${d.reviewed} reviewed</span>
        ${ACC_PARTS.map(([k, n]) => `<span class="${tone(d.gap[k])}">Part ${n}: <b>${sign(d.gap[k])}</b></span>`).join('')}
        <span class="${d.scoreGap > 2 ? 'is-low' : d.scoreGap < -2 ? 'is-high' : ''}">Score: <b>${sign(d.scoreGap)}</b></span>
        <span class="muted" style="font-size:12px">average expert − AI</span>
      </div>` : ''}
      <div class="acc-wrap"><table class="acc-table">
        <thead><tr><th>Student</th>${ACC_PARTS.map(([, n]) => `<th>Part ${n}</th>`).join('')}<th>Score</th><th>Current marker</th></tr></thead>
        <tbody>${rows || '<tr><td colspan="7" class="muted">No expert reviews yet. Use “Expert score” on a result to add one.</td></tr>'}</tbody>
      </table></div>
    </div>`;
  }

  async function loadAccuracy({ open } = {}) {
    if (open) state.accOpen = true;
    setState({ loading: true, error: '' });
    try { setState({ acc: await api('/admin/marking-accuracy'), loading: false }); }
    catch (error) { setState({ loading: false, error: error.message }); }
  }

  function wireAccuracy() {
    root.querySelectorAll('[data-acc-trial]').forEach(el => el.addEventListener('click', async () => {
      const id = el.dataset.accTrial;
      state.accTrial = { ...state.accTrial, [id]: 'busy' };
      render();
      try {
        const out = await api(`/admin/results/${id}/trial-mark`, { method: 'POST' });
        state.accTrial = { ...state.accTrial, [id]: out };
      } catch (error) { state.accTrial = { ...state.accTrial, [id]: { error: error.message } }; }
      render();
    }));
  }

  // ------------------------------------------------------------- support chat

  const SP_KINDS = { question: ['❓', 'Question'], problem: ['🐞', 'Problem'], idea: ['💡', 'Idea'], praise: ['💚', 'Liked'], payment: ['💳', 'Payment receipt'] };
  const spImages = new Map();   // image url -> object URL (the pictures need the admin's sign-in)

  /**
   * English Hub Support (Jamshid, 2026-10-24): every student's conversation
   * with the team. Left: who wrote, newest first, with what is waiting;
   * right: the conversation and the reply box. Students see replies as
   * "English Hub Support".
   */
  function supportCard() {
    const unread = state.spUnread || 0;
    if (!state.spOpen) {
      return `<div class="card" style="margin-top:28px">
        <h2 style="font-size:18px">Support chat ${unread ? `<span class="sp-badge">${unread} new</span>` : ''}</h2>
        <p class="muted" style="margin-top:6px">Students' questions, problems, ideas and what they liked about the website. They write from their message box; you answer here as <strong>English Hub Support</strong>.</p>
        <button class="btn btn-ghost btn-sm" style="margin-top:12px" data-action="sp-open">Open support chat</button>
      </div>`;
    }
    const data = state.sp;
    const t = data?.totals || {};
    const totals = Object.entries(SP_KINDS).map(([k, [e, l]]) => `<span class="sp-total is-${k}">${e} ${l} <b>${t[k] || 0}</b></span>`).join('');
    const ago = at => {
      const min = Math.round((Date.now() - new Date(at)) / 60000);
      if (min < 1) return 'now';
      if (min < 60) return `${min} min`;
      if (min < 60 * 24) return `${Math.round(min / 60)} h`;
      return new Date(at).toLocaleDateString(undefined, { day: 'numeric', month: 'short' });
    };
    const list = (data?.conversations || []).map(c => `<button class="sp-conv ${state.spSel === c.user ? 'is-sel' : ''} ${c.unread ? 'is-unread' : ''}" data-sp-conv="${esc(c.user)}">
        <span class="sp-conv-top"><strong>${esc(c.name || c.email)}</strong><span class="muted">${esc(ago(c.lastAt))}</span></span>
        <span class="sp-conv-mail">${esc(c.email)}</span>
        <span class="sp-conv-last">${c.lastFrom === 'team' ? '<span class="muted">You: </span>' : c.lastKind ? `${SP_KINDS[c.lastKind]?.[0] || ''} ` : ''}${esc(c.lastText)}</span>
        ${c.unread ? `<span class="sp-badge">${c.unread}</span>` : ''}
      </button>`).join('');
    const th = state.spThread;
    const fmt = at => new Date(at).toLocaleString(undefined, { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' });
    const bubbles = th ? th.messages.map(m => {
      const team = m.from === 'team';
      const k = !team && m.kind ? SP_KINDS[m.kind] : null;
      return `<div class="sp-a-row ${team ? 'is-team' : 'is-user'}">
        <div class="sp-a-bubble">
          ${k ? `<span class="sp-a-kind is-${m.kind}">${k[0]} ${k[1]}</span>` : ''}
          ${m.image ? `<a class="sp-a-shot" data-sp-img="${esc(m.image)}" target="_blank" rel="noopener"><img data-sp-src="${esc(m.image)}" alt="Screenshot"></a>` : ''}
          ${m.text ? `<div class="sp-a-text">${esc(m.text)}</div>` : ''}
          <span class="sp-a-meta">${esc(fmt(m.at))}${team ? ` · ${m.seen ? '✓✓ seen' : '✓ sent'}` : ''}</span>
        </div>
      </div>`;
    }).join('') : '';
    const pane = th ? `<div class="sp-a-pane">
        <div class="sp-a-head">
          <div><strong>${esc(th.user.name || th.user.email)}</strong><span class="muted">${esc(th.user.email)}</span></div>
          <button class="btn btn-ghost btn-sm" data-msg-write="${esc(th.user.id)}" data-name="${esc(th.user.name)}" data-email="${esc(th.user.email)}" title="Send a message with a gift">🎁 Gift</button>
        </div>
        <div class="sp-a-msgs" id="sp-a-msgs">${bubbles || '<p class="muted">No messages.</p>'}</div>
        <form class="sp-a-reply" id="sp-a-reply">
          ${state.spImage ? `<div class="sp-a-preview"><img src="${state.spImage}" alt=""><button type="button" data-sp-unimage>×</button></div>` : ''}
          <div class="sp-a-input">
            <label class="sp-a-attach" title="Attach a picture">📎<input type="file" id="sp-a-file" accept="image/*" hidden></label>
            <textarea id="sp-a-text" rows="2" maxlength="4000" placeholder="Reply as English Hub Support… (Ctrl+Enter to send)">${esc(state.spDraft[th.user.id] || '')}</textarea>
            <button class="btn" type="submit" ${state.spBusy ? 'disabled' : ''}>${state.spBusy ? 'Sending…' : 'Send'}</button>
          </div>
        </form>
      </div>` : `<div class="sp-a-pane is-empty"><p class="muted">Choose a conversation on the left.</p></div>`;
    return `<div class="card" id="sp-card" style="margin-top:28px">
      <div class="row" style="justify-content:space-between;flex-wrap:wrap;gap:8px">
        <h2 style="font-size:18px">Support chat ${unread ? `<span class="sp-badge">${unread} new</span>` : ''}</h2>
        <div class="row" style="gap:6px">
          <button class="btn btn-sm ${state.spOnly === 'waiting' ? '' : 'btn-ghost'}" data-sp-only="waiting">Waiting for reply</button>
          <button class="btn btn-sm ${state.spOnly === '' ? '' : 'btn-ghost'}" data-sp-only="">All</button>
          <button class="btn btn-ghost btn-sm" data-action="sp-close">Close</button>
        </div>
      </div>
      <div class="sp-totals">${totals}<span class="muted" style="font-size:12px">— everything students have written so far</span></div>
      <div class="sp-a-wrap">
        <div class="sp-a-list">${list || '<p class="muted" style="padding:12px">Nothing here yet.</p>'}</div>
        ${pane}
      </div>
    </div>`;
  }

  async function loadSupportAdmin({ open, only } = {}) {
    if (only !== undefined) state.spOnly = only;
    if (open) state.spOpen = true;
    try {
      const data = await api(`/admin/support?${new URLSearchParams(state.spOnly ? { only: state.spOnly } : {})}`);
      state.sp = data; state.spUnread = data.unread;
      if (state.spSel) await loadSupportThread(state.spSel, { quiet: true });
      renderKeepingReply();
    } catch (error) { setState({ error: error.message }); }
  }

  async function loadSupportThread(user, { quiet = false } = {}) {
    try {
      const data = await api(`/admin/support/${user}`);
      const before = state.spThread?.messages.length;
      state.spSel = user; state.spThread = data; state.spUnread = data.unread;
      const c = state.sp?.conversations.find(x => x.user === user);
      if (c) c.unread = 0;
      if (!quiet) { state.spImage = ''; render(); scrollSupportBottom(); }
      else if (before !== data.messages.length) { renderKeepingReply(); scrollSupportBottom(); }
    } catch (error) { setState({ error: error.message }); }
  }

  let spStickUntil = 0;   // pictures load after the scroll: keep to the bottom until they have
  function scrollSupportBottom() {
    const box = document.getElementById('sp-a-msgs');
    if (box) box.scrollTop = box.scrollHeight;
    spStickUntil = Date.now() + 3000;
  }

  /** Re-draw without losing the reply being typed. */
  function renderKeepingReply() {
    const ta = document.getElementById('sp-a-text');
    const focused = ta && document.activeElement === ta;
    const caret = focused ? ta.selectionStart : null;
    const box = document.getElementById('sp-a-msgs');
    const top = box ? box.scrollTop : null;
    render();
    const again = document.getElementById('sp-a-text');
    if (again && focused) { again.focus(); again.setSelectionRange(caret, caret); }
    const box2 = document.getElementById('sp-a-msgs');
    if (box2 && top !== null) box2.scrollTop = top;
  }

  async function refreshSupportBadge() {
    try {
      const d = await api('/admin/support/unread');
      if (d.unread !== state.spUnread) { state.spUnread = d.unread; if (state.spOpen) loadSupportAdmin(); else renderKeepingReply(); }
    } catch { /* badge stays */ }
  }

  async function loadSupportImages() {
    for (const el of root.querySelectorAll('img[data-sp-src]')) {
      const url = el.dataset.spSrc;
      if (!spImages.has(url)) {
        try {
          const res = await fetch(url, { headers: { Authorization: `Bearer ${state.token}` } });
          if (res.ok) spImages.set(url, URL.createObjectURL(await res.blob()));
        } catch { continue; }
      }
      if (spImages.has(url)) {
        el.addEventListener('load', () => {
          if (Date.now() < spStickUntil) { const box = document.getElementById('sp-a-msgs'); if (box) box.scrollTop = box.scrollHeight; }
        }, { once: true });
        el.src = spImages.get(url);
        const a = el.closest('a');
        if (a) a.href = spImages.get(url);
      }
    }
  }

  function shrinkScreenshot(file) {
    return new Promise((resolve, reject) => {
      const img = new Image();
      img.onload = () => {
        const scale = Math.min(1, 1280 / img.naturalWidth, 2000 / img.naturalHeight);
        const c = document.createElement('canvas');
        c.width = Math.round(img.naturalWidth * scale); c.height = Math.round(img.naturalHeight * scale);
        const g = c.getContext('2d'); g.fillStyle = '#fff'; g.fillRect(0, 0, c.width, c.height); g.drawImage(img, 0, 0, c.width, c.height);
        URL.revokeObjectURL(img.src);
        resolve(c.toDataURL('image/jpeg', 0.8));
      };
      img.onerror = () => reject(new Error('That file could not be read as a picture.'));
      img.src = URL.createObjectURL(file);
    });
  }

  let spTimer = null;
  function wireSupportAdmin() {
    if (!spTimer) spTimer = setInterval(() => { if (!document.hidden && state.token) (state.spOpen ? loadSupportAdmin() : refreshSupportBadge()); }, 20000);
    if (!state.spOpen) return;
    loadSupportImages();
    root.querySelectorAll('[data-sp-conv]').forEach(el => el.addEventListener('click', () => loadSupportThread(el.dataset.spConv)));
    root.querySelectorAll('[data-sp-only]').forEach(el => el.addEventListener('click', () => loadSupportAdmin({ only: el.dataset.spOnly })));
    const ta = document.getElementById('sp-a-text');
    ta?.addEventListener('input', () => { state.spDraft[state.spSel] = ta.value; });
    ta?.addEventListener('keydown', e => { if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) { e.preventDefault(); document.getElementById('sp-a-reply')?.requestSubmit(); } });
    document.getElementById('sp-a-file')?.addEventListener('change', async e => {
      const file = e.target.files?.[0];
      if (!file) return;
      try { state.spImage = await shrinkScreenshot(file); } catch (error) { state.error = error.message; }
      renderKeepingReply();
    });
    root.querySelector('[data-sp-unimage]')?.addEventListener('click', () => { state.spImage = ''; renderKeepingReply(); });
    document.getElementById('sp-a-reply')?.addEventListener('submit', async e => {
      e.preventDefault();
      const user = state.spSel;
      const text = (state.spDraft[user] || '').trim();
      if ((!text && !state.spImage) || state.spBusy) return;
      state.spBusy = true; renderKeepingReply();
      try {
        const out = await api(`/admin/support/${user}`, { method: 'POST', body: { text, image: state.spImage || undefined } });
        state.spThread.messages.push(out.message);
        state.spDraft[user] = ''; state.spImage = '';
        const c = state.sp?.conversations.find(x => x.user === user);
        if (c) { c.lastFrom = 'team'; c.lastText = text || '📷'; c.lastAt = out.message.at; c.unread = 0; }
        state.error = '';
      } catch (error) { state.error = error.message; }
      state.spBusy = false;
      render(); scrollSupportBottom();
      document.getElementById('sp-a-text')?.focus();
    });
  }

  // ------------------------------------------------------------- messages

  const MSG_COLORS = [['#0f172a', 'Black'], ['#dc2626', 'Red'], ['#ea580c', 'Orange'], ['#ca8a04', 'Gold'], ['#16a34a', 'Green'], ['#2563eb', 'Blue'], ['#7c3aed', 'Purple'], ['#db2777', 'Pink']];
  const MSG_MARKS = [['#fef08a', 'Yellow'], ['#bbf7d0', 'Green'], ['#bfdbfe', 'Blue'], ['#fbcfe8', 'Pink']];
  const MSG_SIZES = [['2', 'Small'], ['3', 'Normal'], ['5', 'Large'], ['6', 'Huge']];
  const MSG_EMOJI = ['🎉', '🎁', '🔥', '⭐', '✅', '📢', '🏆', '💪', '📚', '❤️'];

  /**
   * Messages to students (Jamshid, 2026-10-23): one, several, his course
   * students or everyone, with bold, colours and sizes, and an optional gift
   * of mocks the student unwraps and activates. Below it, what was sent and
   * how many have read it.
   */
  function messagesCard() {
    if (!state.msgOpen) {
      return `<div class="card" style="margin-top:28px">
        <h2 style="font-size:18px">Messages</h2>
        <p class="muted" style="margin-top:6px">Write to one student, a few, your course students or everyone — website updates, news, anything —
          with colours and bold text. Add a 🎁 gift of mocks to motivate someone: they unwrap it and press <em>Activate</em>.</p>
        <button class="btn btn-ghost btn-sm" style="margin-top:12px" data-action="msg-open">Open messages</button>
      </div>`;
    }
    const d = state.msgDraft;
    const toBtn = (v, label) => `<button type="button" class="btn btn-sm ${d.to === v ? '' : 'btn-ghost'}" data-msg-to="${v}" aria-pressed="${d.to === v}">${label}</button>`;
    const picker = d.to === 'pick' ? `<div class="msg-pick">
        <div class="msg-chips">${d.picked.map(p => `<span class="msg-chip">${esc(p.name || p.email)}${p.name && p.email ? ` <small>${esc(p.email)}</small>` : ''}<button type="button" data-msg-unpick="${esc(p.id)}" aria-label="Remove ${esc(p.name || p.email)}">×</button></span>`).join('') || '<span class="muted" style="font-size:13px">No one chosen yet — search below.</span>'}</div>
        <input id="msg-find" type="search" placeholder="Search a student by name or email" value="${esc(state.msgFind)}" autocomplete="off">
        ${state.msgFound.length ? `<div class="msg-found">${state.msgFound.map(s => `<button type="button" data-msg-pick="${esc(s.id)}" data-name="${esc(s.name)}" data-email="${esc(s.email)}" ${d.picked.some(p => p.id === s.id) ? 'disabled' : ''}>
            <strong>${esc(s.name || s.email)}</strong><span class="muted">${esc(s.email)}</span></button>`).join('')}</div>` : ''}
      </div>` : '';
    const tool = (cmd, label, title, arg = '') => `<button type="button" class="msg-tool" data-msg-cmd="${cmd}" data-arg="${esc(arg)}" title="${esc(title)}" aria-label="${esc(title)}">${label}</button>`;
    const toolbar = `<div class="msg-toolbar" role="toolbar" aria-label="Text style">
        ${tool('bold', '<b>B</b>', 'Bold')}${tool('italic', '<i>I</i>', 'Italic')}${tool('underline', '<u>U</u>', 'Underline')}${tool('strikeThrough', '<s>S</s>', 'Strike through')}
        <span class="msg-sep"></span>
        ${MSG_SIZES.map(([v, l]) => tool('fontSize', l, `${l} text`, v)).join('')}
        ${tool('formatBlock', 'Heading', 'Heading', 'h3')}${tool('formatBlock', '¶', 'Normal paragraph', 'p')}
        <span class="msg-sep"></span>
        ${MSG_COLORS.map(([c, l]) => `<button type="button" class="msg-swatch" style="background:${c}" data-msg-cmd="foreColor" data-arg="${c}" title="${l} text" aria-label="${l} text"></button>`).join('')}
        <span class="msg-sep"></span>
        ${MSG_MARKS.map(([c, l]) => `<button type="button" class="msg-swatch is-mark" style="background:${c}" data-msg-cmd="hiliteColor" data-arg="${c}" title="${l} highlight" aria-label="${l} highlight">A</button>`).join('')}
        <span class="msg-sep"></span>
        ${tool('insertUnorderedList', '• List', 'Bullet list')}${tool('insertOrderedList', '1. List', 'Numbered list')}
        ${tool('justifyLeft', '⇤', 'Align left')}${tool('justifyCenter', '↔', 'Centre')}
        ${tool('createLink', '🔗', 'Add a link')}${tool('removeFormat', '✕ Style', 'Clear style')}
        <span class="msg-sep"></span>
        ${MSG_EMOJI.map(e => tool('insertText', e, `Insert ${e}`, e)).join('')}
      </div>`;
    const sent = state.msg?.sent || [];
    const fmt = at => new Date(at).toLocaleString(undefined, { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' });
    const rows = sent.map(m => `<div class="msg-sent-row">
        <div class="msg-sent-main">
          <strong>${m.kind === 'gift' ? '🎁 ' : m.kind === 'score' ? '📈 ' : ''}${esc(m.title)}</strong>
          <span class="muted">${esc(m.preview)}</span>
          <span class="muted msg-sent-meta">${esc(fmt(m.at))} · to ${m.to ? esc(m.to.join(', ')) : `${m.recipients} students`}${m.gift ? ` · gift: ${[m.gift.speaking ? `${m.gift.speaking} speaking` : '', m.gift.writing ? `${m.gift.writing} writing` : ''].filter(Boolean).join(' + ')}` : ''}</span>
        </div>
        <div class="msg-sent-stats">
          <span><b>${m.read}</b>/${m.recipients} read</span>
          ${m.gift ? `<span><b>${m.claimed}</b>/${m.recipients} activated</span>` : ''}
          <button type="button" class="btn btn-ghost btn-sm" data-msg-withdraw="${esc(m.batch)}" data-title="${esc(m.title)}">Withdraw</button>
        </div>
      </div>`).join('');

    return `<div class="card msg-card" id="msg-card" style="margin-top:28px">
      <div class="row" style="justify-content:space-between">
        <h2 style="font-size:18px">Messages</h2>
        <button class="btn btn-ghost btn-sm" data-action="msg-close">Close</button>
      </div>
      <form class="msg-compose" id="msg-compose">
        <div class="msg-field"><span class="msg-label">To</span>
          <div class="row" style="gap:6px;flex-wrap:wrap">${toBtn('all', 'Every student')}${toBtn('course', 'My course students')}${toBtn('pick', 'Chosen students')}</div>
          ${d.to === 'course' ? '<span class="muted" style="font-size:12px">The students whose Gmail you linked in Course students.</span>' : ''}
          ${picker}
        </div>
        <label class="msg-field"><span class="msg-label">Title</span>
          <input id="msg-title" type="text" maxlength="140" placeholder="e.g. New: vocabulary homework on the website" value="${esc(d.title)}"></label>
        <div class="msg-field"><span class="msg-label">Message</span>
          ${toolbar}
          <div id="msg-editor" class="msg-editor msg-body" contenteditable="true" role="textbox" aria-multiline="true" aria-label="Message text" data-placeholder="Write your message…"></div>
        </div>
        <div class="msg-gift ${d.giftOn ? 'is-on' : ''}">
          <label class="msg-gift-toggle"><input type="checkbox" id="msg-gift-on" ${d.giftOn ? 'checked' : ''}> 🎁 Add a gift of mocks</label>
          ${d.giftOn ? `<div class="row" style="gap:12px;flex-wrap:wrap;align-items:center">
            <label>Speaking <input type="number" id="msg-gs" min="0" max="${state.msg?.maxGift || 10}" value="${esc(d.gs)}"></label>
            <label>Writing <input type="number" id="msg-gw" min="0" max="${state.msg?.maxGift || 10}" value="${esc(d.gw)}"></label>
            <span class="muted" style="font-size:12px">Each student gets their own gift. The mocks go on their account when they press Activate — not before.</span>
          </div>` : ''}
        </div>
        <div class="row" style="gap:8px;justify-content:flex-end;flex-wrap:wrap">
          <button type="button" class="btn btn-ghost btn-sm" data-msg-clear>Clear</button>
          <button type="submit" class="btn" ${state.loading ? 'disabled' : ''}>${state.loading ? 'Sending…' : 'Send message'}</button>
        </div>
      </form>
      <h3 class="msg-sent-title">Sent</h3>
      ${rows || '<p class="muted" style="font-size:13px">Nothing sent yet.</p>'}
      <p class="muted" style="font-size:12px;margin-top:8px">Score updates from an expert review (📈) are written to the student by the site itself and appear here too.</p>
    </div>`;
  }

  async function loadMessages({ open } = {}) {
    setState({ msgOpen: open || state.msgOpen, loading: true, error: '' });
    try { setState({ msg: await api('/admin/messages'), loading: false }); }
    catch (error) { setState({ loading: false, error: error.message }); }
  }

  let msgFindTimer = null;
  function wireMessagesAdmin() {
    root.querySelectorAll('[data-msg-write]').forEach(el => el.addEventListener('click', () => {
      state.msgDraft.to = 'pick';
      if (!state.msgDraft.picked.some(p => p.id === el.dataset.msgWrite)) state.msgDraft.picked.push({ id: el.dataset.msgWrite, name: el.dataset.name, email: el.dataset.email });
      loadMessages({ open: true }).then(() => document.getElementById('msg-card')?.scrollIntoView({ behavior: 'smooth', block: 'start' }));
    }));
    if (!state.msgOpen) return;
    const d = state.msgDraft;
    const editor = document.getElementById('msg-editor');
    if (editor) {
      editor.innerHTML = d.html;
      editor.addEventListener('input', () => { d.html = editor.innerHTML; });
      editor.addEventListener('paste', e => {
        // Pasted text comes in plain, so another site's fonts and layout never arrive with it.
        e.preventDefault();
        document.execCommand('insertText', false, e.clipboardData.getData('text/plain'));
      });
    }
    root.querySelectorAll('[data-msg-cmd]').forEach(el => {
      el.addEventListener('mousedown', e => e.preventDefault());   // keep the selection in the editor
      el.addEventListener('click', () => {
        if (!editor) return;
        editor.focus();
        const cmd = el.dataset.msgCmd;
        let arg = el.dataset.arg || null;
        if (cmd === 'createLink') {
          arg = window.prompt('Link address (https://…)', 'https://');
          if (!arg || !/^https?:\/\/\S+$/i.test(arg)) return;
        }
        try { document.execCommand('styleWithCSS', false, true); } catch { /* old browsers */ }
        document.execCommand(cmd, false, cmd === 'formatBlock' ? `<${arg}>` : arg);
        d.html = editor.innerHTML;
      });
    });
    root.querySelectorAll('[data-msg-to]').forEach(el => el.addEventListener('click', () => { d.to = el.dataset.msgTo; render(); }));
    document.getElementById('msg-title')?.addEventListener('input', e => { d.title = e.target.value; });
    document.getElementById('msg-gift-on')?.addEventListener('change', e => { d.giftOn = e.target.checked; render(); });
    document.getElementById('msg-gs')?.addEventListener('input', e => { d.gs = e.target.value; });
    document.getElementById('msg-gw')?.addEventListener('input', e => { d.gw = e.target.value; });
    const find = document.getElementById('msg-find');
    find?.addEventListener('input', () => {
      state.msgFind = find.value;
      clearTimeout(msgFindTimer);
      msgFindTimer = setTimeout(async () => {
        const q = state.msgFind.trim();
        if (q.length < 2) { state.msgFound = []; return render(); }
        try {
          const data = await api(`/admin/students?${new URLSearchParams({ search: q })}`);
          state.msgFound = (data.students || []).filter(s => s.role === 'student').slice(0, 8);
        } catch { state.msgFound = []; }
        render();
        const again = document.getElementById('msg-find');
        if (again) { again.focus(); again.setSelectionRange(again.value.length, again.value.length); }
      }, 300);
    });
    root.querySelectorAll('[data-msg-pick]').forEach(el => el.addEventListener('click', () => {
      d.picked.push({ id: el.dataset.msgPick, name: el.dataset.name, email: el.dataset.email });
      state.msgFind = ''; state.msgFound = [];
      render();
      document.getElementById('msg-find')?.focus();
    }));
    root.querySelectorAll('[data-msg-unpick]').forEach(el => el.addEventListener('click', () => {
      d.picked = d.picked.filter(p => p.id !== el.dataset.msgUnpick);
      render();
    }));
    root.querySelector('[data-msg-clear]')?.addEventListener('click', () => {
      state.msgDraft = { to: d.to, picked: d.picked, title: '', html: '', giftOn: false, gs: 1, gw: 0 };
      render();
    });
    document.getElementById('msg-compose')?.addEventListener('submit', async e => {
      e.preventDefault();
      if (editor) d.html = editor.innerHTML;
      if (d.to === 'pick' && !d.picked.length) return setState({ error: 'Choose at least one student.' });
      const who = d.to === 'all' ? 'EVERY student' : d.to === 'course' ? 'all your course students' : `${d.picked.length} student${d.picked.length === 1 ? '' : 's'}`;
      const gift = d.giftOn ? { speaking: Number(d.gs) || 0, writing: Number(d.gw) || 0 } : null;
      if (d.giftOn && !gift.speaking && !gift.writing) return setState({ error: 'Put at least one mock in the gift, or untick it.' });
      if (!window.confirm(`Send "${d.title || '(no title)'}" to ${who}?${gift ? `\nEach gets a gift: ${gift.speaking} speaking + ${gift.writing} writing.` : ''}`)) return;
      setState({ loading: true, error: '', notice: '' });
      try {
        const out = await api('/admin/messages', {
          method: 'POST',
          body: { to: d.to === 'pick' ? d.picked.map(p => p.id) : d.to, title: d.title, html: d.html, gift }
        });
        state.msgDraft = { to: d.to, picked: d.to === 'pick' ? [] : d.picked, title: '', html: '', giftOn: false, gs: 1, gw: 0 };
        setState({ loading: false, msg: { ...(state.msg || {}), sent: out.list }, notice: `Message sent to ${out.sent} student${out.sent === 1 ? '' : 's'}.` });
      } catch (error) { setState({ loading: false, error: error.message }); }
    });
    root.querySelectorAll('[data-msg-withdraw]').forEach(el => el.addEventListener('click', async () => {
      if (!window.confirm(`Withdraw "${el.dataset.title}" from every student who got it?\nGifts already activated keep their mocks.`)) return;
      try {
        const out = await api(`/admin/messages/${el.dataset.msgWithdraw}`, { method: 'DELETE' });
        setState({ msg: { ...(state.msg || {}), sent: out.list }, notice: `Withdrawn from ${out.removed} student${out.removed === 1 ? '' : 's'}.` });
      } catch (error) { setState({ error: error.message }); }
    }));
  }

  // ------------------------------------------------------------- students

  async function loadStudents({ open, search, only } = {}) {
    const nextSearch = search === undefined ? state.studentSearch : search;
    const nextOnly = only === undefined ? state.studentOnly : only;

    setState({
      studentsOpen: open || state.studentsOpen,
      studentSearch: nextSearch,
      studentOnly: nextOnly,
      loading: true,
      error: ''
    });

    try {
      const query = new URLSearchParams();
      if (nextSearch) query.set('search', nextSearch);
      if (nextOnly) query.set('only', nextOnly);
      // The "?" is always written, even with nothing after it. An empty query
      // string is harmless, and it keeps the path readable as a path — both to
      // a person and to scripts/check-api.js, which otherwise reads an appended
      // variable as part of the route and reports a route that exists as missing.
      const data = await api(`/admin/students?${query}`);
      setState({ students: data, loading: false });
    } catch (error) {
      setState({ loading: false, error: error.message });
    }
  }

  /** "Temporary password": ask first, then show the new password once. */
  function tempPwBox(s) {
    const t = state.tempPw;
    if (t.password) {
      return `<div class="card" style="margin-top:10px;background:var(--surface-2,#f6f7fb)" role="status">
        <strong>New password for ${esc(t.email)}</strong>
        <div class="row" style="gap:8px;margin-top:8px;align-items:center;flex-wrap:wrap">
          <code style="font-size:20px;letter-spacing:1px;padding:6px 10px;border-radius:8px;background:var(--surface,#fff);border:1px solid var(--line,#e5e7eb)">${esc(t.password)}</code>
          <button class="btn btn-ghost btn-sm" data-temp-pw-copy>${t.copied ? 'Copied' : 'Copy'}</button>
          <button class="btn btn-ghost btn-sm" data-temp-pw-close>Done</button>
        </div>
        <p class="muted" style="margin-top:8px;font-size:13px">Shown only now. Give it to the student in person: they sign in with <b>${esc(t.email)}</b> and this password. When they have their Gmail again, they can choose their own with "Parolni unutdingizmi?".</p>
      </div>`;
    }
    return `<div class="card" style="margin-top:10px" role="alertdialog" aria-label="Temporary password">
      <p>Make a new password for <b>${esc(s.email)}</b>? Their old password stops working. Their email is also marked as confirmed.</p>
      <div class="row" style="gap:8px;margin-top:8px">
        <button class="btn btn-sm" data-temp-pw-yes="${esc(s.id)}" ${t.busy ? 'disabled' : ''}>${t.busy ? 'Making…' : 'Yes, make a password'}</button>
        <button class="btn btn-ghost btn-sm" data-temp-pw-close>Cancel</button>
      </div>
    </div>`;
  }

  function wireTempPw() {
    root.querySelectorAll('[data-temp-pw]').forEach(el => el.addEventListener('click', () => setState({ tempPw: { id: el.dataset.tempPw } })));
    root.querySelectorAll('[data-temp-pw-close]').forEach(el => el.addEventListener('click', () => setState({ tempPw: null })));
    root.querySelectorAll('[data-temp-pw-yes]').forEach(el => el.addEventListener('click', async () => {
      const id = el.dataset.tempPwYes;
      setState({ tempPw: { id, busy: true }, error: '' });
      try {
        const data = await api(`/admin/students/${encodeURIComponent(id)}/temp-password`, { method: 'POST' });
        setState({ tempPw: { id, email: data.email, password: data.password } });
      } catch (error) { setState({ tempPw: { id }, error: error.message }); }
    }));
    root.querySelectorAll('[data-temp-pw-copy]').forEach(el => el.addEventListener('click', async () => {
      try { await navigator.clipboard.writeText(state.tempPw?.password || ''); setState({ tempPw: { ...state.tempPw, copied: true } }); } catch { /* select it by hand */ }
    }));
  }

  async function changeAccess(id, action) {
    const input = document.getElementById(`amt-${id}`);
    // For Premium the amount is days, not mocks.
    const amount = action === 'premium' ? 30 : Number(input?.value ?? 0);
    const module = document.getElementById(`mod-${id}`)?.value || 'speaking';

    if ((action === 'grant' || action === 'set' || action === 'reduce') && !Number.isInteger(amount)) {
      return setState({ error: 'Give a whole number of mocks.' });
    }

    setState({ loading: true, error: '', notice: '' });
    try {
      const data = await api(`/admin/students/${id}/access`, {
        method: 'POST',
        body: { action, amount, module }
      });

      // Reloads rather than patching the row in place: the attempt counts and
      // the "notice waiting" tag come from the server, and a half-updated table
      // is worse than a second of loading.
      await loadStudents({});
      setState({
        notice: action === 'premium' || action === 'premium-off'
          ? data.premiumUntil
            ? `${data.email}: Premium until ${new Date(data.premiumUntil).toLocaleDateString()}.`
            : `${data.email}: Premium ended.`
          : action === 'grant' || action === 'package'
          ? `${data.email} now has speaking ${data.credits ?? data.remaining}, writing ${data.writingCredits ?? '—'}. They will see the confirmation on their dashboard.`
          : action === 'confirm-email'
          ? `${data.email}: email confirmed — they can use the site now.`
          : action === 'reduce' || action === 'set'
          ? `${data.email}: speaking ${data.credits ?? data.remaining}, writing ${data.writingCredits ?? '—'}.`
          : `${data.email}: ${data.blocked ? 'blocked' : 'allowed'} — speaking ${data.credits ?? data.remaining}, writing ${data.writingCredits ?? '—'} left.`
      });
    } catch (error) {
      setState({ loading: false, error: error.message });
    }
  }

  async function changeAccessForAll(action) {
    setState({ loading: true, error: '', notice: '' });
    try {
      // The count comes from the server rather than from this page, and the
      // server refuses the change if the number has moved since. A tab left open
      // overnight cannot act on a class it was never shown.
      const fresh = await api('/admin/students');
      const data = await api('/admin/students/access-all', {
        method: 'POST',
        body: { action, confirm: fresh.studentCount }
      });

      await loadStudents({});
      setState({ notice: `${data.changed} student(s) ${action === 'block' ? 'blocked' : 'unblocked'}.` });
    } catch (error) {
      setState({ loading: false, error: error.message });
    }
  }

  async function openCalibration() {
    setState({ calibrationOpen: true, loading: true, error: '' });
    try {
      const data = await api('/admin/calibration');
      setState({ calibration: data, loading: false });
    } catch (error) {
      setState({ loading: false, error: error.message });
    }
  }

  async function loadCalibration() {
    try {
      state.calibration = await api('/admin/calibration');
    } catch { /* the card shows what it has */ }
  }

  async function handleNewSample(event) {
    event.preventDefault();
    const form = event.target;

    // Sent as multipart because a sample may carry a recording. The transcript
    // is optional when audio is present — the server transcribes it, so the
    // sample is a transcript produced exactly the way marked answers are.
    const data = new FormData();
    for (const field of ['part', 'level', 'score', 'scoreSource', 'question', 'transcription', 'notes']) {
      data.append(field, form[field]?.value || '');
    }
    const file = form.audio?.files?.[0];
    if (file) data.append('audio', file);

    if (!file && !form.transcription.value.trim()) {
      return setState({ error: 'Upload a recording or paste the transcript.' });
    }

    setState({ loading: true, error: '' });
    try {
      await api('/admin/calibration', { method: 'POST', form: data });
      await loadCalibration();
      state.notice = 'Sample added. It will be used the next time an answer for that part is marked.';
      setState({ loading: false, addingSample: false });
    } catch (error) {
      setState({ loading: false, error: error.message });
    }
  }

  async function toggleSample(id, isActive) {
    try {
      await api(`/admin/calibration/${id}`, { method: 'PATCH', body: { isActive: !isActive } });
      await loadCalibration();
      render();
    } catch (error) {
      setState({ error: error.message });
    }
  }

  async function deleteSample(id) {
    if (!window.confirm('Delete this sample? The examiner will stop using it.')) return;
    try {
      await api(`/admin/calibration/${id}`, { method: 'DELETE' });
      await loadCalibration();
      render();
    } catch (error) {
      setState({ error: error.message });
    }
  }

  async function runCalibrationCheck() {
    setState({ loading: true, error: '', calibrationCheck: null });
    try {
      const data = await api('/admin/calibration/check', { method: 'POST' });
      setState({ calibrationCheck: data, loading: false });
    } catch (error) {
      setState({ loading: false, error: error.message });
    }
  }

  async function checkRescue() {
    setState({ rescue: { checking: true }, error: '' });
    try {
      const data = await api('/admin/results/rescue');
      setState({
        rescue: { counted: data.attempts, students: data.students, answers: data.answers }
      });
    } catch (error) {
      setState({ rescue: {}, error: error.message });
    }
  }

  async function runRescue() {
    const r = state.rescue || {};
    setState({ rescue: { ...r, running: true }, error: '' });
    try {
      const data = await api('/admin/results/rescue', { method: 'POST' });
      // The work carries on server-side after this returns, so the notice says
      // what is happening rather than claiming it is done.
      state.notice = `${data.started} attempt(s) are being re-read. Scores appear as each one finishes — check back in a few minutes.`;
      setState({ rescue: {} });
    } catch (error) {
      setState({ rescue: { ...r, running: false }, error: error.message });
    }
  }

  /** Read the form without re-rendering, so a half-typed date is not lost. */
  function purgeQuery() {
    return {
      before: document.getElementById('purge-before')?.value || '',
      onlyZeros: Boolean(document.getElementById('purge-zeros')?.checked)
    };
  }

  async function checkPurge() {
    const query = purgeQuery();
    if (!query.before && !query.onlyZeros) {
      return setState({ error: 'Choose a date, or tick "only attempts that scored 0" — otherwise this would match every attempt ever taken.' });
    }

    setState({ purge: { ...query, checking: true }, error: '' });
    try {
      const params = new URLSearchParams();
      if (query.before) params.set('before', query.before);
      if (query.onlyZeros) params.set('onlyZeros', 'true');

      const data = await api(`/admin/results/purge?${params}`);
      setState({
        purge: {
          ...query,
          counted: data.attempts,
          recordings: data.recordings,
          students: data.students
        }
      });
    } catch (error) {
      setState({ purge: { ...query }, error: error.message });
    }
  }

  async function runPurge() {
    const p = state.purge || {};
    if (!p.counted) return;

    setState({ purge: { ...p, running: true }, error: '' });
    try {
      const data = await api('/admin/results/purge', {
        method: 'POST',
        // The count is sent back so the server can refuse if the set has
        // changed — a student finishing a mock in the meantime must not be
        // caught by a click aimed at yesterday's data.
        body: { before: p.before || undefined, onlyZeros: p.onlyZeros, confirm: p.counted }
      });
      state.notice = `Cleared ${data.deleted} attempt(s) and ${data.recordings} recording(s).`;
      setState({ purge: {} });
      await loadTests();
    } catch (error) {
      setState({ purge: { ...p, running: false }, error: error.message });
    }
  }

  async function handleLogin(event) {
    event.preventDefault();
    const form = event.target;
    setState({ loading: true, error: '' });
    try {
      const data = await api('/auth/login', {
        method: 'POST',
        body: { email: form.email.value.trim(), password: form.password.value }
      });
      if (data.user?.role !== 'admin') {
        throw new Error('That account is not an admin. Run: npm run make-admin -- ' + form.email.value.trim());
      }
      state.token = data.accessToken;
      state.user = data.user;
      store.set('adminToken', data.accessToken);
      state.loading = false;
      await loadTests();
    } catch (error) {
      setState({ loading: false, error: error.message });
    }
  }

  async function handleNewTest(event) {
    event.preventDefault();
    const form = event.target;
    try {
      await api('/admin/tests', {
        method: 'POST',
        body: {
          title: form.title.value.trim(),
          module: form.module.value,
          description: form.description.value.trim()
        }
      });
      state.screen = 'tests';
      state.notice = 'Test created. Add questions, then publish it.';
      await loadTests();
    } catch (error) {
      setState({ error: error.message });
    }
  }

  async function handleQuestionSubmit(event, form) {
    event.preventDefault();
    const testId = form.dataset.test;
    const isEdit = form.dataset.form === 'edit';

    const body = {
      type: form.type.value,
      part: form.part.value.trim(),
      question: form.question.value.trim(),
      instructions: form.instructions.value.trim(),
      timeLimit: Number(form.timeLimit.value) || undefined,
      followUpQuestions: form.followUpQuestions.value.split('\n').map(s => s.trim()).filter(Boolean)
    };
    if (form.minWords) body.minWords = Number(form.minWords.value) || undefined;
    if (form.images) {
      body.images = form.images.value.split(',').map(s => s.trim()).filter(Boolean);
    }

    try {
      if (isEdit) {
        await api(`/admin/tests/${testId}/tasks/${form.dataset.task}`, { method: 'PATCH', body });
      } else {
        await api(`/admin/tests/${testId}/tasks`, { method: 'POST', body });
      }
      state.editingTask = null;
      state.addingTo = null;
      state.notice = isEdit ? 'Question updated.' : 'Question added.';
      await loadTests();
    } catch (error) {
      setState({ error: error.message });
    }
  }

  const lines = value => value.split('\n').map(x => x.trim()).filter(Boolean);

  /**
   * Upload picked images and attach them to the open section form.
   *
   * Uploaded straight away rather than on submit, so the teacher sees the
   * pictures appear and can tell an upload failed before saving the part.
   */
  async function uploadImages(input) {
    const form = input.closest('form');
    const files = [...input.files];
    if (!files.length) return;

    const thumbs = document.getElementById('sec-thumbs');
    if (thumbs) thumbs.innerHTML = '<span class="spinner"></span>';

    try {
      const urls = [];
      for (const file of files) {
        const body = new FormData();
        body.append('image', file);
        const res = await fetch(`${API}/admin/images`, {
          method: 'POST',
          headers: { Authorization: `Bearer ${state.token}` },
          body
        });
        const payload = await res.json().catch(() => ({}));
        if (!res.ok) throw new Error(payload.message || `Upload failed (${res.status})`);
        urls.push(payload.data.url);
      }

      form.images.value = urls.join(',');
      if (thumbs) thumbs.innerHTML = urls.map(u => `<img src="${esc(u)}" alt="" />`).join('');
    } catch (error) {
      if (thumbs) thumbs.innerHTML = '';
      setState({ error: error.message });
    }
  }

  async function handleSectionSubmit(event, form) {
    event.preventDefault();
    const testId = form.dataset.test;
    const isEdit = form.dataset.sectionForm === 'edit';

    const body = {
      instructions: form.instructions.value.trim(),
      topic: form.topic.value.trim(),
      pros: lines(form.pros.value),
      cons: lines(form.cons.value),
      images: form.images.value.split(',').map(x => x.trim()).filter(Boolean)
    };
    if (!isEdit) body.part = form.part.value;

    try {
      if (isEdit) {
        await api(`/admin/tests/${testId}/sections/${form.dataset.index}`, { method: 'PATCH', body });
      } else {
        await api(`/admin/tests/${testId}/sections`, { method: 'POST', body });
      }
      state.addingSectionTo = null;
      state.editingSection = null;
      state.notice = isEdit ? 'Part updated.' : 'Part added. Now add its questions.';
      await loadTests();
    } catch (error) {
      setState({ error: error.message });
    }
  }

  async function handleSectionQuestionSubmit(event, form) {
    event.preventDefault();
    const testId = form.dataset.test;
    const index = form.dataset.index;
    const isEdit = form.dataset.qForm === 'edit';

    const body = {
      text: form.text.value.trim(),
      prepTime: Number(form.prepTime.value),
      answerTime: Number(form.answerTime.value)
    };

    try {
      if (isEdit) {
        await api(`/admin/tests/${testId}/sections/${index}/questions/${form.dataset.q}`, { method: 'PATCH', body });
      } else {
        await api(`/admin/tests/${testId}/sections/${index}/questions`, { method: 'POST', body });
      }
      state.addingQuestionTo = null;
      state.editingQuestion = null;
      state.notice = isEdit ? 'Question updated.' : 'Question added.';
      await loadTests();
    } catch (error) {
      setState({ error: error.message });
    }
  }

  async function deleteSection(testId, index) {
    if (!window.confirm('Delete this part and all of its questions? This cannot be undone.')) return;
    try {
      await api(`/admin/tests/${testId}/sections/${index}`, { method: 'DELETE' });
      state.notice = 'Part removed.';
      await loadTests();
    } catch (error) {
      setState({ error: error.message });
    }
  }

  async function deleteSectionQuestion(testId, index, qIndex) {
    if (!window.confirm('Delete this question? This cannot be undone.')) return;
    try {
      await api(`/admin/tests/${testId}/sections/${index}/questions/${qIndex}`, { method: 'DELETE' });
      state.notice = 'Question removed.';
      await loadTests();
    } catch (error) {
      setState({ error: error.message });
    }
  }

  async function togglePublish(testId, isPublished) {
    try {
      await api(`/admin/tests/${testId}`, { method: 'PATCH', body: { isPublished } });
      state.notice = isPublished ? 'Published — students can see it now.' : 'Unpublished.';
      await loadTests();
    } catch (error) {
      setState({ error: error.message });
    }
  }

  async function deleteTask(testId, taskNumber) {
    if (!window.confirm(`Delete question ${taskNumber}? This cannot be undone.`)) return;
    try {
      await api(`/admin/tests/${testId}/tasks/${taskNumber}`, { method: 'DELETE' });
      state.notice = 'Question removed.';
      await loadTests();
    } catch (error) {
      setState({ error: error.message });
    }
  }

  async function deleteTest(testId) {
    const test = state.tests.find(t => t.id === testId);
    if (!window.confirm(`Delete "${test?.title}" and all its questions? This cannot be undone.`)) return;
    try {
      await api(`/admin/tests/${testId}`, { method: 'DELETE' });
      state.notice = 'Test deleted.';
      await loadTests();
    } catch (error) {
      // Refused because students have attempted it — offer unpublishing instead.
      setState({ error: error.message });
    }
  }

  // -------------------------------------------------------------------- boot

  (function boot() {
    // Back and Forward move between the dashboard and its folders.
    window.addEventListener('popstate', () => { if (state.token) enterFolder(folderFromHash(), { push: false }); });
    const token = store.get('adminToken');
    if (token) {
      state.token = token;
      loadTests().then(() => {
        refreshSupportBadge();
        if (folderFromHash()) enterFolder(folderFromHash(), { push: false });
        return restoreAfterRefresh().catch(() => {});
      }, () => signOut());
      return;
    }
    render();
  })();
})();
