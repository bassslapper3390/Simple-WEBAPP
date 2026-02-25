const express = require('express');
const bcrypt = require('bcryptjs');
const { query } = require('../db');
const { requireAuth, requireAdmin } = require('../middleware/auth');

const router = express.Router();

// Register
router.get('/register', (req, res) => {
  if (req.session?.userId) return res.redirect('/dashboard');
  res.render('register');
});

router.post('/register', async (req, res) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) {
      return res.status(400).send('Email and password required');
    }
    const hash = await bcrypt.hash(password, 10);
    await query('INSERT INTO users (email, password) VALUES (?, ?)', [email, hash]);
    res.redirect('/login');
  } catch (err) {
    if (err.code === 'ER_DUP_ENTRY') {
      return res.status(400).send('Email already registered');
    }
    throw err;
  }
});

// Login
router.get('/login', (req, res) => {
  if (req.session?.userId) return res.redirect('/dashboard');
  res.render('login');
});

router.post('/login', async (req, res) => {
  const { email, password } = req.body;
  if (!email || !password) {
    return res.status(400).send('Email and password required');
  }
  const users = await query('SELECT * FROM users WHERE email = ?', [email]);
  if (users.length === 0) {
    return res.status(401).send('Invalid email or password');
  }
  const match = await bcrypt.compare(password, users[0].password);
  if (!match) {
    return res.status(401).send('Invalid email or password');
  }
  req.session.userId = users[0].id;
  req.session.email = users[0].email;
  req.session.role = users[0].role;
  res.redirect('/dashboard');
});

// Logout
router.post('/logout', (req, res) => {
  req.session.destroy(() => res.redirect('/login'));
});

// Protected dashboard (auth required)
router.get('/dashboard', requireAuth, (req, res) => {
  res.render('dashboard', { email: req.session.email, role: req.session.role });
});

// Admin-only page (auth + admin role required)
router.get('/admin', requireAuth, requireAdmin, (req, res) => {
  res.render('admin', { email: req.session.email });
});

module.exports = router;
