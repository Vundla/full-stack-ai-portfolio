// src/components/about/AboutInfoCard.jsx
import React, { useState } from 'react';

const placeholderImage = "https://placehold.co/20x20/1e1e1e/ffffff?text=You";

const AboutInfoCard = () => {
  // We reuse the image logic from the Hero component
  const [profileImage, setProfileImage] = useState(() => {
    const savedImage = localStorage.getItem('portfolioProfileImage');
    return savedImage || placeholderImage;
  });

  return (
    <div className="about-info-card">
      <img src={profileImage} alt="Mandlenkosi Vundla" className="about-profile-pic" />
      <h3>Mandlenkosi Vundla</h3>
      <p className="about-card-subtitle">Software Development Trainee</p>
      <ul className="about-card-contact">
        <li>📧 mandlenkosi.vundla@capaciti.org.za</li>
        <li>📱 +27 69 309 9649</li>
        <li>📍 Johannesburg, South Africa</li>
      </ul>
    </div>
  );
};

export default AboutInfoCard;
