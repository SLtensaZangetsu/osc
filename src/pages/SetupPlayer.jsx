import { useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const SetupPlayer = () => {
  const navigate = useNavigate();
  const [form, setForm] = useState({ bgmiId: '', bgmiRank: '' });
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await axios.put('http://localhost:5000/api/player/setup', form, {
        headers: {
          Authorization: `Bearer ${localStorage.getItem('token')}`
        }
      });
      navigate('/dashboard');
    } catch (err) {
      alert(err.response?.data?.msg || 'Failed to setup player');
    }
    setLoading(false);
  };

  return (
    <div style={{ maxWidth: '400px', margin: '100px auto', padding: '2rem', background: '#fff', borderRadius: '10px', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }}>
      <h2>Player Setup</h2>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Enter your BGMI ID"
          value={form.bgmiId}
          onChange={(e) => setForm({ ...form, bgmiId: e.target.value })}
          required
        />
        <select
          value={form.bgmiRank}
          onChange={(e) => setForm({ ...form, bgmiRank: e.target.value })}
          required
        >
          <option value="">Select BGMI Rank</option>
          <option value="Diamond">Diamond</option>
          <option value="Crown">Crown</option>
          <option value="Ace">Ace</option>
          <option value="Conqueror">Conqueror</option>
        </select>
        <button type="submit" disabled={loading}>
          {loading ? 'Submitting...' : 'Submit'}
        </button>
      </form>
    </div>
  );
};

export default SetupPlayer;
