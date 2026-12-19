import mongoose from 'mongoose';

/**
 * One try at a CEFR books analysis reading (2026-12-19; services/CefrBooks.js): the answers, the sentence the
 * student marked for each, and both scores (right answers, right spots).
 */
const schema = new mongoose.Schema({
  user: { type: String, required: true },
  book: { type: String, required: true },
  item: { type: String, required: true },
  percent: { type: Number, required: true },
  right: { type: Number, default: 0 },
  total: { type: Number, default: 0 },
  spotPercent: { type: Number, default: null },
  spotRight: { type: Number, default: 0 },
  spotTotal: { type: Number, default: 0 },
  answers: { type: [mongoose.Schema.Types.Mixed], default: [] },
  spots: { type: [mongoose.Schema.Types.Mixed], default: [] }
}, { timestamps: true });
schema.index({ user: 1, book: 1 });

export default mongoose.model('CefrBookAttempt', schema);
