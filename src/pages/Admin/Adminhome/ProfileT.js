import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Card, Button, Container, Row, Col, Image, Alert, Spinner, Form } from 'react-bootstrap';
 
function AdminProfile() {
  const [userData, setUserData] = useState(null);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(true);
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({
    username: '',
    email: '',
    firstname: '',
    lastname: '',
    address: '',
    city: '',
    country: '',
    postalcode: '',
    aboutme: '',
    profileImage: ''
  });
 
  useEffect(() => {
    const fetchUserData = async () => {
      try {
        const username = localStorage.getItem('username');
        if (username) {
          const response = await axios.get(`http://localhost:3002/profile/${username}`);
          setUserData(response.data);
          setFormData({
            username: response.data.username,
            email: response.data.email,
            firstname: response.data.firstname,
            lastname: response.data.lastname,
            address: response.data.address,
            city: response.data.city,
            country: response.data.country,
            postalcode: response.data.postalcode,
            aboutme: response.data.aboutme,
            profileImage: response.data.profileImage
          });
        } else {
          setError('Username not found in local storage.');
        }
      } catch (err) {
        console.error('Error fetching data!', err);
        setError('Error fetching user data.');
      } finally {
        setLoading(false);
      }
    };
 
    fetchUserData();
  }, []);
 
  const handleEdit = async () => {
    try {
      const updateData = new FormData(); // FormData to handle both text and file
      updateData.append('username', formData.username);
      updateData.append('email', formData.email);
      updateData.append('firstname', formData.firstname);
      updateData.append('lastname', formData.lastname);
      updateData.append('address', formData.address);
      updateData.append('city', formData.city);
      updateData.append('country', formData.country);
      updateData.append('postalcode', formData.postalcode);
      updateData.append('aboutme', formData.aboutme);
      if (formData.profileImage instanceof File) {
        updateData.append('image', formData.profileImage); // Image file for upload
      } else {
        updateData.append('profileImage', formData.profileImage); // Existing image URL
      }
 
      await axios.put(`http://localhost:3002/profile/${formData.username}`, updateData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });
 
      setIsEditing(false);
      setUserData({
        ...userData,
        profileImage: formData.profileImage instanceof File ? URL.createObjectURL(formData.profileImage) : userData.profileImage
      });
    } catch (err) {
      console.error('Error updating profile:', err);
    }
  };
 
  const handleDelete = async () => {
    try {
      await axios.delete(`http://localhost:3002/profile/${userData.username}`);
      localStorage.removeItem('username');
      setUserData(null);
    } catch (err) {
      console.error('Error deleting profile!', err);
      setError('Error deleting user profile.');
    }
  };
 
  const handleInputChange = (e) => {
    const { name, value, files } = e.target;
    setFormData({
      ...formData,
      [name]: files ? files[0] : value,
    });
  };
 
  if (loading) {
    return (
      <Container className="d-flex justify-content-center">
        <Spinner animation="border" />
      </Container>
    );
  }
 
  if (error) {
    return <Alert variant="danger">{error}</Alert>;
  }
 
  if (!userData) {
    return <Alert variant="info">No user data available.</Alert>;
  }
 
  return (
    <Container>
      <Row className="my-6 justify-content-center">
        <Col md={6}>
          <Card>
            {userData.profileImage && (
              <Card.Img
                variant="top"
                src={`http://localhost:3002${userData.profileImage}`}
                alt="Profile"
                style={{
                width: '150px',
                height: '150px',
                objectFit: 'cover',
                borderRadius: '50%',
                display: 'block',
                margin: 'auto',
                marginTop:'10px'}}
              />
            )}
            <Card.Body>
              {isEditing ? (
                <Form>
                  <Form.Group controlId="formProfileImage">
                    <Form.Label>Profile Image</Form.Label>
                    <Form.Control
                      type="file"
                      name="profileImage"
                      onChange={handleInputChange}
                    />
                  </Form.Group>
                  <Form.Group controlId="formUsername">
                    <Form.Label>Username</Form.Label>
                    <Form.Control
                      type="text"
                      name="username"
                      value={formData.username}
                      onChange={handleInputChange}
                      disabled
                    />
                  </Form.Group>
                  <Form.Group controlId="formEmail">
                    <Form.Label>Email</Form.Label>
                    <Form.Control
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                    />
                  </Form.Group>
                  <Row>
                    <Col>
                      <Form.Group controlId="formFirstname">
                        <Form.Label>First Name</Form.Label>
                        <Form.Control
                          type="text"
                          name="firstname"
                          value={formData.firstname}
                          onChange={handleInputChange}
                        />
                      </Form.Group>
                    </Col>
                    <Col>
                      <Form.Group controlId="formLastname">
                        <Form.Label>Last Name</Form.Label>
                        <Form.Control
                          type="text"
                          name="lastname"
                          value={formData.lastname}
                          onChange={handleInputChange}
                        />
                      </Form.Group>
                    </Col>
                  </Row>
                  <Form.Group controlId="formAddress">
                    <Form.Label>Address</Form.Label>
                    <Form.Control
                      type="text"
                      name="address"
                      value={formData.address}
                      onChange={handleInputChange}
                    />
                  </Form.Group>
                  <Form.Group controlId="formCity">
                    <Form.Label>City</Form.Label>
                    <Form.Control
                      type="text"
                      name="city"
                      value={formData.city}
                      onChange={handleInputChange}
                    />
                  </Form.Group>
                  <Form.Group controlId="formCountry">
                    <Form.Label>Country</Form.Label>
                    <Form.Control
                      type="text"
                      name="country"
                      value={formData.country}
                      onChange={handleInputChange}
                    />
                  </Form.Group>
                  <Form.Group controlId="formPostalCode">
                    <Form.Label>Postal Code</Form.Label>
                    <Form.Control
                      type="text"
                      name="postalcode"
                      value={formData.postalcode}
                      onChange={handleInputChange}
                    />
                  </Form.Group>
                  <Form.Group controlId="formAboutMe">
                    <Form.Label>About Me</Form.Label>
                    <Form.Control
                      as="textarea"
                      rows={3}
                      name="aboutme"
                      value={formData.aboutme}
                      onChange={handleInputChange}
                    />
                  </Form.Group>
                  <Button variant="primary" onClick={handleEdit}>
                    Save
                  </Button>{' '}
                  <Button variant="secondary" onClick={() => setIsEditing(false)}>
                    Cancel
                  </Button>
                </Form>
              ) : (
                <>
                  <Card.Title style={{textAlign:'center'}}>{userData.firstname} {userData.lastname}</Card.Title>
                  <Card.Text className="mb-2 text-muted"><strong>Username:</strong>{userData.username}</Card.Text>
                  <Card.Text><strong>Email:</strong> {userData.email}</Card.Text>
                  <Card.Text><strong>Address:</strong> {userData.address}</Card.Text>
                  <Card.Text><strong>City:</strong> {userData.city}</Card.Text>
                  <Card.Text><strong>Country:</strong> {userData.country}</Card.Text>
                  <Card.Text><strong>Postal Code:</strong> {userData.postalcode}</Card.Text>
                  <Card.Text><strong>About Me:</strong> {userData.aboutme}</Card.Text>
                  <Button variant="warning" onClick={() => setIsEditing(true)}>
                    Edit
                  </Button>{' '}
                  <Button variant="danger" onClick={handleDelete}>
                    Delete
                  </Button>
                </>
              )}
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
  );
}
 
export default AdminProfile;
 
 
 