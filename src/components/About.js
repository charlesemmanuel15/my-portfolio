
import React from 'react';
import { Container, Row, Col, Image } from 'react-bootstrap';

const About = () => {
  return (
    <section id="about" className="py-5 bg-light">
      <Container>
        <Row className="align-items-center">
          <Col md={4}>
            <Image src="/images/myphoto.jpg" roundedCircle fluid alt="Charles"
                  style={{
                  width: "80px",
                  height: "80px",
                  objectFit: "cover",
                  boxShadow: "0 0 25px rgba(0, 123, 255, 0.3)",
                  }}
            />
          </Col>
          <Col md={8}>
            <h2>About Me</h2>
            <p>I’m Charles Kelechi Emmanuel, a passionate and detail-driven Java developer dedicated to building robust, user-focused, and scalable software solutions. I specialize in backend development with Spring Boot and database management with MySQL , while continuously expanding my full-stack skills with React and modern web technologies.
            </p>
          </Col>
        </Row>
      </Container>
    </section>
  );
};

export default About;
