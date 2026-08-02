const express = require('express');
const router = express.Router();
const { memoryDb } = require('../config/db');
const { authMiddleware } = require('../middleware/auth');

// GET /api/dashboard/stats
router.get('/stats', authMiddleware, (req, res) => {
  const totalCustomers = memoryDb.customers.length;
  const activeLeads = memoryDb.leads.filter(l => l.stage !== 'Won' && l.stage !== 'Lost').length;
  const pendingTasks = memoryDb.tasks.filter(t => t.status !== 'Completed').length;
  const closedDeals = memoryDb.leads.filter(l => l.stage === 'Won').length;

  const totalPipelineValue = memoryDb.leads.reduce((sum, l) => sum + (l.value || 0), 0);
  const wonRevenue = memoryDb.leads
    .filter(l => l.stage === 'Won')
    .reduce((sum, l) => sum + (l.value || 0), 0);

  // Pipeline breakdown by stage
  const stages = ['New', 'Contacted', 'Qualified', 'Proposal Sent', 'Won', 'Lost'];
  const pipelineBreakdown = stages.map(stage => {
    const stageLeads = memoryDb.leads.filter(l => l.stage === stage);
    return {
      stage,
      count: stageLeads.length,
      value: stageLeads.reduce((sum, l) => sum + (l.value || 0), 0)
    };
  });

  const recentLeads = memoryDb.leads.slice(0, 5);
  const recentTasks = memoryDb.tasks.slice(0, 5);

  res.json({
    totalCustomers,
    activeLeads,
    pendingTasks,
    closedDeals,
    totalPipelineValue,
    wonRevenue,
    pipelineBreakdown,
    recentLeads,
    recentTasks
  });
});

module.exports = router;
