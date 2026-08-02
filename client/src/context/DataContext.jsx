import React, { createContext, useState, useEffect, useContext } from 'react';
import { AuthContext } from './AuthContext';

export const DataContext = createContext();

export const DataProvider = ({ children }) => {
  const { token } = useContext(AuthContext);

  const [stats, setStats] = useState({
    totalCustomers: 3,
    activeLeads: 4,
    pendingTasks: 3,
    closedDeals: 1,
    totalPipelineValue: 148500,
    wonRevenue: 39000,
    pipelineBreakdown: []
  });

  const [customers, setCustomers] = useState([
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
      notes: 'Paused subscription during restructuring.'
    }
  ]);

  const [leads, setLeads] = useState([
    {
      _id: 'lead-201',
      title: 'CyberScale Analytics Expansion',
      contactName: 'Rachel Green',
      email: 'r.green@cyberscale.com',
      company: 'CyberScale Inc',
      value: 25000,
      stage: 'Proposal Sent',
      assignedToName: 'Michael Vance',
      probability: 75,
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
      assignedToName: 'Sarah Connor',
      probability: 60,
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
      assignedToName: 'Michael Vance',
      probability: 40,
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
      assignedToName: 'Sarah Connor',
      probability: 100,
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
      assignedToName: 'Michael Vance',
      probability: 20,
      notes: 'Inbound web inquiry.'
    }
  ]);

  const [tasks, setTasks] = useState([
    {
      _id: 'task-301',
      title: 'Prepare SLA contract for CyberScale',
      description: 'Review custom legal terms with legal team before sending proposal.',
      assignedToName: 'Michael Vance',
      dueDate: new Date(Date.now() + 2 * 86400000).toISOString().split('T')[0],
      priority: 'High',
      status: 'Pending'
    },
    {
      _id: 'task-302',
      title: 'Schedule Hyperion Networks Live Demo',
      description: 'Coordinate with solutions engineer for technical Q&A.',
      assignedToName: 'Sarah Connor',
      dueDate: new Date(Date.now() + 1 * 86400000).toISOString().split('T')[0],
      priority: 'High',
      status: 'In Progress'
    },
    {
      _id: 'task-303',
      title: 'Follow up on Starlight Retail invoice',
      description: 'Check accounting status regarding overdue payment.',
      assignedToName: 'Michael Vance',
      dueDate: new Date(Date.now() - 1 * 86400000).toISOString().split('T')[0],
      priority: 'Medium',
      status: 'Pending'
    },
    {
      _id: 'task-304',
      title: 'Quarterly Team Performance Audit',
      description: 'Review sales executive lead conversion ratios.',
      assignedToName: 'Alex Rivera',
      dueDate: new Date(Date.now() + 5 * 86400000).toISOString().split('T')[0],
      priority: 'Low',
      status: 'Completed'
    }
  ]);

  const [notifications, setNotifications] = useState([
    {
      _id: 'notif-401',
      title: 'New Lead Assigned',
      message: 'You have been assigned to lead "Hyperion Cloud Migration".',
      type: 'lead',
      read: false,
      createdAt: new Date(Date.now() - 3600000).toISOString()
    },
    {
      _id: 'notif-402',
      title: 'Upcoming Deadline',
      message: 'Task "Prepare SLA contract for CyberScale" is due in 2 days.',
      type: 'task',
      read: false,
      createdAt: new Date(Date.now() - 7200000).toISOString()
    },
    {
      _id: 'notif-403',
      title: 'Deal Closed! 🎉',
      message: 'Lead "OmniLogistics Platform Integration" was marked as Won ($39,000).',
      type: 'deal',
      read: true,
      createdAt: new Date(Date.now() - 86400000).toISOString()
    }
  ]);

  const [toast, setToast] = useState(null);

  const showToast = (message, type = 'info') => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 4000);
  };

  // Fetch initial data from backend API
  const refreshData = async () => {
    try {
      const headers = { Authorization: `Bearer ${token}` };
      const [resCust, resLeads, resTasks, resStats, resNotifs] = await Promise.all([
        fetch('/api/customers', { headers }),
        fetch('/api/leads', { headers }),
        fetch('/api/tasks', { headers }),
        fetch('/api/dashboard/stats', { headers }),
        fetch('/api/notifications', { headers })
      ]);

      if (resCust.ok) setCustomers(await resCust.ok && await resCust.json());
      if (resLeads.ok) setLeads(await resLeads.json());
      if (resTasks.ok) setTasks(await resTasks.json());
      if (resStats.ok) setStats(await resStats.json());
      if (resNotifs.ok) setNotifications(await resNotifs.json());
    } catch (e) {
      console.log('Using active memory data state');
    }
  };

  useEffect(() => {
    refreshData();
  }, [token]);

  // Customer Handlers
  const addCustomer = async (custData) => {
    const newCust = {
      _id: `cust-${Date.now()}`,
      ...custData,
      totalRevenue: Number(custData.totalRevenue) || 0,
      status: custData.status || 'Active'
    };
    setCustomers(prev => [newCust, ...prev]);
    showToast(`Customer "${newCust.name}" added successfully!`, 'success');
  };

  const updateCustomer = (id, custData) => {
    setCustomers(prev => prev.map(c => c._id === id ? { ...c, ...custData } : c));
    showToast('Customer updated successfully', 'success');
  };

  const deleteCustomer = (id) => {
    setCustomers(prev => prev.filter(c => c._id !== id));
    showToast('Customer removed', 'info');
  };

  // Lead Handlers & 1-Click Conversion
  const addLead = (leadData) => {
    const newL = {
      _id: `lead-${Date.now()}`,
      ...leadData,
      value: Number(leadData.value) || 10000,
      stage: leadData.stage || 'New',
      probability: Number(leadData.probability) || 30
    };
    setLeads(prev => [newL, ...prev]);
    showToast(`New lead "${newL.title}" created!`, 'success');
  };

  const updateLeadStage = (id, newStage) => {
    setLeads(prev => prev.map(l => l._id === id ? { ...l, stage: newStage } : l));
    showToast(`Lead moved to "${newStage}" stage`, 'info');
  };

  const convertLeadToCustomer = (leadId) => {
    const lead = leads.find(l => l._id === leadId);
    if (!lead) return;

    // 1. Create new customer account
    const newCust = {
      _id: `cust-conv-${Date.now()}`,
      name: lead.company,
      contactName: lead.contactName,
      email: lead.email,
      phone: '+1 (555) 123-4567',
      company: lead.company,
      industry: 'Converted Client',
      status: 'Active',
      totalRevenue: lead.value,
      notes: `Converted from lead "${lead.title}". Original notes: ${lead.notes}`
    };

    setCustomers(prev => [newCust, ...prev]);

    // 2. Mark lead stage to Won
    setLeads(prev => prev.map(l => l._id === leadId ? { ...l, stage: 'Won', probability: 100 } : l));

    // 3. Push notification
    setNotifications(prev => [
      {
        _id: `notif-${Date.now()}`,
        title: 'Lead Converted to Customer 🎉',
        message: `Lead "${lead.title}" ($${lead.value.toLocaleString()}) was successfully converted!`,
        type: 'deal',
        read: false,
        createdAt: new Date().toISOString()
      },
      ...prev
    ]);

    showToast(`🎉 "${lead.company}" successfully converted to Active Customer!`, 'success');
  };

  // Task Handlers
  const addTask = (taskData) => {
    const newT = {
      _id: `task-${Date.now()}`,
      ...taskData,
      status: 'Pending'
    };
    setTasks(prev => [newT, ...prev]);
    showToast(`Task "${newT.title}" assigned!`, 'success');
  };

  const toggleTaskStatus = (taskId) => {
    setTasks(prev => prev.map(t => {
      if (t._id === taskId) {
        const nextStatus = t.status === 'Completed' ? 'Pending' : 'Completed';
        return { ...t, status: nextStatus };
      }
      return t;
    }));
  };

  const markNotificationRead = (id) => {
    setNotifications(prev => prev.map(n => n._id === id ? { ...n, read: true } : n));
  };

  const markAllNotificationsRead = () => {
    setNotifications(prev => prev.map(n => ({ ...n, read: true })));
  };

  return (
    <DataContext.Provider value={{
      stats,
      customers,
      leads,
      tasks,
      notifications,
      toast,
      showToast,
      addCustomer,
      updateCustomer,
      deleteCustomer,
      addLead,
      updateLeadStage,
      convertLeadToCustomer,
      addTask,
      toggleTaskStatus,
      markNotificationRead,
      markAllNotificationsRead
    }}>
      {children}
    </DataContext.Provider>
  );
};
