const express = require('express');
const router = express.Router();
const adminController = require('../controllers/adminController');
const authMiddleware = require('../middleware/authMiddleware');
const roleMiddleware = require('../middleware/roleMiddleware');

// All routes require authentication and admin role
router.use(authMiddleware);
router.use(roleMiddleware('admin'));

// Create quiz
router.post('/createQuiz', adminController.createQuiz);

// Get all quizzes
router.get('/quizzes', adminController.getAllQuizzes);

// Update quiz
router.put('/updateQuiz/:id', adminController.updateQuiz);

// Delete quiz
router.delete('/deleteQuiz/:id', adminController.deleteQuiz);

module.exports = router;
