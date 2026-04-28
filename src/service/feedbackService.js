const Feedback = require('../model/Feedback');
const Job = require('../model/Job');
const User = require('../model/User');

const getFeedbackByUser = async (userId) => {
  return await Feedback.findAll({
    where: { userId },
    include: [{ model: Job, as: 'job', attributes: ['id', 'title', 'department'] }],
    order: [['createdAt', 'DESC']]
  });
};

const getAllFeedback = async () => {
  return await Feedback.findAll({
    include: [
      { model: Job, as: 'job', attributes: ['id', 'title', 'department'] },
      { model: User, as: 'author', attributes: ['id', 'name', 'email'] }
    ],
    order: [['createdAt', 'DESC']]
  });
};

const submitFeedback = async (data) => {
  if (!data.jobId || !data.rating) {
    throw new Error('Job and rating are required.');
  }
  return await Feedback.create(data);
};

module.exports = { getFeedbackByUser, getAllFeedback, submitFeedback };
