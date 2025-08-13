import { motion } from 'framer-motion'
import { Container, Row, Col, Card } from 'react-bootstrap'
import { FiCode, FiLayers, FiUsers } from 'react-icons/fi'

export default function About() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="text-white"
    >
      <Container>
        <h1 className="mb-5">About Me</h1>
        
        <Row className="g-4 mb-5">
          <Col md={4}>
            <motion.div whileHover={{ y: -5 }}>
              <Card className="h-100 bg-dark border-secondary">
                <Card.Body className="text-center p-4">
                  <FiCode className="display-4 text-primary mb-3" />
                  <Card.Title>Frontend Development</Card.Title>
                  <Card.Text>
                    5+ years building responsive, accessible web applications with React and modern CSS.
                  </Card.Text>
                </Card.Body>
              </Card>
            </motion.div>
          </Col>
          
          <Col md={4}>
            <motion.div whileHover={{ y: -5 }}>
              <Card className="h-100 bg-dark border-secondary">
                <Card.Body className="text-center p-4">
                  <FiLayers className="display-4 text-primary mb-3" />
                  <Card.Title>UI/UX Design</Card.Title>
                  <Card.Text>
                    Creating intuitive user experiences with a focus on accessibility and clean aesthetics.
                  </Card.Text>
                </Card.Body>
              </Card>
            </motion.div>
          </Col>
          
          <Col md={4}>
            <motion.div whileHover={{ y: -5 }}>
              <Card className="h-100 bg-dark border-secondary">
                <Card.Body className="text-center p-4">
                  <FiUsers className="display-4 text-primary mb-3" />
                  <Card.Title>Collaboration</Card.Title>
                  <Card.Text>
                    Experienced in agile teams, design sprints, and cross-functional collaboration.
                  </Card.Text>
                </Card.Body>
              </Card>
            </motion.div>
          </Col>
        </Row>
        
        <Row>
          <Col lg={6}>
            <h2 className="mb-4">My Journey</h2>
            <p>
              Starting as a graphic designer, I transitioned into web development to bring my designs to life. 
              My unique background gives me a holistic view of the product development process.
            </p>
          </Col>
          <Col lg={6}>
            <h2 className="mb-4">Philosophy</h2>
            <p>
              I believe in designing with purpose and coding with clarity. Every pixel and line of code should 
              serve the user's needs while creating delightful experiences.
            </p>
          </Col>
        </Row>
      </Container>
    </motion.div>
  )
}