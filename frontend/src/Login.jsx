import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

const Login = () => {
  const [name, setName] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    if (localStorage.getItem('currentUser')) {
      navigate('/dashboard');
    }
  }, [navigate]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (name.trim()) {
      localStorage.setItem('currentUser', name.trim());
      navigate('/dashboard');
    }
  };

  return (
    <div className="card">
      <h1 className="title">Skill-2-Force</h1>
      <p style={{ textAlign: 'center', marginBottom: '1.5rem' }}>Welcome! Please enter your name to continue.</p>
      <form onSubmit={handleSubmit}>
        <input 
          type="text" 
          placeholder="Enter your username..." 
          value={name} 
          onChange={(e) => setName(e.target.value)} 
          required 
        />
        <button type="submit">Login</button>
      </form>
    </div>
  );
};

export default Login;
