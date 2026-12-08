import mongoose from 'mongoose';

/** A group the teacher added besides A1–C1 (2026-12-08, e.g. "SAT", "IELTS", "Kids"). */
const courseGroupSchema = new mongoose.Schema({
  name: { type: String, required: true, unique: true, trim: true, maxlength: 20 },
  by: { type: String, default: '' }
}, { timestamps: true });

export default mongoose.model('CourseGroup', courseGroupSchema);
