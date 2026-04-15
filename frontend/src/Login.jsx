import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

const Login = () => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    if (localStorage.getItem('currentUser')) {
      navigate('/dashboard');
    }
  }, [navigate]);

  const handleRegister = (e) => {
    e.preventDefault();
    const u = username.trim();
    const p = password.trim();
    console.log("Register clicked", u, p);
    const users = JSON.parse(localStorage.getItem("users")) || {};

    users[u] = {
      password: p
    };

    localStorage.setItem("users", JSON.stringify(users));

    alert("User Registered Successfully");
  };

  const handleLogin = (e) => {
    e.preventDefault();
    const u = username.trim();
    const p = password.trim();
    console.log("Login clicked", u, p);
    const users = JSON.parse(localStorage.getItem("users")) || {};

    if (users[u] && users[u].password === p) {
      localStorage.setItem("currentUser", u);
      alert("Login Successful");
      navigate('/dashboard');
    } else {
      alert("Invalid username or password");
    }
  };

  return (
    <div className="card">
      <h1 className="title">Skill-2-Force</h1>
      <p style={{ textAlign: 'center', marginBottom: '1.5rem' }}>Welcome! Please enter your details to continue.</p>
      <form>
        <input 
          type="text" 
          placeholder="Enter your username..." 
          value={username} 
          onChange={(e) => setUsername(e.target.value)} 
          required 
          style={{ marginBottom: '10px' }}
        />
        <input 
          type="password" 
          placeholder="Enter your password..." 
          value={password} 
          onChange={(e) => setPassword(e.target.value)} 
          required 
        />
        <div style={{ display: 'flex', gap: '10px', marginTop: '15px' }}>
          <button type="button" onClick={handleLogin} style={{ flex: 1 }}>Login</button>
          <button type="button" onClick={handleRegister} style={{ flex: 1, backgroundColor: '#2ecc71' }}>Register</button>
        </div>
      </form>
    </div>
  );
};

export default Login;
