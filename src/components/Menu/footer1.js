import React from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import { Container, Row, Col } from 'react-bootstrap';
import './footer1.css';
import { FaTwitterSquare } from "react-icons/fa";
import { FaFacebookSquare } from "react-icons/fa";
import { FaInstagramSquare } from "react-icons/fa";

const Footer1 = () => {
  return (
    <footer className="footer1 bg-light py-3">
      <Container>
        <Row className="mb-3">
          <Col>
            <div className="footer-links text-center">
              <a href="#about" className="text-dark">About UrbanPro.com</a>
              <span className="mx-2 text-muted">•</span>
              <a href="#terms" className="text-dark">Terms of Use</a>
              <span className="mx-2 text-muted">•</span>
              <a href="#privacy" className="text-dark">Privacy Policy</a>
            </div>
          </Col>
        </Row>
        <Row className="mb-3">
          <Col>
            <div className="footer-cities text-center">
              <a href="#bangalore" className="text-dark">Bangalore</a>
              <span className="mx-2 text-muted">•</span>
              <a href="#chennai" className="text-dark">Chennai</a>
              <span className="mx-2 text-muted">•</span>
              <a href="#delhi" className="text-dark">Delhi</a>
              <span className="mx-2 text-muted">•</span>
              <a href="#hyderabad" className="text-dark">Hyderabad</a>
              <span className="mx-2 text-muted">•</span>
              <a href="#mumbai" className="text-dark">Mumbai</a>
              <span className="mx-2 text-muted">•</span>
              <a href="#pune" className="text-dark">Pune</a>
              <span className="mx-2 text-muted">•</span>
              <a href="#kolkata" className="text-dark">Kolkata</a>
              <span className="mx-2 text-muted">•</span>
              <a href="#gurgaon" className="text-dark">Gurgaon</a>
              <span className="mx-2 text-muted">•</span>
              <a href="#ahmedabad" className="text-dark">Ahmedabad</a>
              <span className="mx-2 text-muted">•</span>
              <a href="#noida" className="text-dark">Noida</a>
            </div>
          </Col>
        </Row>
        <Row className="mb-3">
          <Col className="">
            <a href="https://www.facebook.com/UrbanPro" target="_blank" rel="noopener noreferrer" className="mx-2 text-dark footer-icon"><FaFacebookSquare /></a>
            <a href="https://www.instagram.com/UrbanPro" target="_blank" rel="noopener noreferrer" className="mx-2 text-dark footer-icon"><FaInstagramSquare /></a>
            <a href="https://www.twitter.com/UrbanPro" target="_blank" rel="noopener noreferrer" className="mx-2 text-dark footer-icon"><FaTwitterSquare /></a>
          </Col>
        </Row>
        <Row className="mb-3">
          <Col className="text-center text-muted">
            UrbanPro.com is India's largest network of most trusted tutors and institutes. Over 55 lakh students rely on UrbanPro.com, to fulfill their learning requirements across 1,000+ categories. Using UrbanPro.com, parents, and students can compare multiple Tutors and Institutes and choose the one that best suits their requirements. <a href="#read-more" className="text-primary">Read more</a>
          </Col>
        </Row>
        <Row>
          <Col className="text-center text-muted">
            ThinkVidya Learning Pvt Ltd © 2010-2024 All Rights Reserved
          </Col>
        </Row>
      </Container>
    </footer>
  );
}
export default Footer1;