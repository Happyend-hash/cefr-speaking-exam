import mongoose from 'mongoose';

/**
 * A grammar video lesson the teacher made in the Admin panel (Jamshid,
 * 2026-12-06: "when I click the grammar units I should be able to create
 * grammar unit and upload the video for it").
 *
 * One per level and number: a title, the uploaded video (kept on the Railway
 * volume, GridFS without one) and a 5-question test (4 of 5 passes, like the
 * listening videos). `n` never changes and is never reused, because students'
 * results are stored by it; removing only hides the unit.
 */
const questionSchema = new mongoose.Schema({
  q: { type: String, required: true, maxlength: 300 },
  options: { type: [String], required: true },
  answer: { type: Number, required: true }
}, { _id: false });

const grammarUnitSchema = new mongoose.Schema({
  level: { type: String, required: true },
  n: { type: Number, required: true },
  title: { type: String, required: true, maxlength: 120 },
  video: {
    key: { type: String, default: '' },          // 24-hex id of the stored file
    name: { type: String, default: '' },
    size: { type: Number, default: 0 },
    type: { type: String, default: 'video/mp4' }
  },
  questions: { type: [questionSchema], default: [] },
  removed: { type: Boolean, default: false },
  by: { type: String, default: '' }
}, { timestamps: true });
grammarUnitSchema.index({ level: 1, n: 1 }, { unique: true });

export default mongoose.model('GrammarUnit', grammarUnitSchema);
