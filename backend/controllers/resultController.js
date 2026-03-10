const Result = require('../models/Result');
const Quiz = require('../models/Quiz');

// Get user results
exports.getUserResults = async (req, res) => {
  try {
    const userId = req.params.userId;

    // Check if user is authorized to view these results
    if (req.user.id !== userId && req.user.role !== 'admin') {
      return res.status(403).json({ message: 'Access denied' });
    }

    const results = await Result.find({ userId })
      .populate('quizId', 'title')
      .sort({ createdAt: -1 });

    res.json(results);
  } catch (error) {
    console.error('Error fetching results:', error);
    res.status(500).json({ message: 'Error fetching results', error: error.message });
  }
};

// Get all results (admin only)
exports.getAllResults = async (req, res) => {
  try {
    const results = await Result.find()
      .populate('quizId', 'title')
      .populate('userId', 'name email')
      .sort({ createdAt: -1 });

    res.json(results);
  } catch (error) {
    console.error('Error fetching all results:', error);
    res.status(500).json({ message: 'Error fetching results', error: error.message });
  }
};

module.exports = exports;
