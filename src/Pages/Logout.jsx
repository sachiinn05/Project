import React from 'react';
import { useNavigate } from 'react-router-dom';
import './Logout.css';

const Logout = () => {
  const navigate = useNavigate();

  const handleLogout = () => {
    navigate('/');
  };

  return (
    <div className="logout-container">
      <div className="logout-box">
        <button onClick={handleLogout} className="logout">
          Logout
        </button>
      </div>
    </div>
  );
};

export default Logout;
