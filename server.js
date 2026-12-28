import express from 'express';
import mongoose from 'mongoose';
import PaymentTransaction from './models/PaymentTransaction.js';
import dotenv from 'dotenv';
import cors from 'cors';
import compression from 'compression';
import { warmPlanSummaries } from './services/StudyPlan.js';
import { warmCourseCache } from './services/CourseCache.js';
import helmet from 'helmet';
import rateLimit from 'express-rate-limit';
import jwt from 'jsonwebtoken';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

/**
 * Startup configuration check.
 *
 * Every one of these checks exists because the corresponding misconfiguration
 * actually shipped to production and failed silently: placeholder API keys that
 * only surfaced at the first evaluation, and a guessable JWT secret. Warn loudly
 * at boot rather than failing mysteriously later. Warnings never block startup —
 * a partly configured deployment should still serve what it can.
 */
function checkEnvironment() {
  const warnings = [];
  const placeholder = value =>
    !value ||
    /placeholder|your-|changeme|example|xxx/i.test(value);

  if (placeholder(process.env.CLAUDE_API_KEY)) {
    warnings.push('⚠ CLAUDE_API_KEY looks like a placeholder — AI evaluation will fail.');
  }
  if (placeholder(process.env.JWT_SECRET) || (process.env.JWT_SECRET || '').length < 32) {
    warnings.push('⚠ JWT_SECRET is missing, guessable, or under 32 characters — tokens are forgeable.');
  }
  if (!process.env.REFRESH_TOKEN_SECRET) {
    warnings.push('⚠ REFRESH_TOKEN_SECRET is not set — refresh tokens fall back to JWT_SECRET.');
  }
  // Click credentials arrive together once the merchant application is
  // approved. Silent while none are set (that's just "not approved yet"),
  // but a partial set means someone mistyped one during setup.
  const clickVars = ['CLICK_MERCHANT_ID', 'CLICK_SERVICE_ID', 'CLICK_SECRET_KEY'];
  const clickSet = clickVars.filter(name => process.env[name]);
  if (clickSet.length > 0 && clickSet.length < clickVars.length) {
    warnings.push(`⚠ Only some Click payment variables are set (${clickSet.join(', ')}) — checkout will refuse until all of ${clickVars.join(', ')} are configured.`);
  }
  if (!process.env.OPENAI_API_KEY) {
    warnings.push('ℹ OPENAI_API_KEY not set — transcription relies on the browser (Chrome/Edge only).');
  }
  // New accounts must confirm their email (middleware/verifiedEmail.js), and
  // can't if no email can be sent. On Railway's Hobby plan SMTP is blocked,
  // so this means BREVO_API_KEY + MAIL_FROM.
  const brevoReady = process.env.BREVO_API_KEY && (process.env.MAIL_FROM || process.env.SMTP_USER);
  const smtpReady = process.env.SMTP_HOST && process.env.SMTP_USER && process.env.SMTP_PASS;
  if (!brevoReady && !smtpReady) {
    warnings.push('⚠ No email is configured (BREVO_API_KEY + MAIL_FROM) — new sign-ups cannot receive their confirmation code; confirm them by hand in the teacher panel.');
  }
  return warnings;
}

