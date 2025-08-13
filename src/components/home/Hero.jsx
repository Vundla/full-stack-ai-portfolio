// src/components/home/Hero.jsx
import React, { useState } from 'react';
import { Link } from 'react-router-dom';

// A default placeholder image
const placeholderImage = "https://placehold.co/350x450/1e1e1e/ffffff?text=Your+Image";

const Hero = () => {
  // State now initializes from localStorage, or defaults to the placeholder
  const [profileImage, setProfileImage] = useState(() => {
    const savedImage = localStorage.getItem('portfolioProfileImage');
    return savedImage || placeholderImage;
  });

  const handleImageUpload = (event) => {
    const file = event.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        const imageDataUrl = reader.result;
        // Save the image to localStorage so it persists
        localStorage.setItem('portfolioProfileImage', imageDataUrl);
        // Update the state to display the new image
        setProfileImage(imageDataUrl);
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <section className="hero-section">
      <div className="hero-text">
        <h1>
          Mandlenkosi Vundla
          <span>I'm a <strong>Software Developer</strong></span>
        </h1>
        <p>
          My passion for coding has evolved into a deep interest in backend development, where I thrive on building smart, scalable systems. Recently, I’ve fully integrated AI into my workflow, blending logic and intelligence to build more dynamic and powerful applications. My AI portfolio project reflects this journey — combining backend skills with modern AI capabilities.
        </p>
        <div className="hero-buttons">
          <Link to="/portfolio" className="btn btn-primary">View My Work</Link>
          <Link to="/contact" className="btn btn-secondary">Get In Touch</Link>
        </div>
      </div>
      <div className="hero-image-container">
        <img 
            src={profileImage} 
            alt="Mandlenkosi Vundla" 
            className="hero-image"
            onError={(e) => { e.target.onerror = null; e.target.src=placeholderImage; }}
        />
        <label htmlFor="imageUpload" className="upload-label">
          Click to upload your image
        </label>
        <input 
          type="file" 
          id="imageUpload" 
          accept="image/png, image/jpeg"
          onChange={handleImageUpload}
        />
      </div>
    </section>
  );
};

export default Hero;
