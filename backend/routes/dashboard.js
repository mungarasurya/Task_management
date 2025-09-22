const express = require('express');
const router = express.Router();
const { authenticateToken, authorizeRoles } = require('../middleware/auth');

// Admin dashboard
router.get('/admin', authenticateToken, authorizeRoles('Admin'), (req, res) => {
  res.json({ message: `Welcome Admin ${req.user.name}` });
});

// Manager dashboard
router.get('/manager', authenticateToken, authorizeRoles('Manager'), (req, res) => {
  res.json({ message: `Welcome Manager ${req.user.name}` });
});

// User dashboard
router.get('/user', authenticateToken, authorizeRoles('User'), (req, res) => {
  res.json({ message: `Welcome User ${req.user.name}` });
});

module.exports = router;
