const applicationService = require('../service/applicationService');

const getApplications = async (req, res) => {
  try {
    let applications;
    if (req.user.role === 'ADMIN') {
      applications = await applicationService.getAllApplications();
    } else {
      applications = await applicationService.getApplicationsByUser(req.user.id);
    }
    res.json(applications);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const applyForJob = async (req, res) => {
  try {
    const { jobId } = req.body;
    if (!jobId) return res.status(400).json({ message: 'Job ID is required.' });
    const application = await applicationService.applyForJob(req.user.id, jobId);
    res.status(201).json(application);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

const updateStatus = async (req, res) => {
  try {
    const { status } = req.body;
    const application = await applicationService.updateApplicationStatus(req.params.id, status);
    res.json(application);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

const deleteApplication = async (req, res) => {
  try {
    const result = await applicationService.deleteApplication(req.params.id, req.user.id);
    res.json(result);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

module.exports = { getApplications, applyForJob, updateStatus, deleteApplication };
