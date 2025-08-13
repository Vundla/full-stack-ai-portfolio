import React from 'react';

const ProjectCard = ({ project }) => {
  return (
    <div className="project-card">
      <div className="project-card-content">
        <h3>{project.title}</h3>
        <p>{project.description}</p>
        <div className="project-card-links">
          <a href={project.github_url} target="_blank" rel="noopener noreferrer">GitHub</a>
          {project.live_demo_url && (
            <a href={project.live_demo_url} target="_blank" rel="noopener noreferrer">Live Demo</a>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProjectCard;