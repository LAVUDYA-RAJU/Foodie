import React from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import './Paidcourses.css';
import LoginPage from './LoginPage';
import Footer1 from './footer1';
// import desklaptop from "../Assets/desklaptop.avif";
import { FaFacebookSquare } from "react-icons/fa";
import { FaInstagramSquare } from "react-icons/fa";
import { FaTwitterSquare } from "react-icons/fa";
import step1 from "../../Assets/step1.png";
import step2 from "../../Assets/step2.png";
import step3 from "../../Assets/step3.jpg";
import { FaArrowRightLong } from "react-icons/fa6";
import Headernav from '../Mainpage/Headernav';
import { Col,Row } from 'react-bootstrap';
import { Link } from 'react-router-dom';

const Paidcourses = () => {
  return (
    <>
    <Headernav/><br />
    <div className='hero position-relative'>
    <section className="hero-section d-flex align-items-center" >
      <div className="container text-center text-white">
        <p className="mb-1">Courses › Online Instructor Led Courses</p>
        <h1 className="mb-4">Choose from over 8,336 Online Courses</h1>
        <Link to='/find' className="btn btn-primary btn-lg">Explore Courses <FaArrowRightLong /></Link>
        <div className="mt-4">
          <span className="me-3">2k Shares</span>
          <FaFacebookSquare />
          <FaInstagramSquare />
          <FaTwitterSquare />
        </div>
      </div>
    </section>
    </div>
    <div className="urbanbox text-center mt-5">
      <h2>How UrbanPro LIVE works?</h2>
      <p>Start classes today in 3 simple steps:</p>
      <div className="steps-container">
  <div className="step">
    <Row>
      <Col xs={12} md={3}>
        <img src={step1} alt="Step 1" className="step-icon" />
      </Col>
      <Col xs={12} md={8}>
        <h3>1. Find a Course that matches your budget and timings</h3>
        <p style={{ fontWeight: 'none'}}>Browse a list of qualified tutors, compare pricing and reviews.</p>
      </Col>
    </Row>
  </div>

  <div className="step">
    <Row>
      <Col xs={12} md={2}>
        <img src={step2} alt="Step 2" className="step-icon" />
      </Col>
      <Col xs={12} md={8}>
        <h3>2. Book a FREE Demo</h3>
        <p>Book and attend FREE Demo classes. You make a payment only after you like a course that is being offered.</p>
      </Col>
    </Row>
  </div>

  <div className="step">
    <Row>
      <Col xs={12} md={3}>
        <img src={step3} alt="Step 3" className="step-icon" />
      </Col>
      <Col xs={12} md={8}>
        <h3>3. Download UrbanPro Learner App</h3>
        <p>Get instant access to course material and class schedule.</p>
      </Col>
    </Row>
  </div>
</div>

      <button type="submit" className="btn btn-primary mt-3">Find Now</button>
    </div> <br />
    <Footer1/>
    </>
  );
};

export default Paidcourses;
