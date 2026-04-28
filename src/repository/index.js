const sequelize = require('../config/db');
const User = require('../model/User');
const Job = require('../model/Job');
const Application = require('../model/Application');
const WorkHours = require('../model/WorkHours');
const Feedback = require('../model/Feedback');

// ── Associations ──

// User → Jobs (admin posts jobs)
User.hasMany(Job, { foreignKey: 'postedBy', as: 'postedJobs' });
Job.belongsTo(User, { foreignKey: 'postedBy', as: 'poster' });

// User → Applications
User.hasMany(Application, { foreignKey: 'userId', as: 'applications' });
Application.belongsTo(User, { foreignKey: 'userId', as: 'applicant' });

// Job → Applications
Job.hasMany(Application, { foreignKey: 'jobId', as: 'applications' });
Application.belongsTo(Job, { foreignKey: 'jobId', as: 'job' });

// User → WorkHours
User.hasMany(WorkHours, { foreignKey: 'userId', as: 'workHours' });
WorkHours.belongsTo(User, { foreignKey: 'userId', as: 'worker' });

// Job → WorkHours
Job.hasMany(WorkHours, { foreignKey: 'jobId', as: 'workHours' });
WorkHours.belongsTo(Job, { foreignKey: 'jobId', as: 'job' });

// User → Feedback
User.hasMany(Feedback, { foreignKey: 'userId', as: 'feedbacks' });
Feedback.belongsTo(User, { foreignKey: 'userId', as: 'author' });

// Job → Feedback
Job.hasMany(Feedback, { foreignKey: 'jobId', as: 'feedbacks' });
Feedback.belongsTo(Job, { foreignKey: 'jobId', as: 'job' });

// ── Sync ──
const syncDatabase = async () => {
  try {
    await sequelize.authenticate();
    console.log('✅ Database connected successfully.');
    // Let Java backend manage schema - don't sync here
    console.log('✅ Database connection established (schema managed by Java backend).');
  } catch (error) {
    console.error('❌ Database connection failed:', error.message);
    process.exit(1);
  }
};

module.exports = { sequelize, syncDatabase, User, Job, Application, WorkHours, Feedback };