// Route imports
import authRoutes from './routes/auth.js';
import examRoutes from './routes/exam.js';
import paymentRoutes from './routes/payment.js';
import userRoutes from './routes/user.js';
import evaluationRoutes from './routes/evaluation.js';
import adminRoutes from './routes/admin.js';
import writingRoutes from './routes/writing.js';
import leaderboardRoutes from './routes/leaderboard.js';
import voiceRoutes from './routes/voice.js';
import chatRoutes from './routes/chat.js';
import avatarRoutes from './routes/avatars.js';
import gameRoutes from './routes/games.js';
import assistantRoutes from './routes/assistant.js';
import parentRoutes from './routes/parent.js';
import CourseStudent from './models/CourseStudent.js';
import { startPaymentReports } from './services/PaymentReport.js';
import { startHolidayReminders } from './services/HolidayReminders.js';
import { startRaceDays } from './services/HolidayRace.js';
import { startMoveSync } from './services/CourseMoveSync.js';
import courseStudentRoutes from './routes/courseStudents.js';
import studyPlanAdminRoutes from './routes/studyPlanAdmin.js';
import { sendVideo as sendGrammarVideo } from './services/GrammarUnits.js';
import { sendAudio as sendDictationAudio } from './services/Dictation.js';
import { startPlanContentSync } from './services/PlanContent.js';
import { tagUntaggedResults } from './services/ParentPortal.js';
import { ensureLoginCodes } from './services/StudentLogin.js';
import studyPlanRoutes from './routes/studyPlan.js';
import typingRoutes from './routes/typing.js';
import levelledReadingRoutes from './routes/levelledReading.js';
import cefrBooksRoutes from './routes/cefrBooks.js';
import wordGameRoutes from './routes/wordGames.js';
import { loadGroups } from './services/CourseGroups.js';
import expertPackRoutes, { filesRouter as expertFilesRoutes } from './routes/expertPack.js';
import messageRoutes from './routes/messages.js';
import adminMessageRoutes from './routes/adminMessages.js';
import supportRoutes from './routes/support.js';
import adminSupportRoutes from './routes/adminSupport.js';
import socialRoutes, { adminRouter as socialAdminRoutes } from './routes/social.js';
import newsRoutes, { adminRouter as newsAdminRoutes } from './routes/news.js';
import pushRoutes from './routes/push.js';
import materialRoutes, { fileRouter as materialFileRoutes, adminRouter as materialAdminRoutes } from './routes/materials.js';
import { startStorySweep } from './services/Social.js';
import { publicRouter as wallRoutes, studentRouter as wallStudentRoutes, adminRouter as wallAdminRoutes } from './routes/wall.js';
import { router as shareRoutes, publicRouter as sharePublicRoutes } from './routes/share.js';
import { noteGuest, noteDoing } from './services/UsageStats.js';
import { resumeStuckMarking } from './routes/exam.js';
import { retryAll, RETRY_EVERY_MS } from './services/MarkingRetry.js';
import PronunciationService from './services/PronunciationService.js';
import AudioStorageService, { audioDir } from './services/AudioStorageService.js';
import { publicRouter as sponsorRoutes, adminRouter as sponsorAdminRoutes } from './routes/sponsors.js';

// Middleware imports
import { errorHandler, notFound } from './middleware/errorHandler.js';
import { authenticate } from './middleware/auth.js';
import { requireVerifiedEmail } from './middleware/verifiedEmail.js';
import { deleteAccount } from './services/AccountDeletion.js';
import { vocabRace } from './services/GameRooms.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;
const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/cefr-exam';

// ===========================
// MIDDLEWARE SETUP
// ===========================

/**
 * Security headers.
 *
 * helmet's default policy is `img-src 'self' data:`, which blocks blob: URLs.
 * The client needs them: exam pictures and recordings sit behind the API's
 * authentication, so they are fetched with the token and handed to the element
 * as a blob — a plain <img src> cannot send an Authorization header. The
 * recorder also plays a student's answer back from a blob before upload.
 * Without blob: the picture downloads fine and the browser then refuses to
 * display it, which looks exactly like a broken image and explains nothing.
 *
 * Everything else stays at helmet's defaults — this widens two directives, it
 * does not relax the policy generally.
 */
