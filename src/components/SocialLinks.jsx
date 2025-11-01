import { useEffect, useState } from 'react';
import axios from 'axios';

const SocialLinks = () => {
  const [form, setForm] = useState({ instagram: '', youtube: '' });
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchLinks = async () => {
      try {
        const res = await axios.get('http://localhost:5000/api/auth/me', {
          headers: {
            Authorization: `Bearer ${localStorage.getItem('token')}`,
          },
        });
        const user = res.data.user;
        setForm({
          instagram: user.instagram || '',
          youtube: user.youtube || '',
        });
      } catch (err) {
        console.error('Failed to fetch user:', err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchLinks();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage('');
    try {
      await axios.post(
        'http://localhost:5000/api/player/social-links',
        form,
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem('token')}`,
          },
        }
      );
      setMessage('✅ Social links updated successfully!');
    } catch (err) {
      setMessage('❌ Failed to update social links');
    }
  };

  if (loading) return <p>⏳ Loading...</p>;

  return (
    <div style={{
      maxWidth: '500px',
      margin: '2rem auto',
      padding: '2rem',
      border: '1px solid #ccc',
      borderRadius: '10px',
      background: '#f9f9f9',
      boxShadow: '0 4px 10px rgba(0,0,0,0.05)',
    }}>
      <h2 style={{ marginBottom: '1rem' }}>🔗 Add Social Profiles</h2>
      <form onSubmit={handleSubmit}>
        <div style={{ marginBottom: '1rem' }}>
          <label>📸 Instagram</label>
          <input
            type="text"
            value={form.instagram}
            onChange={(e) => setForm({ ...form, instagram: e.target.value })}
            placeholder="https://instagram.com/username"
            style={{ width: '100%', padding: '0.5rem', marginTop: '0.5rem' }}
          />
        </div>
        <div style={{ marginBottom: '1rem' }}>
          <label>📺 YouTube</label>
          <input
            type="text"
            value={form.youtube}
            onChange={(e) => setForm({ ...form, youtube: e.target.value })}
            placeholder="https://youtube.com/channel/..."
            style={{ width: '100%', padding: '0.5rem', marginTop: '0.5rem' }}
          />
        </div>
        <button
          type="submit"
          style={{
            backgroundColor: '#4caf50',
            color: 'white',
            padding: '0.7rem 1.2rem',
            border: 'none',
            borderRadius: '6px',
            cursor: 'pointer',
          }}
        >
          💾 Save Links
        </button>
      </form>
      {message && <p style={{ marginTop: '1rem' }}>{message}</p>}

      {(form.instagram || form.youtube) && (
        <div style={{ marginTop: '2rem' }}>
          <h4>🌐 Social Preview:</h4>
          {form.instagram && (
            <p>
              📸 Instagram: <a href={form.instagram} target="_blank" rel="noreferrer">{form.instagram}</a>
            </p>
          )}
          {form.youtube && (
            <p>
              📺 YouTube: <a href={form.youtube} target="_blank" rel="noreferrer">{form.youtube}</a>
            </p>
          )}
        </div>
      )}
    </div>
  );
};

export default SocialLinks;
