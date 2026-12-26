import mongoose from 'mongoose';

/**
 * Holiday homework (Jamshid, 2026-12-26: "allow me set homework for my students during the holiday. Let me put
 * deadline and the set of homework for this deadline. And undone homework should go to those students as reminder
 * to their phone … So I set homework for certain period and they do.").
 *
 * One set per row: a group (level), the days it runs (`from` … `deadline`, Tashkent days), the website homework in
 * it (the same items as the Assign homework window: vocabulary units, grammar units, passages, short videos, Eshit
 * va yoz lessons, Lesley's mocks) and the book homework written as text. Students who have not done everything get
 * a reminder on their phone (services/HolidayReminders.js) unless they turned reminders off in Profil.
 *
 * `live`: false = only the teacher's test profile sees the set and gets its reminders (his rule: new things on the
 * test account first); true = every student of the group.
 * `sentSlots`: the reminder rounds already sent ("2026-12-27@18"), so a restart never sends one twice.
 */
const itemSchema = new mongoose.Schema({
  section: { type: String, required: true },      // vocab | grammar | reading | video | typing | lesley
  key: { type: String, required: true },          // as in the Assign homework window ("essential-2:5", "4", …)
  label: { type: String, default: '' },          // short name the student reads ("Essential Words 2 · Unit 5", "Video 3")
  title: { type: String, default: '' }            // the item's own title, if any ("At the airport")
}, { _id: false });

const holidayHomeworkSchema = new mongoose.Schema({
  level: { type: String, required: true, index: true },
  title: { type: String, default: 'Ta’til vazifasi' },
  from: { type: String, required: true },          // first day, "2026-12-26"
  deadline: { type: String, required: true },      // last day, "2027-01-05"
  items: { type: [itemSchema], default: [] },
  tasks: { type: [String], default: [] },          // book homework, to read (not ticked by the site)
  live: { type: Boolean, default: false },
  remind: { type: Boolean, default: true },
  sentSlots: { type: [String], default: [] },
  // The homework race (2026-12-26, services/HolidayRace.js): each student's animal (kept, so it never changes), one
  // row of done counts per day (yesterday's row gives "+N bugun"), and whether the students see the race
  // (raceLive false = only the teacher and his test profile see it).
  racers: { type: [{ student: String, animal: String, _id: false }], default: [] },
  raceDays: { type: [{ day: String, counts: mongoose.Schema.Types.Mixed, final: Boolean, _id: false }], default: [] },
  raceLive: { type: Boolean, default: false },
  // The last race worked out ({ at, today, rows, baseline }), served at once while a new one is worked out.
  raceSnap: { type: mongoose.Schema.Types.Mixed, default: null },
  createdBy: { type: String, default: '' },
  removedAt: { type: Date, default: null }
}, { timestamps: true });

export default mongoose.model('HolidayHomework', holidayHomeworkSchema);
