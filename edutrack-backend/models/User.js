const bcrypt = require('bcryptjs');
const { pool } = require('../config/db');

async function findByEmail(email) {
  const [rows] = await pool.query('SELECT * FROM users WHERE email = ?', [email]);
  return rows[0];
}

async function create({ name, email, password }) {
  const hash = await bcrypt.hash(password, 10); // plain password save aagadhu
  const [result] = await pool.query(
    'INSERT INTO users (name, email, password) VALUES (?, ?, ?)',
    [name, email, hash]
  );
  return { id: result.insertId, name, email, role: 'user' };
}

const comparePassword = (typed, hash) => bcrypt.compare(typed, hash);

module.exports = { findByEmail, create, comparePassword };
