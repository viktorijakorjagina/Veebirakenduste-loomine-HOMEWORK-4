// Load the settings from the .env file (this line must be first)
require('dotenv').config();

const express = require('express');
const cors = require('cors');
const { initDb } = require('./db');
const authRoutes = require('./routes/auth');
const postsRoutes = require('./routes/posts');
const cookieParser = require('cookie-parser');

const app = express();

// Allow the browser (Vue app) to send requests to this server
app.use(cors({
  origin: 'http://localhost:5173',
  credentials: true
}));

// Allow the server to read JSON from the requests
app.use(express.json());
app.use(cookieParser());

// A simple route to check that the server works
app.get('/', (req, res) => {
  res.json({ message: 'Server is working' });
});

// Connect our routes
app.use('/auth', authRoutes);
app.use('/posts', postsRoutes);

const PORT = process.env.PORT || 3000;

// First create the tables, then start the server
initDb()
  .then(() => {
    app.listen(PORT, () => {
      console.log(`Server is running on http://localhost:${PORT}`);
    });
  })
  .catch((error) => {
    console.error('Cannot connect to the database:', error.message);
  });