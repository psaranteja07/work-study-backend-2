const express = require('express');
const cors = require('cors');
const bcrypt = require('bcryptjs');
require('dotenv').config();

const { syncDatabase, User } = require('./src/repository');
const { authenticate, authorize } = require('./src/middleware/auth');

// Controllers
const authController = require('./src/controller/authController');
const jobController = require('./src/controller/jobController');
const applicationController = require('./src/controller/applicationController');
const workHoursController = require('./src/controller/workHoursController');
const feedbackController = require('./src/controller/feedbackController');

const app = express();
const PORT = process.env.PORT || 5000;

// ── Middleware ──
app.use(cors());
app.use(express.json());

// ── Routes ──

// Auth (public)
app.post('/api/auth/register', authController.register);
app.post('/api/auth/login', authController.login);

// Jobs
app.get('/api/jobs', authenticate, jobController.getAllJobs);
app.get('/api/jobs/:id', authenticate, jobController.getJobById);
app.post('/api/jobs', authenticate, authorize('ADMIN'), jobController.createJob);
app.put('/api/jobs/:id', authenticate, authorize('ADMIN'), jobController.updateJob);
app.delete('/api/jobs/:id', authenticate, authorize('ADMIN'), jobController.deleteJob);

// Applications
app.get('/api/applications', authenticate, applicationController.getApplications);
app.post('/api/applications', authenticate, authorize('STUDENT'), applicationController.applyForJob);
app.put('/api/applications/:id', authenticate, authorize('ADMIN'), applicationController.updateStatus);
app.delete('/api/applications/:id', authenticate, applicationController.deleteApplication);

// Work Hours
app.get('/api/workhours', authenticate, workHoursController.getWorkHours);
app.post('/api/workhours', authenticate, authorize('STUDENT'), workHoursController.logWorkHours);
app.delete('/api/workhours/:id', authenticate, workHoursController.deleteWorkHours);

// Feedback
app.get('/api/feedback', authenticate, feedbackController.getFeedback);
app.post('/api/feedback', authenticate, authorize('STUDENT'), feedbackController.submitFeedback);

// ── Root Endpoint ──
app.get('/', (req, res) => {
  res.json({ 
    message: 'Work-Study API', 
    version: '1.0.0',
    endpoints: {
      auth: '/api/auth/register, /api/auth/login',
      jobs: '/api/jobs',
      applications: '/api/applications',
      workHours: '/api/workhours',
      feedback: '/api/feedback',
      health: '/api/health'
    }
  });
});

// ── Health Check ──
app.get('/api/health', (req, res) => {
  res.json({ status: 'OK', message: 'Work-Study API is running.' });
});

// ── Seed Admin User ──
const seedAdmin = async () => {
  try {
    const adminExists = await User.findOne({ where: { role: 'ADMIN' } });
    if (!adminExists) {
      const hashedPassword = await bcrypt.hash('admin123', 12);
      await User.create({
        name: 'Admin',
        email: 'admin@workstudy.com',
        password: hashedPassword,
        role: 'ADMIN'
      });
      console.log('✅ Default admin created: admin@workstudy.com / admin123');
    }
  } catch (error) {
    console.error('Seed admin error:', error.message);
  }
};

// ── Start Server ──
const startServer = async () => {
  await syncDatabase();
  await seedAdmin();
  app.listen(PORT, () => {
    console.log(`🚀 Server running on http://localhost:${PORT}`);
  });
};

startServer();
