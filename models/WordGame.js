import mongoose from 'mongoose';

/**
 * Word games (2026-12-14, Jamshid: "bolalarning lug'at yodlashini interactive qilamiz"):
 *  - WordMemory: one row per student and word — the word's box (0–5, Leitner) and when it is due again.
 *    The key is "<pack>|<unit id>|<word index>", so every vocabulary book works the same way.
 *  - WordGameStats: one row per student — XP, the daily streak, each game's best score.
 *  - WordExample: one simple example sentence and a synonym (or short English definition) per word of a
 *    unit, made once by the AI and kept (books without synonyms get them this way).
 */
const wordMemorySchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  key: { type: String, required: true },
  pack: { type: String, required: true },
  box: { type: Number, default: 0, min: 0, max: 5 },
  due: { type: String, default: '' },          // YYYY-MM-DD
  right: { type: Number, default: 0 },
  wrong: { type: Number, default: 0 },
  lastAt: { type: Date, default: null }
}, { timestamps: true });
wordMemorySchema.index({ user: 1, key: 1 }, { unique: true });
wordMemorySchema.index({ user: 1, pack: 1 });

const wordGameStatsSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, unique: true },
  xp: { type: Number, default: 0 },
  streak: { type: Number, default: 0 },
  bestStreak: { type: Number, default: 0 },
  lastDay: { type: String, default: '' },
  days: { type: Number, default: 0 },
  games: { type: Number, default: 0 },
  best: { type: Map, of: Number, default: {} },
  daily: { type: Map, of: String, default: {} }     // day → "won:3" / "lost" (the daily word)
}, { timestamps: true });

const wordExampleSchema = new mongoose.Schema({
  pack: { type: String, required: true },
  unit: { type: String, required: true },
  items: [{ i: Number, sentence: String, synonym: String, _id: false }]
}, { timestamps: true });
wordExampleSchema.index({ pack: 1, unit: 1 }, { unique: true });

export const WordMemory = mongoose.models.WordMemory || mongoose.model('WordMemory', wordMemorySchema);
export const WordGameStats = mongoose.models.WordGameStats || mongoose.model('WordGameStats', wordGameStatsSchema);
export const WordExample = mongoose.models.WordExample || mongoose.model('WordExample', wordExampleSchema);
export default { WordMemory, WordGameStats, WordExample };
