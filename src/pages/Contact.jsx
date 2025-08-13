import { motion } from 'framer-motion'
import { Container, Row, Col, Card, Form, Alert } from 'react-bootstrap'
import { FiMail, FiPhone, FiMapPin, FiTwitter, FiGithub, FiLinkedin } from 'react-icons/fi'
import { useState } from 'react'

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  })
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    console.log('Form submitted:', formData)
    setSubmitted(true)
    setFormData({ name: '', email: '', message: '' })
  }

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="text-white"
    >
      <Container className="py-4">
        <h1 className="mb-5">Get In Touch</h1>

        <Row className="g-4">
          <Col lg={6}>
            <motion.div whileHover={{ scale: 1.01 }}>
              <Card className="h-100 bg-dark border-secondary">
                <Card.Body className="p-4">
                  <h3 className="mb-4">Contact Information</h3>
                  
                  <div className="contact-item d-flex align-items-center mb-3">
                    <FiMail className="me-3 fs-4 text-primary" />
                    <span>alexander.chen@example.com</span>
                  </div>
                  
                  <div className="contact-item d-flex align-items-center mb-3">
                    <FiPhone className="me-3 fs-4 text-primary" />
                    <span>+1 (555) 123-4567</span>
                  </div>
                  
                  <div className="contact-item d-flex align-items-center mb-3">
                    <FiMapPin className="me-3 fs-4 text-primary" />
                    <span>San Francisco, CA</span>
                  </div>
                  
                  <div className="social-links mt-4 pt-3">
                    <h5 className="mb-3">Follow Me</h5>
                    <div className="d-flex gap-3">
                      <motion.a
                        whileHover={{ y: -3 }}
                        href="https://x.com/Mandlenkos47988"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn btn-outline-light rounded-circle"
                      >
                        <FiTwitter className="fs-5" />
                      </motion.a>
                      
                      <motion.a
                        whileHover={{ y: -3 }}
                        href="https://github.com/yourusername"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn btn-outline-light rounded-circle"
                      >
                        <FiGithub className="fs-5" />
                      </motion.a>
                      
                      <motion.a
                        whileHover={{ y: -3 }}
                        href="https://linkedin.com/in/yourprofile"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn btn-outline-light rounded-circle"
                      >
                        <FiLinkedin className="fs-5" />
                      </motion.a>
                    </div>
                  </div>
                </Card.Body>
              </Card>
            </motion.div>
          </Col>

          <Col lg={6}>
            <motion.div whileHover={{ scale: 1.01 }}>
              <Card className="h-100 bg-dark border-secondary">
                <Card.Body className="p-4">
                  <h3 className="mb-4">Send Me a Message</h3>
                  
                  {submitted && (
                    <Alert variant="success" className="mb-4">
                      Thank you! Your message has been sent successfully.
                    </Alert>
                  )}
                  
                  <Form onSubmit={handleSubmit}>
                    <Form.Group className="mb-3">
                      <Form.Label>Your Name</Form.Label>
                      <Form.Control 
                        type="text" 
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        placeholder="Enter your name"
                        className="bg-dark text-white border-secondary"
                        required
                      />
                    </Form.Group>
                    
                    <Form.Group className="mb-3">
                      <Form.Label>Email Address</Form.Label>
                      <Form.Control 
                        type="email" 
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="Enter your email"
                        className="bg-dark text-white border-secondary"
                        required
                      />
                    </Form.Group>
                    
                    <Form.Group className="mb-3">
                      <Form.Label>Message</Form.Label>
                      <Form.Control 
                        as="textarea" 
                        rows={5}
                        name="message"
                        value={formData.message}
                        onChange={handleChange}
                        placeholder="Your message here..."
                        className="bg-dark text-white border-secondary"
                        required
                      />
                    </Form.Group>
                    
                    <motion.button 
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      type="submit"
                      className="btn btn-primary w-100"
                    >
                      Send Message
                    </motion.button>
                  </Form>
                </Card.Body>
              </Card>
            </motion.div>
          </Col>
        </Row>
      </Container>
    </motion.div>
  )
}