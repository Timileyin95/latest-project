import express from 'express';
import dotenv from 'dotenv';
import cors from 'cors';
import authRoutes from './routes/auth';
import contentRoutes from './routes/content';
import path from 'path';
import adminRoutes from './routes/admin';
import meetingRoutes from './routes/meetings';

// Load environment variables
dotenv.config();

if (!process.env.JWT_SECRET) {
    console.error("FATAL ERROR: JWT_SECRET environment variable is not defined.");
    process.exit(1);
}

const app = express();
const PORT = process.env.PORT || 5001;

// Middlewares
app.use(cors()); // Allows requests from your frontend
app.use(express.json()); // Parses incoming JSON requests

// API Routes
app.use('/api/auth', authRoutes);
app.use('/api/content', contentRoutes);
app.use('/api/admin', adminRoutes);
app.use('/api/meetings', meetingRoutes);

// Serve Admin Panel - accessible at http://localhost:5001/admin-panel
app.use('/admin-panel', express.static(path.join(__dirname, 'public/admin')));

// Serve Client Frontend - accessible at http://localhost:5001/
app.use('/', express.static(path.join(__dirname, 'public/client')));

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});