import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { logout } from '../api';

const Navbar = () => {
  const navigate = useNavigate();
  const userStr = localStorage.getItem('user');
  const user = userStr ? JSON.parse(userStr) : null;

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <Link to="/" className="navbar-logo">Quiz Maker</Link>
        <ul className="navbar-menu">
          <li><Link to="/">Home</Link></li>
          <li><Link to="/quizzes">Quizzes</Link></li>
          
          {!user ? (
            <>
              <li><Link to="/login">Login</Link></li>
              <li><Link to="/register">Register</Link></li>
            </>
          ) : (
            <>
              {user.role === 'admin' && (
                <>
                  <li><Link to="/admin/dashboard">Dashboard</Link></li>
                  <li><Link to="/admin/create-quiz">Create Quiz</Link></li>
                </>
              )}
              <li><Link to="/result">My Results</Link></li>
              <li>
                <span className="user-name">{user.name}</span>
                <button onClick={handleLogout} className="logout-btn">Logout</button>
              </li>
            </>
          )}
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;

