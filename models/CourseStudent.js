import mongoose from 'mongoose';
import { announceWrites } from '../services/CourseChanges.js';

/**
 * A child in the teacher's course, as their parents see them.
 *
 * Separate from website accounts on purpose: a child does not need to use the
 * website for their parents to follow their progress.
 *
 * Families: brothers and sisters share one family (familyId) and one 6-digit
 * parent code, so their parents type one code and see all their children.
 * A child added on their own is a family of one (familyId = their own id).
 *
 * After each lesson the teacher enters the homework results: the types that
 * were given (vocabulary, grammar, listening, reading, speaking, writing) and
 * a percent for each. Those feed the child's page and the monthly ranking.
 *
 * The photo is kept here, small (resized in the browser before upload), and
 * is served only to the teacher and to that child's parents.
 */

/** The CEFR groups every school has. */
export const CEFR_LEVELS = ['A1', 'A2', 'B1', 'B2', 'C1'];
/**
 * Every group: the CEFR ones, then the teacher's own (2026-12-08, e.g. "SAT"), added in the Admin panel
 * (models/CourseGroup.js, services/CourseGroups.js). One live list: the teacher's groups are pushed into
 * this same array when they are loaded or added, so every module that imported it sees them.
 */
export const LEVELS = [...CEFR_LEVELS];
const LEVEL_CHECK = { validator: v => LEVELS.includes(v), message: 'Unknown group: {VALUE}' };
export const SKILLS = ['vocabulary', 'grammar', 'listening', 'reading', 'speaking', 'writing'];
/** Attendance marks (Jamshid's choice): came, came late, missed. */
export const ATTENDANCE = ['present', 'late', 'absent'];

const percent = { type: Number, min: 0, max: 100, default: null };

/** One homework (or class test): a date, the level, and a percent per type given. */
const resultSchema = new mongoose.Schema({
  date: { type: Date, required: true },
  title: { type: String, trim: true, maxlength: 80, default: '' },
  level: { type: String, validate: LEVEL_CHECK, required: true },
  skills: {
    vocabulary: percent,
    grammar: percent,
    listening: percent,
    reading: percent,
    speaking: percent,
    writing: percent
  }
}, { _id: true, timestamps: true });

/** One lesson day: "2026-10-09" (Tashkent date) and how the child was marked. */
const attendanceSchema = new mongoose.Schema({
  date: { type: String, required: true, match: /^\d{4}-\d{2}-\d{2}$/ },
  status: { type: String, enum: ATTENDANCE, required: true },
  // Set by the homework (Jamshid, 2026-10-24), not by the roll call: a child
  // with homework that day came; the rest of the group did not. A roll call
  // always wins over it.
  auto: { type: Boolean, default: undefined }
}, { _id: false });

/** A payment towards one month ("2026-10"). Several can add up (part payments). */
/**
 * A payment towards one month ("2026-10"). Several can add up (part payments),
 * and a payment can be for a month still to come (paid in advance).
 * Payments are NEVER deleted (Jamshid, 2026-10-23): one typed by mistake is
 * marked voided — kept and shown crossed out, with the reason, but not counted.
 */
const paymentSchema = new mongoose.Schema({
  month: { type: String, required: true, match: /^\d{4}-\d{2}$/ },
  amount: { type: Number, required: true, min: 1 },
  paidAt: { type: Date, default: Date.now },
  note: { type: String, trim: true, maxlength: 80, default: '' },
  voidedAt: { type: Date, default: null },
  voidReason: { type: String, trim: true, maxlength: 120, default: '' }
}, { _id: true, timestamps: true });

/**
 * Vocabulary units (Jamshid, 2026-10-21): each level has a number of units
 * (20 by default, set in the admin panel) and a general test at the end.
 * Every unit result is kept; the newest one for a unit is its current result.
 * A general test adds a result to every unit it covers, so it replaces the
 * current results, while the earlier unit results stay in the history.
 */
