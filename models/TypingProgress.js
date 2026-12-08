import mongoose from 'mongoose';

/**
 * "Eshit va yoz" (Listen & Type, 2026-12-08): a student's best run of one lesson of one level.
 * A lesson is done once all its sentences were played through; a level is reached when all of
 * its lessons are done.
 */
const typingProgressSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  level: { type: String, required: true },
  lesson: { type: Number, required: true },
  best: { type: Number, default: 0 },          // best score of a run
  last: { type: Number, default: 0 },
  bestStreak: { type: Number, default: 0 },
  firstTry: { type: Number, default: 0 },      // sentences right at the first check (best run)
  total: { type: Number, default: 0 },
  seconds: { type: Number, default: 0 },       // practice time of the best run
  plays: { type: Number, default: 0 },
  doneAt: { type: Date, default: null }
}, { timestamps: true });
typingProgressSchema.index({ user: 1, level: 1, lesson: 1 }, { unique: true });

export default mongoose.model('TypingProgress', typingProgressSchema);
