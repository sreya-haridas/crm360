import React, { useState, useContext } from 'react';
import { DataContext } from '../context/DataContext';
import { Modal } from '../components/Modal';
import { Plus, Search, Filter, ArrowRight, UserCheck, CheckCircle2, DollarSign } from 'lucide-react';

export const LeadsPage = () => {
  const { leads, addLead, updateLeadStage, convertLeadToCustomer } = useContext(DataContext);
  const [search, setSearch] = useState('');
  const [stageFilter, setStageFilter] = useState('All');
  const [isModalOpen, setIsModalOpen] = useState(false);

  // New Lead Form State
  const [title, setTitle] = useState('');
  const [contactName, setContactName] = useState('');
  const [company, setCompany] = useState('');
  const [email, setEmail] = useState('');
  const [value, setValue] = useState(25000);
  const [stage, setStage] = useState('New');
  const [notes, setNotes] = useState('');

  const filteredLeads = leads.filter(l => {
    const matchesSearch =
      l.title.toLowerCase().includes(search.toLowerCase()) ||
      l.company.toLowerCase().includes(search.toLowerCase()) ||
      l.contactName.toLowerCase().includes(search.toLowerCase());
    const matchesStage = stageFilter === 'All' || l.stage === stageFilter;
    return matchesSearch && matchesStage;
  });

  const handleCreate = (e) => {
    e.preventDefault();
    addLead({
      title,
      contactName,
      company: company || title,
      email: email || `${contactName.toLowerCase().replace(/\s+/g, '')}@example.com`,
      value: Number(value),
      stage,
      notes,
      assignedToName: 'Michael Vance',
      probability: stage === 'Proposal Sent' ? 75 : stage === 'Qualified' ? 60 : 30
    });
    setIsModalOpen(false);
    // Reset
    setTitle('');
    setContactName('');
    setCompany('');
    setEmail('');
  };

  return (
    <div>
      <div className="page-header">
        <div>
          <h1 className="page-title">Lead Management</h1>
          <p className="page-subtitle">Track sales leads, update stages, and convert qualified opportunities to Customers</p>
        </div>
        <button onClick={() => setIsModalOpen(true)} className="btn btn-primary">
          <Plus size={16} /> Create New Lead
        </button>
      </div>

      {/* Filter Bar */}
      <div className="glass-panel" style={{ padding: '16px 20px', marginBottom: '20px', display: 'flex', gap: '16px', flexWrap: 'wrap', alignItems: 'center' }}>
        <div style={{ position: 'relative', flex: 1, minWidth: '220px' }}>
          <Search style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-dim)' }} size={16} />
          <input
            type="text"
            className="input-field"
            placeholder="Search leads by title or company..."
            value={search}
            onChange={e => setSearch(e.target.value)}
            style={{ paddingLeft: '36px' }}
          />
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <Filter size={16} color="var(--text-muted)" />
          <span style={{ fontSize: '0.825rem', color: 'var(--text-muted)' }}>Stage:</span>
          <select className="input-field" value={stageFilter} onChange={e => setStageFilter(e.target.value)} style={{ width: '160px' }}>
            <option value="All">All Stages</option>
            <option value="New">New</option>
            <option value="Contacted">Contacted</option>
            <option value="Qualified">Qualified</option>
            <option value="Proposal Sent">Proposal Sent</option>
            <option value="Won">Won</option>
            <option value="Lost">Lost</option>
          </select>
        </div>
      </div>

      {/* Leads Table */}
      <div className="glass-panel" style={{ padding: 0, overflow: 'hidden' }}>
        <div className="table-wrapper">
          <table className="custom-table">
            <thead>
              <tr>
                <th>Lead Opportunity</th>
                <th>Contact</th>
                <th>Company</th>
                <th>Est. Value</th>
                <th>Stage</th>
                <th>Assigned To</th>
                <th style={{ textAlign: 'right' }}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredLeads.map(l => (
                <tr key={l._id}>
                  <td>
                    <div style={{ fontWeight: 700, fontSize: '0.9rem' }}>{l.title}</div>
                    <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{l.notes}</div>
                  </td>
                  <td>
                    <div>{l.contactName}</div>
                    <div style={{ fontSize: '0.75rem', color: 'var(--text-dim)' }}>{l.email}</div>
                  </td>
                  <td style={{ fontWeight: 600 }}>{l.company}</td>
                  <td style={{ fontWeight: 800, color: '#ffffff' }}>${Number(l.value).toLocaleString()}</td>
                  <td>
                    <select
                      value={l.stage}
                      onChange={(e) => updateLeadStage(l._id, e.target.value)}
                      className={`badge badge-${l.stage.toLowerCase().replace(/\s+/g, '')}`}
                      style={{ border: 'none', cursor: 'pointer', outline: 'none' }}
                    >
                      <option value="New">New</option>
                      <option value="Contacted">Contacted</option>
                      <option value="Qualified">Qualified</option>
                      <option value="Proposal Sent">Proposal Sent</option>
                      <option value="Won">Won</option>
                      <option value="Lost">Lost</option>
                    </select>
                  </td>
                  <td style={{ fontSize: '0.85rem' }}>{l.assignedToName}</td>
                  <td style={{ textAlign: 'right' }}>
                    {l.stage !== 'Won' ? (
                      <button
                        onClick={() => convertLeadToCustomer(l._id)}
                        className="btn btn-success btn-sm"
                        title="Convert lead directly into active Customer account"
                      >
                        <UserCheck size={14} /> Convert to Customer
                      </button>
                    ) : (
                      <span style={{ fontSize: '0.75rem', color: '#4ade80', fontWeight: 700, display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
                        <CheckCircle2 size={14} /> Converted
                      </span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Modal for Creating Lead */}
      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title="Create New Sales Lead">
        <form onSubmit={handleCreate}>
          <div className="form-group">
            <label className="form-label">Opportunity Title *</label>
            <input
              type="text"
              className="input-field"
              placeholder="e.g. Enterprise Cloud Analytics SLA"
              value={title}
              onChange={e => setTitle(e.target.value)}
              required
            />
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
            <div className="form-group">
              <label className="form-label">Contact Name *</label>
              <input
                type="text"
                className="input-field"
                placeholder="e.g. Sarah Jenkins"
                value={contactName}
                onChange={e => setContactName(e.target.value)}
                required
              />
            </div>
            <div className="form-group">
              <label className="form-label">Company Name</label>
              <input
                type="text"
                className="input-field"
                placeholder="e.g. TechCorp Solutions"
                value={company}
                onChange={e => setCompany(e.target.value)}
              />
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
            <div className="form-group">
              <label className="form-label">Email</label>
              <input
                type="email"
                className="input-field"
                placeholder="sarah@techcorp.com"
                value={email}
                onChange={e => setEmail(e.target.value)}
              />
            </div>
            <div className="form-group">
              <label className="form-label">Estimated Deal Value ($)</label>
              <input
                type="number"
                className="input-field"
                placeholder="25000"
                value={value}
                onChange={e => setValue(e.target.value)}
              />
            </div>
          </div>

          <div className="form-group">
            <label className="form-label">Initial Stage</label>
            <select className="input-field" value={stage} onChange={e => setStage(e.target.value)}>
              <option value="New">New</option>
              <option value="Contacted">Contacted</option>
              <option value="Qualified">Qualified</option>
              <option value="Proposal Sent">Proposal Sent</option>
              <option value="Won">Won</option>
            </select>
          </div>

          <div className="form-group">
            <label className="form-label">Notes & Follow-up Details</label>
            <textarea
              className="input-field"
              rows={3}
              placeholder="Initial requirements gathered..."
              value={notes}
              onChange={e => setNotes(e.target.value)}
            />
          </div>

          <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '10px', marginTop: '20px' }}>
            <button type="button" onClick={() => setIsModalOpen(false)} className="btn btn-secondary">
              Cancel
            </button>
            <button type="submit" className="btn btn-primary">
              Save Lead Opportunity
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
};
