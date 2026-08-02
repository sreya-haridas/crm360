const express = require('express');
const router = express.Router();
const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');
const { memoryDb } = require('../config/db');
const { authMiddleware, JWT_SECRET } = require('../middleware/auth');

// POST /api/auth/login
router.post('/login', (req, res) => {
  const { email, password, role } = req.body;

  // Find user in memoryDb
  let user = memoryDb.users.find(u => u.email.toLowerCase() === (email || '').toLowerCase());

  if (!user && role) {
    // Quick demo login based on role selector
    user = memoryDb.users.find(u => u.role === role) || memoryDb.users[0];
  }

  if (!user) {
    return res.status(400).json({ message: 'Invalid credentials or user not found' });
  }

  const token = jwt.sign(
    { id: user._id, email: user.email, role: user.role, name: user.name },
    JWT_SECRET,
    { expiresIn: '7d' }
  );

  return res.json({
    token,
    user: {
      id: user._id,
      name: user.name,
      email: user.email,
      role: user.role,
      title: user.title,
      avatar: user.avatar
    }
  });
});

// POST /api/auth/register
router.post('/register', (req, res) => {
  const { name, email, password, role, title } = req.body;

  if (!name || !email) {
    return res.status(400).json({ message: 'Name and Email are required' });
  }

  const existing = memoryDb.users.find(u => u.email.toLowerCase() === email.toLowerCase());
  if (existing) {
    return res.status(400).json({ message: 'User with this email already exists' });
  }

  const newUser = {
    _id: `usr-${Date.now()}`,
    name,
    email,
    passwordHash: '$2a$10$wN3tVqV1tT5r/Y8fXG1Z9.xL9n9j0X9vG1/K2b4m3n5o6p7q8r9s',
    role: role || 'Sales Executive',
    title: title || 'CRM Associate',
    avatar: `https://images.unsplash.com/photo-${1535713875002 + memoryDb.users.length}?auto=format&fit=crop&q=80&w=200`,
    createdAt: new Date().toISOString()
  };

  memoryDb.users.push(newUser);

  const token = jwt.sign(
    { id: newUser._id, email: newUser.email, role: newUser.role, name: newUser.name },
    JWT_SECRET,
    { expiresIn: '7d' }
  );

  return res.status(201).json({
    token,
    user: {
      id: newUser._id,
      name: newUser.name,
      email: newUser.email,
      role: newUser.role,
      title: newUser.title,
      avatar: newUser.avatar
    }
  });
});

// GET /api/auth/me
router.get('/me', authMiddleware, (req, res) => {
  const user = memoryDb.users.find(u => u._id === req.user.id) || {
    _id: req.user.id,
    name: req.user.name || 'CRM User',
    email: req.user.email,
    role: req.user.role || 'Sales Executive',
    title: 'CRM Specialist',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=200'
  };

  res.json({ user });
});

// GET /api/auth/users - list team members
router.get('/users', authMiddleware, (req, res) => {
  const usersSanitized = memoryDb.users.map(u => ({
    id: u._id,
    name: u.name,
    email: u.email,
    role: u.role,
    title: u.title,
    avatar: u.avatar
  }));
  res.json(usersSanitized);
});

module.exports = router;
