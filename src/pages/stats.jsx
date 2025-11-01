import { useEffect, useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import {
  BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid, ReferenceLine
} from 'recharts';

// XP requirements for each tier
const tierXP = [
  { level: 'T3.1', xp: 0 },
  { level: 'T3.2', xp: 300 },
  { level: 'T3.3', xp: 600 },
  { level: 'T2.1', xp: 1000 },
  { level: 'T2.2', xp: 1400 },
  { level: 'T2.3', xp: 1800 },
  { level: 'T1.1', xp: 2300 },
  { level: 'T1.2', xp: 2800 },
  { level: 'T1.3', xp: 3300 },
];

const Stats = () => {
  const [user, setUser] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    axios.get('http://localhost:5000/api/auth/me', {
      headers: {
        Authorization: `Bearer ${localStorage.getItem('token')}`,
      },
    })
    .then(res => setUser(res.data.user))
    .catch(() => navigate('/login'));
  }, [navigate]);

  if (!user) return <p style={{ textAlign: 'center', marginTop: '100px' }}>⏳ Loading...</p>;

  const currentXP = user.xp;

  const currentTierIndex = tierXP.findIndex((t, i) => {
    const next = tierXP[i + 1];
    return !next || (currentXP >= t.xp && currentXP < next.xp);
  });

  const currentTier = tierXP[currentTierIndex];
  const nextTier = tierXP[currentTierIndex + 1];
  const xpToNext = nextTier ? nextTier.xp - currentXP : 0;
  const xpRange = nextTier ? nextTier.xp - currentTier.xp : 1;
  const progress = nextTier ? ((currentXP - currentTier.xp) / xpRange) * 100 : 100;

  const barData = tierXP.map((tier, index) => {
    if (currentXP >= tier.xp) return { name: tier.level, value: 100 };
    if (index > 0 && currentXP > tierXP[index - 1].xp) {
      const prev = tierXP[index - 1];
      const percent = ((currentXP - prev.xp) / (tier.xp - prev.xp)) * 100;
      return { name: tier.level, value: parseFloat(percent.toFixed(2)) };
    }
    return { name: tier.level, value: 0 };
  });

  return (
    <div style={{
      maxWidth: '950px',
      margin: '2rem auto',
      background: '#fff',
      borderRadius: '12px',
      boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
      padding: '2rem',
      fontFamily: 'sans-serif',
    }}>
      <h2 style={{ textAlign: 'center' }}>👋 Welcome, {user.name}</h2>

      <p style={{ fontSize: '1rem' }}>⚡ <strong>Total XP:</strong> {currentXP} XP</p>
      <p style={{ fontSize: '1rem' }}>🎯 <strong>Current Tier:</strong> {currentTier.level}</p>

      {nextTier && (
        <>
          <p style={{ fontSize: '1rem' }}>🚀 <strong>Next Tier:</strong> {nextTier.level} ({xpToNext} XP to go)</p>
          <div style={{
            width: '100%',
            height: '14px',
            backgroundColor: '#eee',
            borderRadius: '10px',
            marginBottom: '1rem',
            overflow: 'hidden',
          }}>
            <div style={{
              height: '100%',
              width: `${progress}%`,
              backgroundColor: '#4caf50',
              transition: 'width 0.4s ease-in-out'
            }}></div>
          </div>
        </>
      )}

      <h3 style={{ marginTop: '2rem', marginBottom: '1rem', textAlign: 'center' }}>📊 Tier Progress Chart</h3>

      <div style={{ width: '100%', height: '260px' }}>
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={barData} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="name" />
            <YAxis domain={[0, 100]} tickFormatter={(v) => `${v}%`} />
            <Tooltip formatter={(value) => `${value.toFixed(1)}% filled`} />
            <ReferenceLine y={0} stroke="#888" strokeDasharray="4 4" />
            <Bar dataKey="value" fill="#1976d2" radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>

      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(100px, 1fr))',
        gap: '1rem',
        marginTop: '2rem',
        fontSize: '0.95rem'
      }}>
        {tierXP.map(tier => (
          <div key={tier.level} style={{
            background: '#f5f5f5',
            padding: '0.5rem',
            borderRadius: '8px',
            textAlign: 'center',
            boxShadow: '0 1px 4px rgba(0,0,0,0.05)'
          }}>
            <strong>{tier.level}</strong>
            <div>{tier.xp} XP</div>
          </div>
        ))}
      </div>

      <div style={{ textAlign: 'center', marginTop: '2rem' }}>
        <button style={{
          padding: '10px 20px',
          backgroundColor: '#1976d2',
          color: '#fff',
          border: 'none',
          borderRadius: '8px',
          cursor: 'pointer',
          fontSize: '1rem',
        }}>
          📈 Match History
        </button>
      </div>
    </div>
  );
};

export default Stats;

