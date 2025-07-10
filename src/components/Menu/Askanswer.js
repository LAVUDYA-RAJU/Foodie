import React, { useState, useEffect } from 'react';
import { Container, Form, Button, Row, Col, Card } from 'react-bootstrap';
import { FaThumbsUp, FaThumbsDown, FaReply } from 'react-icons/fa';
import axios from 'axios';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faTrash } from '@fortawesome/free-solid-svg-icons';
import Footer1 from "./footer1";
import Headernav from '../Mainpage/Headernav';
import "./Askanswer.css";

const AskQuestion = () => {
  const [question, setQuestion] = useState('');
  const [subjectName, setSubjectName] = useState('');
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [currentQuestionId, setCurrentQuestionId] = useState(null);
  const [questionsList, setQuestionsList] = useState([]);
  const [repliesMap, setRepliesMap] = useState({});
  const [showReplyForm, setShowReplyForm] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  // Fetch questions
  const fetchQuestions = async () => {
    try {
      const response = await axios.get('http://localhost:3002/api/Review');
      if (response.status === 200) {
        setQuestionsList(response.data);
      }
    } catch (error) {
      console.error('Error fetching questions:', error);
      setError('Error fetching questions.');
    }
  };

  // Fetch replies for a specific question
  const fetchReplies = async (questionId) => {
    try {
      const response = await axios.get(`http://localhost:3002/api/Review/${questionId}`);
      setRepliesMap(prev => ({ ...prev, [questionId]: response.data }));
    } catch (error) {
      console.error('Error fetching replies:', error);
    }
  };

  // Submit a new question
  const handleQuestionSubmit = async (e) => {
    e.preventDefault();
    const newQuestion = { question, subjectName, name };
    try {
      const response = await axios.post('http://localhost:3002/api/Review', newQuestion);
      console.log('Question submitted:', response.data);
      setSuccess('Question submitted successfully.');
      fetchQuestions(); // Refresh questions after submission
      setQuestion('');
      setSubjectName('');
    } catch (error) {
      console.error('Error submitting question:', error);
      setError('Error submitting question.');
    }
  };

  // Submit a reply
  const handleReplySubmit = async (e) => {
    e.preventDefault();
    const replyData = { questionId: currentQuestionId, Likes: 0, Dislikes: 0, Answer_reply: description };
    try {
      const response = await axios.post(`http://localhost:3002/api/Review_reply`, replyData);
      console.log('Reply submitted:', response.data);
      setDescription('');
      setShowReplyForm(false);
      fetchReplies(currentQuestionId); // Refresh replies
    } catch (error) {
      console.error('Error submitting reply:', error);
    }
  };

  // Handle reply button click
  const handleReplyClick = (id) => {
    setCurrentQuestionId(id);
    fetchReplies(id);
    setShowReplyForm(true);
  };

  // Handle like
  const handleLike = async (replyId) => {
    try {
      const response = await axios.post(`http://localhost:3002/api/updateLikesDislikes`, { replyId, action: 'like' });
      console.log('Like updated:', response.data);
      fetchQuestions(); // Refresh questions
    } catch (error) {
      console.error('Error liking reply:', error);
    }
  };

  // Handle dislike
  const handleDislike = async (replyId) => {
    try {
      const response = await axios.post(`http://localhost:3002/api/updateLikesDislikes`, { replyId, action: 'dislike' });
      console.log('Dislike updated:', response.data);
      fetchQuestions(); // Refresh questions
    } catch (error) {
      console.error('Error disliking reply:', error);
    }
  };

  useEffect(() => {
    fetchQuestions();
  }, []);

  const handleDelete = async (id) => {
    try {
      const response = await axios.delete(`http://localhost:3002/api/Review/${id}`);
      console.log(`Deleted question with id: ${id}`);
      setQuestionsList(questionsList.filter(question => question.id !== id));
    } catch (error) {
      console.error('Error deleting question:', error);
    }
  };

  return (
    <>
      <Headernav />
      <div className='ask-question-hero'>
        <h1 className='ask-question-title'>Ask a Pro</h1>
        <Row className="justify-content-center ask-question-form-row">
          <Col md={8} lg={6}>
            <Form className='ask-question-form' onSubmit={handleQuestionSubmit}>
              {error && <div className="alert alert-danger">{error}</div>}
              {success && <div className="alert alert-success">{success}</div>}
              <Form.Group controlId="formName" className="mb-3">
                <Form.Control
                  type="text"
                  placeholder="Enter Your Name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                />
              </Form.Group>
              <Form.Group controlId="formQuestion" className="mb-3">
                <Form.Control
                  as="textarea"
                  rows={5}
                  placeholder="Type Your Question Here..."
                  value={question}
                  onChange={(e) => setQuestion(e.target.value)}
                />
              </Form.Group>
              <Form.Group controlId="formSubject" className="mb-3">
                <Form.Control
                  type="text"
                  placeholder="Enter the Subject"
                  value={subjectName}
                  onChange={(e) => setSubjectName(e.target.value)}
                />
              </Form.Group>
              <Button variant="primary" type="submit" className="w-40">ASK</Button>
            </Form>
          </Col>
        </Row>
      </div>

      <div className="mt-3" style={{ width: "80%", marginLeft: "10%" }}>
        {questionsList.length > 0 ? (
          questionsList.map((item) => (
            <Card className="mb-3" key={item.ID}>
              <Card.Body>
                <div className="initials-avatar">
                  {item.Name ? item.Name.charAt(0).toUpperCase() : 'N/A'}
                </div>
                <Card.Title>{item.Question}</Card.Title>
                <Card.Text>Subject: {item.Subjectname}</Card.Text>
                {repliesMap[item.ID] && repliesMap[item.ID].map((reply, index) => (
                  <p key={index}>
                    <Card.Text>Answer: {reply.Answer_reply}</Card.Text>
                    <div className="d-flex align-items-center">
                      <Button variant="outline-success" className="me-2" onClick={() => handleLike(reply.id)}>
                        <FaThumbsUp /> {reply.Likes} {/* Display likes count */}
                      </Button>
                      <Button variant="outline-danger" onClick={() => handleDislike(reply.id)}>
                        <FaThumbsDown /> {reply.Dislikes} {/* Display dislikes count */}
                      </Button>
                    </div>
                  </p>
                ))}
                <Button variant="link" onClick={() => handleReplyClick(item.ID)}>
                  <FontAwesomeIcon icon={FaReply} /> Reply
                </Button>
                {showReplyForm && currentQuestionId === item.ID && (
                  <Form onSubmit={handleReplySubmit}>
                    <Form.Group controlId="formReply" className="mb-3">
                      <Form.Control
                        as="textarea"
                        rows={3}
                        placeholder="Type your reply here..."
                        value={description}
                        onChange={(e) => setDescription(e.target.value)}
                      />
                    </Form.Group>
                    <Button type="submit" variant="primary">Submit Reply</Button>
                  </Form>
                )}
                <Button variant="danger" onClick={() => handleDelete(item.ID)}>Delete</Button>
              </Card.Body>
            </Card>
          ))
        ) : (
          <p>No questions available.</p>
        )}
      </div>

      <Footer1 />
    </>
  );
};

export default AskQuestion;