app.use(
  helmet({
    contentSecurityPolicy: {
      directives: {
        ...helmet.contentSecurityPolicy.getDefaultDirectives(),
        // Google Analytics (2026-12-28, public/analytics.js): Google's tag and the
        // addresses it sends page views to, as Google lists them for GA4.
        'img-src': ["'self'", 'data:', 'blob:', 'https://lh3.googleusercontent.com',
          'https://*.google-analytics.com', 'https://*.googletagmanager.com'],
        'media-src': ["'self'", 'blob:'],
        // AI Ustoz: the browser talks to Google's Gemini Live directly.
        // Sign in with Google: Google's button script, its frame and its styles.
        'connect-src': ["'self'", 'wss://generativelanguage.googleapis.com', 'https://accounts.google.com/gsi/',
          'https://*.google-analytics.com', 'https://*.analytics.google.com', 'https://*.googletagmanager.com'],
        'script-src': ["'self'", 'https://accounts.google.com/gsi/client', 'https://*.googletagmanager.com'],
        // Study plan short videos (2026-12-03): YouTube's privacy-enhanced player.
        'frame-src': ["'self'", 'https://accounts.google.com/gsi/', 'https://www.youtube-nocookie.com'],
        'style-src': ["'self'", 'https:', "'unsafe-inline'"]
      }
    },
    // Google's sign-in popup must be able to report back to this page.
    crossOriginOpenerPolicy: { policy: 'same-origin-allow-popups' },
    // Google's button checks which site it is on.
    referrerPolicy: { policy: 'strict-origin-when-cross-origin' }
  })
);
app.use(cors({
  origin: process.env.FRONTEND_URL || 'http://localhost:3000',
  credentials: true
}));

/**
 * Rate limiting.
 *
 * Railway terminates TLS in front of this process, so without trusting that hop
 * `req.ip` is the proxy's address, not the student's — every student in the
 * country counts as one person. The old limit of 100 per 15 minutes was
 * therefore shared by everyone, and since one mock costs about 30 requests
 * (sign in, start, save each answer, fetch the picture, submit, poll while it
 * is marked), the fourth student of any lesson was locked out mid-exam.
 *
 * `1` rather than `true`: one proxy hop is trusted, so the client address is the
 * last entry in X-Forwarded-For and cannot be spoofed by a header the client
 * sets itself. express-rate-limit also refuses to run behind a blanket `true`,
 * for exactly that reason.
 */
app.set('trust proxy', 1);

/**
 * Count per signed-in student, not per address.
 *
 * A class shares one school or mobile network, so per-IP limiting punishes
 * exactly the situation this app is built for: thirty students on the same
 * wifi. The token is verified rather than merely decoded — an unverified read
 * would let anyone mint keys and slip the limit entirely.
 */
function limitKey(req) {
  const token = req.headers.authorization?.split(' ')[1];
  if (token) {
    try {
      const decoded = jwt.verify(token, process.env.JWT_SECRET);
      if (decoded?.id) return `user:${decoded.id}`;
    } catch {
      // Not a valid token — fall through and limit by address.
    }
  }
  return `ip:${req.ip}`;
}

// Generous enough for a full mock several times over, low enough to stop a
// runaway loop. A mock costs ~30 requests; this is 600 per student per 15 min.
const apiLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: Number(process.env.RATE_LIMIT_MAX) || 600,
  keyGenerator: limitKey,
  standardHeaders: true,
  legacyHeaders: false,
  // /api/auth has its own stricter limiter below. Without this skip both would
  // run on a sign-in: it would spend two budgets and report the looser one's
  // headers, so the strict limit would be invisible to anyone checking.
  // /voice/signal has its own budget below: setting up one group call is a
  // burst of small connection messages, and counting them here would lock a
  // student out of the rest of the site after a few calls.
  // /avatars are pictures in <img> tags: they carry no token, so they would
  // be counted per address, and a whole class behind one school connection
  // would share one budget. They have their own below.
  // /word-games/audio: one short mp3 per word a game plays (cached for a month); it has its own budget below.
  skip: req => (req.path.startsWith('/auth') && req.path !== '/auth/refresh' && req.path !== '/auth/switch-info') || req.path.startsWith('/voice/signal') || req.path.startsWith('/avatars') || req.path.startsWith('/sponsors') || req.path.startsWith('/word-games/audio'),
  message: { success: false, message: 'Too many requests — please wait a moment and try again.' }
});

