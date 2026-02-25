const { body, validationResult } = require('express-validator');

// Validation middleware
exports.validate = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({
      success: false,
      errors: errors.array()
    });
  }
  next();
};

// Registration validation rules
exports.registerValidation = [
  body('name').trim().notEmpty().withMessage('Name is required'),
  body('password').isLength({ min: 6 }).withMessage('Password must be at least 6 characters'),
  body('dateOfBirth').notEmpty().withMessage('Date of birth is required'),
  body('timeOfBirth').notEmpty().withMessage('Time of birth is required'),
  body('placeOfBirth').notEmpty().withMessage('Place of birth is required'),
  body('gender').isIn(['Male', 'Female', 'Other']).withMessage('Invalid gender')
];

// Login validation rules
exports.loginValidation = [
  body('password').notEmpty().withMessage('Password is required')
];

// Chat message validation
exports.chatValidation = [
  body('message').trim().notEmpty().withMessage('Message cannot be empty')
];

