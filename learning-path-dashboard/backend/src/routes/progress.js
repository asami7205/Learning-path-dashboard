const express = require('express');
const progressController = require('../controllers/progressController');
const { authenticateToken } = require('../middleware/auth');
const { validationRules, handleValidationErrors } = require('../middleware/validation');

const router = express.Router();

// All progress routes require authentication
router.use(authenticateToken);

router.get('/', progressController.getUserProgress);
router.get('/stats', progressController.getProgressStats);
router.get('/by-category', progressController.getProgressByCategory);
router.get('/skill/:skillId', progressController.getSkillProgress);
router.put('/skill/:skillId', validationRules.updateProgress, handleValidationErrors, progressController.updateProgress);

module.exports = router;