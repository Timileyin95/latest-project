import { Router } from 'express';
import { safeQuery } from '../db/mysql';
import { verifyTokenAndAdmin } from '../middleware/auth';
import jwt from 'jsonwebtoken';
import { sendMeetingStatusEmail } from '../../../../src/integrations/supabase/email';

const router = Router();

// Helper to extract user (duplicated for independence)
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

// POST /api/meetings/request - Student requests a meeting
router.post('/request', async (req, res) => {
  const user = getUser(req);
  if (!user) return res.status(401).json({ message: 'Unauthorized' });

  const { topic, description, preferred_date } = req.body;

  if (!topic || !preferred_date) {
    return res.status(400).json({ message: 'Topic and preferred date are required.' });
  }

  try {
    await safeQuery(
      'INSERT INTO meetings (user_id, topic, description, preferred_date) VALUES (?, ?, ?, ?)',
      [user.id, topic, description, preferred_date]
    );
    res.json({ message: 'Meeting requested successfully.' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Failed to request meeting.' });
  }
});

// GET /api/meetings - Admin lists all meetings
router.get('/', verifyTokenAndAdmin, async (req, res) => {
  try {
    const meetings = await safeQuery('SELECT m.*, u.email as user_email FROM meetings m JOIN users u ON m.user_id = u.id ORDER BY m.created_at DESC');
    res.json(meetings);
  } catch (error) {
    res.status(500).json({ message: 'Failed to fetch meetings.' });
  }
});

// PUT /api/meetings/:id - Admin updates status/link
router.put('/:id', verifyTokenAndAdmin, async (req, res) => {
  const { status, meeting_link, preferred_date } = req.body;
  try {
    if (status === 'rescheduled' && preferred_date) {
      await safeQuery('UPDATE meetings SET status = ?, preferred_date = ? WHERE id = ?', [status, preferred_date, req.params.id]);
    } else {
      await safeQuery('UPDATE meetings SET status = ?, meeting_link = ? WHERE id = ?', [status, meeting_link, req.params.id]);
    }

    // Send notification
    const rows = await safeQuery('SELECT m.topic, u.email FROM meetings m JOIN users u ON m.user_id = u.id WHERE m.id = ?', [req.params.id]) as any[];
    if (rows.length > 0) {
      const { topic, email } = rows[0];
      await sendMeetingStatusEmail(email, topic, status, meeting_link, preferred_date);
    }

    res.json({ message: 'Meeting updated successfully.' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Failed to update meeting.' });
  }
});

export default router;