// Sign-in and sign-up stay strict and per-address: this is the endpoint worth
// brute-forcing, and there is no user to count against until it succeeds.
const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: Number(process.env.AUTH_RATE_LIMIT_MAX) || 30,
  standardHeaders: true,
  legacyHeaders: false,
  message: { success: false, message: 'Too many sign-in attempts — please wait a few minutes.' },
  // Switching between saved accounts on a shared phone (2026-12-15) uses a signed
  // refresh token, which can't be guessed: it counts on the general limit instead.
  skip: req => req.path === '/refresh' || req.path === '/switch-info'
});

app.use('/api/auth', authLimiter);
app.use('/api/', apiLimiter);

app.use('/api/sponsors', rateLimit({
  windowMs: 15 * 60 * 1000,
  max: Number(process.env.AVATAR_RATE_LIMIT_MAX) || 5000,
  standardHeaders: true,
  legacyHeaders: false
}));
app.use('/api/avatars', rateLimit({
  windowMs: 15 * 60 * 1000,
  max: Number(process.env.AVATAR_RATE_LIMIT_MAX) || 5000,
  standardHeaders: true,
  legacyHeaders: false
}));

// Connection messages for speaking rooms: generous, but still a ceiling on a
// runaway loop. A five-person room is a few hundred messages to set up.
app.use('/api/voice/signal', rateLimit({
  windowMs: 15 * 60 * 1000,
  max: Number(process.env.VOICE_SIGNAL_LIMIT) || 5000,
  keyGenerator: limitKey,
  standardHeaders: true,
  legacyHeaders: false,
  message: { success: false, message: 'Too many connection messages — rejoin the room in a moment.' }
}));

// Admin answers are big (the course list was 3.2 MB of JSON) and went out uncompressed: gzip them
// (2026-12-22). Only under /api/admin, and never a live event stream.
app.use('/api/admin', compression({
  filter: (req, res) => !String(req.headers.accept || '').includes('text/event-stream')
    && !String(res.getHeader('Content-Type') || '').includes('event-stream')
    && compression.filter(req, res)
}));

// Body parsing
app.use(express.json({ limit: '50mb' }));
app.use(express.urlencoded({ limit: '50mb', extended: true }));

// ===========================
// DATABASE CONNECTION
// ===========================

