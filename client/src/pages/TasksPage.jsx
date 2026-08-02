import React, { useState, useContext } from 'react';
import { DataContext } from '../context/DataContext';
import { Modal } from '../components/Modal';
import { Plus, CheckSquare, Clock, AlertCircle, Filter, Calendar, User } from 'lucide-react';

export const TasksPage = () => {
  const { tasks, addTask, toggleTaskStatus } = useContext(DataContext);
  const [statusFilter, setStatusFilter] = useState('All');
  const [isModalOpen, setIsModalOpen] = useState(false);

  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [assignedToName, setAssignedToName] = useState('Michael Vance');
  const [dueDate, setDueDate] = useState(new Date(Date.now() + 2 * 86400000).toISOString().split('T')[0]);
  const [priority, setPriority] = useState('High');

  const filteredTasks = tasks.filter(t => {
    if (statusFilter === 'All') return true;
    return t.status === statusFilter;
  });

  const handleCreate = (e) => {
    e.preventDefault();
    addTask({
      title,
      description,
      assignedToName,
      dueDate,
      priority
    });
    setIsModalOpen(false);
    setTitle('');
    setDescription('');
  };

  return (
    <div>
      <div className="page-header">
        <div>
          <h1 className="page-title">Task Management</h1>
          <p className="page-subtitle">Assign daily sales tasks, set deadlines, and monitor completion progress</p>
        </div>
        <button onClick={() => setIsModalOpen(true)} className="btn btn-primary">
          <Plus size={16} /> Assign New Task
        </button>
      </div>

      {/* Filter */}
      <div className="glass-panel" style={{ padding: '16px 20px', marginBottom: '20px', display: 'flex', gap: '16px', alignItems: 'center' }}>
        <Filter size={16} color="var(--text-muted)" />
        <span style={{ fontSize: '0.825rem', color: 'var(--text-muted)' }}>Task Status:</span>
        <select className="input-field" value={statusFilter} onChange={e => setStatusFilter(e.target.value)} style={{ width: '180px' }}>
          <option value="All">All Tasks</option>
          <option value="Pending">Pending</option>
          <option value="In Progress">In Progress</option>
          <option value="Completed">Completed</option>
        </select>
      </div>

      {/* Task List Grid */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '16px' }}>
        {filteredTasks.map(t => {
          const isDone = t.status === 'Completed';
          return (
            <div key={t._id} className="glass-panel" style={{ opacity: isDone ? 0.7 : 1, transition: 'all 0.2s ease' }}>
              <div className="flex-between" style={{ alignItems: 'flex-start' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                  <input
                    type="checkbox"
                    checked={isDone}
                    onChange={() => toggleTaskStatus(t._id)}
                    style={{ width: '18px', height: '18px', cursor: 'pointer', accentColor: 'var(--primary)' }}
                  />
                  <div>
                    <h4 style={{ fontSize: '0.95rem', fontWeight: 700, textDecoration: isDone ? 'line-through' : 'none' }}>
                      {t.title}
                    </h4>
                    <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginTop: '2px' }}>{t.description}</p>
                  </div>
                </div>
                <span className={`badge badge-${t.priority.toLowerCase()}`}>{t.priority}</span>
              </div>

              <div className="flex-between" style={{ marginTop: '16px', paddingTop: '12px', borderTop: '1px solid rgba(255, 255, 255, 0.05)', fontSize: '0.785rem', color: 'var(--text-dim)' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                  <Calendar size={14} /> Due: {t.dueDate}
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                  <User size={14} /> {t.assignedToName}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Modal */}
      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title="Assign New Task">
        <form onSubmit={handleCreate}>
          <div className="form-group">
            <label className="form-label">Task Title *</label>
            <input
              type="text"
              className="input-field"
              placeholder="e.g. Schedule Product Demo Call"
              value={title}
              onChange={e => setTitle(e.target.value)}
              required
            />
          </div>

          <div className="form-group">
            <label className="form-label">Description</label>
            <textarea
              className="input-field"
              rows={3}
              placeholder="Detailed instructions..."
              value={description}
              onChange={e => setDescription(e.target.value)}
            />
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
            <div className="form-group">
              <label className="form-label">Assign To</label>
              <select className="input-field" value={assignedToName} onChange={e => setAssignedToName(e.target.value)}>
                <option value="Michael Vance">Michael Vance (Executive)</option>
                <option value="Sarah Connor">Sarah Connor (Manager)</option>
                <option value="Alex Rivera">Alex Rivera (Admin)</option>
              </select>
            </div>
            <div className="form-group">
              <label className="form-label">Due Date</label>
              <input
                type="date"
                className="input-field"
                value={dueDate}
                onChange={e => setDueDate(e.target.value)}
              />
            </div>
          </div>

          <div className="form-group">
            <label className="form-label">Priority Level</label>
            <select className="input-field" value={priority} onChange={e => setPriority(e.target.value)}>
              <option value="High">High Priority</option>
              <option value="Medium">Medium Priority</option>
              <option value="Low">Low Priority</option>
            </select>
          </div>

          <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '10px', marginTop: '16px' }}>
            <button type="button" onClick={() => setIsModalOpen(false)} className="btn btn-secondary">
              Cancel
            </button>
            <button type="submit" className="btn btn-primary">
              Assign Task
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
};
