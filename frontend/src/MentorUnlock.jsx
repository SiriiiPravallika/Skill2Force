/* eslint-disable */
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

const MentorUnlock = () => {
  const navigate = useNavigate();
  const [streak, setStreak] = useState(0);
  const [aiMessage, setAiMessage] = useState('');
  const [expertMessage, setExpertMessage] = useState('');

  useEffect(() => {
    const currentUser = localStorage.getItem("currentUser") || '';
    const currentStreak = parseInt(localStorage.getItem(currentUser + "_streak")) || 0;
    setStreak(currentStreak);
  }, []);

  const handleAiClick = () => {
    setAiMessage('AI Mentor: You are doing great! Continue your roadmap and build projects to grow faster.');
    setExpertMessage('');
  };

  const handleExpertClick = () => {
    setExpertMessage('This feature connects you with industry experts. Payment required.');
    setAiMessage('');
  };

  return (
    <div className="card" style={{ textAlign: 'center' }}>
      <button onClick={() => navigate('/dashboard')} style={{ backgroundColor: '#95a5a6', marginBottom: '1.5rem', width: 'auto', padding: '0.6rem 1.2rem', float: 'left' }}>← Back</button>
      <div style={{ clear: 'both' }}></div>

      <h3 className="title">Mentor Guidance</h3>
      
      {streak < 60 ? (
        <div style={{ marginTop: '2rem', padding: '2rem', backgroundColor: '#f8f9fa', borderRadius: '8px', border: '1px solid #ddd' }}>
          <h4 style={{ color: '#e74c3c', fontSize: '1.5rem', margin: '0 0 1rem 0' }}>🔒 Mentor Guidance Locked</h4>
          <p style={{ fontSize: '1.2rem', color: '#34495e', fontWeight: 'bold' }}>
            You need a 60-day learning streak to unlock mentorship.
          </p>
          <p style={{ fontSize: '1.1rem', color: '#34495e', marginTop: '0.5rem' }}>
            Stay consistent and complete daily tasks to reach your goal.
          </p>
          <p style={{ marginTop: '1.5rem', color: '#7f8c8d', fontSize: '1.1rem', fontWeight: 'bold' }}>
            Current Streak: {streak}/60 days
          </p>
        </div>
      ) : (
        <div style={{ textAlign: 'left', marginTop: '1.5rem' }}>
          <h4 style={{ color: '#27ae60', fontSize: '1.5rem', margin: '0 0 0.5rem 0', textAlign: 'center' }}>
            🎉 Mentor Guidance Unlocked!
          </h4>
          <p style={{ color: '#34495e', fontSize: '1.1rem', textAlign: 'center', marginBottom: '1.5rem', fontWeight: 'bold' }}>
            You now have access to expert guidance.
          </p>

          <div style={{ marginBottom: '2rem', padding: '1.5rem', backgroundColor: '#ebf5fb', border: '1px solid #3498db', borderRadius: '8px' }}>
            <strong style={{ fontSize: '1.2rem', color: '#2c3e50', display: 'block', marginBottom: '1rem' }}>
              What you get:
            </strong>
            <ul style={{ color: '#34495e', fontSize: '1.1rem', margin: 0, paddingLeft: '1.5rem', lineHeight: '1.6' }}>
              <li>Personalized career advice</li>
              <li>Skill improvement suggestions</li>
              <li>Interview preparation tips</li>
              <li>Project guidance</li>
            </ul>
          </div>

          <div style={{ marginBottom: '2rem' }}>
            <strong style={{ fontSize: '1.2rem', color: '#2c3e50', display: 'block', marginBottom: '1rem' }}>
              Available Mentors:
            </strong>
            <ul style={{ color: '#34495e', fontSize: '1.1rem', margin: '0 0 1.5rem 0', paddingLeft: '1.5rem', lineHeight: '1.6' }}>
              <li><strong>AI Mentor</strong> (Instant suggestions)</li>
              <li><strong>Industry Expert</strong> (Paid session)</li>
            </ul>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <button 
                onClick={handleAiClick}
                style={{ backgroundColor: '#2980b9', padding: '1rem', fontSize: '1.1rem', fontWeight: 'bold' }}
              >
                Chat with AI Mentor (Free)
              </button>
              
              {aiMessage && (
                <div style={{ padding: '1rem', backgroundColor: '#d4edda', color: '#155724', borderRadius: '4px', border: '1px solid #c3e6cb', fontWeight: 'bold' }}>
                  {aiMessage}
                </div>
              )}

              <button 
                onClick={handleExpertClick}
                style={{ backgroundColor: '#f39c12', padding: '1rem', fontSize: '1.1rem', fontWeight: 'bold' }}
              >
                Connect with Expert Mentor (Paid)
              </button>
              
              {expertMessage && (
                <div style={{ padding: '1rem', backgroundColor: '#f8d7da', color: '#721c24', borderRadius: '4px', border: '1px solid #f5c6cb', fontWeight: 'bold' }}>
                  {expertMessage}
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default MentorUnlock;
