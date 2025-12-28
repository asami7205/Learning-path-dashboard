const { validationResult } = require('express-validator');

// Middleware to handle validation errors
const handleValidationErrors = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({
      message: 'Validation failed',
      errors: errors.array()
    });
  }
  next();
};

// Validation rules for different endpoints
const validationRules = {
  login: [
    require('express-validator').body('email')
      .isEmail()
      .normalizeEmail()
      .withMessage('Valid email is required'),
    require('express-validator').body('password')
      .notEmpty()
      .withMessage('Password is required')
  ],

  createSkill: [
    require('express-validator').body('name')
      .notEmpty()
      .trim()
      .withMessage('Skill name is required'),
    require('express-validator').body('category')
      .notEmpty()
      .trim()
      .withMessage('Category is required'),
    require('express-validator').body('difficulty_level')
      .isIn(['beginner', 'intermediate', 'advanced'])
      .withMessage('Difficulty must be beginner, intermediate, or advanced'),
    require('express-validator').body('estimated_hours')
      .optional()
      .isInt({ min: 1 })
      .withMessage('Estimated hours must be a positive integer')
  ],

  updateProgress: [
    require('express-validator').body('progress_percentage')
      .optional()
      .isInt({ min: 0, max: 100 })
      .withMessage('Progress percentage must be between 0 and 100'),
    require('express-validator').body('time_spent_hours')
      .optional()
      .isInt({ min: 0 })
      .withMessage('Time spent must be a non-negative integer')
  ]
};

module.exports = {
  handleValidationErrors,
  validationRules
};