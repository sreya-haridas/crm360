import React, { useState, useContext } from 'react';
import { DataContext } from '../context/DataContext';
import { AuthContext } from '../context/AuthContext';
import { Modal } from '../components/Modal';
import { Plus, Search, Filter, Trash2, Edit2, Phone, Mail, Building, DollarSign } from 'lucide-react';

export const CustomersPage = () => {
  const { customers, addCustomer, updateCustomer, deleteCustomer } = useContext(DataContext);
  const { user } = useContext(AuthContext);

  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingCust, setEditingCust] = useState(null);

  // Form State
  const [name, setName] = useState('');
  const [contactName, setContactName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [company, setCompany] = useState('');
  const [industry, setIndustry] = useState('Enterprise Software');
  const [status, setStatus] = useState('Active');
  const [totalRevenue, setTotalRevenue] = useState(25000);
  const [notes, setNotes] = useState('');

  const filteredCustomers = customers.filter(c => {
    const matchesSearch =
      c.name.toLowerCase().includes(search.toLowerCase()) ||
      c.contactName.toLowerCase().includes(search.toLowerCase()) ||
      c.email.toLowerCase().includes(search.toLowerCase()) ||
      c.company.toLowerCase().includes(search.toLowerCase());
    const matchesStatus = statusFilter === 'All' || c.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const openCreateModal = () => {
    setEditingCust(null);
    setName('');
    setContactName('');
    setEmail('');
    setPhone('');
    setCompany('');
    setIndustry('Enterprise Software');
    setStatus('Active');
    setTotalRevenue(25000);
    setNotes('');
    setIsModalOpen(true);
  };

  const openEditModal = (cust) => {
    setEditingCust(cust);
    setName(cust.name);
    setContactName(cust.contactName);
    setEmail(cust.email);
    setPhone(cust.phone || '');
    setCompany(cust.company);
    setIndustry(cust.industry || 'Tech');
    setStatus(cust.status);
    setTotalRevenue(cust.totalRevenue || 0);
    setNotes(cust.notes || '');
    setIsModalOpen(true);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const data = { name, contactName, email, phone, company, industry, status, totalRevenue, notes };
    if (editingCust) {
      updateCustomer(editingCust._id, data);
    } else {
      addCustomer(data);
    }
    setIsModalOpen(false);
  };

  return (
    <div>
      <div className="page-header">
        <div>
          <h1 className="page-title">Customer Management Directory</h1>
          <p className="page-subtitle">Centralized database to view, edit, search, and manage corporate customer accounts</p>
        </div>
        <button onClick={openCreateModal} className="btn btn-primary">
          <Plus size={16} /> Add New Customer
        </button>
      </div>

      {/* Filter Bar */}
      <div className="glass-panel" style={{ padding: '16px 20px', marginBottom: '20px', display: 'flex', gap: '16px', flexWrap: 'wrap', alignItems: 'center' }}>
        <div style={{ position: 'relative', flex: 1, minWidth: '220px' }}>
          <Search style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-dim)' }} size={16} />
          <input
            type="text"
            className="input-field"
            placeholder="Search by customer name, contact or email..."
            value={search}
            onChange={e => setSearch(e.target.value)}
            style={{ paddingLeft: '36px' }}
          />
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <Filter size={16} color="var(--text-muted)" />
          <span style={{ fontSize: '0.825rem', color: 'var(--text-muted)' }}>Status:</span>
          <select className="input-field" value={statusFilter} onChange={e => setStatusFilter(e.target.value)} style={{ width: '150px' }}>
            <option value="All">All Statuses</option>
            <option value="Active">Active</option>
            <option value="Inactive">Inactive</option>
          </select>
        </div>
      </div>

      {/* Table */}
      <div className="glass-panel" style={{ padding: 0, overflow: 'hidden' }}>
        <div className="table-wrapper">
          <table className="custom-table">
            <thead>
              <tr>
                <th>Customer / Account</th>
                <th>Primary Contact</th>
                <th>Industry</th>
                <th>Lifetime Revenue</th>
                <th>Account Status</th>
                <th style={{ textAlign: 'right' }}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredCustomers.map(cust => (
                <tr key={cust._id}>
                  <td>
                    <div style={{ fontWeight: 700, fontSize: '0.9rem' }}>{cust.name}</div>
                    <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>🏢 {cust.company}</div>
                  </td>
                  <td>
                    <div>{cust.contactName}</div>
                    <div style={{ fontSize: '0.75rem', color: 'var(--text-dim)' }}>✉️ {cust.email} • 📞 {cust.phone}</div>
                  </td>
                  <td>{cust.industry}</td>
                  <td style={{ fontWeight: 800, color: '#ffffff' }}>${Number(cust.totalRevenue).toLocaleString()}</td>
                  <td>
                    <span className={`badge ${cust.status === 'Active' ? 'badge-won' : 'badge-lost'}`}>
                      {cust.status}
                    </span>
                  </td>
                  <td style={{ textAlign: 'right' }}>
                    <div style={{ display: 'inline-flex', gap: '6px' }}>
                      <button onClick={() => openEditModal(cust)} className="btn btn-secondary btn-sm" title="Edit Customer">
                        <Edit2 size={14} />
                      </button>
                      {(user?.role === 'Admin' || user?.role === 'Sales Manager') && (
                        <button onClick={() => deleteCustomer(cust._id)} className="btn btn-danger btn-sm" title="Delete Customer">
                          <Trash2 size={14} />
                        </button>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Modal */}
      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title={editingCust ? 'Edit Customer' : 'Add New Customer'}>
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label className="form-label">Account / Company Name *</label>
            <input
              type="text"
              className="input-field"
              value={name}
              onChange={e => setName(e.target.value)}
              required
            />
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
            <div className="form-group">
              <label className="form-label">Contact Person Name</label>
              <input
                type="text"
                className="input-field"
                value={contactName}
                onChange={e => setContactName(e.target.value)}
              />
            </div>
            <div className="form-group">
              <label className="form-label">Email Address *</label>
              <input
                type="email"
                className="input-field"
                value={email}
                onChange={e => setEmail(e.target.value)}
                required
              />
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
            <div className="form-group">
              <label className="form-label">Phone Number</label>
              <input
                type="text"
                className="input-field"
                value={phone}
                onChange={e => setPhone(e.target.value)}
              />
            </div>
            <div className="form-group">
              <label className="form-label">Industry</label>
              <input
                type="text"
                className="input-field"
                value={industry}
                onChange={e => setIndustry(e.target.value)}
              />
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
            <div className="form-group">
              <label className="form-label">Status</label>
              <select className="input-field" value={status} onChange={e => setStatus(e.target.value)}>
                <option value="Active">Active</option>
                <option value="Inactive">Inactive</option>
              </select>
            </div>
            <div className="form-group">
              <label className="form-label">Lifetime Revenue ($)</label>
              <input
                type="number"
                className="input-field"
                value={totalRevenue}
                onChange={e => setTotalRevenue(e.target.value)}
              />
            </div>
          </div>

          <div className="form-group">
            <label className="form-label">Account Notes</label>
            <textarea
              className="input-field"
              rows={3}
              value={notes}
              onChange={e => setNotes(e.target.value)}
            />
          </div>

          <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '10px', marginTop: '16px' }}>
            <button type="button" onClick={() => setIsModalOpen(false)} className="btn btn-secondary">
              Cancel
            </button>
            <button type="submit" className="btn btn-primary">
              {editingCust ? 'Save Changes' : 'Create Customer'}
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
};
