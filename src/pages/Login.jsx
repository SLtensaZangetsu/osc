import { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const Login = () => {
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: '', password: '' });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post('http://localhost:5000/api/auth/login', form);
      localStorage.setItem('token', res.data.token);
      navigate('/');
    } catch (err) {
      alert(err.response?.data?.msg || 'Login failed');
    }
  };

  return (
    <div className="auth-form-container">
      <form 
      style={{ backgroundColor: '#4f46e5', border: 'none', color: 'white' }}
      className="auth-form" onSubmit={handleSubmit}>
        <h2>🔐 Login</h2>
        <input
          type="email"
          placeholder="Email"
          value={form.email}
          onChange={e => setForm({ ...form, email: e.target.value })}
        />
        <input
          type="password"
          placeholder="Password"
          value={form.password}
          onChange={e => setForm({ ...form, password: e.target.value })}
        />
        <button
  type="submit"
  className="btn"
  style={{ backgroundColor: '#e543fa', border: 'none', color: 'white' }}
>
  Login
</button>

        <p style={{ textAlign: 'center', marginTop: '1rem' }}>
          Don't have an account? <a  href="/register" style={{ textAlign: 'center', marginTop: '1rem', color:"#FFDB58" ,fontWeight: 'bold'}}>Register</a>
        </p>
      </form>
    </div>
  );
};

export default Login;
