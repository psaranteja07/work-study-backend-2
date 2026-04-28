const workHoursService = require('../service/workHoursService');

const getWorkHours = async (req, res) => {
  try {
    let workHours;
    if (req.user.role === 'ADMIN') {
      workHours = await workHoursService.getAllWorkHours();
    } else {
      workHours = await workHoursService.getWorkHoursByUser(req.user.id);
    }
    res.json(workHours);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const logWorkHours = async (req, res) => {
  try {
    const data = { ...req.body, userId: req.user.id };
    const entry = await workHoursService.logWorkHours(data);
    res.status(201).json(entry);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

const deleteWorkHours = async (req, res) => {
  try {
    const result = await workHoursService.deleteWorkHours(req.params.id, req.user.id);
    res.json(result);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

module.exports = { getWorkHours, logWorkHours, deleteWorkHours };
