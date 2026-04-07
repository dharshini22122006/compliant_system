import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../services/api';

const ComplaintForm = () => {
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    department: 'Water',
    priority: 'Low'
  });
  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleFileChange = (e) => {
    setFile(e.target.files[0]);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    const data = new FormData();
    data.append('title', formData.title);
    data.append('description', formData.description);
    data.append('department', formData.department);
    data.append('priority', formData.priority);
    if (file) {
      data.append('evidence', file);
    }

    try {
      await api.post('/complaints', data, {
        headers: {
          'Content-Type': 'multipart/form-data'
        }
      });
      navigate('/dashboard');
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to submit complaint. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container fade-in" style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '80vh' }}>
      <div className="glass" style={{ padding: '2.5rem', width: '100%', maxWidth: '600px' }}>
        <h2 style={{ marginBottom: '1.5rem', textAlign: 'center' }}>File a New Complaint</h2>
        {error && <p style={{ color: 'var(--danger)', marginBottom: '1rem', textAlign: 'center' }}>{error}</p>}
        
        <form onSubmit={handleSubmit}>
          <div style={{ marginBottom: '1rem' }}>
            <label style={{ display: 'block', marginBottom: '0.4rem', color: 'var(--text-muted)' }}>Complaint Title</label>
            <input 
              name="title"
              type="text" 
              value={formData.title} 
              onChange={handleChange} 
              placeholder="Briefly state your concern"
              required 
            />
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginBottom: '1rem' }}>
            <div>
              <label style={{ display: 'block', marginBottom: '0.4rem', color: 'var(--text-muted)' }}>Department</label>
              <select name="department" value={formData.department} onChange={handleChange}>
                <option value="Water">Water</option>
                <option value="Electricity">Electricity</option>
                <option value="Roads">Roads</option>
                <option value="Sanitation">Sanitation</option>
                <option value="Security">Security</option>
                <option value="Other">Other</option>
              </select>
            </div>
            <div>
              <label style={{ display: 'block', marginBottom: '0.4rem', color: 'var(--text-muted)' }}>Priority Level</label>
              <select name="priority" value={formData.priority} onChange={handleChange}>
                <option value="Low">Low</option>
                <option value="Medium">Medium</option>
                <option value="High">High</option>
              </select>
            </div>
          </div>

          <div style={{ marginBottom: '1rem' }}>
            <label style={{ display: 'block', marginBottom: '0.4rem', color: 'var(--text-muted)' }}>Detailed Description</label>
            <textarea 
              name="description"
              value={formData.description} 
              onChange={handleChange} 
              placeholder="Describe the issue in detail..."
              rows="5"
              required 
            />
          </div>

          <div style={{ marginBottom: '1.5rem' }}>
            <label style={{ display: 'block', marginBottom: '0.4rem', color: 'var(--text-muted)' }}>Upload Evidence (Image)</label>
            <input 
              type="file" 
              accept="image/*"
              onChange={handleFileChange} 
              style={{ border: '1px dashed var(--border-color)', padding: '1rem' }}
            />
            <small style={{ color: 'var(--text-muted)', display: 'block', marginTop: '0.4rem' }}>Max file size 5MB. Images only.</small>
          </div>

          <div style={{ display: 'flex', gap: '1rem' }}>
            <button 
              type="submit" 
              className="btn-primary" 
              style={{ flex: 2, padding: '0.8rem' }}
              disabled={loading}
            >
              {loading ? 'Submitting...' : 'Submit Complaint'}
            </button>
            <button 
              type="button" 
              onClick={() => navigate('/dashboard')} 
              className="glass" 
              style={{ flex: 1 }}
              disabled={loading}
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default ComplaintForm;
