// src/components/resume/ResumeMainContent.jsx
import React from 'react';

const ResumeMainContent = () => {
  return (
    <div className="resume-main">
      <div className="resume-section">
        <h3>Technical Skills</h3>
        <div className="skills-columns">
            <div>
                <h4>Frontend</h4>
                <ul>
                    <li>HTML & CSS</li>
                    <li>JavaScript</li>
                    <li>React & Vite</li>
                    <li>Bootstrap</li>
                </ul>
            </div>
            <div>
                <h4>Backend</h4>
                <ul>
                    <li>Ruby on Rails</li>
                    <li>Python & Flask</li>
                    <li>Node.js (Learning)</li>
                    <li>Express.js (Learning)</li>
                    <li>SQL (MySQL, SQLite)</li>
                </ul>
            </div>
            <div>
                <h4>AI & Machine Learning</h4>
                <ul>
                    <li>OpenAI API Integration</li>
                    <li>Prompt Engineering</li>
                    <li>Generative AI Concepts</li>
                </ul>
            </div>
            <div>
                <h4>Tools & Platforms</h4>
                <ul>
                    <li>Git & GitHub</li>
                    <li>VS Code</li>
                    <li>Postman</li>
                    <li>XAMPP & Ubuntu</li>
                </ul>
            </div>
        </div>
      </div>

      <div className="resume-section">
        <h3>Bootcamp AI Projects</h3>
        <div className="experience-item">
            <ul className="project-link-list">
                <li><strong>AI Study Buddy:</strong> <a href="https://smart-learning-assistant-henna.vercel.app/" target="_blank" rel="noopener noreferrer">View Project</a></li>
                <li><strong>AI Resume Builder:</strong> <a href="https://vundla.github.io/ai-resume-builder/" target="_blank" rel="noopener noreferrer">View Project</a></li>
                <li><strong>AI Sentiment Analyzer:</strong> <a href="https://vundla.github.io/ai-sentiment-analyzer/" target="_blank" rel="noopener noreferrer">View Project</a></li>
                <li><strong>Generative AI Project:</strong> <a href="https://vundla.github.io/My_Generative_AI_Project/" target="_blank" rel="noopener noreferrer">View Project</a></li>
                <li><strong>Azanian AI Agent:</strong> <a href="https://landbot.online/v3/H-2934706-7M0LMF0MKRD9B5FG/index.html" target="_blank" rel="noopener noreferrer">View Project</a></li>
            </ul>
        </div>
      </div>

       <div className="resume-section">
        <h3>Education & Training</h3>
         <div className="experience-item">
            <h4>CapaCiTi Tech Career Accelerator Programme</h4>
            <p className="experience-details">2024 – 2025</p>
            <p>Focused on Full-Stack Web Development, AI Fundamentals, and Agile Development.</p>
        </div>
      </div>

      <div className="resume-section">
        <h3>Certifications</h3>
         <ul className="cert-list">
            <li>🧠 AI Fundamentals Certificate – CapaCiTi, 2025</li>
            <li>💻 Software Development Bootcamp Certificate – CapaCiTi, 2025</li>
            <li>🌐 Web Development Fundamentals – Coursera/Udemy, 2024</li>
            <li>🔐 Cybersecurity Essentials – Cisco NetAcad, 2025</li>
         </ul>
      </div>
    </div>
  );
};

export default ResumeMainContent;