// useNewUrlParser / useUnifiedTopology were removed in Mongoose 6+ and are no
// longer accepted options.
// Compressed between the database and this server (2026-12-23): reading the course's records took most of a minute.
mongoose.connect(MONGODB_URI, { compressors: ['zlib'] })
  .then(() => {
    console.log('✓ MongoDB connected successfully');
    // The teacher's own groups (SAT, IELTS…) join A1–C1 in the live list.
    loadGroups().catch(error => console.error('Course groups:', error.message));
    // The admin course list and its study-plan % (2026-12-22, -23): read once in the background after a restart,
    // so the first open of the list doesn't wait for every student.
    if (process.env.NODE_ENV !== 'test') setTimeout(() => warmCourseCache().then(warmPlanSummaries).catch(error => console.error('Course list warm-up:', error.message)), 1_000).unref?.();

    // Parent codes used to be unique per child; brothers and sisters now
    // share one. syncIndexes drops the old unique index and builds the new one.
    // Click payments: replace the unique index that treated "no Click id yet"
    // (null) as a value, which blocked every second checkout with E11000.
    PaymentTransaction.syncIndexes()
      .then(dropped => { if (dropped?.length) console.log(`Payment transactions: indexes updated (${dropped.join(', ')})`); })
      .catch(error => console.error('Payment transactions: index update failed:', error.message));

    CourseStudent.syncIndexes()
      .then(dropped => { if (dropped?.length) console.log(`Course students: indexes updated (${dropped.join(', ')})`); })
      .catch(error => console.error('Course students: index update failed:', error.message));

    /*
     * Self-heal any exam result whose marking was cut off by a previous
     * process ending (a deploy, a crash, the platform recycling the
     * container) — that leaves the attempt stuck at 'evaluating' forever,
     * since nothing that would normally clear it gets to run. This is what
     * showed up as students' mocks stuck at "Tekshirilyapti…" with no result
     * ever appearing. Every boot is a certainty that any 'evaluating' result
     * older than the staleness window is not this process's own work, so it
     * is always safe to resume here. A timer on top covers a result that
     * goes stale without a restart in between (e.g. AI evaluation crashing
     * inside a still-running process, outside the outer `.catch`).
     */
    // The daily payment email (only on days a payment changed), so who paid
    // can be seen in Gmail even when the site is down.
    startPaymentReports();
    // Holiday homework reminders on the students' phones (2026-12-26).
    startHolidayReminders();
    startRaceDays();
    // Course students moved to another group "from next month" switch on the 1st.
    startMoveSync();
    startStorySweep();
    // Study plan homework the teacher added or removed in the Admin panel.
    startPlanContentSync();
    // Course students' own 6-digit sign-in codes (2026-12-04).
    ensureLoginCodes().then(n => { if (n) console.log(`Sign-in codes made for ${n} course students`); }).catch(error => console.error('Sign-in codes failed:', error.message));
    // Old vocabulary results without a book get their level's first book, so they go up with the student (2026-12-13).
    tagUntaggedResults().then(n => { if (n) console.log(`Vocabulary: book written on old results of ${n} course students`); }).catch(error => console.error('Vocabulary book tagging failed:', error.message));

    resumeStuckMarking().catch(err => console.error('Startup marking-resume failed:', err.message));
    setInterval(() => {
      resumeStuckMarking().catch(err => console.error('Periodic marking-resume failed:', err.message));
    }, 5 * 60 * 1000);

    // Attempts handed in while marking was impossible (the AI balance ran out,
    // the service was down) are tried again on their own, a few times while
    // they are recent — so they get marked as soon as the service is back.
    setTimeout(() => retryAll({ recentOnly: true, automatic: true })
      .catch(err => console.error('Marking retry failed:', err.message)), 2 * 60 * 1000);
    setInterval(() => retryAll({ recentOnly: true, automatic: true })
      .catch(err => console.error('Marking retry failed:', err.message)), RETRY_EVERY_MS);

    // With a Railway volume attached, move the recordings still in MongoDB
    // onto it — in the background, one at a time, each verified before the
    // original goes (see AudioStorageService.migrateFromGridFS).
    if (AudioStorageService.storage === 'disk') {
      console.log(`Recordings are stored on disk at ${audioDir()}`);
      if (process.env.MIGRATE_AUDIO_TO_DISK !== 'false') {
        setTimeout(() => {
          AudioStorageService.migrateFromGridFS()
            .catch(err => console.error('Moving recordings to disk failed:', err.message));
        }, 30 * 1000);
      }
    }
  })
  .catch((err) => {
    console.error('✗ MongoDB connection error:', err.message);
    process.exit(1);
  });

// ===========================
// ROUTES
// ===========================

// Public routes
app.use('/api/auth', authRoutes);
app.use('/api/payment', paymentRoutes);
// Students' pictures: public by unguessable address (see routes/avatars.js).
app.use('/api/avatars', avatarRoutes);
// Sponsor banners: public so <img> and links work (see routes/sponsors.js).
app.use('/api/sponsors', sponsorRoutes);
// Parents' page: signs in with a child's 6-digit code, not an account (routes/parent.js).
app.use('/api/parent', parentRoutes);
// The public wall of reviews and real exam results — no sign-in needed to read it.
app.use('/api/wall/me', authenticate, requireVerifiedEmail, wallStudentRoutes);
app.use('/api/wall', wallRoutes);
// Shared mock results (2026-11-10): the public check behind the score sheet's QR, and the student's own sharing.
app.use('/api/r', rateLimit({ windowMs: 60 * 1000, max: 60, standardHeaders: true, legacyHeaders: false }), sharePublicRoutes);
app.use('/api/share', authenticate, requireVerifiedEmail, shareRoutes);
// Daily usage statistics: a browser that opened the site without signing in
// says so once a day, with a random id it made up (nothing personal).
app.post('/api/visit', (req, res) => {
  noteGuest(req.body?.v);
  res.status(204).end();
});

