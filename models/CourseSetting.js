import mongoose from 'mongoose';

/**
 * Settings of the teacher's course, kept in one document (key "course").
 * unitsPerLevel: how many vocabulary units each level has (20 when not set).
 */
const courseSettingSchema = new mongoose.Schema({
  key: { type: String, required: true, unique: true, default: 'course' },
  unitsPerLevel: { type: Map, of: Number, default: {} },
  /** The vocabulary book each level studies (a Vocabulary test pack key, e.g. "destination-b1"). Its units are the level's units. */
  booksPerLevel: { type: Map, of: String, default: {} },
  /** Several books per level (2026-10-24), in order: { B1: ['destination-b1', 'essential-3'] }. Replaces booksPerLevel once saved. */
  levelBooks: { type: Map, of: [String], default: {} },
  /**
   * Homework paused for a group (2026-12-17, national holidays): { level, from, to } Tashkent days; `to` is the
   * day it was turned back on (null while paused). Paused days don't count on the study plan's clock.
   */
  planPauses: { type: [{ level: String, from: String, to: { type: String, default: null }, by: { type: String, default: '' }, _id: false }], default: [] },
  /**
   * The teacher's own homework per lesson (2026-12-19, the Admin panel's "Assign homework"): per level, the
   * lesson each changed item is set for, the lessons' book homework notes, and whether every student follows
   * it or only the test profile (services/PlanAssign.js).
   */
  planAssign: { type: mongoose.Schema.Types.Mixed, default: {} },
  /** The daily payment email: when it was last sent. */
  paymentReportAt: { type: Date, default: null },
  /** The Tashkent day ("2026-10-23") the automatic evening email last went. */
  paymentReportAutoDay: { type: String, default: '' }
}, { timestamps: true });

export default mongoose.model('CourseSetting', courseSettingSchema);
