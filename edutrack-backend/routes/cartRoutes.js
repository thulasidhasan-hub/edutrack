const router = require('express').Router();
const { body, param, validationResult } = require('express-validator');
const { protect } = require('../middleware/auth');
const c = require('../controllers/cartController');

function validate(req, res, next) {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ message: errors.array()[0].msg });
  }
  next();
}

router.use(protect); // ellaa cart route-kum login venum

router.get('/', c.viewCart);
router.post('/', body('courseId').isInt({ min: 1 }).withMessage('courseId is required'), validate, c.addToCart);
router.delete('/:courseId', param('courseId').isInt({ min: 1 }).withMessage('Invalid course id'), validate, c.removeFromCart);

module.exports = router;
