import React from 'react';
import { Navbar, Nav, Container, Button } from 'react-bootstrap';

function Header() {
  return (
    <Navbar expand="lg" bg="black" variant="dark" sticky="top">
      <Container>
        <Navbar.Brand href="#" className="fw-bold text-white">Aman Laxman Shahare</Navbar.Brand>
        <Navbar.Toggle aria-controls="navbar-nav" />
        <Navbar.Collapse id="navbar-nav">
          <Nav className="ms-auto">
            <Nav.Link href="#about">About</Nav.Link>
            <Nav.Link href="#skills">Skills</Nav.Link>
            <Nav.Link href="#projects">Projects</Nav.Link>
            <Nav.Link href="#contact">Contact</Nav.Link>
            <Button href="#contact" variant="primary" className="ms-3">Get in Touch</Button>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}

export default Header;
