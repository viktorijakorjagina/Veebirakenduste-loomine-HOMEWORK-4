const { Pool } = require('pg');

// Connection to the PostgreSQL database
// The values are taken from the .env file
const pool = new Pool({
  host: process.env.DB_HOST,
  port: process.env.DB_PORT,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME
});

// This function creates the tables if they do not exist yet
// It runs every time the server starts
async function initDb() {
    
  // Table with the users
  await pool.query(`
    CREATE TABLE IF NOT EXISTS users (
      id SERIAL PRIMARY KEY,
      email VARCHAR(255) UNIQUE NOT NULL,
      password VARCHAR(255) NOT NULL
    )
  `);

  // Table with the posts (every post has a body and a date)
  await pool.query(`
    CREATE TABLE IF NOT EXISTS posts (
      id SERIAL PRIMARY KEY,
      body TEXT NOT NULL,
      date TIMESTAMP DEFAULT NOW()
    )
  `);

  console.log('Tables are ready');
}

module.exports = { pool, initDb };