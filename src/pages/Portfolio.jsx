// src/pages/PortfolioPage.jsx
import React, { useState, useEffect } from 'react';
import axios from 'axios';
import VideoPlayer from '../components/projects/VideoPlayer.jsx';

const PortfolioPage = () => {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [videos, setVideos] = useState({});

  useEffect(() => {
    // Load saved videos from local storage when the component mounts
    const savedVideos = JSON.parse(localStorage.getItem('portfolioVideos')) || {};
    setVideos(savedVideos);

    const fetchProjects = async () => {
      try {
        const response = await axios.get('http://localhost:3000/api/v1/projects');
        setProjects(response.data);
      } catch (err) {
        console.error("Error fetching projects:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchProjects();
  }, []);

  const handleVideoUpload = (event, projectId) => {
    const file = event.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        const videoDataUrl = reader.result;
        const updatedVideos = { ...videos, [projectId]: videoDataUrl };
        setVideos(updatedVideos);
        // Save the updated videos object to local storage
        localStorage.setItem('portfolioVideos', JSON.stringify(updatedVideos));
      };
      reader.readAsDataURL(file);
    }
  };

  if (loading) return <div>Loading projects...</div>;

  return (
    <div>
      <h1 className="page-title">AI Portfolio</h1>
      <p className="page-subtitle">A showcase of my hands-on projects in AI and software development.</p>
      <div className="portfolio-grid-pro">
        {projects.map(project => (
          <div className="project-showcase-card" key={project.id}>
            <div className="project-video-column">
              <VideoPlayer videoSrc={videos[project.id]} />
              <label htmlFor={`video-upload-${project.id}`} className="upload-label-portfolio">
                Upload Demo Video
              </label>
              <input 
                type="file" 
                id={`video-upload-${project.id}`} 
                style={{ display: 'none' }} 
                accept="video/mp4"
                onChange={(e) => handleVideoUpload(e, project.id)} 
              />
            </div>
            <div className="project-details-column">
              <h3>{project.title}</h3>
              <p>{project.description}</p>
              <div className="portfolio-links">
                <a href={project.github_url} target="_blank" rel="noopener noreferrer" className="btn btn-secondary">GitHub</a>
                {project.live_demo_url && <a href={project.live_demo_url} target="_blank" rel="noopener noreferrer" className="btn btn-primary">Live Demo</a>}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default PortfolioPage;
