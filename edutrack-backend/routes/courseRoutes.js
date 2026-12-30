const router = require('express').Router();
const { body, param, validationResult } = require('express-validator');
const { protect, adminOnly } = require('../middleware/auth');
const c = require('../controllers/courseController');

function validate(req, res, next) {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ message: errors.array()[0].msg });
  }
  next();
}

const idRule = param('id').isInt({ min: 1 }).withMessage('Invalid course id');
const courseRules = [
  body('name').trim().notEmpty().withMessage('Name is required'),
  body('price').isFloat({ min: 0 }).withMessage('Price must be 0 or more'),
  body('seats').isInt({ min: 0 }).withMessage('Seats must be 0 or more'),
];

router.get('/', c.listCourses);
router.get('/:id', idRule, validate, c.getCourse);
router.post('/', protect, adminOnly, courseRules, validate, c.createCourse);
router.put('/:id', protect, adminOnly, idRule, courseRules, validate, c.updateCourse);
router.delete('/:id', protect, adminOnly, idRule, validate, c.deleteCourse);

module.exports = router;
