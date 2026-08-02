const express = require('express');
const router = express.Router();
const { memoryDb } = require('../config/db');
const { authMiddleware } = require('../middleware/auth');

// GET /api/notifications
router.get('/', authMiddleware, (req, res) => {
  res.json(memoryDb.notifications);
});

// PUT /api/notifications/:id/read - Mark notification read
router.put('/:id/read', authMiddleware, (req, res) => {
  const notif = memoryDb.notifications.find(n => n._id === req.params.id);
  if (notif) {
    notif.read = true;
  }
  res.json({ message: 'Marked read', notifications: memoryDb.notifications });
});

// PUT /api/notifications/read-all - Mark all read
router.put('/read-all', authMiddleware, (req, res) => {
  memoryDb.notifications.forEach(n => (n.read = true));
  res.json({ message: 'All notifications marked as read', notifications: memoryDb.notifications });
});

module.exports = router;
