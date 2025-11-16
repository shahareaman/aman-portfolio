import React from 'react';
import { Container, Row, Col } from 'react-bootstrap';
import { motion } from 'framer-motion';

function About() {
  return (
    <section className="py-5" id="about" style={{ backgroundColor: '#161b22' }}>
      <Container>
        <h2 className="text-center mb-4 fw-bold text-white" data-aos="fade-up">About Me</h2>
        <Row className="align-items-center">
          <Col md={4} className="text-center mb-4" data-aos="zoom-in">
            <motion.img src="/images/profile.JPG"
              alt="Aman Laxman Shahare" className="img-fluid rounded shadow-lg"
              whileHover={{ scale: 1.05 }} transition={{ type: 'spring', stiffness: 200 }} />
          </Col>
          <Col md={8} data-aos="fade-left">
            <h5 className="fw-bold mb-3 text-white">A Bit About Me</h5>
            <p className="text-secondary">I'm a passionate UI Fullstack Developer who loves bridging the gap between creative design and robust technical implementation. My focus is on building seamless, user-centric web applications that are both beautiful and functional.</p>
            <p className="text-secondary">Based in Nagpur, Maharashtra, India.</p>
          </Col>
        </Row>
      </Container>
    </section>
  );
}

export default About;