// "Doing now" for the teacher's Online now list: which part of the site a signed-in student has open.
app.post('/api/activity', authenticate, rateLimit({ windowMs: 60 * 1000, max: 40, standardHeaders: true, legacyHeaders: false, keyGenerator: req => `doing:${req.user?.id}` }), (req, res) => {
  if (req.user?.role !== 'admin') noteDoing(req.user?.id, req.body?.label);
  res.status(204).end();
});

// Protected routes (require authentication)
app.use('/api/exam', authenticate, requireVerifiedEmail, examRoutes);
// Deleting one's own account works even before the email is confirmed (Google Play, 2026-11-22).
app.post('/api/account/delete', authenticate, async (req, res, next) => {
  try {
    res.json({ success: true, data: await deleteAccount(req.user.id, { confirmEmail: req.body?.email }) });
  } catch (error) { next(error); }
});
app.get(['/delete-account', '/hisobni-ochirish'], (req, res) => res.sendFile(path.join(__dirname, 'public', 'delete-account.html')));
app.get(['/terms', '/shartlar'], (req, res) => res.sendFile(path.join(__dirname, 'public', 'terms.html')));
app.use('/api/user', authenticate, requireVerifiedEmail, userRoutes);
app.use('/api/evaluation', authenticate, requireVerifiedEmail, evaluationRoutes);
app.use('/api/writing', authenticate, requireVerifiedEmail, writingRoutes);
app.use('/api/leaderboard', authenticate, requireVerifiedEmail, leaderboardRoutes);
app.use('/api/voice', authenticate, requireVerifiedEmail, voiceRoutes);
app.use('/api/chat', authenticate, requireVerifiedEmail, chatRoutes);
app.use('/api/games', authenticate, requireVerifiedEmail, gameRoutes);
app.use('/api/plan', authenticate, requireVerifiedEmail, studyPlanRoutes);
app.use('/api/typing', authenticate, requireVerifiedEmail, typingRoutes);
app.use('/api/reading/cefr-books', authenticate, requireVerifiedEmail, cefrBooksRoutes);
app.use('/api/reading', authenticate, requireVerifiedEmail, levelledReadingRoutes);
app.use('/api/word-games/audio', rateLimit({ windowMs: 60 * 1000, max: 240, standardHeaders: true, legacyHeaders: false }));
app.use('/api/word-games', authenticate, requireVerifiedEmail, wordGameRoutes);
app.use('/api/assistant', authenticate, requireVerifiedEmail, assistantRoutes);
app.use('/api/messages', authenticate, messageRoutes);
app.use('/api/support', authenticate, supportRoutes);
app.use('/api/social', authenticate, requireVerifiedEmail, socialRoutes);
app.use('/api/news', authenticate, newsRoutes);
app.use('/api/push', authenticate, pushRoutes);
// Materiallar: files by signed link first (no sign-in token), then the signed-in list.
app.use('/api/materials/f', materialFileRoutes);
// Grammar lesson videos: a signed link (a <video> tag cannot send the sign-in token).
app.get('/api/grammar-video/:token', (req, res, next) => sendGrammarVideo(req, res).catch(next));
app.get('/api/dictation-audio/:token', (req, res, next) => sendDictationAudio(req, res).catch(next));
app.use('/api/materials', authenticate, requireVerifiedEmail, materialRoutes);

