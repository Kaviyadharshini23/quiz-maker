const express = require('express');
const router = express.Router();
const resultController = require('../controllers/resultController');
const authMiddleware = require('../middleware/authMiddleware');
const roleMiddleware = require('../middleware/roleMiddleware');

// Get user results (requires authentication)
router.get('/:userId', authMiddleware, resultController.getUserResults);

// Get all results (admin only)
router.get('/admin/all', authMiddleware, roleMiddleware('admin'), resultController.getAllResults);

module.exports = router;
