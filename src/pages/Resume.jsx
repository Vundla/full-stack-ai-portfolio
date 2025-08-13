import { Container, Row, Col, Card, Button, Badge, Table } from 'react-bootstrap';
import { motion } from 'framer-motion';

function Resume() {
  const personalInfo = {
    name: 'Mandlenkosi Vundla',
    title: 'Software Development Trainee',
    email: 'vundlamandlenkosi0@gmail.com',
    workEmail: 'mandlenkosi.vundla@capaciti.org',
    phone: '0693099649',
    location: '58 Plinlimmon Road, The Hill, Johannesburg South, 2197',
    linkedin: 'https://www.linkedin.com/in/mandlenkosi-vundla-561666278/',
    github: 'https://github.com/Vundla',
    website: 'mandlenkosi.dev'
  };

  const summary = `Aspiring Software Engineer specialising in backend development, with hands-on experience in building secure, scalable systems. Currently advancing my skills through the CapaCiTi Tech Career Accelerator, gaining practical expertise in Python, React and Vite, Ruby on Rails, Javascript, Node.js, Express.js, HTML, CSS, Prompts Engineering, AI bootcamp, Cybersecurity Essentials, Flask, SQL, and API development while working on real-world projects.`;

  const technicalSkills = {
    'Backend Development': ['Python', 'Flask', 'Ruby on Rails', 'Node.js', 'Express.js'],
    'Frontend Development': ['React', 'Vite', 'HTML', 'CSS', 'Javascript'],
    'API & Database': ['RESTful APIs', 'MySQL', 'SQLite', 'SQL query writing and optimisation'],
    'Security & Auth': ['Authentication and authorisation systems', 'Cybersecurity Essentials'],
    'AI & Development': ['Prompts Engineering', 'AI bootcamp'],
    'Tools & Others': ['Git', 'GitHub', 'Version control', 'Debugging and troubleshooting', 'Flask deployment', 'Ubuntu']
  };

  const experience = [
    {
      title: 'Software Development Trainee',
      company: 'CapaCiTi',
      location: 'Johannesburg, South Africa',
      duration: 'April 2025 - Present',
      achievements: [
        'Design, develop, and maintain backend systems and APIs',
        'Work with databases to store, retrieve, and manage data securely',
        'Collaborate with team members to deliver project requirements',
        'Write clean, efficient, and well-documented code',
        'Debug and troubleshoot backend functionality',
        'Implement authentication, authorisation, and validation',
        'Optimise server performance for speed and scalability',
        'Use version control (Git/GitHub) for code management',
        'Test and deploy backend applications to production environments',
        'Apply best practices for security, performance and maintainability'
      ],
      technologies: ['Python', 'Flask', 'Ruby on Rails', 'React', 'Vite', 'Node.js', 'Express.js', 'MySQL', 'SQLite']
    }
  ];

  const education = [
    {
      degree: 'Software Engineering Program',
      institution: 'ALX Africa',
      location: 'Remote',
      year: '2023 - 2024',
      duration: '12 months intensive program',
      highlights: ['Full-Stack Development', 'Project-Based Learning', 'Industry Best Practices', 'Collaborative Programming']
    },
    {
      degree: 'National Senior Certificate (Matric)',
      institution: 'High School',
      location: 'South Africa',
      year: '2010',
      highlights: ['Mathematics', 'Physical Sciences', 'English']
    }
  ];

  const certifications = [
    'AI & Professional Development Certifications - Coursera (2024)',
    'Software Engineering Certificate - ALX AFRICA (2023-2024)',
    'Cybersecurity Essentials (2024)',
    'AI Bootcamp Certification (2024)',
    'Backend Development (Python, Flask) (2024)',
    'Frontend Development (React, Vite) (2024)',
    'API Development and Integration (2024)',
    'Database Management (MySQL, SQLite) (2024)'
  ];

  const projects = [
    {
      name: 'AI Content Generator',
      description: 'Full-stack application with OpenAI integration for automated content creation',
      technologies: ['Ruby on Rails', 'React.js', 'OpenAI API', 'PostgreSQL'],
      impact: 'Increased content production efficiency by 300%'
    },
    {
      name: 'E-commerce Analytics Platform',
      description: 'Real-time analytics dashboard for e-commerce performance tracking',
      technologies: ['Python', 'Django', 'React.js', 'Elasticsearch', 'AWS'],
      impact: 'Enabled data-driven decisions resulting in 25% revenue increase'
    },
    {
      name: 'Smart Task Manager',
      description: 'AI-powered task management with priority prediction and scheduling',
      technologies: ['Node.js', 'Vue.js', 'TensorFlow', 'MongoDB'],
      impact: 'Improved team productivity by 40%'
    }
  ];

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      <Container className="py-4">
        {/* Header */}
        <Row className="mb-4">
          <Col>
            <div className="d-flex justify-content-between align-items-center flex-wrap">
              <div>
                <h1 className="display-5 mb-2">{personalInfo.name}</h1>
                <h3 className="text-primary mb-3">{personalInfo.title}</h3>
              </div>
              <div className="d-flex gap-2 flex-wrap">
                <Button variant="primary" size="lg" href="/path-to-resume.pdf" target="_blank">
                  📄 Download PDF
                </Button>
                <Button variant="outline-secondary" size="lg" onClick={() => window.print()}>
                  🖨️ Print Resume
                </Button>
              </div>
            </div>
          </Col>
        </Row>

        {/* Contact Information */}
        <Row className="mb-4">
          <Col>
            <Card className="bg-dark bg-opacity-25 border-secondary">
              <Card.Body>
                <Row className="small">
                  <Col md={4}>📧 {personalInfo.email}</Col>
                  <Col md={4}>📱 {personalInfo.phone}</Col>
                  <Col md={4}>📍 {personalInfo.location}</Col>
                </Row>
                <Row className="small mt-2">
                  <Col md={4}>🏢 {personalInfo.workEmail}</Col>
                  <Col md={4}>💼 {personalInfo.linkedin}</Col>
                  <Col md={4}>🔗 {personalInfo.github}</Col>
                </Row>
              </Card.Body>
            </Card>
          </Col>
        </Row>

        {/* Professional Summary */}
        <Row className="mb-4">
          <Col>
            <Card className="bg-dark bg-opacity-25 border-secondary">
              <Card.Header className="bg-transparent border-secondary">
                <h4 className="mb-0">Professional Summary</h4>
              </Card.Header>
              <Card.Body>
                <p className="mb-0">{summary}</p>
              </Card.Body>
            </Card>
          </Col>
        </Row>

        {/* Technical Skills */}
        <Row className="mb-4">
          <Col>
            <Card className="bg-dark bg-opacity-25 border-secondary">
              <Card.Header className="bg-transparent border-secondary">
                <h4 className="mb-0">Technical Skills</h4>
              </Card.Header>
              <Card.Body>
                <Row>
                  {Object.entries(technicalSkills).map(([category, skills]) => (
                    <Col key={category} md={6} lg={4} className="mb-3">
                      <h6 className="text-primary mb-2">{category}</h6>
                      <div className="d-flex flex-wrap gap-1">
                        {skills.map((skill) => (
                          <Badge key={skill} bg="secondary" className="small">
                            {skill}
                          </Badge>
                        ))}
                      </div>
                    </Col>
                  ))}
                </Row>
              </Card.Body>
            </Card>
          </Col>
        </Row>

        {/* Professional Experience */}
        <Row className="mb-4">
          <Col>
            <Card className="bg-dark bg-opacity-25 border-secondary">
              <Card.Header className="bg-transparent border-secondary">
                <h4 className="mb-0">Professional Experience</h4>
              </Card.Header>
              <Card.Body>
                {experience.map((job, index) => (
                  <div key={index} className={index < experience.length - 1 ? 'mb-4 pb-3 border-bottom border-secondary' : ''}>
                    <div className="d-flex justify-content-between align-items-start mb-2">
                      <div>
                        <h5 className="mb-1">{job.title}</h5>
                        <h6 className="text-primary mb-1">{job.company}</h6>
                        <small className="text-muted">{job.location}</small>
                      </div>
                      <Badge bg="outline-info">{job.duration}</Badge>
                    </div>
                    <ul className="mb-2">
                      {job.achievements.map((achievement, achIndex) => (
                        <li key={achIndex} className="small mb-1">{achievement}</li>
                      ))}
                    </ul>
                    <div>
                      <small className="text-muted">Technologies: </small>
                      {job.technologies.map((tech, techIndex) => (
                        <Badge key={techIndex} bg="secondary" className="me-1 small">
                          {tech}
                        </Badge>
                      ))}
                    </div>
                  </div>
                ))}
              </Card.Body>
            </Card>
          </Col>
        </Row>

        <Row className="mb-4">
          {/* Education */}
          <Col lg={6}>
            <Card className="bg-dark bg-opacity-25 border-secondary h-100">
              <Card.Header className="bg-transparent border-secondary">
                <h4 className="mb-0">Education</h4>
              </Card.Header>
              <Card.Body>
                {education.map((edu, index) => (
                  <div key={index}>
                    <h5 className="mb-1">{edu.degree}</h5>
                    <h6 className="text-primary mb-1">{edu.institution}</h6>
                    <div className="d-flex justify-content-between mb-2">
                      <small className="text-muted">{edu.location}</small>
                      <Badge bg="info">{edu.year}</Badge>
                    </div>
                    {edu.duration && (
                      <div className="mb-2">
                        <small className="text-muted">{edu.duration}</small>
                      </div>
                    )}
                    <div>
                      {edu.highlights.map((highlight, idx) => (
                        <Badge key={idx} bg="secondary" className="me-1 mb-1 small">
                          {highlight}
                        </Badge>
                      ))}
                    </div>
                  </div>
                ))}
              </Card.Body>
            </Card>
          </Col>

          {/* Key Projects */}
          <Col lg={6}>
            <Card className="bg-dark bg-opacity-25 border-secondary h-100">
              <Card.Header className="bg-transparent border-secondary">
                <h4 className="mb-0">Key Projects</h4>
              </Card.Header>
              <Card.Body>
                {projects.map((project, index) => (
                  <div key={index} className={index < projects.length - 1 ? 'mb-3 pb-3 border-bottom border-secondary' : ''}>
                    <h6 className="mb-1">{project.name}</h6>
                    <p className="small text-muted mb-2">{project.description}</p>
                    <p className="small mb-2"><strong>Impact:</strong> {project.impact}</p>
                    <div>
                      {project.technologies.map((tech, techIndex) => (
                        <Badge key={techIndex} bg="secondary" className="me-1 small">
                          {tech}
                        </Badge>
                      ))}
                    </div>
                  </div>
                ))}
              </Card.Body>
            </Card>
          </Col>
        </Row>

        {/* Certifications */}
        <Row className="mb-4">
          <Col>
            <Card className="bg-dark bg-opacity-25 border-secondary">
              <Card.Header className="bg-transparent border-secondary">
                <h4 className="mb-0">Professional Certifications</h4>
              </Card.Header>
              <Card.Body>
                <Row>
                  {certifications.map((cert, index) => (
                    <Col key={index} md={6} className="mb-2">
                      <div className="d-flex align-items-center">
                        <span className="me-2">🏆</span>
                        <span className="small">{cert}</span>
                      </div>
                    </Col>
                  ))}
                </Row>
                <div className="mt-3 text-center">
                  <Button variant="outline-primary" href="/certifications">
                    View Detailed Certifications
                  </Button>
                </div>
              </Card.Body>
            </Card>
          </Col>
        </Row>

        {/* Call to Action */}
        <Row>
          <Col>
            <Card className="bg-dark bg-opacity-25 border-secondary">
              <Card.Body className="text-center py-4">
                <h4 className="mb-3">Ready to Collaborate?</h4>
                <p className="text-muted mb-4">
                  I'm always excited to work on challenging projects and contribute to innovative teams.
                </p>
                <div className="d-flex gap-3 justify-content-center flex-wrap">
                  <Button variant="primary" size="lg" href="/contact">
                    Get In Touch
                  </Button>
                  <Button variant="outline-secondary" size="lg" href="/projects">
                    View Portfolio
                  </Button>
                  <Button variant="outline-info" size="lg" href="/certifications">
                    See Credentials
                  </Button>
                </div>
              </Card.Body>
            </Card>
          </Col>
        </Row>
      </Container>
    </motion.div>
  );
}

export default Resume;