// Admin routes
app.use('/api/admin/sponsors', authenticate, sponsorAdminRoutes);
app.use('/api/admin/course-students', authenticate, courseStudentRoutes);
app.use('/api/admin/study-plan', authenticate, studyPlanAdminRoutes);
app.use('/api/admin/expert-pack', authenticate, expertPackRoutes);
// The Google script's private link to the calibration pack (no sign-in, token in the address).
app.use('/api/expert-files', rateLimit({ windowMs: 60 * 1000, max: 400, standardHeaders: true, legacyHeaders: false }), expertFilesRoutes);
app.use('/api/admin/messages', authenticate, adminMessageRoutes);
app.use('/api/admin/support', authenticate, adminSupportRoutes);
app.use('/api/admin/wall', authenticate, wallAdminRoutes);
app.use('/api/admin/social', authenticate, socialAdminRoutes);
app.use('/api/admin/news', authenticate, newsAdminRoutes);
app.use('/api/admin/materials', authenticate, materialAdminRoutes);
app.use('/api/admin', authenticate, adminRoutes);

// Health check
/**
 * Is the app actually able to serve a student?
 *
 * This used to answer OK unconditionally, which made it worse than useless:
 * the one night the site went down — the database rejecting our credentials
 * after a password rotation — this endpoint would have cheerfully returned
 * status OK to any monitor watching it, while every student saw a failure. A
 * health check that cannot fail does not report health, it reports that a
 * process is running, and nobody needs a monitor to tell them that.
 *
 * So it reports the database, which is the dependency that everything a
 * student does relies on: signing in, starting an attempt, saving an answer,
 * reading a result. A 503 when it is unreachable is what makes an uptime
 * monitor able to tell anyone anything.
 *
 * mongoose.connection.readyState: 0 disconnected, 1 connected, 2 connecting,
 * 3 disconnecting. Only 1 is servable — 2 is honest about a server still
 * coming up, and answering OK during it would hide a boot that never finishes.
 */
app.get('/api/health', (req, res) => {
  const states = ['disconnected', 'connected', 'connecting', 'disconnecting'];
  const readyState = mongoose.connection?.readyState ?? 0;
  const healthy = readyState === 1;

  res.status(healthy ? 200 : 503).json({
    status: healthy ? 'OK' : 'UNHEALTHY',
    database: states[readyState] || 'unknown',
    // Where recordings are kept, and how moving the old ones is going —
    // counts only, nothing about any student.
    audioStorage: AudioStorageService.storage,
    // Whether pronunciation is being measured — the last mock's result. An
    // Azure key that stops working (e.g. the subscription is disabled) shows
    // here instead of silently leaving every result "not assessed".
    pronunciation: PronunciationService.isConfigured()
      ? (PronunciationService.lastRun
          ? {
              lastRunAt: PronunciationService.lastRun.at,
              working: PronunciationService.lastRun.assessed > 0,
              lastError: PronunciationService.lastRun.assessed > 0 ? '' : PronunciationService.lastRun.error
            }
          : { lastRunAt: null, working: null, lastError: '' })
      : { configured: false },
    audioMigration: AudioStorageService.migration,
    timestamp: new Date().toISOString(),
    version: '1.0.0'
  });
});

// Digital Asset Links: proves to Android that the English Hub app and this
// site belong together, so the app opens full screen with no address bar.
// Served on its own because express.static ignores folders starting with a dot.
app.use('/.well-known', express.static(path.join(__dirname, 'public', '.well-known')));

// The Android app for download (public/downloads/EnglishHubFamily.apk), offered
// on the "Ilovani o'rnatish" screen. Sent as a download, never cached for long,
// so a new version reaches students the day it is uploaded.
app.use('/downloads', express.static(path.join(__dirname, 'public', 'downloads'), {
  maxAge: '1h',
  setHeaders: res => res.setHeader('Content-Disposition', 'attachment')
}));

// Static files for frontend
app.use(express.static(path.join(__dirname, 'public')));
// The parents' page, at a short address parents can type: /ota-ona or /parent.
app.get(['/parent', '/ota-ona'], (req, res) => res.sendFile(path.join(__dirname, 'public', 'parent.html')));
// Privacy policy (needed for Sign in with Google and payment providers).
app.get(['/privacy', '/maxfiylik'], (req, res) => res.sendFile(path.join(__dirname, 'public', 'privacy.html')));

// A shared result's page (/r/CODE): never listed by search engines.
app.use('/r/', (req, res, next) => { res.set('X-Robots-Tag', 'noindex, nofollow'); next(); });

