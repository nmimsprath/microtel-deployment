import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate login - in a real app, verify credentials
    // Here we just extract the name from the email for demo purposes
    const name = email.split('@')[0];
    login(email, name.charAt(0).toUpperCase() + name.slice(1));
    navigate('/');
  };

  return (
    <div className="animate-in auth-container">
      <div className="auth-card">
        <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
          <div className="nav-logo-icon" style={{ margin: '0 auto 1rem' }}>MT</div>
          <h1 style={{ fontFamily: 'Space Grotesk', fontSize: '2rem' }}>Sign In</h1>
          <p style={{ color: 'var(--text-secondary)' }}>Welcome back to Micro Tel</p>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Email Address</label>
            <input 
              type="email" 
              className="checkout-input" 
              placeholder="you@company.com" 
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required 
            />
          </div>
          <div className="form-group" style={{ marginBottom: '2rem' }}>
            <label>Password</label>
            <input 
              type="password" 
              className="checkout-input" 
              placeholder="••••••••" 
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required 
            />
          </div>
          <button type="submit" className="apple-btn-checkout">Sign In</button>
        </form>

        <div style={{ textAlign: 'center', marginTop: '1.5rem', fontSize: '0.9rem' }}>
          <span style={{ color: 'var(--text-secondary)' }}>Don't have an account? </span>
          <Link to="/register" style={{ color: 'var(--accent-light)' }}>Create one</Link>
        </div>
      </div>
    </div>
  );
}
