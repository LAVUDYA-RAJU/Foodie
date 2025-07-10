import React, { useState, useEffect } from 'react';
import { Form, Button, Row, Col, Card } from 'react-bootstrap';
import { FaStar } from 'react-icons/fa';
import axios from 'axios';
import Footer1 from "./footer1";
import Headernav from '../Mainpage/Headernav';
import './Writereview.css';

const WriteReview = () => {
  const [formData, setFormData] = useState({
    tutorType: '',
    city: '',
    tutorName: '',
    rating: '',
    about: ''
  });
  const [hoveredRating, setHoveredRating] = useState(0);
  const [reviews, setReviews] = useState([]);

  useEffect(() => {
    axios.get('http://localhost:3002/api/writeareview')
      .then(response => {
        setReviews(response.data);
      })
      .catch(error => {
        console.error('There was an error fetching the reviews!', error);
      });
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    axios.post('http://localhost:3002/api/writeareview', formData)
        .then(response => {
            // Assuming response.data contains the complete review object
            setReviews([...reviews, response.data]);
            alert('Review submitted successfully!');
            setFormData({
                tutorType: '',
                city: '',
                tutorName: '',
                rating: '',
                about: ''
            });
        })
        .catch(error => {
            console.error('There was an error submitting the review!', error);
            alert('There was an error submitting the review. Please try again.');
        });
};


  const starSize = 24;
  const starColor = '#ffc107';
  const emptyStarColor = '#e4e5e9';

  return (
    <>
      <Headernav />
      <div className='writereview'>
        <div className='formreview'>
          <Row className="justify-content-center inform">
            <Col md={8} lg={6}>
              <Form className='writeform' onSubmit={handleSubmit}>
                <Form.Group controlId="formTutorType" className="mb-3">
                  <Form.Label>Find a Tutor or Institute you want to review</Form.Label>
                  <Form.Control as="select" name="tutorType" value={formData.tutorType} onChange={handleChange}>
                    <option value="">Select</option>
                    <option value="Tutor">Tutor</option>
                    <option value="Institute">Institute</option>
                  </Form.Control>
                </Form.Group>
                <Form.Group controlId="formCity" className="mb-3">
                  <Form.Control
                    type="text"
                    placeholder="Enter City (Optional)"
                    name="city"
                    value={formData.city}
                    onChange={handleChange}
                  />
                </Form.Group>
                <Form.Group controlId="formTutorName" className="mb-3">
                  <Form.Control
                    type="text"
                    placeholder="Name of the Tutor"
                    name="tutorName"
                    value={formData.tutorName}
                    onChange={handleChange}
                  />
                </Form.Group>
                <Form.Group controlId="formAbout" className="mb-3">
                  <Form.Label>Subject</Form.Label>
                  <Form.Control
                    as="textarea"
                    rows={3}
                    placeholder="Enter the subject"
                    name="about"
                    value={formData.about}
                    onChange={handleChange}
                  />
                </Form.Group>
                <Form.Group controlId="formRating" className="mb-3">
                  <Form.Label>Rate the Tutor/Institute</Form.Label>
                  <div
                    className="rating-options d-flex"
                    style={{ cursor: 'pointer', display: 'flex' }}
                  >
                    {[1, 2, 3, 4, 5].map((value) => (
                      <FaStar
                        key={value}
                        size={starSize}
                        color={formData.rating >= value || hoveredRating >= value ? starColor : emptyStarColor}
                        onMouseEnter={() => setHoveredRating(value)}
                        onMouseLeave={() => setHoveredRating(0)}
                        onClick={() => setFormData({ ...formData, rating: value })}
                        style={{ margin: '0 2px' }}
                      />
                    ))}
                  </div>
                </Form.Group>
                <Button variant="primary" type="submit" className="w-100 custom-submit-btn">
                  Submit
                </Button>
              </Form>
            </Col>
          </Row>
        </div>
      </div>

      <div className="review-section" style={{overflowX:'hidden', marginLeft:'20px'}}>
        {reviews.length > 0 && <h2 className="review-title">Recent Reviews</h2>}
        <div className="review-details">
          <Row>
            {reviews.map((review, index) => (
              <Col key={index} md={4} className="mb-3">
                <Card className="review-card">
                  <Card.Body>
                    <div className="d-flex align-items-center mb-3">
                      <div className="initials-avatar">
                        {review.NameOfTutor ? review.NameOfTutor.charAt(0).toUpperCase() : 'N/A'}
                      </div>
                      <div className="ms-3">
                        <Card.Title>{review.NameOfTutor}</Card.Title>
                        <Card.Subtitle className="mb-2 text-muted">
                          {review.City || 'N/A'}
                        </Card.Subtitle>
                      </div>
                    </div>
                    <Card.Text>
                      <div className="d-flex align-items-center mb-2">
                        <span className="ms-2">
                          {[...Array(5)].map((_, i) => (
                            <FaStar
                              key={i}
                              size={starSize}
                              color={i < review.Rating ? starColor : emptyStarColor}
                            />
                          ))}
                        </span>
                      </div>
                      <div>{review.Subject || 'N/A'}</div>
                    </Card.Text>
                  </Card.Body>
                </Card>
              </Col>
            ))}
          </Row>
        </div>
      </div>

      <Footer1 />
    </>
  );
};

export default WriteReview;
