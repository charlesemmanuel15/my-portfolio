
// Components/Skills.js
import React from "react";
import { Container, Row, Col, ProgressBar } from "react-bootstrap";

const Skills = () => {
  const skills = [
    { name: "Java (Spring Boot)", value: 90 },
    { name: "MySQL / Hibernate", value: 85 },
    { name: "Maven / Eclipse", value: 85 },
    { name: "React.js", value: 75 },
    { name: "REST API Development", value: 80 },
    { name: "HTML / CSS / Bootstrap", value: 85 },
  ];

  return (
    <section id="skills" className="py-5 bg-light">
      <Container>
        <h2 className="text-center mb-4">Technical Skills</h2>
        <Row>
          {skills.map((skill, index) => (
            <Col md={6} key={index} className="mb-3">
              <h6 className="fw-semibold">{skill.name}</h6>
              <ProgressBar now={skill.value} label={`${skill.value}%`} />
            </Col>
          ))}
        </Row>
      </Container>
    </section>
  );
};

export default Skills;
