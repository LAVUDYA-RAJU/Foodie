
import React, { useState, useEffect } from 'react';
import { Card, Container, Row, Col, Spinner, Button } from 'react-bootstrap';
import axios from 'axios';
import 'bootstrap/dist/css/bootstrap.min.css';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faFilePdf } from '@fortawesome/free-solid-svg-icons';

import '../../Admin/Courses/Courses.css';
 
const DataCard = () => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
 
  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await axios.get('http://localhost:3002/api/CourseTable1');
        setData(response.data);
      } catch (err) {
        console.error('Error fetching data:', err.response ? err.response.data : err.message);
        setError('Error loading data. Please try again later.');
      } finally {
        setLoading(false);
      }
    };
 
    fetchData();
  }, []);
 
  const handleDelete = async (id) => {
    console.log('Attempting to delete course with ID:', id); // Log the ID before sending the request
    try {
      await axios.delete(`http://localhost:3002/api/CourseTable1/${id}`);
      setData(data.filter(item => item.ID !== id)); // Remove the deleted item from state
    } catch (err) {
      console.error('Error deleting data:', err.response ? err.response.data : err.message);
      setError('Error deleting data. Please try again later.');
    }
  };
 
  if (loading) return <Spinner animation="border" />;
  if (error) return <div>{error}</div>;
 
  return (
    <Container style={{ width: '110%' }}>
      <Row>
        {data.map((item) => (
          <Col md={4} key={item.id} className="mb-4">
            <Card>
              <Card.Body>
                <Card.Title><strong>CourseName:</strong> {item.CourseName}</Card.Title>
                {item.Vedio ? (
                  <div className="video-container">
                    <video width="300" height="250" controls>
                      <source src={`http://localhost:3002${item.Vedio}`} type="video/mp4" />
                      Your browser does not support the video tag.
                    </video>
                  </div>
                ) : (
                  <p>Video not available</p>
                )}
                <Card.Text><strong>Description:</strong>  {item.Description}</Card.Text>
                {item.Pdf_file ? (
                  
                  <Card.Text><strong>View PDF:</strong>
                    <a href={`http://localhost:3002${item.Pdf_file}`} target="_self" rel="noopener noreferrer">
                    {/* <Button variant="primary">View PDF</Button> */}
                    <FontAwesomeIcon icon={faFilePdf}  size="2x" style={{ color: '#d9534f',marginLeft:'20px' }} /> 
                    </a>
                  </Card.Text>
                ) : (
                  <p>PDF not available</p>
                )}
                <Card.Text><strong>Price:</strong>  ₹{item.Price}</Card.Text>
                {/* {console.log('Course ID:', item.id)} Log the ID to ensure it's correct */}
                <Button variant="danger" onClick={() => handleDelete(item.ID)}>Delete</Button>
              </Card.Body>
            </Card>
          </Col>
        ))}
      </Row>
    </Container>
  );
};
 
export default DataCard;
 