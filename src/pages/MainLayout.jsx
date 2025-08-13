import { useState } from 'react';
import { Container, Nav, Button } from 'react-bootstrap';
import { FiGithub, FiLinkedin, FiTwitter, FiHome, FiUser, FiBriefcase, FiMail, FiAward } from 'react-icons/fi';
import { Link, useLocation } from 'react-router-dom';

export default function Layout({ children }) {
  const location = useLocation();
  const [profileImage, setProfileImage] = useState('/default-profile.jpg');

  const navLinks = [
    { name: "Home", path: "/", icon: <FiHome /> },
    { name: "About", path: "/about", icon: <FiUser /> },
    { name: "Projects", path: "/projects", icon: <FiBriefcase /> },
    { name: "Certifications", path: "/certifications", icon: <FiAward /> },
    { name: "Contact", path: "/contact", icon: <FiMail /> }
  ];

  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onloadend = () => {
      setProfileImage(reader.result);
    };
    reader.readAsDataURL(file);
  };

  return (
    <div className="d-flex" style={{ minHeight: '100vh', backgroundColor: '#0f172a' }}>
      {/* Sidebar - Matching SnapFolio Design */}
      <div 
        className="d-flex flex-column p-4 text-white" 
        style={{ 
          width: '300px', 
          backgroundColor: '#1e293b',
          borderRight: '1px solid #334155'
        }}
      >
        {/* Profile Section */}
        <div className="text-center mb-5">
          <div className="position-relative mx-auto mb-3" style={{ width: '150px', height: '150px' }}>
            <img 
              src={profileImage} 
              alt="Profile" 
              className="rounded-circle w-100 h-100 object-fit-cover border border-4 border-primary"
            />
            <label 
              htmlFor="profile-upload"
              className="position-absolute bottom-0 end-0 bg-primary rounded-circle p-2 cursor-pointer"
              style={{ width: '40px', height: '40px' }}
            >
              <FiUser className="fs-5" />
              <input
                type="file"
                id="profile-upload"
                accept="image/*"
                onChange={handleImageUpload}
                className="d-none"
              />
            </label>
          </div>
          <h3 className="mb-1">Alexander Chen</h3>
          <p className="text-primary mb-0">UI/UX Designer</p>
        </div>

        {/* Bio Section */}
        <p className="text-center text-muted mb-4 px-3">
          Passionate about creating exceptional digital experiences that blend innovative design with functional development.
        </p>

        {/* Navigation Links */}
        <Nav className="flex-column gap-2 mb-auto">
          {navLinks.map((link) => (
            <Nav.Item key={link.path}>
              <Link
                to={link.path}
                className={`d-flex align-items-center gap-3 py-2 px-3 text-decoration-none rounded ${
                  location.pathname === link.path ? 'bg-primary text-white' : 'text-muted hover-bg-dark'
                }`}
              >
                <span className="fs-5">{link.icon}</span>
                <span>{link.name}</span>
              </Link>
            </Nav.Item>
          ))}
        </Nav>

        {/* Social Links */}
        <div className="d-flex justify-content-center gap-3 mt-4">
          <a href="https://github.com/yourusername" target="_blank" rel="noopener noreferrer" className="text-muted hover-text-white">
            <FiGithub className="fs-4" />
          </a>
          <a href="https://linkedin.com/in/yourprofile" target="_blank" rel="noopener noreferrer" className="text-muted hover-text-white">
            <FiLinkedin className="fs-4" />
          </a>
          <a href="https://x.com/Mandlenkos47988" target="_blank" rel="noopener noreferrer" className="text-muted hover-text-white">
            <FiTwitter className="fs-4" />
          </a>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-grow-1 overflow-auto" style={{ backgroundColor: '#0f172a' }}>
        <Container fluid className="p-4">
          {children}
        </Container>
      </div>
    </div>
  );
}