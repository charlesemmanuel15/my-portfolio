
import React from 'react';
import { Container } from 'react-bootstrap';

const Footer = () => (
  <footer className="bg-dark text-light py-3 text-center">
    <Container>
      <p className="mb-0">© {new Date().getFullYear()} Charles Kelechi Emmanuel | All Rights Reserved</p>
    </Container>
  </footer>
);

export default Footer;
