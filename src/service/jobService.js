const Job = require('../model/Job');
const User = require('../model/User');

const getAllJobs = async () => {
  return await Job.findAll({
    include: [{ model: User, as: 'poster', attributes: ['id', 'name', 'email'] }],
    order: [['createdAt', 'DESC']]
  });
};

const getJobById = async (id) => {
  return await Job.findByPk(id, {
    include: [{ model: User, as: 'poster', attributes: ['id', 'name', 'email'] }]
  });
};

const createJob = async (jobData) => {
  if (!jobData.title || !jobData.description || !jobData.department) {
    throw new Error('Title, description, and department are required.');
  }
  return await Job.create(jobData);
};

const updateJob = async (id, jobData) => {
  const job = await Job.findByPk(id);
  if (!job) throw new Error('Job not found.');
  return await job.update(jobData);
};

const deleteJob = async (id) => {
  const job = await Job.findByPk(id);
  if (!job) throw new Error('Job not found.');
  await job.destroy();
  return { message: 'Job deleted successfully.' };
};

module.exports = { getAllJobs, getJobById, createJob, updateJob, deleteJob };
