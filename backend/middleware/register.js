// routes/register.js
const express = require('express');
const router = express.Router();
const bcrypt = require('bcrypt');
const pool = require('../db'); // PostgreSQL connection
const { authenticateToken, authorizeRoles } = require('../middleware/auth');

// Only Admin can register new users
router.post('/', authenticateToken, authorizeRoles('Admin'), async (req, res) => {
    const { name, email, password, role, manager_id } = req.body;

    if (!name || !email || !password) {
        return res.status(400).json({ message: 'Name, email, and password are required' });
    }

    try {
        // Check if user already exists
        const existingUser = await pool.query('SELECT * FROM users WHERE email = $1', [email]);
        if (existingUser.rows.length > 0) {
            return res.status(400).json({ message: 'User already exists' });
        }

        // Hash password
        const hashedPassword = await bcrypt.hash(password, 10);

        // Insert new user
        const newUser = await pool.query(
            `INSERT INTO users (name, email, password, role, manager_id) 
       VALUES ($1, $2, $3, $4, $5) RETURNING id, name, email, role, manager_id`,
            [name, email, hashedPassword, role || 'User', manager_id || null]
        );

        res.status(201).json({ message: 'User created successfully', user: newUser.rows[0] });
    } catch (err) {
        console.error(err.message);
        res.status(500).json({ message: 'Server error' });
    }
});

module.exports = router;