const vocabResultSchema = new mongoose.Schema({
  level: { type: String, validate: LEVEL_CHECK, required: true },
  // The book the unit belongs to (a pack key) when a level studies several
  // books (2026-10-24). Absent on results saved before: they belong to the
  // level's first book.
  book: { type: String, default: undefined },
  unit: { type: Number, required: true, min: 1, max: 200 },   // up to 200: English Vocabulary in Use has 101 units
  percent: { type: Number, required: true, min: 0, max: 100 },
  date: { type: String, required: true, match: /^\d{4}-\d{2}-\d{2}$/ },
  source: { type: String, enum: ['unit', 'general'], default: 'unit' },
  // 'online' = the student took it on the website ("Uyga vazifani topshirish"); 'teacher' = typed in by the teacher
  via: { type: String, enum: ['teacher', 'online'], default: 'teacher' },
  test: { type: mongoose.Schema.Types.ObjectId },    // the general test it came from
  // an online test: how many words it asked, which were missed, and which of
  // those the student has since learnt in "Xatolarim" (each one raises percent)
  total: { type: Number, default: undefined },
  missed: { type: [String], default: undefined },
  recovered: { type: [String], default: undefined }
}, { _id: true, timestamps: true });

const vocabTestSchema = new mongoose.Schema({
  level: { type: String, validate: LEVEL_CHECK, required: true },
  book: { type: String, default: undefined },         // the book whose units it tested (see vocabResultSchema)
  date: { type: String, required: true, match: /^\d{4}-\d{2}-\d{2}$/ },
  percent: { type: Number, required: true, min: 0, max: 100 },
  perUnit: { type: Boolean, default: false },         // a result per unit, or one overall result for all
  via: { type: String, enum: ['teacher', 'online'], default: 'teacher' },
  // an online test: how many words it asked, which were missed, and which of
  // those the student has since learnt in "Xatolarim" (each one raises percent)
  total: { type: Number, default: undefined },
  missed: { type: [String], default: undefined },
  recovered: { type: [String], default: undefined }
}, { _id: true, timestamps: true });

/**
 * A weekend resubmission of one vocabulary unit (Jamshid, 2026-12-12): on
 * Saturday and Sunday (Tashkent) a student may resubmit each unit that has a
 * result once that week. Every resubmission is kept here (the week's chance is
 * used) and its score is also saved as the unit's new result in vocab, higher
 * or lower — students may forget words; the earlier results stay as history.
 * `week`: the Saturday of that weekend (YYYY-MM-DD).
 */
const vocabRetakeSchema = new mongoose.Schema({
  level: { type: String, validate: LEVEL_CHECK, required: true },
  book: { type: String, default: undefined },
  unit: { type: Number, required: true, min: 1, max: 200 },
  date: { type: String, required: true, match: /^\d{4}-\d{2}-\d{2}$/ },
  week: { type: String, required: true, match: /^\d{4}-\d{2}-\d{2}$/ },
  percent: { type: Number, required: true, min: 0, max: 100 },
  before: { type: Number, min: 0, max: 100, default: null },
  raised: { type: Boolean, default: false }
}, { _id: true, timestamps: true });

/**
 * One stretch of a student's time in the course (Jamshid, 2026-10-27): from a
 * month, to a month (null while it goes on), in one group at one fee. Moving
 * group or changing the fee starts a new period from that month, so earlier
 * months keep the group and fee they really had; leaving closes the last one.
 * The monthly register is read from these.
 */
const periodSchema = new mongoose.Schema({
  from: { type: String, required: true, match: /^\d{4}-\d{2}$/ },
  to: { type: String, default: null, match: /^\d{4}-\d{2}$/ },
  level: { type: String, validate: LEVEL_CHECK, required: true },
  fee: { type: Number, min: 0, default: null }
});

/**
 * One speaking attempt of the student's linked website account (2026-11-10),
 * copied here so the teacher's record stays even if the student deletes the
 * attempt on the website. Kept current from the attempt itself (re-marks,
 * expert reviews) by services/CourseSpeaking.js.
 */
const speakingSchema = new mongoose.Schema({
  result: { type: mongoose.Schema.Types.ObjectId, required: true },
  user: { type: mongoose.Schema.Types.ObjectId },
  exam: { type: mongoose.Schema.Types.ObjectId },
  title: { type: String, default: '' },
  mode: { type: String, enum: ['mock', 'practice'], default: 'mock' },
  part: { type: String, default: '' },
  status: { type: String, enum: ['marking', 'completed'], default: 'marking' },
  score: { type: Number, default: null },
  level: { type: String, default: '' },
  bands: { part11: Number, part12: Number, part2: Number, part3: Number },
  expert: { type: Boolean, default: false },
  at: Date,
  /** The student deleted it on the website; the teacher still sees it. */
  deletedAt: { type: Date, default: null }
}, { _id: false });

