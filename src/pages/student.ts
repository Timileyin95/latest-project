import { Router } from 'express';
import { safeQuery } from '../db/mysql';
import jwt from 'jsonwebtoken';

const router = Router();

// Middleware to extract user from token (simplified for this route)
const getUser = (req: any) => {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1];
  if (!token) return null;
  try {
    return jwt.verify(token, process.env.JWT_SECRET!) as { id: number };
  } catch {
    return null;
  }
};

// POST /api/student/enroll - Verify payment and Enroll
router.post('/enroll', async (req, res) => {
  const user = getUser(req);
  if (!user) return res.status(401).json({ message: 'Unauthorized' });

  const { items } = req.body; // Array of { id, price }

  if (!items || !Array.isArray(items)) {
    return res.status(400).json({ message: 'Invalid items data' });
  }

  try {
    // In a real scenario, you would verify the transaction ID with a payment gateway (e.g., Paystack) here.
    // For now, we verify that the user is authenticated and "process" the payment by recording it.
    
    for (const item of items) {
      // 1. Record Payment (Verified status)
      await safeQuery(
        'INSERT INTO payments (user_id, course_id, amount, status) VALUES (?, ?, ?, ?)',
        [user.id, item.id, item.price, 'completed']
      );

      // 2. Grant Access (Create Enrollment)
      // Using IGNORE to prevent errors if already enrolled
      await safeQuery(
        'INSERT IGNORE INTO enrollments (user_id, course_id) VALUES (?, ?)',
        [user.id, item.id]
      );
    }

    res.json({ message: 'Enrollment successful', success: true });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Enrollment failed' });
  }
});

// GET /api/student/enrollment/:courseId - Check specific course access
router.get('/enrollment/:courseId', async (req, res) => {
  const user = getUser(req);
  if (!user) return res.json({ enrolled: false });

  const results = await safeQuery('SELECT id FROM enrollments WHERE user_id = ? AND course_id = ?', [user.id, req.params.courseId]) as any[];
  res.json({ enrolled: results.length > 0 });
});

// GET /api/student/enrollments - Get all enrolled course IDs for the user
router.get('/enrollments', async (req, res) => {
  const user = getUser(req);
  if (!user) return res.status(401).json({ message: 'Unauthorized' });

  const results = await safeQuery('SELECT course_id FROM enrollments WHERE user_id = ?', [user.id]) as any[];
  const enrolledIds = results.map((r: any) => r.course_id);
  res.json({ enrolledIds });
});

export default router;