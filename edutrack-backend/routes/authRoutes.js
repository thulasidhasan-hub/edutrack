const router = require('express').Router();
const { body, validationResult } = require('express-validator');
const { register, login } = require('../controllers/authController');

function validate(req, res, next) {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ message: errors.array()[0].msg });
  }
  next();
}

const emailRule = body('email').isEmail().withMessage('Enter a valid email');

router.post(
  '/register',
  body('name').trim().notEmpty().withMessage('Name is required'),
  emailRule,
  body('password').isString().isLength({ min: 6 }).withMessage('Password must be at least 6 characters'),
  validate,
  register
);

router.post(
  '/login',
  emailRule,
  body('password').isString().notEmpty().withMessage('Password is required'),
  validate,
  login
);

module.exports = router;
