import React from 'react';
import { Container } from 'react-bootstrap';
import { FaLinkedin, FaGithub, FaDribbble } from 'react-icons/fa';

function Footer() {
  return (
    <footer className="py-4 text-center" style={{ backgroundColor: '#0b0f13', color: '#8b949e' }} data-aos="fade-up">
      <Container>
        <p>© 2025 Aman Laxman Shahare. All Rights Reserved.</p>
        <div className="d-flex justify-content-center gap-3 mt-2">
          <a href="https://www.linkedin.com/in/aman-l-shahare-07a0a6254" className="text-light"><FaLinkedin /></a>
          <a href="https://github.com/shahareaman" className="text-light"><FaGithub /></a>
          
        </div>
      </Container>
    </footer>
  );
}

export default Footer;
