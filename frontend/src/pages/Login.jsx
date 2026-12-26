import { useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import toast from 'react-hot-toast';
import { GiHerbsBundle } from 'react-icons/gi';

export default function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const redirect = searchParams.get('redirect') || '';
  const [form, setForm] = useState({ email: '', password: '' });
  const [loading, setLoading] = useState(false);

  const handleSubmit = async e => {
    e.preventDefault();
    setLoading(true);
    try {
      const user = await login(form.email, form.password);
      toast.success(`Welcome back, ${user.name}! 🌿`);
      navigate(redirect || (user.role === 'admin' ? '/admin' : '/'));
    } catch (err) {
      toast.error(err.response?.data?.message || 'Login failed. Check your credentials.');
    } finally { setLoading(false); }
  };

  return (
    <div style={{ minHeight:'100vh', background:'linear-gradient(135deg, var(--primary-dark), var(--primary))', display:'flex', alignItems:'center', justifyContent:'center', padding:'2rem' }}>
      <div className="form-card" style={{ maxWidth:'440px' }}>
        <div style={{ textAlign:'center', marginBottom:'1.5rem' }}>
          <GiHerbsBundle size={40} color="var(--primary)" />
        </div>
        <h2 className="form-title">Welcome Back</h2>
        <p className="form-subtitle">Sign in to your Al Rasheed account</p>
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label className="form-label">Email Address</label>
            <input type="email" className="form-input" value={form.email} onChange={e => setForm(f=>({...f,email:e.target.value}))} placeholder="you@email.com" required id="login-email" />
          </div>
          <div className="form-group">
            <label className="form-label">Password</label>
            <input type="password" className="form-input" value={form.password} onChange={e => setForm(f=>({...f,password:e.target.value}))} placeholder="••••••••" required id="login-password" />
          </div>
          <button type="submit" className="btn btn-primary btn-full btn-lg" disabled={loading} id="login-btn" style={{ marginTop:'0.5rem' }}>
            {loading ? '⏳ Signing in...' : '🌿 Sign In'}
          </button>
        </form>
        <div className="form-divider">or</div>
        <p style={{ textAlign:'center', fontSize:'0.875rem', color:'var(--text-medium)' }}>
          Don't have an account? <Link to={redirect ? `/register?redirect=${encodeURIComponent(redirect)}` : '/register'} className="form-link">Create one</Link>
        </p>
        <p style={{ textAlign:'center', marginTop:'0.5rem' }}>
          <Link to="/" style={{ fontSize:'0.8rem', color:'var(--text-light)' }}>← Back to Home</Link>
        </p>
      </div>
    </div>
  );
}
