import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../services/api';

const CitizenDashboard = () => {
  const [complaints, setComplaints] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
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
    fetchComplaints();
  }, []);

  if (loading) return <div className="container">Loading...</div>;

  return (
    <div className="container fade-in">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
        <h1>My Complaints</h1>
        <Link to="/submit" className="btn-primary">File New Complaint</Link>
      </div>

      {complaints.length === 0 ? (
        <div className="glass" style={{ padding: '3rem', textAlign: 'center' }}>
          <p style={{ color: 'var(--text-muted)', fontSize: '1.2rem' }}>You haven't filed any complaints yet.</p>
          <Link to="/submit" style={{ color: 'var(--primary-color)', marginTop: '1rem', display: 'inline-block' }}>Get started now &rarr;</Link>
        </div>
      ) : (
        <div className="glass" style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
            <thead>
              <tr style={{ background: 'rgba(255, 255, 255, 0.05)' }}>
                <th style={{ padding: '1.2rem' }}>Title</th>
                <th style={{ padding: '1.2rem' }}>Department</th>
                <th style={{ padding: '1.2rem' }}>Priority</th>
                <th style={{ padding: '1.2rem' }}>Status</th>
                <th style={{ padding: '1.2rem' }}>Date</th>
              </tr>
            </thead>
            <tbody>
              {complaints.map((c) => (
                <tr key={c._id} style={{ borderTop: '1px solid var(--border-color)' }}>
                  <td style={{ padding: '1.2rem', fontWeight: '500' }}>{c.title}</td>
                  <td style={{ padding: '1.2rem' }}>{c.department}</td>
                  <td style={{ padding: '1.2rem' }}>
                    <span style={{ color: c.priority === 'High' ? 'var(--danger)' : c.priority === 'Medium' ? 'var(--warning)' : 'var(--text-muted)' }}>
                      {c.priority}
                    </span>
                  </td>
                  <td style={{ padding: '1.2rem' }}>
                    <span className={`status-badge status-${c.status.replace(' ', '-')}`}>{c.status}</span>
                  </td>
                  <td style={{ padding: '1.2rem', color: 'var(--text-muted)', fontSize: '0.9rem' }}>
                    {new Date(c.createdAt).toLocaleDateString()}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default CitizenDashboard;
