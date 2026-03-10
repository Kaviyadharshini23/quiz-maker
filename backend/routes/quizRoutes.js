const express = require('express');
const router = express.Router();
const quizController = require('../controllers/quizController');
const authMiddleware = require('../middleware/authMiddleware');

// Get all quizzes (public)
router.get('/', quizController.getAllQuizzes);

// Get quiz by ID (public)
router.get('/:id', quizController.getQuizById);

// Submit quiz (requires authentication)
router.post('/submit', authMiddleware, quizController.submitQuiz);

module.exports = router;
