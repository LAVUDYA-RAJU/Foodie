import React, { useState, useEffect } from 'react';
import { Card, Col, Row, Container, Button } from 'react-bootstrap';
import axios from 'axios';
import 'bootstrap/dist/css/bootstrap.min.css';
import './Studentform.css';

const Studentform = () => {
  const [students, setStudents] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    const fetchStudents = async () => {
      try {
        const response = await axios.get('http://localhost:3002/api/get/Users');
        setStudents(response.data);
      } catch (error) {
        console.error('Error fetching students:', error);
      }
    };

    fetchStudents();
  }, []);

  const handleDelete = async (id) => {
    try {
      const response = await axios.delete(`http://localhost:3002/api/delete/Users/${id}`);
      if (response.data.message === 'Student deleted successfully') {
        setStudents(students.filter(student => student.id !== id));
      }
    } catch (error) {
      console.error('Error deleting student:', error);
    }
  };

  const filteredStudents = students.filter(student =>
    student.Full_Name && student.Full_Name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <Container className="my-4">
      <Row className="mine">
        {filteredStudents.map((person, index) => (
          <Col md={4} mb={4} key={person.id}> {/* Changed from md={6} to md={4} for 3 cards per row */}
            <Card className="maincardS">
              <Card.Img variant="top" src={`http://localhost:3002/${person.Profile_Image}`} alt={person.Full_Name} className="profileimg5" />
              <Card.Body>
                <Card.Title>{person.Full_Name}</Card.Title>
                <Card.Text><strong>Email:</strong> {person.Email}</Card.Text>
                <Card.Text><strong>City:</strong> {person.City}</Card.Text>
                <Card.Text><strong>Degree:</strong> {person.Degree}</Card.Text>
                <Card.Text><strong>Phone Number:</strong> {person.Phone_Number}</Card.Text>
                <Card.Text><strong>Address:</strong> {person.Address}</Card.Text>
                <Button className="delete-btn" onClick={() => handleDelete(person.id)}>Delete</Button>
              </Card.Body>
            </Card>
          </Col>
        ))}
      </Row>
    </Container>
  );
};

export default Studentform;
