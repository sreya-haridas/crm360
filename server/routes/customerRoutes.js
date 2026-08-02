const express = require('express');
const router = express.Router();
const { memoryDb } = require('../config/db');
const { authMiddleware, checkRole } = require('../middleware/auth');

// GET /api/customers - List all customers with search & status filter
router.get('/', authMiddleware, (req, res) => {
  const { search, status, industry } = req.query;
  let result = [...memoryDb.customers];

  if (search) {
    const q = search.toLowerCase();
    result = result.filter(
      c =>
        c.name.toLowerCase().includes(q) ||
        c.contactName.toLowerCase().includes(q) ||
        c.email.toLowerCase().includes(q) ||
        c.company.toLowerCase().includes(q)
    );
  }

  if (status && status !== 'All') {
    result = result.filter(c => c.status.toLowerCase() === status.toLowerCase());
  }

  if (industry && industry !== 'All') {
    result = result.filter(c => c.industry.toLowerCase() === industry.toLowerCase());
  }

  res.json(result);
});

// GET /api/customers/:id
router.get('/:id', authMiddleware, (req, res) => {
  const customer = memoryDb.customers.find(c => c._id === req.params.id);
  if (!customer) return res.status(404).json({ message: 'Customer not found' });
  res.json(customer);
});

// POST /api/customers - Add customer
router.post('/', authMiddleware, (req, res) => {
  const { name, contactName, email, phone, company, industry, status, totalRevenue, notes } = req.body;

  if (!name || !email) {
    return res.status(400).json({ message: 'Customer name and email are required' });
  }

  const newCustomer = {
    _id: `cust-${Date.now()}`,
    name,
    contactName: contactName || name,
    email,
    phone: phone || '+1 (555) 000-0000',
    company: company || name,
    industry: industry || 'Technology',
    status: status || 'Active',
    totalRevenue: Number(totalRevenue) || 0,
    assignedTo: req.user.id,
    createdAt: new Date().toISOString(),
    notes: notes || 'New customer record created.'
  };

  memoryDb.customers.unshift(newCustomer);
  res.status(201).json(newCustomer);
});

// PUT /api/customers/:id - Update customer
router.put('/:id', authMiddleware, (req, res) => {
  const index = memoryDb.customers.findIndex(c => c._id === req.params.id);
  if (index === -1) return res.status(404).json({ message: 'Customer not found' });

  const updated = {
    ...memoryDb.customers[index],
    ...req.body,
    _id: req.params.id
  };

  memoryDb.customers[index] = updated;
  res.json(updated);
});

// DELETE /api/customers/:id - Delete customer (Admin / Manager only)
router.delete('/:id', authMiddleware, checkRole(['Admin', 'Sales Manager']), (req, res) => {
  const index = memoryDb.customers.findIndex(c => c._id === req.params.id);
  if (index === -1) return res.status(404).json({ message: 'Customer not found' });

  const deleted = memoryDb.customers.splice(index, 1);
  res.json({ message: 'Customer deleted successfully', deleted });
});

module.exports = router;
