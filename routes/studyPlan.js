import express from 'express';
import { linkedCourseStudent } from '../services/CourseHomework.js';
import { isPilot, progress } from '../services/StudyPlan.js';

/**
 * The student's study-plan dashboard ("Mening rejam", 2026-12-01).
 * GET /api/plan/me → { pilot: false } for everyone not in the pilot.
 */
const router = express.Router();

router.get('/me', async (req, res, next) => {
  try {
    const student = await linkedCourseStudent(req.user.id);
    if (!student || !(await isPilot(student))) return res.json({ success: true, data: { pilot: false } });
    res.json({ success: true, data: await progress(student, { userId: req.user.id }) });
  } catch (error) { next(error); }
});

export default router;
