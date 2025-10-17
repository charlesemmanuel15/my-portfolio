import React from "react";
import { Container, Row, Col, Button, Image } from "react-bootstrap";
import { motion } from "framer-motion";
import { FaArrowUp, FaGithub, FaLinkedin, FaEnvelope } from "react-icons/fa";


const Hero = () => {
  return (
    <section
      id="hero"
      className="d-flex align-items-center bg-dark text-light vh-100"
      style={{ paddingTop: "80px" }}
    >
      <Container>
        <Row className="align-items-center text-center text-md-start">
          {/* Left Side — Text */}
          <Col md={7}>
            <motion.h1
              className="display-4 fw-bold"
              initial={{ opacity: 0, y: -40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1 }}
            >
              Hi, I'm Charles K. Emmanuel
            </motion.h1>

            <motion.h4
              className="text-info fw-semibold mb-3"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4, duration: 1 }}
            >
              Java Developer | Aspiring Full-Stack Engineer
            </motion.h4>

            <motion.p
              className="lead text-light-50 mb-4"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8, duration: 1 }}
            >
              I design and develop efficient, scalable, and secure software systems.
              My passion lies in solving real-world problems through clean code,
              modern architecture, and continuous learning.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 1.2, duration: 0.6 }}
            >
              <Button
                variant="primary"
                size="lg"
                href="#projects"
                className="shadow-sm px-4"
              >
                View My Projects
              </Button>
            </motion.div>
          </Col>

          {/* Right Side — Optional Photo */}
          <Col md={5} className="mt-5 mt-md-0 text-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 1, duration: 1 }}
            >
              {/*
              <Image
                src="/images/myphoto.jpg"
                alt="Charles Kelechi Emmanuel"
                roundedCircle
                fluid
                style={{
                  width: "80px",
                  height: "80px",
                  objectFit: "cover",
                  boxShadow: "0 0 25px rgba(0, 123, 255, 0.3)",
                }} 
              />*/}
            </motion.div>
          </Col>
        </Row>
      </Container>
    </section>
    
  );
};

export default Hero;
