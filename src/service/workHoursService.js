const WorkHours = require('../model/WorkHours');
const Job = require('../model/Job');

const getWorkHoursByUser = async (userId) => {
  return await WorkHours.findAll({
    where: { userId },
    include: [{ model: Job, as: 'job', attributes: ['id', 'title', 'department'] }],
    order: [['date', 'DESC']]
  });
};

const getAllWorkHours = async () => {
  const User = require('../model/User');
  return await WorkHours.findAll({
    include: [
      { model: Job, as: 'job', attributes: ['id', 'title', 'department'] },
      { model: User, as: 'worker', attributes: ['id', 'name', 'email'] }
    ],
    order: [['date', 'DESC']]
  });
};

const logWorkHours = async (data) => {
  if (!data.jobId || !data.date || !data.hoursWorked) {
    throw new Error('Job, date, and hours worked are required.');
  }
  return await WorkHours.create(data);
};

const deleteWorkHours = async (id, userId) => {
  const entry = await WorkHours.findByPk(id);
  if (!entry) throw new Error('Work hours entry not found.');
  if (entry.userId !== userId) throw new Error('Not authorized to delete this entry.');
  await entry.destroy();
  return { message: 'Work hours entry deleted.' };
};

module.exports = { getWorkHoursByUser, getAllWorkHours, logWorkHours, deleteWorkHours };
