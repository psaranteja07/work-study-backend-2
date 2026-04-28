const Application = require('../model/Application');
const Job = require('../model/Job');
const User = require('../model/User');

const getApplicationsByUser = async (userId) => {
  return await Application.findAll({
    where: { userId },
    include: [{ model: Job, as: 'job' }],
    order: [['appliedAt', 'DESC']]
  });
};

const getAllApplications = async () => {
  return await Application.findAll({
    include: [
      { model: Job, as: 'job' },
      { model: User, as: 'applicant', attributes: ['id', 'name', 'email'] }
    ],
    order: [['appliedAt', 'DESC']]
  });
};

const applyForJob = async (userId, jobId) => {
  // Check if job exists
  const job = await Job.findByPk(jobId);
  if (!job) throw new Error('Job not found.');
  if (job.status === 'CLOSED') throw new Error('This job is no longer accepting applications.');

  // Check if already applied
  const existing = await Application.findOne({ where: { userId, jobId } });
  if (existing) throw new Error('You have already applied for this job.');

  return await Application.create({ userId, jobId, appliedAt: new Date() });
};

const updateApplicationStatus = async (id, status) => {
  const application = await Application.findByPk(id);
  if (!application) throw new Error('Application not found.');
  return await application.update({ status });
};

const deleteApplication = async (id, userId) => {
  const application = await Application.findByPk(id);
  if (!application) throw new Error('Application not found.');
  if (application.userId !== userId) throw new Error('Not authorized to delete this application.');
  await application.destroy();
  return { message: 'Application withdrawn successfully.' };
};

module.exports = { getApplicationsByUser, getAllApplications, applyForJob, updateApplicationStatus, deleteApplication };
