import React, { useEffect, useState } from 'react';
import { Card, Col, Row } from 'react-bootstrap';
import axios from 'axios';

const ReviewCards = () => {
  const [reviews, setReviews] = useState([]);

  useEffect(() => {
    const fetchReviews = async () => {
      try {
        const response = await axios.get('http://localhost:3002/api/writeareview');
        setReviews(response.data);
      } catch (error) {
        console.error('There was an error fetching the reviews:', error);
      }
    };
    fetchReviews();
  }, []);

  return (
    <div className='container mt-4'>
      <Row>
        {reviews.map((review) => (
          <Col key={review.ID} md={4} lg={3} className='mb-4'>
            <Card>
              <Card.Body>
                <Card.Title>{review.NameOfTutor}</Card.Title>
                <Card.Text>{review.City}</Card.Text>
                <Card.Text>{review.Subject}</Card.Text>
                <Card.Text>Rating: {review.Rating}</Card.Text>
              </Card.Body>
            </Card>
          </Col>
        ))}
      </Row>
    </div>
  );
};

export default ReviewCards;
