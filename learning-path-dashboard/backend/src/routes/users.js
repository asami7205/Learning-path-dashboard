const express = require('express');
const userController = require('../controllers/userController');
const { authenticateToken } = require('../middleware/auth');

const router = express.Router();

// All user routes require authentication
router.use(authenticateToken);

router.get('/dashboard', userController.getDashboard);
router.get('/learning-path', userController.getLearningPath);
router.post('/learning-path', userController.addToLearningPath);
router.delete('/learning-path/:skillId', userController.removeFromLearningPath);
router.put('/learning-path/:skillId/priority', userController.updateLearningPathPriority);

module.exports = router;