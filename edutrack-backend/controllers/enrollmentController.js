const Enrollment = require('../models/Enrollment');

async function enroll(req, res) {
  const id = await Enrollment.placeFromCart(req.user.id);
  res.status(201).json(await Enrollment.findById(id));
}

async function myEnrollments(req, res) {
  res.json(await Enrollment.findByUser(req.user.id));
}

async function allEnrollments(req, res) {
  res.json(await Enrollment.findAll());
}

async function getEnrollment(req, res) {
  const enrollment = await Enrollment.findById(req.params.id);
  // vera student-oda data paakka mudiyadhu
  if (!enrollment || enrollment.user_id !== req.user.id) {
    return res.status(404).json({ message: 'Enrollment not found' });
  }
  res.json(enrollment);
}

async function changeStatus(req, res) {
  await Enrollment.updateStatus(req.params.id, req.body.status);
  res.json(await Enrollment.findById(req.params.id));
}

async function removeCourse(req, res) {
  await Enrollment.removeCourse(req.user.id, req.params.id, req.params.courseId);
  res.json({ message: 'Course removed' });
}

module.exports = { enroll, myEnrollments, allEnrollments, getEnrollment, changeStatus, removeCourse };