import mongoose from 'mongoose';

/**
 * Kino (2026-12-06): one part of the level's film. Jamshid makes a 1-hour
 * animated film per level himself; it is cut into 36 parts (3 a week for the
 * 3-month plan). Students watch a part, write its key lines from the sound
 * (dictation) and answer a few plot questions; 80% opens the next part.
 *
 * `lines` are times inside THIS part's video (seconds) with the exact words;
 * `n` never changes, because students' results are stored by it.
 */
const lineSchema = new mongoose.Schema({
  id: { type: String, default: '' },          // stays the same when the line is edited: students' finished lines are kept by it
  start: { type: Number, required: true, min: 0 },
  end: { type: Number, required: true, min: 0 },
  text: { type: String, required: true, maxlength: 240 }
}, { _id: false });

const questionSchema = new mongoose.Schema({
  q: { type: String, required: true, maxlength: 300 },
  options: { type: [String], required: true },
  answer: { type: Number, required: true }
}, { _id: false });

const kinoPartSchema = new mongoose.Schema({
  level: { type: String, required: true },
  n: { type: Number, required: true, min: 1, max: 200 },
  title: { type: String, default: '', maxlength: 120 },
  video: {
    key: { type: String, default: '' },
    name: { type: String, default: '' },
    size: { type: Number, default: 0 },
    duration: { type: Number, default: 0 }
  },
  // A part can also be a stretch of a YouTube film instead of an uploaded video (2026-12-06):
  // then `start`/`end` mark the part inside the film and the lines' times are times in the film.
  youtube: { type: String, default: '' },
  start: { type: Number, default: 0 },
  end: { type: Number, default: 0 },
  lines: { type: [lineSchema], default: [] },
  questions: { type: [questionSchema], default: [] },
  removed: { type: Boolean, default: false },
  by: { type: String, default: '' }
}, { timestamps: true });
kinoPartSchema.index({ level: 1, n: 1 }, { unique: true });

export default mongoose.model('KinoPart', kinoPartSchema);
