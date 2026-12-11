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

  // Check whether the posts table already exists
  const table = await pool.query(`
    SELECT to_regclass('public.posts') AS name
  `);

  const isNewTable = table.rows[0].name === null;

  // Create the posts table if it does not exist
  await pool.query(`
    CREATE TABLE IF NOT EXISTS posts (
      id SERIAL PRIMARY KEY,
      body TEXT NOT NULL,
      date TIMESTAMP DEFAULT NOW()
    )
  `);

  // Add example posts only when the table is newly created
  if (isNewTable) {
    await pool.query(`
      INSERT INTO posts (body, date)
      VALUES
        ('Homework 4 is too much work', '2022-12-02'),
        ('Do we need to use Vue.js again!', '2022-11-22'),
        ('Anyone knows in which room is the lab today?', '2022-10-02')
    `);
  }

  console.log('Tables are ready');
}

module.exports = { pool, initDb };