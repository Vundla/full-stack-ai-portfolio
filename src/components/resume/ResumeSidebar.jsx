// src/components/resume/ResumeSidebar.jsx
import React from 'react';

const placeholderImage = "https://placehold.co/300x300/1e1e1e/ffffff?text=Mandlenkosi";

const ResumeSidebar = () => {
  // We use the same localStorage logic to keep the image consistent across pages
  const profileImage = localStorage.getItem('portfolioProfileImage') || placeholderImage;

  return (
    <aside className="resume-sidebar-pro">
      <img src={profileImage} alt="Mandlenkosi Vundla" className="resume-profile-pic" />
      <h2 className="resume-name">Mandlenkosi Vundla</h2>
      <p className="resume-title">Software Developer</p>
      <div className="resume-contact-pro">
        <a href="https://www.linkedin.com/in/mandlenkosi-vundla-561666278" target="_blank" rel="noopener noreferrer" title="LinkedIn">IN</a>
        <a href="https://github.com/Vundla" target="_blank" rel="noopener noreferrer" title="GitHub">GH</a>
        <a href="mailto:mandlenkosivundla@example.com" title="Email">EM</a>
      </div>
    </aside>
  );
};

export default ResumeSidebar;