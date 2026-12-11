import mongoose from 'mongoose';

/**
 * A student's own vocabulary test while it runs (practice, homework, Xatolarim), kept in the
 * database as well as in memory (2026-12-11).
 *
 * Students wrote that their vocabulary test "crashed" while they were submitting it. The test
 * lived only in the server's memory, so every time the server restarted (each update of the
 * site, or Railway restarting it) the test in progress was gone: the next answer came back as
 * "poyga topilmadi" and the screen said the result was not saved. Now the questions and the
 * progress are written here as the student goes, and a restarted server picks the test up from
 * the word it stopped at (services/VocabRuns.js).
 *
 * One document per student (a new test replaces the old one). `owner` is the server process
 * running it: only that process writes progress or saves the homework result, so an old
 * process that is shutting down can never save over the new one's work.
 */
const vocabRunSchema = new mongoose.Schema(
  {
    user: { type: String, required: true, unique: true },
    owner: { type: String, required: true },
    code: { type: String, required: true },
    packKey: { type: String, required: true },
    packTitle: { type: String, default: '' },
    unitIds: [String],
    style: { type: String, default: 'track' },
    homework: { type: mongoose.Schema.Types.Mixed, default: null },
    review: { type: Boolean, default: false },
    words: { type: Number, default: 0 },
    qs: { type: [mongoose.Schema.Types.Mixed], default: [] },
    progress: { type: mongoose.Schema.Types.Mixed, default: {} },
    startedAt: { type: Number, default: 0 },
    // Swept a day after the last answer; a test nobody came back to is long given up by then.
    expiresAt: { type: Date, default: () => new Date(Date.now() + 24 * 60 * 60 * 1000) }
  },
  { timestamps: true, minimize: false }
);

vocabRunSchema.index({ expiresAt: 1 }, { expireAfterSeconds: 0 });

export default mongoose.model('VocabRun', vocabRunSchema);
