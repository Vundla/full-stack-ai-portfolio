// src/components/common/Sidebar.jsx
import React from 'react';
import { NavLink } from 'react-router-dom';

const Sidebar = () => {
  return (
    <aside className="sidebar">
      <div className="sidebar-header">
        Snap<span>Folio</span>
      </div>
      <nav className="sidebar-nav">
        <NavLink to="/" end>Home</NavLink>
        <NavLink to="/about">About</NavLink>
        <NavLink to="/resume">Resume</NavLink>
        <NavLink to="/portfolio">Portfolio</NavLink>
        <NavLink to="/services">Services</NavLink>
        <NavLink to="/contact">Contact</NavLink>
      </nav>
      <div className="sidebar-footer">
        <div className="social-links">
          {/* Replace with your actual social media links */}
          <a href="#" target="_blank" rel="noopener noreferrer">X</a>
          <a href="#" target="_blank" rel="noopener noreferrer">GH</a>
          <a href="#" target="_blank" rel="noopener noreferrer">IN</a>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
