import React, { useState } from 'react';
import { Container, Row, Col, Form, Button } from 'react-bootstrap';
import "./Tutionclasses.css";
import LoginPage from './LoginPage';
import Footer1 from './footer1';
import Headernav from '../Mainpage/Headernav';


const TuitionCalculator = () => {
  const [category, setCategory] = useState('');
  const [locality, setLocality] = useState('');

  const handleCalculate = () => {
    // Handle the calculate logic here
    alert(`Category: ${category}, Locality: ${locality}`);
  };

  return (
    <>
    <Headernav/> <br /><br /><br />
    <div className='tution container-fluid position-relative'>
    <h1 className="mb-4 tutiontitle">Tuition Fee Calculator™ for Students & Tutors</h1>
    <div className='bg-white formtution'>
      <form>
      <Row className="justify-content-center">
        <Col md={8} lg={6} className="text-center">
          <Form className='tutionform'>
          <h6 className="mb-4">Want to know the tutoring fees for a category in your locality?</h6>
            <Form.Group controlId="formCategory">
              <Form.Control 
                type="text" 
                placeholder="Enter Category" 
                value={category}
                onChange={(e) => setCategory(e.target.value)} 
                required 
              />
            </Form.Group>
            <Form.Group controlId="formLocality" className="mt-3">
              <Form.Control 
                type="text" 
                placeholder="Enter Locality" 
                value={locality}
                onChange={(e) => setLocality(e.target.value)} 
                required 
              />
            </Form.Group>
            <Button variant="primary" className="mt-4" onClick={handleCalculate}>
              Calculate
            </Button>
          </Form>
        </Col>
      </Row>
      </form>
    </div>
    
    </div>
    <Footer1/>
    </>
  );
};

export default TuitionCalculator;

