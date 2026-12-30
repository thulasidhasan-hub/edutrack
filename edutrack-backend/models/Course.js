const { pool } = require('../config/db');

const fields = (c) => [
  c.name, c.description || null, c.price, c.category || null, c.seats, c.image_url || null, c.icon || '📘',
];

async function findAll() {
  const [rows] = await pool.query('SELECT * FROM courses ORDER BY id DESC');
  return rows;
}

async function findById(id) {
  const [rows] = await pool.query('SELECT * FROM courses WHERE id = ?', [id]);
  return rows[0];
}

async function create(course) {
  const [result] = await pool.query(
    'INSERT INTO courses (name, description, price, category, seats, image_url, icon) VALUES (?, ?, ?, ?, ?, ?, ?)',
    fields(course)
  );
  return findById(result.insertId);
}

async function update(id, course) {
  await pool.query(
    'UPDATE courses SET name = ?, description = ?, price = ?, category = ?, seats = ?, image_url = ?, icon = ? WHERE id = ?',
    [...fields(course), id]
  );
  return findById(id);
}

async function remove(id) {
  const [result] = await pool.query('DELETE FROM courses WHERE id = ?', [id]);
  return result.affectedRows > 0;
}

module.exports = { findAll, findById, create, update, remove };