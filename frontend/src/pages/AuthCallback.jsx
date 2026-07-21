import React, { useEffect } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';

const AuthCallback = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();

  useEffect(() => {
    const token = searchParams.get('token');
    
    if (token) {
      localStorage.setItem('wms_token', token);
      window.location.href = '/';
    } else {
      navigate('/login?error=GoogleAuthFailed');
    }
  }, [searchParams, navigate]);

  return (
    <div style={{ display: 'flex', height: '100vh', justifyContent: 'center', alignItems: 'center', background: 'var(--bg-base)', color: 'var(--text-primary)' }}>
      <h2>Authenticating with Google...</h2>
    </div>
  );
};

export default AuthCallback;
