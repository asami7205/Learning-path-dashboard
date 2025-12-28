const express = require('express');
const authController = require('../controllers/authController');
const { authenticateToken } = require('../middleware/auth');
const { validationRules, handleValidationErrors } = require('../middleware/validation');

const router = express.Router();

// Public routes
router.post('/login', validationRules.login, handleValidationErrors, authController.login);
router.post('/verify-token', authController.verifyToken);

// Protected routes
router.get('/profile', authenticateToken, authController.getProfile);

module.exports = router;