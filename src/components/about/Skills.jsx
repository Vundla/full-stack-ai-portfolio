// src/components/about/Skills.jsx
import React, { useState, useEffect } from 'react';
import axios from 'axios';

const Skills = () => {
  const [skills, setSkills] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchSkills = async () => {
      try {
        const response = await axios.get('http://localhost:3000/api/v1/skills');
        setSkills(response.data);
      } catch (err) {
        console.error("Error fetching skills:", err);
        setError("Failed to load skills.");
      } finally {
        setLoading(false);
      }
    };
    fetchSkills();
  }, []);

  if (loading) return <div>Loading skills...</div>;
  if (error) return <div style={{ color: 'red' }}>{error}</div>;

  return (
    <div className="content-section">
      <h2>Skills</h2>
      <div className="skills-grid">
        {skills.map(skill => (
          <div className="skill-item" key={skill.id}>
            <h3>{skill.name}</h3>
            <div className="skill-bar">
              <div 
                className="skill-level" 
                style={{ width: `${skill.proficiency}%` }}
              ></div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Skills;