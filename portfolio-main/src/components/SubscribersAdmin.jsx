// components/SubscribersAdmin.jsx
import React, { useState, useEffect } from 'react';
import { getSubscribers, downloadCSV, clearSubscribers, saveSubscribersToFile, addSubscriber } from '../../Utils/emailUtils';
import Navbar from './navbar';
import Footer from './footer';

const SubscribersAdmin = () => {
  const [subscribers, setSubscribers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    loadSubscribers();
  }, []);

  const loadSubscribers = async () => {
    try {
      setLoading(true);
      setError('');
      const subs = await getSubscribers();
      setSubscribers(Array.isArray(subs) ? subs : []);
    } catch (error) {
      console.error('Error loading subscribers:', error);
      setError('Failed to load subscribers: ' + error.message);
      setSubscribers([]);
    } finally {
      setLoading(false);
    }
  };

  const addSampleData = async () => {
    try {
      // Add sample data directly to backend via API calls
      const sampleEmails = [
        { email: 'sample1@example.com', source: 'Test Data' },
        { email: 'sample2@example.com', source: 'Test Data' }
      ];

      for (const sample of sampleEmails) {
        await addSubscriber(sample.email, sample.source);
      }

      await loadSubscribers();
      alert('Added sample subscribers!');
    } catch (error) {
      alert('Error adding sample data: ' + error.message);
    }
  };

  const handleExportCSV = async () => {
    try {
      await downloadCSV();
    } catch (error) {
      alert('Export failed: ' + error.message);
    }
  };

  const handleSaveToFile = async () => {
    try {
      await saveSubscribersToFile();
    } catch (error) {
      alert('Save failed: ' + error.message);
    }
  };

  const handleClearAll = async () => {
    if (window.confirm('Are you sure you want to clear all subscribers? This cannot be undone.')) {
      try {
        await clearSubscribers();
        await loadSubscribers();
        alert('Subscribers cleared!');
      } catch (error) {
        alert('Clear failed: ' + error.message);
      }
    }
  };

  // Page styles
  const pageStyle = {
    minHeight: '100vh',
    backgroundColor: '#000000',
  };

  const containerStyle = {
    maxWidth: '1200px',
    margin: '0 auto',
    padding: '120px 24px 80px',
  };

  const headerStyle = {
    color: '#00ff88',
    fontSize: '36px',
    marginBottom: '30px',
    fontFamily: '"Orbitron", monospace',
  };

  const buttonStyle = {
    backgroundColor: '#00ff88',
    color: '#000000',
    border: 'none',
    padding: '12px 24px',
    borderRadius: '8px',
    margin: '5px',
    cursor: 'pointer',
    fontFamily: '"Orbitron", monospace',
    fontWeight: '600',
    fontSize: '14px'
  };

  if (loading) {
    return (
      <div style={pageStyle}>
        <Navbar />
        <div style={containerStyle}>
          <div style={{color: '#00ff88', textAlign: 'center', fontSize: '20px'}}>
            Loading subscribers...
          </div>
        </div>
        <Footer />
      </div>
    );
  }

  return (
    <div style={pageStyle}>
      <Navbar />
      <div style={containerStyle}>
        <h1 style={headerStyle}>Blog Subscribers Admin</h1>
        
        {error && (
          <div style={{color: '#ff4444', marginBottom: '20px', padding: '10px', border: '1px solid #ff4444'}}>
            Error: {error}
          </div>
        )}
        
        <div style={{ marginBottom: '30px' }}>
          <p style={{color: '#ffffff', fontSize: '18px', marginBottom: '20px'}}>
            Total subscribers: <strong style={{color: '#00ff88'}}>{subscribers.length}</strong>
          </p>
          
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px' }}>
            <button style={buttonStyle} onClick={loadSubscribers}>
              Refresh List
            </button>
            
            <button style={buttonStyle} onClick={addSampleData}>
              Add Sample Data
            </button>
            
            <button style={buttonStyle} onClick={handleExportCSV}>
              Export CSV
            </button>
            
            <button style={buttonStyle} onClick={handleSaveToFile}>
              Save JSON Backup
            </button>
            
            <button style={{...buttonStyle, backgroundColor: '#ff4444'}} onClick={handleClearAll}>
              Clear All
            </button>
          </div>
        </div>

        {subscribers.length > 0 ? (
          <div style={{ overflowX: 'auto' }}>
            <table style={{width: '100%', borderCollapse: 'collapse', border: '1px solid #00ff88'}}>
              <thead>
                <tr>
                  <th style={{border: '1px solid #00ff88', padding: '12px', background: 'rgba(0,255,136,0.2)', color: '#00ff88'}}>Email</th>
                  <th style={{border: '1px solid #00ff88', padding: '12px', background: 'rgba(0,255,136,0.2)', color: '#00ff88'}}>Date</th>
                  <th style={{border: '1px solid #00ff88', padding: '12px', background: 'rgba(0,255,136,0.2)', color: '#00ff88'}}>Source</th>
                </tr>
              </thead>
              <tbody>
                {subscribers.map((sub, index) => (
                  <tr key={index}>
                    <td style={{border: '1px solid #00ff88', padding: '12px', color: '#ffffff'}}>{sub.email}</td>
                    <td style={{border: '1px solid #00ff88', padding: '12px', color: '#ffffff'}}>
                      {new Date(sub.subscribedAt).toLocaleDateString()}
                    </td>
                    <td style={{border: '1px solid #00ff88', padding: '12px', color: '#ffffff'}}>{sub.source || 'Unknown'}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <div style={{textAlign: 'center', padding: '40px', border: '2px dashed #00ff88', borderRadius: '10px'}}>
            <p style={{color: '#ff4444', fontSize: '20px'}}>No subscribers found.</p>
            <p style={{color: '#cccccc'}}>Try adding sample data or check if the backend is running.</p>
          </div>
        )}
      </div>
      <Footer />
    </div>
  );
};

export default SubscribersAdmin;