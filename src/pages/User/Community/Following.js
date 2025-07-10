import React from 'react';
import { Card, Button, Badge, ListGroup, ListGroupItem, Container, Row, Col } from 'react-bootstrap';

const ProfileCard = () => {
  return (
    <Container>
      <Card>
        <Card.Img variant="top" src="https://t4.ftcdn.net/jpg/03/83/80/97/360_F_383809707_Wb3a2lrXqCUDZVp9joaWqK5K9RcGkd96.jpg"  style={{width:"30%",height:"30%"}}/>
        <Card.Body>
          <Card.Title>Broadway Singing with Aubrey W.</Card.Title>
          <Card.Text>
            <div>
              <span>4.8</span> <span>⭐️⭐️⭐️⭐️⭐️ (35)</span>
            </div>
            <div>
              <Badge bg="info">Background check</Badge>
              <Badge bg="primary">Teaches online</Badge>
            </div>
          </Card.Text>
          <Button variant="outline-primary">Ask a question</Button>
        </Card.Body>
        <Card.Header>
          
        </Card.Header>
        <ListGroup className="list-group-flush">
          <ListGroupItem>Teaches Beginner, Intermediate</ListGroupItem>
          <ListGroupItem>Age: 6+</ListGroupItem>
          <ListGroupItem>Speaks English</ListGroupItem>
          <ListGroupItem>Teaching since 2013</ListGroupItem>
          <ListGroupItem>BA Theatre Performance and Musical Theatre</ListGroupItem>
        </ListGroup>
        <Card.Body>
          <Card.Text>
            <strong>Don't just sing, PERFORM your favorite broadway songs with the help of an experienced performer</strong>
            <p>Merge scene into song and discover the magic behind Musical Theater performance. With my background in Musical Theater I will teach you how to use your voice as the instrument to storytelling. Pairing dialogue and songs from all your favorite hit Broadway musicals, we will study character, story, relationships, and objectives, while learning to vocally express yourself in the world of Musical Theater.</p>
          </Card.Text>
        </Card.Body>
        <Card.Footer>
          <small className="text-muted">4 Repeated Students</small>
        </Card.Footer>
      </Card>
    </Container>
  );
};

export default ProfileCard;
