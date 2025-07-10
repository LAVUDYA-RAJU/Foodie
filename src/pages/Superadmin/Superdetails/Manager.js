
import React, { useState } from 'react';
import { Form, Button, Row, Col, Alert, Container, Image } from 'react-bootstrap';
import 'bootstrap/dist/css/bootstrap.min.css';
import './Manager.css'; 
 
const fields = [
  { id: 'firstName', label: 'First Name', type: 'text' },
  { id: 'lastName', label: 'Last Name', type: 'text' },
  { id: 'username', label: 'Username', type: 'text' },
  { id: 'email', label: 'Email Address', type: 'email' },
  { id: 'phoneNumber', label: 'Phone Number', type: 'text' },
  { id: 'password', label: 'Password', type: 'password' },
];
 
const Manager = () => {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    username: '',
    email: '',
    phoneNumber: '',
    password: '',
    profileImage: null,
  });
  const [showAlert, setShowAlert] = useState(false);
  const [previewImage, setPreviewImage] = useState(null);
 
  const handleChange = (e) => {
    const { name, value, files } = e.target;
    if (name === 'profileImage') {
      setFormData({ ...formData, [name]: files[0] });
      setPreviewImage(URL.createObjectURL(files[0]));
    } else {
      setFormData({ ...formData, [name]: value });
    }
  };
 
  const handleSubmit = (e) => {
    e.preventDefault();
 
    const submitData = new FormData();
    submitData.append('firstName', formData.firstName);
    submitData.append('lastName', formData.lastName);
    submitData.append('username', formData.username);
    submitData.append('email', formData.email);
    submitData.append('phoneNumber', formData.phoneNumber);
    submitData.append('password', formData.password);
    if (formData.profileImage) {
      submitData.append('profileImage', formData.profileImage);
    }
 
    fetch('http://localhost:3002/api/managerp', {
      method: 'POST',
      body: submitData,
    })
      .then(response => response.json())
      .then(data => {
        console.log('Success:', data);
        setShowAlert(true);
      })
      .catch((error) => {
        console.error('Error:', error);
        setShowAlert(false);
      });
  };
 
  return (
    <Container className="mt-5 bg-light p-4 rounded">
      <Form onSubmit={handleSubmit}>
        <h4>Profile Picture </h4>
        <div className="mb-3 text-center">
          {previewImage ? (
            <Image src={previewImage} roundedCircle style={{ width: '210px', height: '200px',marginRight:'80%' }} />
          ) : (
            <Image src="placeholder-image-url" roundedCircle style={{ width: '150px', height: '150px' }} />
          )}
          <div className="mt-2">
            <Form.Control
              type="file"
              name="profileImage"
              onChange={handleChange}
              className="d-inline-block"
            />
          </div>
        </div>
 
        <h4>Personal Information</h4>
        <Row>
          {fields.map((field, index) => (
            <Col md={6} key={index}>
              <Form.Group controlId={field.id} className="mb-3">
                <Form.Label>{field.label}</Form.Label>
                <Form.Control
                  type={field.type}
                  name={field.id}
                  value={formData[field.id]}
                  onChange={handleChange}
                  required
                />
              </Form.Group>
            </Col>
          ))}
        </Row>
 
        <Button variant="primary" type="submit">
          Submit
        </Button>
      </Form>
 
      {showAlert && <Alert variant="success" className="mt-3">Details submitted successfully!</Alert>}
    </Container>
  );
};
 
export default Manager;
 
 