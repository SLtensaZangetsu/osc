// src/pages/Teams.js
import React from 'react';

const Teams = () => {
  return (
    <div style={{
      padding: '2rem',
      backgroundColor: '#fff',
      borderRadius: '12px',
      boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
      fontFamily: 'sans-serif',
    }}>
      <h2 style={{ textAlign: 'center' }}>👥 My Teams</h2>
      <p style={{ textAlign: 'center', color: '#666' }}>You haven't joined any teams yet.</p>
    </div>
  );
};

export default Teams;
