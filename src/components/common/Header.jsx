import React from 'react';
import { NavLink } from 'react-router-dom';

const Header = () => {
  return (
    <header className="app-header">
      <div className="header-content">
        <NavLink to="/" className="header-logo">
          Your Name
        </NavLink>
        <nav className="nav-links">
          <NavLink to="/">Home</NavLink>
        </nav>
      </div>
    </header>
  );
};

export default Header;