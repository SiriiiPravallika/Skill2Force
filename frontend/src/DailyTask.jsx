/* eslint-disable */
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

const DailyTask = () => {
  const [streak, setStreak] = useState(0);
  const [completedToday, setCompletedToday] = useState(false);
  const [activity, setActivity] = useState({});
  const navigate = useNavigate();

  useEffect(() => {
    const user = localStorage.getItem('currentUser') || '';
    const currentStreak = parseInt(localStorage.getItem(user + '_streak')) || 0;
    setStreak(currentStreak);

    const lastDate = localStorage.getItem(user + '_last_completed_date');
    if (lastDate === new Date().toDateString()) {
      setCompletedToday(true);
    }

    const savedActivity = localStorage.getItem(user + '_activity');
    if (savedActivity) {
      setActivity(JSON.parse(savedActivity));
    }
    
    console.log(JSON.parse(localStorage.getItem(user + '_activity')) || {});
  }, []);

  const handleCompleteTask = () => {
    const user = localStorage.getItem('currentUser') || '';
    const todayStr = new Date().toDateString();
    localStorage.setItem(user + '_last_completed_date', todayStr);
    setCompletedToday(true);
    
    const newStreak = streak + 1;
    setStreak(newStreak);
    localStorage.setItem(user + '_streak', newStreak.toString());

    const today = new Date().toISOString().split('T')[0];
    let currentActivity = JSON.parse(localStorage.getItem(user + "_activity")) || {};
    currentActivity[today] = "active";
    setActivity(currentActivity);
    localStorage.setItem(user + "_activity", JSON.stringify(currentActivity));
    
    console.log(currentActivity);
  };

  const renderCalendar = () => {
    const days = [];
    const today = new Date();
    
    for (let i = 34; i >= 0; i--) {
      const d = new Date(today);
      d.setDate(d.getDate() - i);
      const dateStr = d.toISOString().split('T')[0];
      const status = activity[dateStr];
      
      let boxColorClass;
      if (status === "active") {
        boxColorClass = "green";
      } else if (status === "partial") {
        boxColorClass = "yellow";
      } else {
        boxColorClass = "white";
      }

      let hoverText = "No activity";
      if (status === 'active' || status === 'partial') {
        const month = d.toLocaleString('default', { month: 'short' });
        hoverText = `Completed on ${month} ${d.getDate()}`;
      }

      days.push(
        <div
          key={dateStr}
          title={hoverText}
          className={boxColorClass}
          style={{
            width: '24px',
            height: '24px',
            borderRadius: '4px',
            cursor: 'pointer'
          }}
        />
      );
    }

    return (
      <div style={{ marginTop: '2rem', marginBottom: '2rem', textAlign: 'center' }}>
        <h3 style={{ color: '#2c3e50', marginBottom: '1rem', fontSize: '1.4rem' }}>Your Learning Activity</h3>
        <div style={{ display: 'flex', justifyContent: 'center' }}>
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(7, 24px)',
            gap: '6px',
            padding: '1.5rem',
            backgroundColor: '#f8f9fa',
            borderRadius: '8px',
            border: '1px solid #ddd'
          }}>
            {days}
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="card" style={{ textAlign: 'center' }}>
      <button onClick={() => navigate('/dashboard')} style={{ backgroundColor: '#95a5a6', marginBottom: '1.5rem', width: 'auto', padding: '0.6rem 1.2rem', float: 'left' }}>← Back</button>
      <div style={{ clear: 'both' }}></div>

      <h3 className="title">Daily Task / Skill Practice</h3>

      {renderCalendar()}
      
      <div style={{ marginBottom: '2rem', padding: '1.5rem', background: '#f8f9fa', border: '1px solid #ddd', borderRadius: '8px' }}>
         <h4 style={{ margin: 0, fontSize: '1.5rem', color: '#e74c3c' }}>Current streak: {streak} days</h4>
         <p style={{ margin: '0.5rem 0 0', fontWeight: 'bold', fontSize: '1.2rem', color: '#2c3e50' }}>Keep going 🔥</p>
      </div>
      
      {completedToday ? (
        <div style={{ padding: '1rem', backgroundColor: '#d4edda', color: '#155724', borderRadius: '4px', fontSize: '1.1rem', fontWeight: 'bold' }}>
          ✅ Task Completed for Today! Check back tomorrow!
        </div>
      ) : (
        <button onClick={handleCompleteTask} style={{ backgroundColor: '#e67e22', fontSize: '1.2rem', padding: '1rem' }}>
          Mark as Completed
        </button>
      )}
    </div>
  );
};

export default DailyTask;
