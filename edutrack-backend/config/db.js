const mysql = require('mysql2/promise');

const pool = mysql.createPool({
  host: process.env.DB_HOST, port: process.env.DB_PORT || 3306, ssl: process.env.DB_SSL === "true" ? { minVersion: "TLSv1.2" } : undefined,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
});

async function connectDB() {
  try {
    const connection = await pool.getConnection();
    connection.release();
    console.log('MySQL connected');
  } catch (err) {
    console.error('MySQL connection failed:', err.message);
    process.exit(1);
  }
}

module.exports = { pool, connectDB };
