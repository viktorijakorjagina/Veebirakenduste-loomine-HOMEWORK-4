const express = require('express');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const { pool } = require('../db');

const router = express.Router();

// POST /auth/signup (register a new user)
router.post('/signup', async (req, res) => {
  try {
    const { email, password } = req.body;

    // Check that the user sent both email and password
    if (!email || !password) {
      return res.status(400).json({ error: 'Email and password are required' });
    }

    // Check if a user with this email already exists
    const existing = await pool.query('SELECT id FROM users WHERE email = $1', [email]);
    if (existing.rows.length > 0) {
      return res.status(409).json({ error: 'User with this email already exists' });
    }

    // Make a hash from the password (never save the real password)
    const hashedPassword = await bcrypt.hash(password, 10);

    // Save the new user in the database
    const result = await pool.query(
      'INSERT INTO users (email, password) VALUES ($1, $2) RETURNING id, email',
      [email, hashedPassword]
    );
    const user = result.rows[0];

    // Create a JWT token and send it back to the client
    const token = jwt.sign(
      { id: user.id, email: user.email },
      process.env.JWT_SECRET,
      { expiresIn: '1h' }
    );

    res
      .status(201)
      .cookie('jwt', token, {
        maxAge: 60 * 60 * 1000,
        httpOnly: true,
        sameSite: 'lax'
      })
      .json({ user });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Server error' });
  }
});

// POST /auth/login (log in an existing user)
router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body;

    // Find the user by email
    const result = await pool.query('SELECT id, email, password FROM users WHERE email = $1', [email]);

    // Check if the user exists
    if (result.rows.length === 0) {
      return res.status(401).json({error: 'User is not registered'});
    }

    const user = result.rows[0];

    // Check if the password is correct
    const validPassword = await bcrypt.compare(password, user.password);
    if (!validPassword) {
      return res.status(401).json({ error: 'Incorrect password' });
    }

    // Create a JWT token
    const token = jwt.sign(
      { id: user.id, email: user.email },
      process.env.JWT_SECRET,
      { expiresIn: '1h' }
    );

    // Send the JWT as a cookie
    res
      .status(200)
      .cookie('jwt', token, {
        maxAge: 60 * 60 * 1000,
        httpOnly: true,
        sameSite: 'lax'
      })
      .json({user: { id: user.id, email: user.email } });

    } catch (error) {
    console.error(error.message);
    res.status(500).json({ error: 'Server error' });
  }
});

// GET /auth/logout
router.get('/logout', (req, res) => {
  res
    .status(202)
    .clearCookie('jwt')
    .json({message: 'Logged out successfully' });
});

// GET /auth/check - check if the user is logged in
router.get('/check', (req, res) => {
    // Get the JWT token from the cookie
    const token = req.cookies.jwt;

    // Check if the token exists
    if (!token) {
        return res.status(401).json({ loggedIn: false });
    }

    try {
        // Check if the token is valid
        jwt.verify(token, process.env.JWT_SECRET);

        // The user is logged in
        res.json({ loggedIn: true });

    } catch (error) {
        // The token is invalid or expired
        res.status(401).json({ loggedIn: false });
    }
});

module.exports = router;