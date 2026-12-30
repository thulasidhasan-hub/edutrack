const { pool } = require('../config/db');

const fail = (status, message) => Object.assign(new Error(message), { status, expose: true });

async function withTransaction(work) {
  const db = await pool.getConnection();
  try {
    await db.beginTransaction();
    const result = await work(db);
    await db.commit();
    return result;
  } catch (err) {
    await db.rollback();
    throw err;
  } finally {
    db.release();
  }
}

// cart -> enrollment (ellaam success aaganum, illana ethuvum aagadhu)
function placeFromCart(userId) {
  return withTransaction(async (db) => {
    // same user rendu thadava click pannaalum onnu onna nadakkum
    await db.query('SELECT id FROM users WHERE id = ? FOR UPDATE', [userId]);

    const [items] = await db.query(
      `SELECT c.id, c.name, c.price, c.seats FROM cart_items ci
       JOIN courses c ON c.id = ci.course_id WHERE ci.user_id = ? FOR UPDATE`,
      [userId]
    );
    if (items.length === 0) throw fail(400, 'Cart is empty');

    const full = items.find((c) => c.seats < 1);
    if (full) throw fail(400, `${full.name} is full`);

    const total = items.reduce((sum, c) => sum + Number(c.price), 0);
    const [result] = await db.query(
      'INSERT INTO enrollments (user_id, total_amount) VALUES (?, ?)',
      [userId, total.toFixed(2)]
    );

    for (const c of items) {
      await db.query(
        'INSERT INTO enrollment_items (enrollment_id, course_id, course_name, price) VALUES (?, ?, ?, ?)',
        [result.insertId, c.id, c.name, c.price]
      );
      await db.query('UPDATE courses SET seats = seats - 1 WHERE id = ?', [c.id]);
    }

    await db.query('DELETE FROM cart_items WHERE user_id = ?', [userId]);
    return result.insertId;
  });
}

async function findByUser(userId) {
  const [rows] = await pool.query('SELECT * FROM enrollments WHERE user_id = ? ORDER BY id DESC', [userId]);
  return rows;
}

async function findAll() {
  const [rows] = await pool.query(
    `SELECT e.id, e.status, e.total_amount, u.name AS student,
            GROUP_CONCAT(ei.course_name SEPARATOR ', ') AS courses
     FROM enrollments e
     JOIN users u ON u.id = e.user_id
     JOIN enrollment_items ei ON ei.enrollment_id = e.id
     GROUP BY e.id, e.status, e.total_amount, u.name
     ORDER BY e.id DESC`
  );
  return rows;
}

async function findById(id) {
  const [rows] = await pool.query('SELECT * FROM enrollments WHERE id = ?', [id]);
  if (!rows[0]) return null;
  const [items] = await pool.query(
    'SELECT course_id, course_name, price FROM enrollment_items WHERE enrollment_id = ?',
    [id]
  );
  return { ...rows[0], items };
}

function updateStatus(id, status) {
  return withTransaction(async (db) => {
    const [rows] = await db.query('SELECT status FROM enrollments WHERE id = ? FOR UPDATE', [id]);
    if (!rows[0]) throw fail(404, 'Enrollment not found');
    if (rows[0].status === 'Cancelled') throw fail(400, 'Cancelled enrollment cannot change');

    await db.query('UPDATE enrollments SET status = ? WHERE id = ?', [status, id]);

    if (status === 'Cancelled') {
      // seat thirumba kudukkurom
      await db.query(
        `UPDATE courses c JOIN enrollment_items ei ON ei.course_id = c.id
         SET c.seats = c.seats + 1 WHERE ei.enrollment_id = ?`,
        [id]
      );
    }
  });
}

// student thannoda enrollment-la irundhu oru course-a remove pannuvaar
function removeCourse(userId, id, courseId) {
  return withTransaction(async (db) => {
    const [rows] = await db.query(
      'SELECT status FROM enrollments WHERE id = ? AND user_id = ? FOR UPDATE',
      [id, userId]
    );
    if (!rows[0]) throw fail(404, 'Enrollment not found');
    if (rows[0].status === 'Cancelled') throw fail(400, 'Already cancelled');

    const [items] = await db.query(
      'SELECT course_id, price FROM enrollment_items WHERE enrollment_id = ?',
      [id]
    );
    const item = items.find((i) => i.course_id === Number(courseId));
    if (!item) throw fail(404, 'Course not found in this enrollment');

    if (items.length === 1) {
      // kadaisi course-na record-a azhikkaama Cancelled nu vekkurom
      await db.query("UPDATE enrollments SET status = 'Cancelled' WHERE id = ?", [id]);
    } else {
      await db.query('DELETE FROM enrollment_items WHERE enrollment_id = ? AND course_id = ?', [id, courseId]);
      await db.query('UPDATE enrollments SET total_amount = total_amount - ? WHERE id = ?', [item.price, id]);
    }

    await db.query('UPDATE courses SET seats = seats + 1 WHERE id = ?', [courseId]);
  });
}

module.exports = { placeFromCart, findByUser, findAll, findById, updateStatus, removeCourse };