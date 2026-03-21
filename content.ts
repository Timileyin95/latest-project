import { Router } from 'express';
import { verifyTokenAndAdmin } from '../middleware/auth';
import { safeQuery } from '../db/mysql';

const router = Router();

// This entire router is protected and only accessible by admins.
router.use(verifyTokenAndAdmin);

// POST /api/content/courses
router.post('/courses', async (req, res) => {
  const { title, description, video_url, tutor_name } = req.body;

  if (!title || !description) {
    return res.status(400).json({ message: 'Title and description are required.' });
  }

  try {
    await safeQuery('INSERT INTO courses (title, description, video_url, tutor_name) VALUES (?, ?, ?, ?)', [title, description, video_url, tutor_name]);
    res.status(201).json({ message: 'Course created successfully.' });
  } catch (error) {
    res.status(500).json({ message: 'Failed to create course.' });
  }
});

export default router;