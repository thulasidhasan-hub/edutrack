const Course = require('../models/Course');

const notFound = (res) => res.status(404).json({ message: 'Course not found' });

async function listCourses(req, res) {
  res.json(await Course.findAll());
}

async function getCourse(req, res) {
  const course = await Course.findById(req.params.id);
  if (!course) return notFound(res);
  res.json(course);
}

async function createCourse(req, res) {
  res.status(201).json(await Course.create(req.body));
}

async function updateCourse(req, res) {
  if (!(await Course.findById(req.params.id))) return notFound(res);
  res.json(await Course.update(req.params.id, req.body));
}

async function deleteCourse(req, res) {
  if (!(await Course.remove(req.params.id))) return notFound(res);
  res.json({ message: 'Course deleted' });
}

module.exports = { listCourses, getCourse, createCourse, updateCourse, deleteCourse };
