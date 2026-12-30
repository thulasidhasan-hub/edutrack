const { pool } = require('../config/db');

async function getCart(userId) {
  const [items] = await pool.query(
    `SELECT c.id AS courseId, c.name, c.price, c.seats
     FROM cart_items ci JOIN courses c ON c.id = ci.course_id
     WHERE ci.user_id = ?`,
    [userId]
  );
  const total = items.reduce((sum, item) => sum + Number(item.price), 0);
  return { items, total: Number(total.toFixed(2)) };
}

async function isEnrolled(userId, courseId) {
  const [rows] = await pool.query(
    `SELECT 1 FROM enrollments e JOIN enrollment_items ei ON ei.enrollment_id = e.id
     WHERE e.user_id = ? AND ei.course_id = ? AND e.status <> 'Cancelled'`,
    [userId, courseId]
  );
  return rows.length > 0;
}

async function add(userId, courseId) {
  await pool.query('INSERT INTO cart_items (user_id, course_id) VALUES (?, ?)', [userId, courseId]);
}

async function remove(userId, courseId) {
  const [result] = await pool.query(
    'DELETE FROM cart_items WHERE user_id = ? AND course_id = ?',
    [userId, courseId]
  );
  return result.affectedRows > 0;
}

module.exports = { getCart, isEnrolled, add, remove };
