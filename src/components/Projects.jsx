import React from 'react';
import { Container, Row, Col, Card, Button } from 'react-bootstrap';
import { motion } from 'framer-motion';

function Projects() {
  const projects = [
    {
      title: "Analytics Dashboard",
      description: "A responsive data visualization platform for a SaaS company.",
      image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCu7o6F832_szBBCB7CefwPgoevoNoe53qzWF3Ldqs517YGR8ru0dIhyVOTEPKD4t-FT1I5zS3Q2FElaOKl-8tv4Ewqn_5Jt_CuMRs_IIiZ0PPHDrSQzv9YFueaZmd9OIBXMqY_DZmiMy4XpmJkd04wG7Z_VheG0WHTd6gy0ybBzxXkQDQmReFFG7vWTTvt-sah3JFWXolbMwSS-eewbLrbGU-PyvDExDMSySHcRVyHY7u_jbaX-fgz1EKBMY_y9j6AOrlkV-bSQ8IX",
      tags: ["React", "D3.js", "Node.js"],
    },
    {
      title: "Travel Planner App",
      description: "A mobile-first web app for planning and booking trips.",
      image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCcw5cH7_zl852oJ2_Uc_tj4cXnw1e36xkRe2MS5QFavCqxLXCWPLrQl6uiNpzxMBbowUHQ1KRuqqXFDAtK1nLbVvXvkxbGZ6Y5pPguFw80yMbsRs9qrB4LHOk8DRy2vsMwcYeHGW4bohuDqcSiiZnBHW_22kAq4zlEVGlnOl8TojTOavolkS7dAzSmQ_ZTlaWWVyMk8GmpV7tEeS_mO7ntbEvQsrAz9iLvMfZXLi34wosfl9py1-9e8fjeRKR3R3m6rhz4P2TclSQ6",
      tags: ["Vue.js", "Firebase", "Figma"],
    },
    {
      title: "E-commerce Store",
      description: "A sleek and modern online store for a boutique furniture brand.",
      image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCP8OFyZXPNMMDQJjUpWPanLNAMWQUi9hxSt3tkjSzYXSJwwOtIab8elURC-GgcNsvOwJyUaXFbZB5PEeUkSRjBE6R5OPIui-GE426rBI3D5Ghd7_0AhO2UkJWLPL8iR82bPKBZKVHP_HV0JHoOPMA35cMILuHAPFdG71eCbdpA-j4rRKayycYCeps-L_gU6tz9G5HZS0GxhTUZPPQDX8JKW3boLTZjRKUTOOReC6Tk0nPABvEJG07tblYq6nn38DinfjPkoJlF087d",
      tags: ["Next.js", "Stripe", "Tailwind"],
    },
  ];

  return (
    <section className="py-5" id="projects" style={{ backgroundColor: '#161b22' }}>
      <Container>
        <h2 className="text-center fw-bold mb-5 text-white" data-aos="fade-up">Featured Projects</h2>
        <Row className="g-4">
          {projects.map((proj, i) => (
            <Col md={4} key={i} data-aos="flip-up" data-aos-delay={i * 100}>
              <motion.div whileHover={{ scale: 1.03 }} transition={{ duration: 0.3 }}>
                <Card className="shadow-sm border-0 bg-dark text-light h-100">
                  <Card.Img variant="top" src={proj.image} />
                  <Card.Body>
                    <Card.Title>{proj.title}</Card.Title>
                    <Card.Text>{proj.description}</Card.Text>
                    <div className="d-flex flex-wrap gap-2 mb-3">
                      {proj.tags.map((tag, idx) => <span key={idx} className="badge bg-primary">{tag}</span>)}
                    </div>
                    <Button variant="outline-primary" className="me-2">Case Study</Button>
                    <Button variant="primary">Live Demo</Button>
                  </Card.Body>
                </Card>
              </motion.div>
            </Col>
          ))}
        </Row>
      </Container>
    </section>
  );
}

export default Projects;
