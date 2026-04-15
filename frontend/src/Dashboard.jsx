/* eslint-disable */
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

const Dashboard = () => {
  const [user, setUser] = useState('');
  const [streak, setStreak] = useState(0);
  const navigate = useNavigate();

  useEffect(() => {
    const currentUser = localStorage.getItem('currentUser') || '';
    setUser(currentUser);
    setStreak(parseInt(localStorage.getItem(currentUser + '_streak')) || 0);
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('currentUser');
    navigate('/');
  };

  return (
    <div>
      <div className="card" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
          <h2 style={{ margin: 0 }}>Welcome, {user}!</h2>
          <p className="streak-text">🔥 Current Streak: {streak} days</p>
        </div>
        <button onClick={handleLogout} style={{ width: 'auto', backgroundColor: '#e74c3c' }}>Logout</button>
      </div>

      <div className="card">
        <h3 className="subtitle" style={{ textAlign: 'center', marginBottom: '1.5rem' }}>Where would you like to go?</h3>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <button onClick={() => navigate('/career')} style={{ padding: '1rem', fontSize: '1.1rem' }}>1. Career Guidance</button>
          <button onClick={() => navigate('/task')} style={{ padding: '1rem', fontSize: '1.1rem' }}>2. Daily Task</button>
          <button onClick={() => navigate('/mentor')} style={{ padding: '1rem', fontSize: '1.1rem' }}>3. Mentor Unlock</button>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
