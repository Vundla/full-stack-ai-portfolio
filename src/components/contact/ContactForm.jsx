// src/components/contact/ContactInfo.jsx
import React from 'react';

const ContactInfo = () => {
  return (
    <div className="contact-info-card">
      <h3>Contact Info</h3>
      <p>Here is how you can reach me. I look forward to hearing from you.</p>
      
      <div className="info-item">
        <h4>Our Location</h4>
        <p>58 Plinlimmon Road<br />The Hill, Johannesburg<br />2197</p>
      </div>

      <div className="info-item">
        <h4>Phone Number</h4>
        <p>069 309 9649</p>
      </div>

      <div className="info-item">
        <h4>Email Address</h4>
        <p>mandlenkosi.vundla@capaciti.org.za</p>
        <p>vundlamandlenkosi0@gmail.com</p>
      </div>
    </div>
  );
};

export default ContactInfo;