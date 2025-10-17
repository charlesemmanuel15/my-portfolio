
import React from 'react';
import { Container, Row, Col, Card, Button } from 'react-bootstrap';

const Projects = () => {
  const projectList = [
    {
      title: "Library Management System",
      description: "A JavaFX + MySQL app for tracking book rentals, with admin & borrower roles.",
    },
    {
      title: "SmartPay Wallet",
      description: "A full-stack fintech wallet app built with Spring Boot, PostgreSQL, and React.",
    },
    {
      title: "Precious Fashion Home Website",
      description: "A responsive React website for my luxury fashion brand.",
    },
    {
      title: "An Advance To-do List Apps",
      description: "A modern and intuitive task management web application designed to help users efficiently organize their daily activities. The app allows users to create, edit, and delete tasks with a seamless and responsive user interface. It leverages localStorage for persistent data management, ensuring that all tasks remain saved even after the browser is closed.",
    },
  ];

  return (
    <section id="projects" className="py-5 bg-dark text-light">
      <Container>
        <h2 className="text-center mb-4">My Projects</h2>
        <Row>
          {projectList.map((project, index) => (
            <Col md={4} key={index} className="mb-4">
              <Card bg="secondary" text="light" className="h-100">
                <Card.Body>
                  <Card.Title>{project.title}</Card.Title>
                  <Card.Text>{project.description}</Card.Text>
                  <Button variant="light">View Details</Button>
                </Card.Body>
              </Card>
            </Col>
          ))}
        </Row>
      </Container>
    </section>
  );
};

export default Projects;
