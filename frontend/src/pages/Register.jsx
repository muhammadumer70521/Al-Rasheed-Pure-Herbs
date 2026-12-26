import { useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import toast from 'react-hot-toast';
import { GiHerbsBundle } from 'react-icons/gi';

export default function Register() {
  const { register } = useAuth();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const redirect = searchParams.get('redirect') || '';
  const [form, setForm] = useState({ name:'', email:'', phone:'', password:'', confirm:'' });
  const [loading, setLoading] = useState(false);

  const handleSubmit = async e => {
    e.preventDefault();
    if (form.password !== form.confirm) { toast.error('Passwords do not match!'); return; }
    if (form.password.length < 6) { toast.error('Password must be at least 6 characters'); return; }
    setLoading(true);
    try {
      const user = await register(form.name, form.email, form.password, form.phone);
      toast.success(`Welcome to Al Rasheed Herbs, ${user.name}! 🌿`);
      navigate(redirect || '/');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Registration failed. Try again.');
    } finally { setLoading(false); }
  };

  return (
    <div style={{ minHeight:'100vh', background:'linear-gradient(135deg, var(--primary-dark), var(--primary))', display:'flex', alignItems:'center', justifyContent:'center', padding:'2rem' }}>
      <div className="form-card" style={{ maxWidth:'480px' }}>
        <div style={{ textAlign:'center', marginBottom:'1.5rem' }}>
          <GiHerbsBundle size={40} color="var(--primary)" />
        </div>
        <h2 className="form-title">Create Account</h2>
        <p className="form-subtitle">Join the Al Rasheed Herbs family</p>
        <form onSubmit={handleSubmit}>
          {[['name','Full Name','text','Your full name','name-input'],['email','Email Address','email','you@email.com','email-input'],['phone','Phone Number','tel','+92-300-0000000','phone-input'],['password','Password','password','Min 6 characters','password-input'],['confirm','Confirm Password','password','Repeat password','confirm-input']].map(([key,label,type,placeholder,id]) => (
            <div key={key} className="form-group">
              <label className="form-label">{label}</label>
              <input type={type} id={id} className="form-input" value={form[key]} onChange={e=>setForm(f=>({...f,[key]:e.target.value}))} placeholder={placeholder} required={key!=='phone'} />
            </div>
          ))}
          <button type="submit" className="btn btn-primary btn-full btn-lg" disabled={loading} id="register-btn" style={{ marginTop:'0.5rem' }}>
            {loading ? '⏳ Creating account...' : '🌿 Create Account'}
          </button>
        </form>
        <div className="form-divider">or</div>
        <p style={{ textAlign:'center', fontSize:'0.875rem', color:'var(--text-medium)' }}>
          Already have an account? <Link to={redirect ? `/login?redirect=${encodeURIComponent(redirect)}` : '/login'} className="form-link">Sign in</Link>
        </p>
      </div>
    </div>
  );
}
