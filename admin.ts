import { Router } from 'express';
import { verifyTokenAndAdmin, AuthRequest } from '../middleware/auth';
import { safeQuery, ResultSetHeader } from '../db/mysql';

const router = Router();

// This entire router is protected and only accessible by admins.
router.use(verifyTokenAndAdmin);

// GET /api/admin/users - Get all users
router.get('/users', async (req, res) => {
  try {
    // Exclude password hash from the result
    const users = await safeQuery('SELECT id, email, role, created_at FROM users');
    res.json(users);
  } catch (error) {
    res.status(500).json({ message: 'Failed to fetch users.' });
  }
});

// PUT /api/admin/users/:id/role - Update a user's role
router.put('/users/:id/role', async (req, res) => {
  const { id } = req.params;
  const { role } = req.body;

  if (!role || (role !== 'admin' && role !== 'user')) {
    return res.status(400).json({ message: 'Invalid role specified. Must be "admin" or "user".' });
  }

  try {
    const result = await safeQuery<ResultSetHeader>('UPDATE users SET role = ? WHERE id = ?', [role, id]);
    if (result.affectedRows === 0) {
      return res.status(404).json({ message: 'User not found.' });
    }
    res.json({ message: `User role updated to ${role}.` });
  } catch (error) {
    res.status(500).json({ message: 'Failed to update user role.' });
  }
});

// DELETE /api/admin/users/:id - Delete a user
router.delete('/users/:id', async (req: AuthRequest, res) => {
    const { id } = req.params;
    if (req.user && req.user.id === parseInt(id, 10)) {
        return res.status(400).json({ message: "You cannot delete your own account." });
    }
    const result = await safeQuery<ResultSetHeader>('DELETE FROM users WHERE id = ?', [id]);
    if (result.affectedRows === 0) {
        return res.status(404).json({ message: 'User not found.' });
    }
    res.status(200).json({ message: 'User deleted successfully.' });
});

export default router;