import React, { useContext } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { AppContext } from '../context/AppContext';
import './Navbar.css';

const Navbar = () => {
  const { totalPoints } = useContext(AppContext);
  const location = useLocation();

  const isActive = (path) => location.pathname === path;

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <Link to="/" className="navbar-brand">
          <span className="navbar-icon">🐕</span>
          <span className="navbar-title">Hound Forward</span>
        </Link>

        <ul className="navbar-menu">
          <li>
            <Link to="/" className={`nav-link ${isActive('/') ? 'active' : ''}`}>
              Home
            </Link>
          </li>
          <li>
            <Link to="/profile" className={`nav-link ${isActive('/profile') ? 'active' : ''}`}>
              Profile
            </Link>
          </li>
          <li>
            <Link to="/upload" className={`nav-link ${isActive('/upload') ? 'active' : ''}`}>
              Upload
            </Link>
          </li>
          <li>
            <Link to="/report" className={`nav-link ${isActive('/report') ? 'active' : ''}`}>
              Reports
            </Link>
          </li>
          <li>
            <Link to="/dashboard" className={`nav-link ${isActive('/dashboard') ? 'active' : ''}`}>
              Dashboard
            </Link>
          </li>
        </ul>

        <div className="navbar-points">
          <span className="points-label">Points:</span>
          <span className="points-value">{totalPoints}</span>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