// Any non-API GET falls through to the client, so deep links and reloads work.
// Declared after express.static so real files always win.
app.get(/^(?!\/api\/).*/, (req, res, next) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'), err => {
    if (err) next();
  });
});

// ===========================
// ERROR HANDLING
// ===========================

// Multer signals oversized or rejected uploads with its own error type; without
// this they surface as an opaque 500.
app.use((err, req, res, next) => {
  if (err && err.name === 'MulterError') {
    const message =
      err.code === 'LIMIT_FILE_SIZE'
        ? 'Recording is too large — keep answers under 10MB.'
        : `Upload rejected: ${err.message}`;
    return res.status(400).json({ success: false, message });
  }
  next(err);
});

app.use(notFound);
app.use(errorHandler);

// ===========================
// SERVER START
// ===========================

/**
 * The database, named without naming the password.
 *
 * This line used to print the connection credentials to the deploy log on every
 * boot. It meant to print the database name — it took the last "/"-separated
 * segment — but an Atlas URI has no path segment before its query string
 * (mongodb+srv://user:pass@host/?retryWrites=true), so the last segment WAS
 * "user:pass@host", and the password went into the logs of every deployment,
 * readable by anyone who could open the Railway dashboard.
 *
 * Credentials are now stripped before anything is printed, and the fallback is
 * a constant rather than any part of the URI: a parser that fails must not
 * respond by printing the raw string it failed to parse.
 */
const databaseName = (() => {
  try {
    const withoutScheme = MONGODB_URI.replace(/^[a-z+]+:\/\//i, '');
    // Everything before the LAST "@" is credentials. The last one, not the
    // first: a password may contain "@" — correctly it would be
    // percent-encoded, but a password that should have been encoded and was not
    // is exactly the case where a leak must not happen. A host cannot contain
    // "@", so splitting at the last one is always right.
    const hostAndPath = withoutScheme.includes('@')
      ? withoutScheme.slice(withoutScheme.lastIndexOf('@') + 1)
      : withoutScheme;

    const [host, ...rest] = hostAndPath.split('?')[0].split('/');
    const database = rest.filter(Boolean).pop();
    return database ? `${database} @ ${host}` : host || '(default)';
  } catch {
    return '(unknown)';
  }
})();

const server = app.listen(PORT, '0.0.0.0', () => {
  console.log(`
╔════════════════════════════════════════════╗
║   CEFR Speaking Exam Platform              ║
╚════════════════════════════════════════════╝
  Port:        ${PORT}
  Environment: ${process.env.NODE_ENV || 'development'}
  Database:    ${databaseName}
`);

  for (const warning of checkEnvironment()) console.warn(warning);

  console.log(
    `  Reminder: Railway routes your public domain to a specific target port.\n` +
    `  If the site returns 502 while this process is healthy, that target port\n` +
    `  does not match ${PORT}. Settings → Networking → domain → Target port.\n`
  );
});

/*
 * A clean stop (2026-12-11). Railway stops the old copy of the server with SIGTERM whenever a
 * new version goes live. There was no handler, so the process was killed in the middle of its
 * work and ended with an error code: Railway marked that old copy as failed and sent a
 * "Deployment crashed" email within seconds of every update, and students in the middle of a
 * vocabulary test lost it. Now the test clocks stop (the tests are kept in the database as the
 * students answer, and the new copy carries them on) and the process ends normally at once.
 * At once, not after a pause: Railway may kill the old copy right after SIGTERM, and a process
 * killed that way is again counted as a crash. Every answer is already written as it comes.
 */
let stopping = false;
function stop(signal) {
  if (stopping) return;
  stopping = true;
  console.log(`${signal}: stopping — vocabulary tests are handed to the new server`);
  vocabRace.freeze();
  server.close();
  process.exit(0);
}
process.on('SIGTERM', () => stop('SIGTERM'));
process.on('SIGINT', () => stop('SIGINT'));

export default app;
