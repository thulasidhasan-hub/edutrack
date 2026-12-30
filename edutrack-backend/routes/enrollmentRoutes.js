const router = require('express').Router();
const { body, param, validationResult } = require('express-validator');
const { protect, adminOnly } = require('../middleware/auth');
const c = require('../controllers/enrollmentController');

function validate(req, res, next) {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ message: errors.array()[0].msg });
  }
  next();
}

const idRule = param('id').isInt({ min: 1 }).withMessage('Invalid enrollment id');

router.use(protect);

router.post('/', c.enroll);
router.get('/', c.myEnrollments);
router.get('/all', adminOnly, c.allEnrollments); // '/:id'-ku mela irukkanum
router.get('/:id', idRule, validate, c.getEnrollment);
router.put(
  '/:id/status',
  adminOnly,
  idRule,
  body('status').isIn(['Enrolled', 'Learning', 'Completed', 'Cancelled']).withMessage('Invalid status'),
  validate,
  c.changeStatus
);

router.delete(
  '/:id/courses/:courseId',
  idRule,
  param('courseId').isInt({ min: 1 }).withMessage('Invalid course id'),
  validate,
  c.removeCourse
);

module.exports = router;