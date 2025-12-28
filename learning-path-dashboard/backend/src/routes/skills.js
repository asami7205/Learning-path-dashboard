const express = require('express');
const skillsController = require('../controllers/skillsController');
const { authenticateToken, requireAdmin } = require('../middleware/auth');
const { validationRules, handleValidationErrors } = require('../middleware/validation');

const router = express.Router();

// Public routes (no auth required for viewing skills)
router.get('/', skillsController.getAllSkills);
router.get('/categories', skillsController.getCategories);
router.get('/popular', skillsController.getPopularSkills);
router.get('/:id', skillsController.getSkillById);

// Protected routes (admin only)
router.post('/', authenticateToken, requireAdmin, validationRules.createSkill, handleValidationErrors, skillsController.createSkill);

module.exports = router;