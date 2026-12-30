const Cart = require('../models/Cart');
const Course = require('../models/Course');

async function viewCart(req, res) {
  res.json(await Cart.getCart(req.user.id));
}

async function addToCart(req, res) {
  const { courseId } = req.body;
  const course = await Course.findById(courseId);

  if (!course) return res.status(404).json({ message: 'Course not found' });
  if (course.seats < 1) return res.status(400).json({ message: 'Course is full' });
  if (await Cart.isEnrolled(req.user.id, courseId)) {
    return res.status(400).json({ message: 'Already enrolled' });
  }

  try {
    await Cart.add(req.user.id, courseId);
  } catch (err) {
    if (err.code === 'ER_DUP_ENTRY') {
      return res.status(400).json({ message: 'Already in cart' });
    }
    throw err;
  }

  res.status(201).json(await Cart.getCart(req.user.id));
}

async function removeFromCart(req, res) {
  if (!(await Cart.remove(req.user.id, req.params.courseId))) {
    return res.status(404).json({ message: 'Course not in cart' });
  }
  res.json(await Cart.getCart(req.user.id));
}

module.exports = { viewCart, addToCart, removeFromCart };
