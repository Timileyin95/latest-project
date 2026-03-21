import { Router } from 'express';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { safeQuery } from '../db/mysql';
import { sendOtpEmail, sendPasswordResetEmail } from '../services/email';

const router = Router();

// POST /api/auth/signup
router.post('/signup', async (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({ message: 'Email and password are required.' });
  }

  try {
    // Check if user already exists
    const existingUsers = await safeQuery('SELECT id FROM users WHERE email = ?', [email]) as any[];
    if (existingUsers.length > 0) {
      return res.status(409).json({ message: 'User with this email already exists. Please login.' });
    }

    // Hash password
    const salt = await bcrypt.genSalt(10);
    const password_hash = await bcrypt.hash(password, salt);

    // Save user (default role is 'user')
    await safeQuery('INSERT INTO users (email, password_hash) VALUES (?, ?)', [email, password_hash]);

    res.status(201).json({ message: 'User created successfully. You can now log in.' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error during signup.' });
  }
});

// POST /api/auth/login
router.post('/login', async (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({ message: 'Email and password are required.' });
  }

  try {
    const users = await safeQuery('SELECT * FROM users WHERE email = ?', [email]) as any[];
    if (users.length === 0) {
      return res.status(401).json({ message: 'Invalid credentials.' });
    }

    const user = users[0];

    const isMatch = await bcrypt.compare(password, user.password_hash);
    if (!isMatch) {
      return res.status(401).json({ message: 'Invalid credentials.' });
    }

    // --- OTP Generation and Sending ---
    const otp = Math.floor(100000 + Math.random() * 900000).toString(); // 6-digit OTP
    const expires_at = new Date(Date.now() + 10 * 60 * 1000); // 10 minutes expiry

    // Store OTP in the database
    await safeQuery('INSERT INTO otps (user_id, otp_code, expires_at) VALUES (?, ?, ?)', [user.id, otp, expires_at]);

    // Send OTP to user's email
    await sendOtpEmail(user.email, otp);

    res.status(200).json({ message: 'OTP has been sent to your email for verification.' });

  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error during login.' });
  }
});

// POST /api/auth/verify-otp
router.post('/verify-otp', async (req, res) => {
    const { email, otp } = req.body;

    if (!email || !otp) {
        return res.status(400).json({ message: 'Email and OTP are required.' });
    }

    try {
        const users = await safeQuery('SELECT id, role FROM users WHERE email = ?', [email]) as any[];
        if (users.length === 0) {
            return res.status(404).json({ message: 'User not found.' });
        }
        const user = users[0];

        const otps = await safeQuery(
            'SELECT * FROM otps WHERE user_id = ? AND otp_code = ? AND expires_at > NOW() ORDER BY created_at DESC LIMIT 1',
            [user.id, otp]
        ) as any[];

        if (otps.length === 0) {
            return res.status(400).json({ message: 'Invalid or expired OTP.' });
        }

        // OTP is valid, generate JWT
        const payload = { id: user.id, role: user.role };
        const token = jwt.sign(payload, process.env.JWT_SECRET!, {
            expiresIn: process.env.JWT_EXPIRES_IN || '1d',
        });

        // Clean up used OTP
        await safeQuery('DELETE FROM otps WHERE user_id = ?', [user.id]);

        res.json({
            message: 'Login successful!',
            token,
            user: { id: user.id, email: email, role: user.role }
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error during OTP verification.' });
    }
});

// POST /api/auth/forgot-password
router.post('/forgot-password', async (req, res) => {
  const { email } = req.body;

  if (!email) return res.status(400).json({ message: 'Email is required.' });

  try {
    const users = await safeQuery('SELECT id FROM users WHERE email = ?', [email]) as any[];
    if (users.length === 0) {
      return res.status(404).json({ message: 'User not found.' });
    }
    const user = users[0];

    const otp = Math.floor(100000 + Math.random() * 900000).toString();
    const expires_at = new Date(Date.now() + 10 * 60 * 1000); // 10 mins

    // Store OTP
    await safeQuery('INSERT INTO otps (user_id, otp_code, expires_at) VALUES (?, ?, ?)', [user.id, otp, expires_at]);

    // Send Email
    await sendPasswordResetEmail(email, otp);

    res.json({ message: 'Reset code sent to your email.' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Error processing request.' });
  }
});

// POST /api/auth/reset-password
router.post('/reset-password', async (req, res) => {
  const { email, otp, newPassword } = req.body;

  if (!email || !otp || !newPassword) {
    return res.status(400).json({ message: 'All fields are required.' });
  }

  try {
    const users = await safeQuery('SELECT id FROM users WHERE email = ?', [email]) as any[];
    if (users.length === 0) return res.status(404).json({ message: 'User not found.' });
    const user = users[0];

    const otps = await safeQuery('SELECT * FROM otps WHERE user_id = ? AND otp_code = ? AND expires_at > NOW() ORDER BY created_at DESC LIMIT 1', [user.id, otp]) as any[];
    
    if (otps.length === 0) return res.status(400).json({ message: 'Invalid or expired OTP.' });

    // Update Password
    const salt = await bcrypt.genSalt(10);
    const password_hash = await bcrypt.hash(newPassword, salt);
    await safeQuery('UPDATE users SET password_hash = ? WHERE id = ?', [password_hash, user.id]);
    
    // Clean up OTP
    await safeQuery('DELETE FROM otps WHERE user_id = ?', [user.id]);

    res.json({ message: 'Password reset successfully. You can now login.' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Error resetting password.' });
  }
});

export default router;