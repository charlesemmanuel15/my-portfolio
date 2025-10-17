

import React from 'react';
import { Container, Button } from 'react-bootstrap';

const Hero = () => {
  return (
    <section id="hero" className="d-flex align-items-center text-center bg-dark text-light vh-100">
      <Container>
        <h1 className="display-4 fw-bold">Hi, I'm Charles Kelechi Emmanuel</h1>
        <p className="lead">Java Developer | Full-Stack Learner | Fashion Entrepreneur</p>
        <Button variant="primary" href="#projects">View My Work</Button>
      </Container>
    </section>
  );
};

export default Hero;
