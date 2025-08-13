import { useState, useEffect } from 'react'
import { Container, Row, Col, Card, Button, Spinner, Alert, Form, Badge } from 'react-bootstrap'
import { motion } from 'framer-motion'
import { BsFileEarmarkPdf, BsEye, BsDownload, BsCloudArrowUp, BsCheckCircle } from 'react-icons/bs'

export default function Certifications() {
  const [certificates, setCertificates] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    const fetchCertificates = async () => {
      try {
        const response = await api.getCertifications()
        setCertificates(response.data)
      } catch (err) {
        setError('Failed to load certificates')
        console.error('API Error:', err)
      } finally {
        setLoading(false)
      }
    }

    fetchCertificates()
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
        <h1 className="mb-4">My Certifications</h1>
        <p className="lead mb-5">Professional achievements and qualifications</p>
        
        <Row className="g-4">
          {certificates.map((cert, index) => (
            <Col key={cert.id} xl={4} lg={6} md={6} sm={12}>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                <Card className="h-100 bg-dark border-secondary">
                  <Card.Body className="d-flex flex-column">
                    <div className="text-center mb-3">
                      <BsFileEarmarkPdf className="display-4 text-primary" />
                    </div>
                    
                    <Card.Title className="text-center">{cert.title}</Card.Title>
                    <Card.Text className="text-center text-muted mb-3">
                      Issued by {cert.issuer} • {cert.date}
                    </Card.Text>
                    
                    <div className="d-flex justify-content-center gap-2 mb-3">
                      <Badge bg="secondary">{cert.category}</Badge>
                      {cert.credentialId && (
                        <Badge bg="info">ID: {cert.credentialId}</Badge>
                      )}
                    </div>
                    
                    <div className="d-flex justify-content-center gap-2 mt-auto">
                      <Button 
                        variant="outline-primary" 
                        size="sm"
                        href={cert.fileUrl}
                        target="_blank"
                        className="d-flex align-items-center gap-1"
                      >
                        <BsEye /> View
                      </Button>
                      <Button 
                        variant="primary" 
                        size="sm"
                        href={cert.fileUrl}
                        download
                        className="d-flex align-items-center gap-1"
                      >
                        <BsDownload /> Download
                      </Button>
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