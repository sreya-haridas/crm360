import React, { useContext } from 'react';
import { DataContext } from '../context/DataContext';
import { StatCard } from '../components/StatCard';
import { Users, Target, CheckSquare, Trophy, DollarSign, ArrowUpRight, Plus } from 'lucide-react';

export const DashboardPage = ({ setActivePage }) => {
  const { customers, leads, tasks } = useContext(DataContext);

  const totalCustomers = customers.length;
  const activeLeads = leads.filter(l => l.stage !== 'Won' && l.stage !== 'Lost').length;
  const pendingTasks = tasks.filter(t => t.status !== 'Completed').length;
  const closedDeals = leads.filter(l => l.stage === 'Won').length;

  const totalPipelineValue = leads.reduce((sum, l) => sum + (Number(l.value) || 0), 0);
  const wonRevenue = leads.filter(l => l.stage === 'Won').reduce((sum, l) => sum + (Number(l.value) || 0), 0);

  const stages = ['New', 'Contacted', 'Qualified', 'Proposal Sent', 'Won', 'Lost'];

  return (
    <div>
      <div className="page-header">
        <div>
          <h1 className="page-title">Executive Dashboard</h1>
          <p className="page-subtitle">Real-time SaaS Customer Relationship & Sales Performance Overview</p>
        </div>
        <div style={{ display: 'flex', gap: '10px' }}>
          <button onClick={() => setActivePage('leads')} className="btn btn-primary">
            <Plus size={16} /> New Lead
          </button>
          <button onClick={() => setActivePage('pipeline')} className="btn btn-secondary">
            View Pipeline
          </button>
        </div>
      </div>

      {/* Metric Cards Grid */}
      <div className="stats-grid">
        <StatCard title="Total Customers" value={totalCustomers} icon={Users} color="99, 102, 241" trend="12%" />
        <StatCard title="Active Leads" value={activeLeads} icon={Target} color="6, 182, 212" trend="8%" />
        <StatCard title="Pending Tasks" value={pendingTasks} icon={CheckSquare} color="245, 158, 11" />
        <StatCard title="Closed Deals" value={closedDeals} icon={Trophy} color="34, 197, 94" trend="25%" />
      </div>

      {/* Revenue & Pipeline Summary Row */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '20px', marginBottom: '24px' }}>
        <div className="glass-panel">
          <div className="flex-between" style={{ marginBottom: '16px' }}>
            <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)', fontWeight: 600 }}>Total Pipeline Value</span>
            <DollarSign size={20} color="var(--primary)" />
          </div>
          <div style={{ fontSize: '2rem', fontWeight: 800, color: '#ffffff' }}>
            ${totalPipelineValue.toLocaleString()}
          </div>
          <div style={{ marginTop: '16px', background: 'rgba(15, 23, 42, 0.8)', height: '10px', borderRadius: '5px', overflow: 'hidden', display: 'flex' }}>
            {stages.map(stg => {
              const val = leads.filter(l => l.stage === stg).reduce((s, l) => s + (l.value || 0), 0);
              const pct = totalPipelineValue > 0 ? (val / totalPipelineValue) * 100 : 0;
              return (
                <div
                  key={stg}
                  style={{
                    width: `${pct}%`,
                    height: '100%',
                    background: stg === 'Won' ? '#4ade80' : stg === 'Proposal Sent' ? '#38bdf8' : stg === 'Qualified' ? '#fbbf24' : '#60a5fa'
                  }}
                  title={`${stg}: $${val.toLocaleString()}`}
                />
              );
            })}
          </div>
          <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: '8px' }}>
            Visual distribution across active pipeline stages
          </div>
        </div>

        <div className="glass-panel">
          <div className="flex-between" style={{ marginBottom: '16px' }}>
            <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)', fontWeight: 600 }}>Won Revenue</span>
            <Trophy size={20} color="#4ade80" />
          </div>
          <div style={{ fontSize: '2rem', fontWeight: 800, color: '#4ade80' }}>
            ${wonRevenue.toLocaleString()}
          </div>
          <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginTop: '8px' }}>
            Successfully closed contracts and recurring enterprise revenue.
          </p>
        </div>
      </div>

      {/* Recent Leads & Tasks Tables */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))', gap: '20px' }}>
        {/* Recent Leads */}
        <div className="glass-panel">
          <div className="flex-between" style={{ marginBottom: '16px' }}>
            <h3 style={{ fontSize: '1rem', fontWeight: 700 }}>Top Active Leads</h3>
            <button onClick={() => setActivePage('leads')} style={{ background: 'none', border: 'none', color: 'var(--primary)', fontSize: '0.8rem', fontWeight: 600, cursor: 'pointer' }}>
              View All →
            </button>
          </div>
          <div className="table-wrapper">
            <table className="custom-table">
              <thead>
                <tr>
                  <th>Lead Title</th>
                  <th>Company</th>
                  <th>Value</th>
                  <th>Stage</th>
                </tr>
              </thead>
              <tbody>
                {leads.slice(0, 4).map(l => (
                  <tr key={l._id}>
                    <td style={{ fontWeight: 600 }}>{l.title}</td>
                    <td>{l.company}</td>
                    <td style={{ fontWeight: 700, color: '#ffffff' }}>${l.value?.toLocaleString()}</td>
                    <td>
                      <span className={`badge badge-${l.stage.toLowerCase().replace(/\s+/g, '')}`}>
                        {l.stage}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Priority Tasks */}
        <div className="glass-panel">
          <div className="flex-between" style={{ marginBottom: '16px' }}>
            <h3 style={{ fontSize: '1rem', fontWeight: 700 }}>Action Items & Tasks</h3>
            <button onClick={() => setActivePage('tasks')} style={{ background: 'none', border: 'none', color: 'var(--primary)', fontSize: '0.8rem', fontWeight: 600, cursor: 'pointer' }}>
              View Tasks →
            </button>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            {tasks.slice(0, 4).map(t => (
              <div key={t._id} style={{ padding: '12px', background: 'rgba(15, 23, 42, 0.6)', borderRadius: '10px', border: '1px solid var(--border-color)', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <div>
                  <div style={{ fontSize: '0.85rem', fontWeight: 700, color: t.status === 'Completed' ? 'var(--text-muted)' : '#ffffff', textDecoration: t.status === 'Completed' ? 'line-through' : 'none' }}>
                    {t.title}
                  </div>
                  <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: '2px' }}>
                    Due: {t.dueDate} • Assigned: {t.assignedToName}
                  </div>
                </div>
                <span className={`badge badge-${t.priority.toLowerCase()}`}>
                  {t.priority}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
