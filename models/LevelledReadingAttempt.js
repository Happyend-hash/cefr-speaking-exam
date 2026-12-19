import mongoose from 'mongoose';

/**
 * One try at a Levelled reading passage (2026-12-19; services/LevelledReading.js): the free practice copy
 * of the Kurs readings in the site's Reading section. Kept apart from the study plan's planTests, so it
 * never counts as Kurs homework.
 */
const schema = new mongoose.Schema({
  user: { type: String, required: true },
  level: { type: String, required: true },
  book: { type: String, default: '' },
  n: { type: Number, required: true },
  percent: { type: Number, required: true },
  right: { type: Number, default: 0 },
  total: { type: Number, default: 0 }
}, { timestamps: true });
schema.index({ user: 1, level: 1 });

export default mongoose.model('LevelledReadingAttempt', schema);
