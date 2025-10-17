
// src/components/Contact.js
import React, { useRef, useState } from "react";
import { Container, Row, Col, Form, Button, Alert } from "react-bootstrap";
import { FaLinkedin, FaGithub, FaEnvelope } from "react-icons/fa";
import emailjs from "emailjs-com";

const Contact = () => {
  const form = useRef();
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState(false);

  const sendEmail = (e) => {
    e.preventDefault();

    emailjs
      .sendForm(
        "portfolio_contact", // 🔹 Replace with your Service I
"template_vpt5c0o", // 🔹 Replace with your Template ID
        form.current,
        "O_b5kvulTo61Re44O" // 🔹 Replace with your Public Key
      )
      .then(
        (result) => {
          console.log(result.text);
          setSuccess(true);
          setError(false);
          e.target.reset();
        },
        (error) => {
          console.log(error.text);
          setError(true);
        }
      );
  };

  return (
    <section id="contact" className="py-5 bg-dark text-light">
      <Container>
        <h2 className="text-center mb-4">Get In Touch</h2>

        <Row className="justify-content-center">
          <Col md={6}>
            <Form ref={form} onSubmit={sendEmail}>
              <Form.Group className="mb-3">
                <Form.Label>Name</Form.Label>
                <Form.Control type="text" name="user_name" placeholder="Your Name" required />
              </Form.Group>

              <Form.Group className="mb-3">
                <Form.Label>Email</Form.Label>
                <Form.Control type="email" name="user_email" placeholder="Your Email" required />
              </Form.Group>

              <Form.Group className="mb-3">
                <Form.Label>Message</Form.Label>
                <Form.Control
                  as="textarea"
                  name="message"
                  rows={4}
                  placeholder="Write your message here..."
                  required
                />
              </Form.Group>

              <Button type="submit" variant="primary" className="w-100">
                Send Message
              </Button>

              {success && <Alert variant="success" className="mt-3">Message sent successfully ✅</Alert>}
              {error && <Alert variant="danger" className="mt-3">Failed to send message ❌</Alert>}
            </Form>

            {/* Social Icons */}
            <div className="d-flex justify-content-center gap-4 mt-4">
              <a href="mailto:emmanuelc919@gmail.com" className="text-light fs-3">
                <FaEnvelope />
              </a>
              <a
                href="https://github.com/charlesemmanuel15"
                target="_blank"
                rel="noopener noreferrer"
                className="text-light fs-3"
              >
                <FaGithub />
              </a>
              <a
                href="https://www.linkedin.com/in/charles-kelechi-6b9671188/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-light fs-3"
              >
                <FaLinkedin />
              </a>
            </div>
          </Col>
        </Row>
      </Container>
    </section>
  );
};

export default Contact;
