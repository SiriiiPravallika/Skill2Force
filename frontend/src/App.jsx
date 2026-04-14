import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Login from './Login';
import Dashboard from './Dashboard';
import DailyTask from './DailyTask';
import CareerGuidance from './CareerGuidance';
import MentorUnlock from './MentorUnlock';

const ProtectedRoute = ({ children }) => {
  const user = localStorage.getItem('s2f_username');
  if (!user) {
    return <Navigate to="/" />;
  }
  return children;
};

function App() {
  return (
    <div className="container">
      <Router>
        <Routes>
          <Route path="/" element={<Login />} />
          
          <Route path="/dashboard" element={
            <ProtectedRoute>
              <Dashboard />
            </ProtectedRoute>
          } />
          
          <Route path="/task" element={
            <ProtectedRoute>
              <DailyTask />
            </ProtectedRoute>
          } />
          
          <Route path="/career" element={
            <ProtectedRoute>
              <CareerGuidance />
            </ProtectedRoute>
          } />
          
          <Route path="/mentor" element={
            <ProtectedRoute>
              <MentorUnlock />
            </ProtectedRoute>
          } />
        </Routes>
      </Router>
    </div>
  );
}

export default App;
