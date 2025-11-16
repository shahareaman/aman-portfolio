import React, { useEffect, useState } from 'react';
import { Container, Row, Col, Button } from 'react-bootstrap';
import { motion, useScroll, useTransform } from 'framer-motion';

function HeroSection() {
  const { scrollY } = useScroll();
  const yImage = useTransform(scrollY, [0, 300], [0, 100]);
  const [offsetY, setOffsetY] = useState(0);

  useEffect(() => {
    const handle = () => setOffsetY(window.scrollY * 0.4);
    window.addEventListener('scroll', handle);
    return () => window.removeEventListener('scroll', handle);
  }, []);

  return (
    <section id="home" className="py-5 text-light position-relative overflow-hidden" style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', background: 'linear-gradient(180deg, #0d1117 0%, #161b22 100%)' }}>
      <motion.div style={{
        position: 'absolute', top: `${-offsetY}px`, left: 0, width: '100%', height: '100%',
        backgroundImage: "url('https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1920&q=80')",
        backgroundSize: 'cover', backgroundAttachment: 'fixed', backgroundPosition: 'center', zIndex: 0, opacity: 0.14
      }} />
      <Container style={{ zIndex: 1 }}>
        <Row className="align-items-center">
          <Col md={6} data-aos="fade-right">
            <motion.div initial={{ opacity: 0, x: -50 }} whileInView={{ opacity: 1, x: 0 }} transition={{ duration: 1 }}>
              <h1 className="display-5 fw-bold text-white">Crafting Digital Experiences <br/> Where Design Meets Code.</h1>
              <p className="lead my-3 text-secondary">UI Fullstack Developer specializing in creating intuitive and beautiful web applications.</p>
              <Button href="#projects" variant="primary" size="lg">See My Projects</Button>
            </motion.div>
          </Col>
          <Col md={6} className="text-center" data-aos="zoom-in">
            <motion.img src="/images/profile.JPG"
              alt="Hero visual" className="img-fluid rounded shadow-lg"
              style={{ translateY: yImage }} />
          </Col>
        </Row>
      </Container>
    </section>
  );
}

export default HeroSection;
