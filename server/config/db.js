const mongoose = require('mongoose');

// In-Memory fallback store if MongoDB server is not locally running
const memoryDb = {
  users: [
    {
      _id: 'usr-admin-1',
      name: 'Alex Rivera',
      email: 'admin@crm360.com',
      passwordHash: '$2a$10$wN3tVqV1tT5r/Y8fXG1Z9.xL9n9j0X9vG1/K2b4m3n5o6p7q8r9s',
      role: 'Admin',
      title: 'Head of Operations',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=200',
      createdAt: new Date().toISOString()
    },
    {
      _id: 'usr-mgr-1',
      name: 'Sarah Connor',
      email: 'manager@crm360.com',
      passwordHash: '$2a$10$wN3tVqV1tT5r/Y8fXG1Z9.xL9n9j0X9vG1/K2b4m3n5o6p7q8r9s',
      role: 'Sales Manager',
      title: 'Senior Sales Director',
      avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=200',
      createdAt: new Date().toISOString()
    },
    {
      _id: 'usr-exec-1',
      name: 'Michael Vance',
      email: 'executive@crm360.com',
      passwordHash: '$2a$10$wN3tVqV1tT5r/Y8fXG1Z9.xL9n9j0X9vG1/K2b4m3n5o6p7q8r9s',
      role: 'Sales Executive',
      title: 'Account Representative',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=200',
      createdAt: new Date().toISOString()
    }
  ],

  customers: [
    {
      _id: 'cust-101',
      name: 'Acme Global Corp',
      contactName: 'David Lee',
      email: 'd.lee@acmeglobal.com',
      phone: '+1 (555) 234-5678',
      company: 'Acme Corp',
      industry: 'Enterprise Software',
      status: 'Active',
      totalRevenue: 48000,
      assignedTo: 'usr-mgr-1',
      createdAt: new Date(Date.now() - 30 * 86400000).toISOString(),
      notes: 'Key enterprise account renewing in Q4.'
    },
    {
      _id: 'cust-102',
      name: 'Nexus Dynamics',
      contactName: 'Elena Rostova',
      email: 'elena@nexusdynamics.io',
      phone: '+1 (555) 876-5432',
      company: 'Nexus Dynamics',
      industry: 'Fintech',
      status: 'Active',
      totalRevenue: 32500,
      assignedTo: 'usr-exec-1',
      createdAt: new Date(Date.now() - 15 * 86400000).toISOString(),
      notes: 'Expanding seats across marketing team.'
    },
    {
      _id: 'cust-103',
      name: 'Starlight Retail Tech',
      contactName: 'Marcus Vance',
      email: 'marcus@starlight.tech',
      phone: '+1 (555) 345-6789',
      company: 'Starlight Tech',
      industry: 'E-commerce',
      status: 'Inactive',
      totalRevenue: 14200,
      assignedTo: 'usr-exec-1',
      createdAt: new Date(Date.now() - 45 * 86400000).toISOString(),
      notes: 'Paused subscription during restructuring.'
    }
  ],

  leads: [
    {
      _id: 'lead-201',
      title: 'CyberScale Analytics Expansion',
      contactName: 'Rachel Green',
      email: 'r.green@cyberscale.com',
      company: 'CyberScale Inc',
      value: 25000,
      stage: 'Proposal Sent', // New, Contacted, Qualified, Proposal Sent, Won, Lost
      assignedTo: 'usr-exec-1',
      assignedToName: 'Michael Vance',
      probability: 75,
      createdAt: new Date(Date.now() - 5 * 86400000).toISOString(),
      notes: 'Sent customized SLA proposal. Pending CFO review.'
    },
    {
      _id: 'lead-202',
      title: 'Hyperion Cloud Migration',
      contactName: 'Jason Wright',
      email: 'jwright@hyperion.net',
      company: 'Hyperion Networks',
      value: 54000,
      stage: 'Qualified',
      assignedTo: 'usr-mgr-1',
      assignedToName: 'Sarah Connor',
      probability: 60,
      createdAt: new Date(Date.now() - 3 * 86400000).toISOString(),
      notes: 'Completed technical discovery call. Next step demo.'
    },
    {
      _id: 'lead-203',
      title: 'Vanguard Health CRM Adoption',
      contactName: 'Dr. Evelyn Reed',
      email: 'ereed@vanguardhealth.org',
      company: 'Vanguard Health',
      value: 18500,
      stage: 'Contacted',
      assignedTo: 'usr-exec-1',
      assignedToName: 'Michael Vance',
      probability: 40,
      createdAt: new Date(Date.now() - 2 * 86400000).toISOString(),
      notes: 'First call completed. Shared product deck.'
    },
    {
      _id: 'lead-204',
      title: 'OmniLogistics Platform Integration',
      contactName: 'Carlos Smith',
      email: 'carlos@omnilog.com',
      company: 'OmniLogistics',
      value: 39000,
      stage: 'Won',
      assignedTo: 'usr-mgr-1',
      assignedToName: 'Sarah Connor',
      probability: 100,
      createdAt: new Date(Date.now() - 10 * 86400000).toISOString(),
      notes: 'Contract signed! Converted to customer.'
    },
    {
      _id: 'lead-205',
      title: 'Apex Financial Services',
      contactName: 'Amanda Palmer',
      email: 'apalmer@apexfin.com',
      company: 'Apex Financial',
      value: 12000,
      stage: 'New',
      assignedTo: 'usr-exec-1',
      assignedToName: 'Michael Vance',
      probability: 20,
      createdAt: new Date(Date.now() - 1 * 86400000).toISOString(),
      notes: 'Inbound web inquiry.'
    }
  ],

  tasks: [
    {
      _id: 'task-301',
      title: 'Prepare SLA contract for CyberScale',
      description: 'Review custom legal terms with legal team before sending proposal.',
      assignedTo: 'usr-exec-1',
      assignedToName: 'Michael Vance',
      dueDate: new Date(Date.now() + 2 * 86400000).toISOString().split('T')[0],
      priority: 'High',
      status: 'Pending', // Pending, In Progress, Completed
      createdAt: new Date().toISOString()
    },
    {
      _id: 'task-302',
      title: 'Schedule Hyperion Networks Live Demo',
      description: 'Coordinate with solutions engineer for technical Q&A.',
      assignedTo: 'usr-mgr-1',
      assignedToName: 'Sarah Connor',
      dueDate: new Date(Date.now() + 1 * 86400000).toISOString().split('T')[0],
      priority: 'High',
      status: 'In Progress',
      createdAt: new Date().toISOString()
    },
    {
      _id: 'task-303',
      title: 'Follow up on Starlight Retail invoice',
      description: 'Check accounting status regarding overdue payment.',
      assignedTo: 'usr-exec-1',
      assignedToName: 'Michael Vance',
      dueDate: new Date(Date.now() - 1 * 86400000).toISOString().split('T')[0],
      priority: 'Medium',
      status: 'Pending',
      createdAt: new Date().toISOString()
    },
    {
      _id: 'task-304',
      title: 'Quarterly Team Performance Audit',
      description: 'Review sales executive lead conversion ratios.',
      assignedTo: 'usr-admin-1',
      assignedToName: 'Alex Rivera',
      dueDate: new Date(Date.now() + 5 * 86400000).toISOString().split('T')[0],
      priority: 'Low',
      status: 'Completed',
      createdAt: new Date().toISOString()
    }
  ],

  notifications: [
    {
      _id: 'notif-401',
      title: 'New Lead Assigned',
      message: 'You have been assigned to lead "Hyperion Cloud Migration".',
      type: 'lead',
      read: false,
      userId: 'usr-mgr-1',
      createdAt: new Date(Date.now() - 3600000).toISOString()
    },
    {
      _id: 'notif-402',
      title: 'Upcoming Deadline',
      message: 'Task "Prepare SLA contract for CyberScale" is due in 2 days.',
      type: 'task',
      read: false,
      userId: 'usr-exec-1',
      createdAt: new Date(Date.now() - 7200000).toISOString()
    },
    {
      _id: 'notif-403',
      title: 'Deal Closed! 🎉',
      message: 'Lead "OmniLogistics Platform Integration" was marked as Won ($39,000).',
      type: 'deal',
      read: true,
      userId: 'usr-admin-1',
      createdAt: new Date(Date.now() - 86400000).toISOString()
    }
  ]
};

const connectDB = async () => {
  try {
    const connStr = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/crm360';
    await mongoose.connect(connStr, { serverSelectionTimeoutMS: 2500 });
    console.log(`[Database] MongoDB Connected: ${mongoose.connection.host}`);
  } catch (err) {
    console.log('[Database] MongoDB connection bypassed. Using High-Performance Memory DB Engine.');
  }
};

module.exports = { connectDB, memoryDb };
