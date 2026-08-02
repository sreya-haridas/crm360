const express = require('express');
const router = express.Router();
const { memoryDb } = require('../config/db');
const { authMiddleware, checkRole } = require('../middleware/auth');

// GET /api/leads - List all leads
router.get('/', authMiddleware, (req, res) => {
  const { stage, search } = req.query;
  let result = [...memoryDb.leads];

  if (stage && stage !== 'All') {
    result = result.filter(l => l.stage.toLowerCase() === stage.toLowerCase());
  }

  if (search) {
    const q = search.toLowerCase();
    result = result.filter(
      l =>
        l.title.toLowerCase().includes(q) ||
        l.contactName.toLowerCase().includes(q) ||
        l.company.toLowerCase().includes(q) ||
        l.email.toLowerCase().includes(q)
    );
  }

  res.json(result);
});

// POST /api/leads - Create Lead
router.post('/', authMiddleware, (req, res) => {
  const { title, contactName, email, company, value, stage, assignedTo, notes, probability } = req.body;

  if (!title || !contactName) {
    return res.status(400).json({ message: 'Lead title and contact name are required' });
  }

  const assignedUser = memoryDb.users.find(u => u._id === assignedTo) || { name: req.user.name || 'Unassigned' };

  const newLead = {
    _id: `lead-${Date.now()}`,
    title,
    contactName,
    email: email || `${contactName.toLowerCase().replace(/\s+/g, '')}@example.com`,
    company: company || title,
    value: Number(value) || 10000,
    stage: stage || 'New',
    assignedTo: assignedTo || req.user.id,
    assignedToName: assignedUser.name,
    probability: Number(probability) || 30,
    createdAt: new Date().toISOString(),
    notes: notes || 'Lead created.'
  };

  memoryDb.leads.unshift(newLead);

  // Add notification
  memoryDb.notifications.unshift({
    _id: `notif-${Date.now()}`,
    title: 'New Lead Assigned',
    message: `Lead "${newLead.title}" has been assigned to team.`,
    type: 'lead',
    read: false,
    userId: newLead.assignedTo,
    createdAt: new Date().toISOString()
  });

  res.status(201).json(newLead);
});

// PUT /api/leads/:id - Update Lead (e.g. stage, notes, value)
router.put('/:id', authMiddleware, (req, res) => {
  const index = memoryDb.leads.findIndex(l => l._id === req.params.id);
  if (index === -1) return res.status(404).json({ message: 'Lead not found' });

  const current = memoryDb.leads[index];
  const updated = {
    ...current,
    ...req.body,
    _id: req.params.id
  };

  if (req.body.assignedTo && req.body.assignedTo !== current.assignedTo) {
    const userObj = memoryDb.users.find(u => u._id === req.body.assignedTo);
    if (userObj) updated.assignedToName = userObj.name;
  }

  memoryDb.leads[index] = updated;
  res.json(updated);
});

// POST /api/leads/:id/convert - 1-Click Convert Lead to Customer
router.post('/:id/convert', authMiddleware, (req, res) => {
  const leadIndex = memoryDb.leads.findIndex(l => l._id === req.params.id);
  if (leadIndex === -1) return res.status(404).json({ message: 'Lead not found' });

  const lead = memoryDb.leads[leadIndex];

  // Create customer from lead
  const newCustomer = {
    _id: `cust-conv-${Date.now()}`,
    name: lead.company,
    contactName: lead.contactName,
    email: lead.email,
    phone: '+1 (555) 123-4567',
    company: lead.company,
    industry: 'Converted Client',
    status: 'Active',
    totalRevenue: lead.value,
    assignedTo: lead.assignedTo,
    createdAt: new Date().toISOString(),
    notes: `Converted from lead "${lead.title}". Original notes: ${lead.notes}`
  };

  memoryDb.customers.unshift(newCustomer);

  // Update lead stage to Won
  memoryDb.leads[leadIndex].stage = 'Won';
  memoryDb.leads[leadIndex].probability = 100;

  // Add notification
  memoryDb.notifications.unshift({
    _id: `notif-${Date.now()}`,
    title: 'Lead Converted to Customer 🎉',
    message: `Lead "${lead.title}" ($${lead.value.toLocaleString()}) was successfully converted to Customer account!`,
    type: 'deal',
    read: false,
    userId: req.user.id,
    createdAt: new Date().toISOString()
  });

  res.json({
    message: 'Lead converted successfully!',
    customer: newCustomer,
    lead: memoryDb.leads[leadIndex]
  });
});

// DELETE /api/leads/:id
router.delete('/:id', authMiddleware, checkRole(['Admin', 'Sales Manager']), (req, res) => {
  const index = memoryDb.leads.findIndex(l => l._id === req.params.id);
  if (index === -1) return res.status(404).json({ message: 'Lead not found' });

  memoryDb.leads.splice(index, 1);
  res.json({ message: 'Lead deleted successfully' });
});

module.exports = router;
