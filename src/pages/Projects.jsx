import { useState, useEffect } from 'react'
import { Container, Row, Col, Card, Button, Spinner, Alert } from 'react-bootstrap'
import { motion } from 'framer-motion'
import { FiGithub, FiExternalLink } from 'react-icons/fi'

export default function Projects() {
  const [projects, setProjects] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    const fetchProjects = async () => {
      try {
        const response = await api.getProjects()
        setProjects(response.data)
      } catch (err) {
        setError('Failed to load projects')
        console.error('API Error:', err)
      } finally {
        setLoading(false)
      }
    }

    fetchProjects()
  }, [])

  if (loading) return <Spinner animation="border" variant="primary" className="d-block mx-auto my-5" />
  if (error) return <Alert variant="danger" className="mx-3">{error}</Alert>

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="text-white"
    >
      <Container>
        <h1 className="mb-5">My Projects</h1>
        
        <Row className="g-4">
          {projects.map((project, index) => (
            <Col key={project.id} xl={4} lg={6} md={6} sm={12}>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                <Card className="h-100 bg-dark border-secondary project-card">
                  <div className="project-image-container">
                    <Card.Img 
                      variant="top" 
                      src={project.image_url || '/project-placeholder.jpg'} 
                      className="project-image"
                    />
                    <div className="project-links">
                      {project.github_url && (
                        <Button 
                          variant="outline-light" 
                          size="sm" 
                          href={project.github_url}
                          target="_blank"
                          className="d-flex align-items-center gap-1 m-1"
                        >
                          <FiGithub /> Code
                        </Button>
                      )}
                      {project.live_url && (
                        <Button 
                          variant="primary" 
                          size="sm" 
                          href={project.live_url}
                          target="_blank"
                          className="d-flex align-items-center gap-1 m-1"
                        >
                          <FiExternalLink /> Live
                        </Button>
                      )}
                    </div>
                  </div>
                  <Card.Body>
                    <Card.Title>{project.title}</Card.Title>
                    <Card.Text>{project.description}</Card.Text>
                    <div className="d-flex flex-wrap gap-1">
                      {project.tags?.map((tag, i) => (
                        <span key={i} className="badge bg-secondary">{tag}</span>
                      ))}
                    </div>
                  </Card.Body>
                </Card>
              </motion.div>
            </Col>
          ))}
        </Row>
      </Container>
    </motion.div>
  )
}