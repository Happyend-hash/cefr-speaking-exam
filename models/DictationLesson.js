import mongoose from 'mongoose';

/**
 * A "Listen and Write" lesson (Jamshid, 2026-12-13): the audio of one lesson of his printed
 * Listen and Write book, cut into its sentences so students can play each sentence again and
 * again while they write it in the book. No text is kept and nothing is checked on the site.
 *
 * `source` is the uploaded lesson audio (kept so the sentences can be cut again); each sentence
 * is its own small MP3 clip (`key`) cut from it between `start` and `end` (seconds).
 * `n` never changes and is never reused; removing only hides the lesson.
 */
const sentenceSchema = new mongoose.Schema({
  start: { type: Number, required: true },
  end: { type: Number, required: true },
  key: { type: String, required: true }
}, { _id: false });

const dictationLessonSchema = new mongoose.Schema({
  level: { type: String, required: true },
  n: { type: Number, required: true },
  title: { type: String, required: true, maxlength: 120 },
  source: {
    key: { type: String, default: '' },
    ext: { type: String, default: 'mp3' },
    name: { type: String, default: '' },
    size: { type: Number, default: 0 },
    duration: { type: Number, default: 0 }
  },
  sentences: { type: [sentenceSchema], default: [] },
  minPause: { type: Number, default: 0.7 },
  // The lesson's script, when the teacher uploaded it with the audio: only used to find where the
  // sentences end. Never sent to students.
  script: { type: String, default: '', maxlength: 30000 },
  removed: { type: Boolean, default: false },
  by: { type: String, default: '' }
}, { timestamps: true });
dictationLessonSchema.index({ level: 1, n: 1 }, { unique: true });

export default mongoose.model('DictationLesson', dictationLessonSchema);
