import React, { useEffect, useState } from 'react';
import api from '../services/api';

const AdminDashboard = () => {
  const [complaints, setComplaints] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedComplaint, setSelectedComplaint] = useState(null);
  const [updateData, setUpdateData] = useState({ status: '', adminComment: '' });

  useEffect(() => {
    fetchComplaints();
  }, []);

  const fetchComplaints = async () => {
    try {
      const res = await api.get('/complaints');
      setComplaints(res.data.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleUpdate = async (e) => {
    e.preventDefault();
    try {
      await api.put(`/complaints/${selectedComplaint._id}/status`, updateData);
      fetchComplaints();
      setSelectedComplaint(null);
    } catch (err) {
      console.error(err);
    }
  };

  const openUpdateModal = (complaint) => {
    setSelectedComplaint(complaint);
    setUpdateData({ status: complaint.status, adminComment: complaint.adminComment || '' });
  };

  if (loading) return <div className="container">Loading...</div>;

  return (
    <div className="container fade-in">
      <h1>Admin Command Center</h1>
      <p style={{ color: 'var(--text-muted)', marginBottom: '2rem' }}>Review and manage citizen grievances.</p>

      <div className="glass" style={{ overflowX: 'auto' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
          <thead>
            <tr style={{ background: 'rgba(255, 255, 255, 0.05)' }}>
              <th style={{ padding: '1.2rem' }}>Citizen</th>
              <th style={{ padding: '1.2rem' }}>Complaint</th>
              <th style={{ padding: '1.2rem' }}>Dept</th>
              <th style={{ padding: '1.2rem' }}>Status</th>
              <th style={{ padding: '1.2rem' }}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {complaints.map((c) => (
              <tr key={c._id} style={{ borderTop: '1px solid var(--border-color)' }}>
                <td style={{ padding: '1.2rem' }}>
                  <div style={{ fontWeight: '600' }}>{c.user?.name}</div>
                  <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>{c.user?.email}</div>
                </td>
                <td style={{ padding: '1.2rem' }}>
                  <div style={{ fontWeight: '500' }}>{c.title}</div>
                  <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', maxWidth: '200px', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                    {c.description}
                  </div>
                </td>
                <td style={{ padding: '1.2rem' }}>{c.department}</td>
                <td style={{ padding: '1.2rem' }}>
                  <span className={`status-badge status-${c.status.replace(' ', '-')}`}>{c.status}</span>
                </td>
                <td style={{ padding: '1.2rem' }}>
                  <button onClick={() => openUpdateModal(c)} className="btn-primary" style={{ padding: '0.4rem 0.8rem', fontSize: '0.8rem' }}>Update</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Basic Update Modal Overlay */}
      {selectedComplaint && (
        <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.8)', display: 'flex', justifyContent: 'center', alignItems: 'center', zIndex: 1000, padding: '1rem' }}>
          <div className="glass" style={{ padding: '2rem', width: '100%', maxWidth: '500px', background: 'var(--card-bg)' }}>
            <h3>Update Complaint: {selectedComplaint.title}</h3>
            <p style={{ color: 'var(--text-muted)', margin: '1rem 0' }}>By: {selectedComplaint.user?.name}</p>
            
            <form onSubmit={handleUpdate}>
              <div style={{ marginBottom: '1rem' }}>
                <label style={{ display: 'block', marginBottom: '0.5rem', color: 'var(--text-muted)' }}>Status</label>
                <select 
                  value={updateData.status} 
                  onChange={(e) => setUpdateData({ ...updateData, status: e.target.value })}
                >
                  <option value="Pending">Pending</option>
                  <option value="In Progress">In Progress</option>
                  <option value="Resolved">Resolved</option>
                  <option value="Closed">Closed</option>
                </select>
              </div>
              <div style={{ marginBottom: '1.5rem' }}>
                <label style={{ display: 'block', marginBottom: '0.5rem', color: 'var(--text-muted)' }}>Admin Comment</label>
                <textarea 
                  value={updateData.adminComment} 
                  onChange={(e) => setUpdateData({ ...updateData, adminComment: e.target.value })}
                  placeholder="Provide an update or resolution details"
                  rows="4"
                />
              </div>
              <div style={{ display: 'flex', gap: '1rem' }}>
                <button type="submit" className="btn-primary" style={{ flex: 1 }}>Save Changes</button>
                <button type="button" onClick={() => setSelectedComplaint(null)} className="glass" style={{ flex: 1 }}>Cancel</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminDashboard;
