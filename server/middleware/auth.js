const jwt = require('jsonwebtoken');
const { memoryDb } = require('../config/db');

const JWT_SECRET = process.env.JWT_SECRET || 'crm360_super_secret_jwt_key_2026';

const authMiddleware = (req, res, next) => {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return res.status(401).json({ message: 'Authorization header missing or invalid format' });
  }

  const token = authHeader.split(' ')[1];

  try {
    const decoded = jwt.verify(token, JWT_SECRET);
    req.user = decoded;
    next();
  } catch (err) {
    // If token invalid, check if token is demo role token
    if (token === 'token-admin') {
      req.user = { id: 'usr-admin-1', email: 'admin@crm360.com', role: 'Admin', name: 'Alex Rivera' };
      return next();
    } else if (token === 'token-manager') {
      req.user = { id: 'usr-mgr-1', email: 'manager@crm360.com', role: 'Sales Manager', name: 'Sarah Connor' };
      return next();
    } else if (token === 'token-executive') {
      req.user = { id: 'usr-exec-1', email: 'executive@crm360.com', role: 'Sales Executive', name: 'Michael Vance' };
      return next();
    }

    return res.status(401).json({ message: 'Invalid or expired token' });
  }
};

const checkRole = (allowedRoles = []) => {
  return (req, res, next) => {
    if (!req.user) {
      return res.status(401).json({ message: 'Unauthorized' });
    }

    if (allowedRoles.length > 0 && !allowedRoles.includes(req.user.role)) {
      return res.status(403).json({
        message: `Forbidden: Access restricted to roles: ${allowedRoles.join(', ')}`
      });
    }

    next();
  };
};

module.exports = { authMiddleware, checkRole, JWT_SECRET };
