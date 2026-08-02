const express = require('express');
const router = express.Router();
const { memoryDb } = require('../config/db');
const { authMiddleware } = require('../middleware/auth');

// GET /api/tasks - List all tasks
router.get('/', authMiddleware, (req, res) => {
  const { status, priority } = req.query;
  let result = [...memoryDb.tasks];

  if (status && status !== 'All') {
    result = result.filter(t => t.status.toLowerCase() === status.toLowerCase());
  }

  if (priority && priority !== 'All') {
    result = result.filter(t => t.priority.toLowerCase() === priority.toLowerCase());
  }

  res.json(result);
});

// POST /api/tasks - Create Task
router.post('/', authMiddleware, (req, res) => {
  const { title, description, assignedTo, dueDate, priority } = req.body;

  if (!title) return res.status(400).json({ message: 'Task title is required' });

  const assignedUser = memoryDb.users.find(u => u._id === assignedTo) || { name: req.user.name || 'Unassigned' };

  const newTask = {
    _id: `task-${Date.now()}`,
    title,
    description: description || '',
    assignedTo: assignedTo || req.user.id,
    assignedToName: assignedUser.name,
    dueDate: dueDate || new Date(Date.now() + 3 * 86400000).toISOString().split('T')[0],
    priority: priority || 'Medium',
    status: 'Pending',
    createdAt: new Date().toISOString()
  };

  memoryDb.tasks.unshift(newTask);

  // Send Notification
  memoryDb.notifications.unshift({
    _id: `notif-${Date.now()}`,
    title: 'New Task Assigned',
    message: `Task "${newTask.title}" has been assigned to you.`,
    type: 'task',
    read: false,
    userId: newTask.assignedTo,
    createdAt: new Date().toISOString()
  });

  res.status(201).json(newTask);
});

// PUT /api/tasks/:id - Update Task Status or Details
router.put('/:id', authMiddleware, (req, res) => {
  const index = memoryDb.tasks.findIndex(t => t._id === req.params.id);
  if (index === -1) return res.status(404).json({ message: 'Task not found' });

  const updated = {
    ...memoryDb.tasks[index],
    ...req.body,
    _id: req.params.id
  };

  memoryDb.tasks[index] = updated;
  res.json(updated);
});

// DELETE /api/tasks/:id
router.delete('/:id', authMiddleware, (req, res) => {
  const index = memoryDb.tasks.findIndex(t => t._id === req.params.id);
  if (index === -1) return res.status(404).json({ message: 'Task not found' });

  memoryDb.tasks.splice(index, 1);
  res.json({ message: 'Task deleted successfully' });
});

module.exports = router;
