const express = require('express');
const { pool } = require('../db');
const jwt = require('jsonwebtoken');

const router = express.Router();

// Check if the user is logged in
function requireAuth(req, res, next) {
    // Get the JWT token from the browser cookie
    const token = req.cookies.jwt;

    // If there is no token, the user is not logged in
    if (!token) {
        return res.status(401).json({ error: 'Not logged in' });
    }

    try {
        // Check if the token is valid and has not expired
        jwt.verify(token, process.env.JWT_SECRET);

        // If the token is valid, continue to the requested function
        next();

    } catch (error) {
        // If the token is invalid or expired, deny access
        res.status(401).json({ error: 'Invalid or expired token' });
    }
}

// Protect all post routes
// The user must be logged in to work with posts
router.use(requireAuth);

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

// DELETE all posts from the database
router.delete('/', async (req, res) => {
    try {
        await pool.query('DELETE FROM posts');
        res.json({ message: 'All posts deleted successfully'});
    } catch (error) {
        console.error(error.message);
        res.status(500).json({ error: 'Server error' });
    }
});

// POST - add a new post to the database
router.post('/', async (req, res) => {
    try {
        // Get the text of the post from the request
        const { body } = req.body;

        // Check that the body is a string and is not empty
        // trim() removes spaces from the beginning and end
        if (typeof body !== 'string' || !body.trim()) {
            return res.status(400).json({ error: 'Post body is required' });
        }

        // Add the new post to the posts table
        // $1 is a placeholder for the body value
        // Using placeholders helps prevent SQL injection
        // ID and date are created automatically by the database
        await pool.query('INSERT INTO posts (body) VALUES ($1)', [body]);

        // Send a success message to the frontend
        res.json({ message: 'Post added successfully' });

    } catch (error) {
        // Print the error in the server terminal
        console.error(error.message);

        // Send an error message to the frontend
        // 500 means that something went wrong on the server
        res.status(500).json({ error: 'Server error' });
    }
});

// GET - get one specific post from the database
router.get('/:id', async (req, res) => {
    try {
        // Get the ID of the post from the URL
        const id = req.params.id;

        // Find the post with this ID in the database
        // $1 is replaced with the ID from the array [id]
        const post = await pool.query(
            'SELECT * FROM posts WHERE id = $1', [id]
        );

        // Check if the post exists
        // If there are no rows, the post was not found
        if (post.rows.length === 0) {
            return res.status(404).json({ error: 'Post not found' });
        }

        // Send the found post to the frontend
        // rows[0] is the first row of the result
        res.json(post.rows[0]);

    } catch (error) {
        // Print the error in the server terminal
        console.error(error.message);

        // Send an error message to the frontend
        res.status(500).json({ error: 'Server error' });
    }
});

// PUT - update an existing post
router.put('/:id', async (req, res) => {
    try {
        // Get the ID of the post from the URL
        const id = req.params.id;

        // Get the new text from the request
        const { body } = req.body;

        // Check that the new text is a string and is not empty
        if (typeof body !== 'string' || !body.trim()) {
            return res.status(400).json({ error: 'Post body is required' });
        }

        // Update the text of the post with this ID
        // $1 is the new body and $2 is the post ID
        const result = await pool.query(
            'UPDATE posts SET body = $1 WHERE id = $2',
            [body, id]
        );

        // rowCount shows how many rows were updated
        // If no rows were updated, the post does not exist
        if (result.rowCount === 0) {
            return res.status(404).json({ error: 'Post not found' });
        }

        // Send a success message to the frontend
        res.json({ message: 'Post updated successfully' });

    } catch (error) {
        // Print the error in the server terminal
        console.error(error.message);

        // Send an error message to the frontend
        res.status(500).json({ error: 'Server error' });
    }
});

// DELETE - delete one specific post from the database
router.delete('/:id', async (req, res) => {
    try {
        // Get the ID of the post from the URL
        const id = req.params.id;

        // Delete the post with this ID from the database
        // $1 is replaced with the ID from the array [id]
        const result = await pool.query(
            'DELETE FROM posts WHERE id = $1', [id]
        );

        // Check if any post was deleted
        // If rowCount is 0, the post does not exist
        if (result.rowCount === 0) {
            return res.status(404).json({ error: 'Post not found' });
        }

        // Send a success message to the frontend
        res.json({ message: 'Post deleted successfully' });

    } catch (error) {
        // Print the error in the server terminal
        console.error(error.message);

        // Send an error message to the frontend
        res.status(500).json({ error: 'Server error' });
    }
});

module.exports = router;