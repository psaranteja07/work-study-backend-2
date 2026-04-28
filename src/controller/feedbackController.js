const feedbackService = require('../service/feedbackService');

const getFeedback = async (req, res) => {
  try {
    let feedback;
    if (req.user.role === 'ADMIN') {
      feedback = await feedbackService.getAllFeedback();
    } else {
      feedback = await feedbackService.getFeedbackByUser(req.user.id);
    }
    res.json(feedback);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const submitFeedback = async (req, res) => {
  try {
    const data = { ...req.body, userId: req.user.id };
    const feedback = await feedbackService.submitFeedback(data);
    res.status(201).json(feedback);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

module.exports = { getFeedback, submitFeedback };
