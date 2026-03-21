import { Router } from 'express';
import { verifyTokenAndAdmin } from '../middleware/auth';
import { safeQuery } from '../db/mysql';
import multer from 'multer';
import path from 'path';
import fs from 'fs';

const router = Router();

// --- File Upload Configuration ---
const uploadDir = path.join(__dirname, '../../uploads');
if (!fs.existsSync(uploadDir)) {
  fs.mkdirSync(uploadDir, { recursive: true });
}

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, uploadDir);
  },
  filename: (req, file, cb) => {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1e9);
    cb(null, uniqueSuffix + path.extname(file.originalname));
  },
});

const upload = multer({ storage: storage });

// GET /api/content/courses - List all courses
router.get('/courses', async (req, res) => {
  try {
    const courses = await safeQuery('SELECT * FROM courses ORDER BY created_at DESC');
    res.json(courses);
  } catch (error) {
    res.status(500).json({ message: 'Failed to fetch courses.' });
  }
});

// This entire router is protected and only accessible by admins.
router.use(verifyTokenAndAdmin);

// POST /api/content/courses
router.post('/courses', upload.single('video'), async (req, res) => {
  // If a file was uploaded, construct the URL, otherwise check if a URL string was provided
  const video_url = req.file ? `http://localhost:5001/uploads/${req.file.filename}` : req.body.video_url;
  const { title, description, tutor_name, duration } = req.body;

  if (!title || !description || !video_url) {
    return res.status(400).json({ message: 'Title, description, and video are required.' });
  }

  try {
    await safeQuery('INSERT INTO courses (title, description, video_url, tutor_name, duration) VALUES (?, ?, ?, ?, ?)', [title, description, video_url, tutor_name, duration]);
    res.status(201).json({ message: 'Course created successfully.' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Failed to create course.' });
  }
});

// DELETE /api/content/courses/:id
router.delete('/courses/:id', async (req, res) => {
  try {
    await safeQuery('DELETE FROM courses WHERE id = ?', [req.params.id]);
    res.json({ message: 'Course deleted successfully.' });
  } catch (error) {
    res.status(500).json({ message: 'Failed to delete course.' });
  }
});

// PUT /api/content/courses/:id - Edit course
router.put('/courses/:id', upload.single('video'), async (req, res) => {
  const { title, description, tutor_name, duration } = req.body;
  let { video_url } = req.body;

  if (req.file) {
    video_url = `http://localhost:5001/uploads/${req.file.filename}`;
  }

  try {
    await safeQuery('UPDATE courses SET title = ?, description = ?, video_url = ?, tutor_name = ?, duration = ? WHERE id = ?', [title, description, video_url, tutor_name, duration, req.params.id]);
    res.json({ message: 'Course updated successfully.' });
  } catch (error) {
    res.status(500).json({ message: 'Failed to update course.' });
  }
});

export default router;