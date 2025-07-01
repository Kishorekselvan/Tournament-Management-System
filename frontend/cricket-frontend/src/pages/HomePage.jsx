import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

import '../styles/HomePage.css';
function HomePage() {
  const navigate = useNavigate();
  const [credentials, setCredentials] = useState({ username: '', password: '' });
  const [error, setError] = useState('');

  const handleAdminLogin = async () => {
    const res = await fetch('http://localhost:5000/api/auth/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(credentials)
    });

    const data = await res.json();
    if (data.success) {
      navigate('/admin');
    } else {
      setError(data.message);
    }
  };

  return (
    <div className="homepage">
      <h2>Welcome</h2>
      <div className="login-form">
        <h3>Admin Login</h3>
        <input type="text" placeholder="Username"
          onChange={(e) => setCredentials({ ...credentials, username: e.target.value })} />
        <input type="password" placeholder="Password"
          onChange={(e) => setCredentials({ ...credentials, password: e.target.value })} />
        <button onClick={handleAdminLogin}>Login as Admin</button>
        {error && <p className="error">{error}</p>}
      </div>
      <hr />
      <button onClick={() => navigate('/user')}>Continue as General User</button>
    </div>
  );
}

export default HomePage;
