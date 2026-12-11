const express = require('express');
const { pool } = require('../db');

const router = express.Router();

// GET all posts from the database
router.get('/', async (req, res) => {
    try {
        const posts = await pool.query('SELECT * FROM posts');
        res.json(posts.rows);
    } catch (error) {
        console.error('Error fetching posts:', error);
        res.status(500).json({ error: 'Server error' });
    }
});

module.exports = router;