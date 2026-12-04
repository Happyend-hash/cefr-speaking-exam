import mongoose from 'mongoose';

/**
 * Study plan homework the teacher changed from the Admin panel (Jamshid,
 * 2026-12-04: "give me access to delete homework and add homework").
 *
 * The plan's stories and videos live in content/stories and content/videos.
 * A record here changes one item of one book on top of that:
 *   removed: true  → the item is hidden from the plan (its results are kept;
 *                    "Restore" brings it back with them).
 *   added: true    → a new item written in the Admin panel; `data` holds it
 *                    ({ title, youtube, questions } or { title, text, words, questions }).
 * `n` never changes and is never reused, because students' results are stored by it.
 */
const planContentSchema = new mongoose.Schema({
  section: { type: String, enum: ['reading', 'listening'], required: true },
  book: { type: String, required: true },        // 'A2' … (the plan's stories / videos key)
  n: { type: Number, required: true },
  added: { type: Boolean, default: false },
  removed: { type: Boolean, default: false },
  data: { type: mongoose.Schema.Types.Mixed, default: null },
  by: { type: String, default: '' }
}, { timestamps: true });
planContentSchema.index({ section: 1, book: 1, n: 1 }, { unique: true });

export default mongoose.model('PlanContent', planContentSchema);
