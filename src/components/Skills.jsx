import React from 'react';
import { Container, Badge } from 'react-bootstrap';
import { motion } from 'framer-motion';

function Skills() {
  const skills = ["React", "JavaScript", "Typescript","Node.js", "MySQL", "MongoDB", "Express.js", "MERN Stack","UI Design", "Git", "GitHub", "RESTful APIs", "Responsive Design"];

  return (
    <section className="py-5 text-center" id="skills" style={{ backgroundColor: '#0d1117' }}>
      <Container>
        <h2 className="text-center mb-4 fw-bold text-white" data-aos="fade-up">My Skills</h2>
        <div className="d-flex flex-wrap justify-content-center gap-3">
          {skills.map((skill, index) => (
            <motion.div key={index} whileHover={{ scale: 1.08 }} transition={{ duration: 0.25 }}>
              <Badge bg="primary" className="fs-6 p-3">{skill}</Badge>
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  );
}

export default Skills;
