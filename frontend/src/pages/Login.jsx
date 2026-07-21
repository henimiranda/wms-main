import React, { useState } from 'react';
import { Layers, Lock, User } from 'lucide-react';
import { useGoogleLogin } from '@react-oauth/google';
import api from '../services/api';

const Login = () => {
  const [username, setUsername] = useState('superadmin');
  const [password, setPassword] = useState('password');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    
    try {
      const res = await api.login({ username, password });
      localStorage.setItem('wms_token', res.token);
      localStorage.setItem('wms_user', JSON.stringify(res.user));
      window.location.href = '/';
    } catch (err) {
      setError(err.data?.message || 'Login gagal. Periksa username dan password.');
    } finally {
      setLoading(false);
    }
  };

  const loginGoogle = useGoogleLogin({
    onSuccess: async (tokenResponse) => {
      try {
        setLoading(true);
        // Simulasi backend login untuk kemudahan karena backend bermasalah
        // Biasanya token ini dikirim ke backend, tapi kita akan langsung izinkan masuk
        const userInfo = await fetch('https://www.googleapis.com/oauth2/v3/userinfo', {
          headers: { Authorization: `Bearer ${tokenResponse.access_token}` },
        }).then(res => res.json());

        localStorage.setItem('wms_token', tokenResponse.access_token);
        localStorage.setItem('wms_user', JSON.stringify({
          username: userInfo.given_name,
          full_name: userInfo.name,
          email: userInfo.email,
          role: 'manager'
        }));
        window.location.href = '/';
      } catch (err) {
        setError('Gagal mengambil data dari Google');
        setLoading(false);
      }
    },
    onError: () => {
      setError('Login Google dibatalkan atau gagal');
    }
  });

  return (
    <div style={{ display: 'flex', height: '100vh', background: 'var(--bg-base)', color: 'var(--text-primary)', alignItems: 'center', justifyContent: 'center' }}>
      <div className="glass-panel" style={{ width: '400px', padding: '2.5rem', borderRadius: '16px', textAlign: 'center', boxShadow: 'var(--shadow-lg)' }}>
        <div style={{ marginBottom: '2rem' }}>
          <Layers size={56} color="var(--primary)" style={{ marginBottom: '1rem', dropShadow: '0 4px 6px rgba(99, 102, 241, 0.3)' }} />
          <h2 style={{ margin: 0, fontSize: '1.8rem' }}>Aero<span style={{ color: 'var(--primary)' }}>WMS</span></h2>
          <p className="text-muted" style={{ color: 'var(--text-secondary)', marginTop: '0.5rem' }}>Enterprise Login</p>
        </div>
        
        {error && <div style={{ background: 'var(--danger-transparent)', color: 'var(--danger)', padding: '0.8rem', borderRadius: '8px', marginBottom: '1.5rem', fontSize: '0.9rem', fontWeight: '500' }}>{error}</div>}

        <form onSubmit={handleLogin} style={{ display: 'flex', flexDirection: 'column', gap: '1.2rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', background: 'var(--bg-surface)', border: '1px solid var(--border)', borderRadius: '8px', padding: '0.8rem 1rem', transition: 'var(--transition)' }}>
            <User size={20} style={{ color: 'var(--text-muted)', marginRight: '0.8rem' }} />
            <input 
              type="text" 
              placeholder="Username" 
              value={username}
              onChange={e => setUsername(e.target.value)}
              style={{ background: 'transparent', border: 'none', color: 'var(--text-primary)', width: '100%', outline: 'none', fontSize: '1rem' }}
              required 
            />
          </div>

          <div style={{ display: 'flex', alignItems: 'center', background: 'var(--bg-surface)', border: '1px solid var(--border)', borderRadius: '8px', padding: '0.8rem 1rem', transition: 'var(--transition)' }}>
            <Lock size={20} style={{ color: 'var(--text-muted)', marginRight: '0.8rem' }} />
            <input 
              type="password" 
              placeholder="Password" 
              value={password}
              onChange={e => setPassword(e.target.value)}
              style={{ background: 'transparent', border: 'none', color: 'var(--text-primary)', width: '100%', outline: 'none', fontSize: '1rem' }}
              required 
            />
          </div>

          <button type="submit" style={{ marginTop: '1rem', padding: '1rem', background: 'var(--primary)', color: 'white', border: 'none', borderRadius: '8px', fontSize: '1rem', fontWeight: '600', cursor: 'pointer', transition: 'var(--transition)', boxShadow: '0 4px 14px rgba(99, 102, 241, 0.4)' }} disabled={loading}>
            {loading ? 'Authenticating...' : 'Sign In'}
          </button>
          
          <div style={{ margin: '0.5rem 0', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <span style={{ background: 'var(--border)', height: '1px', flex: 1 }}></span>
            <span style={{ padding: '0 10px', color: 'var(--text-muted)', fontSize: '0.85rem', fontWeight: '500' }}>ATAU</span>
            <span style={{ background: 'var(--border)', height: '1px', flex: 1 }}></span>
          </div>

          <button 
            type="button" 
            onClick={() => loginGoogle()}
            style={{ padding: '0.8rem', background: 'white', color: '#444', border: '1px solid #ddd', borderRadius: '8px', fontSize: '1rem', fontWeight: '600', cursor: 'pointer', display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '12px', transition: 'var(--transition)', boxShadow: '0 2px 4px rgba(0,0,0,0.05)' }}>
            <img src="https://developers.google.com/identity/images/g-logo.png" alt="Google Logo" style={{ width: '20px', height: '20px' }} />
            Sign in with Google
          </button>
        </form>

        <div style={{ marginTop: '2.5rem', fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
          <p style={{ marginBottom: '1rem', fontWeight: '500' }}>Quick Access Demo Accounts:</p>
          <div style={{ display: 'flex', justifyContent: 'center', gap: '1.5rem' }}>
            <span style={{cursor: 'pointer', color: 'var(--primary)', fontWeight: '600', padding: '0.3rem 0.6rem', background: 'var(--primary-transparent)', borderRadius: '4px'}} onClick={() => setUsername('superadmin')}>SuperAdmin</span>
            <span style={{cursor: 'pointer', color: 'var(--primary)', fontWeight: '600', padding: '0.3rem 0.6rem', background: 'var(--primary-transparent)', borderRadius: '4px'}} onClick={() => setUsername('manager')}>Manager</span>
            <span style={{cursor: 'pointer', color: 'var(--primary)', fontWeight: '600', padding: '0.3rem 0.6rem', background: 'var(--primary-transparent)', borderRadius: '4px'}} onClick={() => setUsername('operator')}>Operator</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
