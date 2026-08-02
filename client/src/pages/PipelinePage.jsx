import React, { useContext } from 'react';
import { DataContext } from '../context/DataContext';
import { UserCheck, ArrowRightLeft, DollarSign } from 'lucide-react';

export const PipelinePage = () => {
  const { leads, updateLeadStage, convertLeadToCustomer } = useContext(DataContext);

  const stages = [
    { key: 'New', title: 'New Leads', color: '#60a5fa' },
    { key: 'Contacted', title: 'Contacted', color: '#c084fc' },
    { key: 'Qualified', title: 'Qualified', color: '#fbbf24' },
    { key: 'Proposal Sent', title: 'Proposal Sent', color: '#38bdf8' },
    { key: 'Won', title: 'Won (Closed)', color: '#4ade80' },
    { key: 'Lost', title: 'Lost', color: '#f87171' }
  ];

  return (
    <div>
      <div className="page-header">
        <div>
          <h1 className="page-title">Interactive Sales Pipeline</h1>
          <p className="page-subtitle">Track lead movement through all 6 pipeline stages: New ➔ Contacted ➔ Qualified ➔ Proposal Sent ➔ Won / Lost</p>
        </div>
      </div>

      {/* Kanban Board Grid */}
      <div className="kanban-grid">
        {stages.map(stg => {
          const stageLeads = leads.filter(l => l.stage === stg.key);
          const totalVal = stageLeads.reduce((sum, l) => sum + (Number(l.value) || 0), 0);

          return (
            <div key={stg.key} className="kanban-column">
              <div className="kanban-header">
                <div>
                  <div className="kanban-title" style={{ color: stg.color }}>{stg.title}</div>
                  <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                    {stageLeads.length} leads • ${totalVal.toLocaleString()}
                  </div>
                </div>
                <span className="badge" style={{ background: `${stg.color}22`, color: stg.color }}>
                  {stageLeads.length}
                </span>
              </div>

              {/* Cards */}
              <div style={{ flex: 1, overflowY: 'auto' }}>
                {stageLeads.map(lead => (
                  <div key={lead._id} className="kanban-card">
                    <div style={{ fontWeight: 700, fontSize: '0.875rem', marginBottom: '4px' }}>
                      {lead.title}
                    </div>
                    <div style={{ fontSize: '0.785rem', color: 'var(--text-muted)' }}>
                      🏢 {lead.company}
                    </div>
                    <div style={{ fontSize: '0.75rem', color: 'var(--text-dim)', marginTop: '2px' }}>
                      👤 {lead.contactName}
                    </div>

                    <div className="flex-between" style={{ marginTop: '12px', paddingTop: '8px', borderTop: '1px solid rgba(255, 255, 255, 0.05)' }}>
                      <span style={{ fontWeight: 800, color: '#ffffff', fontSize: '0.85rem' }}>
                        ${Number(lead.value).toLocaleString()}
                      </span>

                      {/* Stage Mover Selector */}
                      <select
                        value={lead.stage}
                        onChange={(e) => updateLeadStage(lead._id, e.target.value)}
                        style={{
                          background: 'rgba(15, 23, 42, 0.9)',
                          color: 'var(--text-muted)',
                          border: '1px solid var(--border-color)',
                          borderRadius: '6px',
                          fontSize: '0.7rem',
                          padding: '2px 4px',
                          cursor: 'pointer'
                        }}
                      >
                        <option value="New">Move: New</option>
                        <option value="Contacted">Move: Contacted</option>
                        <option value="Qualified">Move: Qualified</option>
                        <option value="Proposal Sent">Move: Proposal</option>
                        <option value="Won">Move: Won</option>
                        <option value="Lost">Move: Lost</option>
                      </select>
                    </div>

                    {lead.stage !== 'Won' && (
                      <button
                        onClick={() => convertLeadToCustomer(lead._id)}
                        className="btn btn-success btn-sm"
                        style={{ width: '100%', marginTop: '10px', fontSize: '0.725rem', padding: '4px' }}
                      >
                        <UserCheck size={12} /> Convert to Customer
                      </button>
                    )}
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
