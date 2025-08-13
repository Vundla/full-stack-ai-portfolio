import { motion } from 'framer-motion'
import { Button } from 'react-bootstrap'
import { FiArrowRight } from 'react-icons/fi'
import { Link } from 'react-router-dom'

export default function Home() {
  // Common style for white text with shadow
  const whiteText = {
    color: '#fff',
    textShadow: '0 2px 8px rgba(0,0,0,0.7)'
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
      style={{ ...whiteText, minHeight: '100vh', background: '#0f172a' }} // dark background
      className="d-flex flex-column justify-content-center"
    >
      <div className="d-flex flex-column justify-content-center" style={{ minHeight: '80vh' }}>
        <motion.h1
          initial={{ y: -20 }}
          animate={{ y: 0 }}
          transition={{ delay: 0.2 }}
          className="display-3 fw-bold mb-4"
          style={whiteText}
        >
          I'm Mandlenkosi Vundla
        </motion.h1>
        
        <motion.h2
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="mb-4"
          style={{ ...whiteText, color: '#6366f1' }} // primary accent color
        >
          Software Developer
        </motion.h2>
        
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
          className="lead mb-5"
          style={{ ...whiteText, maxWidth: '600px' }}
        >
          Passionate about creating exceptional digital experiences that blend innovative design.
          I am a software developer with a passion for crafting exceptional digital experiences. With expertise in modern web technologies, I specialize in building responsive, user-friendly applications that not only meet but exceed client expectations. Let's collaborate to bring your vision to life.
        </motion.p>
        
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
          className="d-flex gap-3"
        >
          <Link to="/projects" style={{ textDecoration: 'none' }}>
            <Button 
              variant="primary" 
              size="lg" 
              className="d-flex align-items-center gap-2"
              style={{ fontWeight: 600 }}
            >
              View My Work <FiArrowRight />
            </Button>
          </Link>
          <Link to="/contact" style={{ textDecoration: 'none' }}>
            <Button 
              variant="outline-light" 
              size="lg"
              style={{ fontWeight: 600, color: '#fff', borderColor: '#fff' }}
            >
              Get In Touch
            </Button>
          </Link>
        </motion.div>
      </div>
    </motion.div>
  )
}