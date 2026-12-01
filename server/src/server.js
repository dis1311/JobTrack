import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import morgan from 'morgan';
import { connectDB, getDbStatus } from './config/db.js';
import { storage } from './data/storageAdapter.js';

import jobRoutes from './routes/jobRoutes.js';
import companyRoutes from './routes/companyRoutes.js';
import interviewRoutes from './routes/interviewRoutes.js';
import resumeRoutes from './routes/resumeRoutes.js';
import reminderRoutes from './routes/reminderRoutes.js';
import analyticsRoutes from './routes/analyticsRoutes.js';
import authRoutes from './routes/authRoutes.js';

const app = express();
const PORT = process.env.PORT || 5000;

// Middlewares
app.use(cors());
app.use(express.json({ limit: '5mb' }));
app.use(morgan('dev'));

// Root endpoint
app.get('/', (req, res) => {
  res.json({
    status: 'online',
    appName: 'JobTrack API',
    version: '1.0.0',
    endpoints: '/api/status',
  });
});

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/jobs', jobRoutes);
app.use('/api/companies', companyRoutes);
app.use('/api/interviews', interviewRoutes);
app.use('/api/resumes', resumeRoutes);
app.use('/api/reminders', reminderRoutes);
app.use('/api/analytics', analyticsRoutes);

// Health check and DB status
app.get('/api/status', (req, res) => {
  res.json({
    status: 'online',
    appName: 'JobTrack API',
    version: '1.0.0',
    timestamp: new Date().toISOString(),
    db: getDbStatus(),
  });
});

// 404 handler for unknown API routes
app.use('/api/*', (req, res) => {
  res.status(404).json({ success: false, message: `API route not found: ${req.originalUrl}` });
});

// Fallback error handler
app.use((err, req, res, next) => {
  console.error('Server error:', err);
  res.status(err.status || 500).json({
    success: false,
    message: err.message || 'Internal Server Error',
  });
});

// Initialize DB and start server
const startServer = async () => {
  try {
    await connectDB();
    await storage.seedInitialData();

    const server = app.listen(PORT, () => {
      console.log(`====================================================`);
      console.log(`🚀 JobTrack Backend Server running on port ${PORT}`);
      console.log(`📡 API Status endpoint: http://localhost:${PORT}/api/status`);
      console.log(`🗄️ Database Mode: ${getDbStatus().database}`);
      console.log(`====================================================`);
    });

    server.on('error', (err) => {
      if (err.code === 'EADDRINUSE') {
        console.error(`❌ Port ${PORT} is already in use. Close the existing server or set a different PORT in .env.`);
      } else {
        console.error('❌ Server listen error:', err);
      }
      process.exit(1);
    });
  } catch (error) {
    console.error('❌ Failed to initialize server:', error);
    process.exit(1);
  }
};

startServer();
