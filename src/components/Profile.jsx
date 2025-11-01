import { useEffect, useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const Profile = () => {
  const [user, setUser] = useState(null);
  const [instagram, setInstagram] = useState('');
  const [youtube, setYoutube] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    axios.get('http://localhost:5000/api/auth/me', {
      headers: {
        Authorization: `Bearer ${localStorage.getItem('token')}`,
      },
    })
      .then((res) => {
        setUser(res.data.user);
        setInstagram(res.data.user.instagram || '');
        setYoutube(res.data.user.youtube || '');
      })
      .catch(() => navigate('/login'));
  }, [navigate]);

  const updateSocialLinks = async () => {
    try {
      await axios.post(
        'http://localhost:5000/api/player/social-links',
        { instagram, youtube },
        {
          headers: { Authorization: `Bearer ${localStorage.getItem('token')}` },
        }
      );
      alert('✅ Social links updated');
    } catch (err) {
      alert('❌ Failed to update links');
    }
  };

  if (!user) return <p style={{ textAlign: 'center' }}>⏳ Loading...</p>;

  const { name, email, bgmiId, bgmiRank, role } = user;

  return (
    <div style={{
      maxWidth: '800px',
      margin: '2rem auto',
      background: '#fff',
      borderRadius: '12px',
      boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
      padding: '2rem',
      fontFamily: 'sans-serif',
    }}>
      <div style={{ display: 'flex', gap: '2rem', alignItems: 'center' }}>
        <div style={{
          width: '120px',
          height: '120px',
          borderRadius: '50%',
          background: '#ddd',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontSize: '2rem',
        }}>
          📷
        </div>
        <div>
          <h2>{name}</h2>
          <p>📧 {email}</p>
          <p>🎮 BGMI ID: {bgmiId || 'N/A'}</p>
          <p>🏅 Rank: {bgmiRank || 'Unranked'}</p>
          <p>🧩 Role: {role}</p>
        </div>
      </div>

      <hr style={{ margin: '2rem 0' }} />

      <h3>🌐 Social Links</h3>
      <div style={{ marginTop: '1rem' }}>
        <input
          type="text"
          placeholder="Instagram Profile URL"
          value={instagram}
          onChange={(e) => setInstagram(e.target.value)}
          style={{
            width: '100%',
            padding: '0.75rem',
            marginBottom: '1rem',
            borderRadius: '8px',
            border: '1px solid #ccc'
          }}
        />
        <input
          type="text"
          placeholder="YouTube Channel URL"
          value={youtube}
          onChange={(e) => setYoutube(e.target.value)}
          style={{
            width: '100%',
            padding: '0.75rem',
            marginBottom: '1rem',
            borderRadius: '8px',
            border: '1px solid #ccc'
          }}
        />
        <button
          onClick={updateSocialLinks}
          style={{
            padding: '0.75rem 1.5rem',
            backgroundColor: '#4caf50',
            color: '#fff',
            border: 'none',
            borderRadius: '8px',
            cursor: 'pointer'
          }}
        >
          💾 Save Links
        </button>
      </div>
    </div>
  );
};

export default Profile;