/** A homework the teacher marked by hand in the study plan: a section, a %, a day. */
const planMarkSchema = new mongoose.Schema({
  level: { type: String, validate: LEVEL_CHECK, required: true },
  section: { type: String, enum: ['vocab', 'grammar', 'listening', 'reading', 'writing', 'speaking'], required: true },
  label: { type: String, trim: true, maxlength: 80, default: '' },
  date: { type: String, required: true, match: /^\d{4}-\d{2}-\d{2}$/ },
  percent: { type: Number, required: true, min: 0, max: 100 },
  note: { type: String, trim: true, maxlength: 200, default: '' },
  // The plan lesson it was set for (2026-12-18: the teacher's box in the main Study plan view); absent on older marks.
  lesson: { type: Number, min: 1, default: undefined },
  by: { type: String, default: '' }
}, { timestamps: true });

/** One attempt at a study-plan test the site marks itself (a reading story; later grammar and videos). */
const planTestSchema = new mongoose.Schema({
  level: { type: String, validate: LEVEL_CHECK, required: true },
  section: { type: String, enum: ['grammar', 'listening', 'reading', 'speaking', 'kino'], required: true },
  item: { type: Number, required: true, min: 1 },   // the story / unit / video number; speaking: the question's place in its track
  percent: { type: Number, required: true, min: 0, max: 100 },
  right: { type: Number, default: 0 },
  total: { type: Number, default: 0 },
  // Speaking bank (2026-12-02): which question ("<examId>:<taskNumber>"), its band and the feedback.
  key: { type: String, default: '' },
  part: { type: String, default: '' },
  band: { type: Number, default: null },
  max: { type: Number, default: null },
  transcript: { type: String, default: '', maxlength: 4000 },
  feedback: { type: String, default: '', maxlength: 600 },
  tip: { type: String, default: '', maxlength: 400 },
  audioKey: { type: String, default: null },
  seconds: { type: Number, default: null },
  date: { type: String, required: true, match: /^\d{4}-\d{2}-\d{2}$/ }
}, { timestamps: true });

/**
 * Speaking homework with Lesley (2026-12-11, services/LesleyMocks.js): one
 * attempt at one mock, with each recorded answer and its score. The mock is
 * { part, mock }: Part 1.2 of Speaking Mock 3 is part '1.2', mock 3. `by` is
 * 'lesley' (the live AI teacher) or 'page' (recorded on the page without her).
 */
const lesleyAnswerSchema = new mongoose.Schema({
  i: { type: Number, required: true, min: 1 },        // the question's place in the mock
  key: { type: String, default: '' },                 // "<examId>:<taskNumber>"
  band: { type: Number, required: true, min: 0 },
  max: { type: Number, default: 5 },
  transcript: { type: String, default: '', maxlength: 4000 },
  feedback: { type: String, default: '', maxlength: 600 },
  tip: { type: String, default: '', maxlength: 400 },
  audioKey: { type: String, default: null },
  seconds: { type: Number, default: null },
  at: { type: Date, default: Date.now }
}, { _id: false });
const speakingMockSchema = new mongoose.Schema({
  level: { type: String, validate: LEVEL_CHECK, required: true },
  part: { type: String, default: '1.1' },               // the speaking part: 1.1 (A2), 1.2 and 2 (B1), 2 and 3 (B2)
  mock: { type: Number, required: true, min: 1 },
  title: { type: String, default: '' },
  by: { type: String, enum: ['lesley', 'page'], default: 'lesley' },
  startedAt: { type: Date, default: Date.now },
  finishedAt: { type: Date, default: null },
  score: { type: Number, default: null },             // average band of the answers, out of the part's maximum (5; Part 3: 6)
  passed: { type: Boolean, default: false },
  date: { type: String, default: null },              // Tashkent day it was finished
  answers: [lesleyAnswerSchema]
});

/** A unit the teacher marked as passed ("O'tdi deb belgilash"). */
const planPassedSchema = new mongoose.Schema({
  level: { type: String, validate: LEVEL_CHECK, required: true },
  section: { type: String, required: true },
  book: { type: String, default: '' },
  unit: { type: Number, required: true },
  note: { type: String, trim: true, maxlength: 200, default: '' },
  by: { type: String, default: '' },
  at: { type: Date, default: Date.now }
});

const courseStudentSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true, maxlength: 80 },
  level: { type: String, validate: LEVEL_CHECK, default: 'A1' },
  /** Brothers and sisters share it. Empty on children added before families existed: their own id is used. */
  familyId: { type: mongoose.Schema.Types.ObjectId, index: true },
  /** The code the teacher gives the parents. Six digits; the same for the whole family. */
  parentCode: { type: String, required: true, match: /^\d{6}$/, index: true },
  /** Raised when the family's code is changed, so phones that remembered the old one are signed out. */
  codeVersion: { type: Number, default: 1 },
  active: { type: Boolean, default: true },
  photo: {
    data: Buffer,
    contentType: String,
    updatedAt: Date
  },
  results: [resultSchema],
  attendance: [attendanceSchema],
  /** What this child pays a month, in so'm (siblings may have a discount). Empty = not set. */
  monthlyFee: { type: Number, min: 0, default: null },
  payments: [paymentSchema],
  /**
   * Free months (Jamshid, 2026-12-28): some students study without paying. Each span runs from a month to a
   * month (to = null while it goes on). In those months the student owes nothing: they are left out of
   * "to pay", "still owed" and the payment email. "Make paying" ends the span, so earlier free months stay free.
   * Students saved before this have none: they pay as before.
   */
  freePeriods: [new mongoose.Schema({
    from: { type: String, required: true, match: /^\d{4}-\d{2}$/ },
    to: { type: String, default: null, match: /^\d{4}-\d{2}$/ }
  }, { _id: false })],
  vocab: [vocabResultSchema],
  vocabTests: [vocabTestSchema],
  vocabRetakes: [vocabRetakeSchema],
  speaking: [speakingSchema],
  lastParentVisit: Date,
  /**
   * The student's website account (Gmail), typed in by the teacher. Links the
   * course student to the account, so the account sees "Uyga vazifani
   * topshirish" in Vocabulary test and its results land here by themselves.
   */
  accountEmail: { type: String, trim: true, lowercase: true, default: '', index: true },
  /**
   * The student's own 6-digit sign-in code (2026-12-04, services/StudentLogin.js):
   * with the Gmail above it signs in to the website. The teacher sees it in
   * the Admin panel; the student cannot change it. Never shown to parents.
   */
  loginCode: { type: String, match: /^\d{6}$/ },
  // The teacher's own reminder about this student (2026-11-08). Only the teacher panel shows it — never the parents' page.
  teacherNote: { type: String, trim: true, maxlength: 1000, default: '' },
  teacherNoteAt: { type: Date, default: null },
  /** "Removed" in the admin panel: hidden everywhere, but kept so its payments are never lost. */
  removedAt: { type: Date, default: null },
  /** Why they left, typed when removing (optional): shown in the archive. */
  leftReason: { type: String, trim: true, maxlength: 120, default: '' },
  /** Membership periods, oldest first (see periodSchema). */
  periods: [periodSchema],
  /**
   * The A1→B2 study plan (2026-12-01; content/studyPlan.js, services/StudyPlan.js).
   * `studyPlan`: this student uses the new dashboard (pilot; the teacher's test
   * profile always does). `planStart`: the day their level's plan started,
   * when the teacher changed it (else the start of their current level).
   * `planMarks`: one % per homework the teacher marks by hand.
   * `planPassed`: units the teacher marked "o'tdi".
   */
  studyPlan: { type: Boolean, default: false },
  planStart: { type: String, default: null, match: /^\d{4}-\d{2}-\d{2}$/ },
  planMarks: [planMarkSchema],
  planPassed: [planPassedSchema],
  planTests: [planTestSchema],
  // Lesley's speaking mocks (A2, 2026-12-11): every attempt, finished or not, with its answers.
  speakingMocks: [speakingMockSchema],
  // Kino (2026-12-07): the film sentences a student has written correctly — done for good, never asked again.
  // The teacher's test profile only (2026-12-08): the level the student site shows, to check every level.
  // Empty = the real level. Never shown to the teacher's lists; results are kept per level as usual.
  testLevel: { type: String, validate: { validator: v => v === '' || LEVELS.includes(v) }, default: '' },
  kinoDone: [new mongoose.Schema({ level: { type: String, required: true }, n: { type: Number, required: true }, id: { type: String, required: true }, at: { type: Date, default: Date.now } }, { _id: false })],
  createdBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' }
}, { timestamps: true });

courseStudentSchema.virtual('family').get(function family() {
  return String(this.familyId || this._id);
});

// The list kept in memory reads a student again after any write (2026-12-23).
announceWrites(courseStudentSchema);

export default mongoose.model('CourseStudent', courseStudentSchema);
