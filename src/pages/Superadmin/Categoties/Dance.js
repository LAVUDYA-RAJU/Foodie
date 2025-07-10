import React, { useState, useEffect } from 'react';
import { Modal, Button, Form, Table } from 'react-bootstrap';
import axios from 'axios';
import './Class10.css';
 
const Class10 = () => {
  const [show, setShow] = useState(false);
  const [newClass10, setNewClass10] = useState({
    ReasonForDance: '',
    DanceExperience: '',
    PreferredDanceStyle: '',
    YearsOfExperience: '',
    InterestedInClasses: '',
    Availability: '',
    GeneralAvailability: ''
  });
  const [class10List, setClass10List] = useState([]);
  const [editIndex, setEditIndex] = useState(null);
  const [error, setError] = useState(null);
 
  useEffect(() => {
    fetchClass10Data();
  }, []);
 
  const fetchClass10Data = async () => {
    try {
      const response = await axios.get("http://localhost:3002/api/get/Dance_Style");
      setClass10List(response.data);
    } catch (error) {
      console.error("Error fetching Class10 data:", error);
      setError("Failed to fetch Class10 data");
    }
  };
 
  const handleClose = () => {
    setShow(false);
    setNewClass10({
      ReasonForDance: '',
      DanceExperience: '',
      PreferredDanceStyle: '',
      YearsOfExperience: '',
      InterestedInClasses: '',
      Availability: '',
      GeneralAvailability: ''
    });
    setEditIndex(null);
    setError(null);
  };
 
  const handleShow = () => setShow(true);
 
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setNewClass10({ ...newClass10, [name]: value });
  };
 
  const handleAddClass10 = async () => {
    try {
      if (!newClass10.ReasonForDance || !newClass10.DanceExperience) {
        setError("Reason for Dance and Dance Experience are required fields");
        return;
      }
 
      if (editIndex !== null) {
        await axios.put(`http://localhost:3002/api/Dance_Style/${class10List[editIndex].ID}`, newClass10);
        const updatedClass10List = [...class10List];
        updatedClass10List[editIndex] = { ...newClass10, ID: class10List[editIndex].ID };
        setClass10List(updatedClass10List);
      } else {
        const response = await axios.post("http://localhost:3002/api/Dance_Style", newClass10);
        setClass10List([...class10List, { ...newClass10, ID: response.data.id }]);
      }
      handleClose();
      fetchClass10Data();
    } catch (error) {
      console.error(error.response ? error.response.data : error.message);
      setError(editIndex !== null ? "Failed to update Dance data" : "Failed to add Dance data");
    }
  };
 
  const handleEditClass10 = (index) => {
    const {
      ID, ReasonForDance, DanceExperience, PreferredDanceStyle, YearsOfExperience, InterestedInClasses, Availability, GeneralAvailability
    } = class10List[index];
    setNewClass10({ ID, ReasonForDance, DanceExperience, PreferredDanceStyle, YearsOfExperience, InterestedInClasses, Availability, GeneralAvailability });
    setEditIndex(index);
    handleShow();
  };
 
  const handleDeleteClass10 = async (id) => {
    try {
      await axios.delete(`http://localhost:3002/api/Dance_Style/${id}`);
      setClass10List(class10List.filter((class10) => class10.ID !== id));
    } catch (error) {
      console.error('Error deleting Class10 data:', error);
      setError('Failed to delete Dance Style');
    }
  };
 
  return (
    <div className="container mt-5">
      <h1>Manage Dance Styles</h1>
      <Button className='GuitarAdd-New-Entry' variant="primary" onClick={handleShow} style={{ position: 'absolute', right: "20px" }}>
        Add Dance Style
      </Button>
 
      <Table striped bordered hover style={{ marginTop: "60px" }}>
        <thead>
          <tr>
            <th>ID</th>
            <th>Reason For Dance</th>
            <th>Dance Experience</th>
            <th>Preferred Dance Style</th>
            <th>Years Of Experience</th>
            <th>Interested In Classes</th>
            <th>Availability</th>
            <th>General Availability</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>  
          {class10List.map((class10, index) => (
            <tr key={index}>
              <td>{index + 1}</td>
              <td>{class10.ReasonForDance}</td>
              <td>{class10.DanceExperience}</td>
              <td>{class10.PreferredDanceStyle}</td>
              <td>{class10.YearsOfExperience}</td>
              <td>{class10.InterestedInClasses}</td>
              <td>{class10.Availability}</td>
              <td>{class10.GeneralAvailability}</td>
              <td>
                <Button variant="warning" onClick={() => handleEditClass10(index)}>
                  Edit
                </Button>{' '}
                <Button variant="danger" onClick={() => handleDeleteClass10(class10.ID)}>
                  Delete
                </Button>
              </td>
            </tr>
          ))}
        </tbody>
      </Table><br /><br />
 
      <Modal show={show} onHide={handleClose} style={{marginTop:'50px'}}>
        <Modal.Header closeButton>
          <Modal.Title>{editIndex !== null ? "Edit Dance Style" : "Add Dance Style"}</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Form>
            <Form.Group controlId="formReasonForDance">
              <Form.Label>Reason For Dance</Form.Label>
              <Form.Control
                as="select"
                name="ReasonForDance"
                value={newClass10.ReasonForDance}
                onChange={handleInputChange}
              >
                <option value="">Select a Reason</option>
                <option value="Learning">Learning</option>
                <option value="Entertainment">Entertainment</option>
                <option value="Inspiration">Inspiration</option>
                <option value="Relaxation">Relaxation</option>
                <option value="Social Interaction">Social Interaction</option>
                <option value="Skill Improvement">Skill Improvement</option>
                <option value="Hobby">Hobby</option>
                <option value="Professional Development">Professional Development</option>
                <option value="Stress Relief">Stress Relief</option>
                <option value="Personal Growth">Personal Growth</option>
                <option value="Fun">Fun</option>
              </Form.Control>
            </Form.Group>
 
            <Form.Group controlId="formDanceExperience">
  <Form.Label>Dance Experience</Form.Label>
  <Form.Control
    as="select"
    name="DanceExperience"
    value={newClass10.DanceExperience}
    onChange={handleInputChange}
  >
    <option value="">Select Experience Level</option>
    <option value="Beginner">Beginner</option>
    <option value="Intermediate">Intermediate</option>
    <option value="Advanced">Advanced</option>
    <option value="Professional">Professional</option>
    <option value="Ballet">Ballet</option>
    <option value="Hip Hop">Hip Hop</option>
    <option value="Jazz">Jazz</option>
    <option value="Contemporary">Contemporary</option>
    <option value="Salsa">Salsa</option>
    <option value="Ballroom">Ballroom</option>
  </Form.Control>
</Form.Group>
 
 
            <Form.Group controlId="formPreferredDanceStyle">
              <Form.Label>Preferred Dance Style</Form.Label>
              <Form.Control
                as="select"
                name="PreferredDanceStyle"
                value={newClass10.PreferredDanceStyle}
                onChange={handleInputChange}
              >
                <option value="">Select a Style</option>
                <option value="Hip Hop">Hip Hop</option>
                <option value="Jazz">Jazz</option>
                <option value="Bharatanatyam">Bharatanatyam</option>
                <option value="Contemporary">Contemporary</option>
                <option value="Kathak">Kathak</option>
                <option value="Odissi">Odissi</option>
                <option value="Salsa">Salsa</option>
                <option value="Ballroom">Ballroom</option>
                <option value="Tango">Tango</option>
                <option value="Breakdance">Breakdance</option>
                <option value="Ballet">Ballet</option>
                <option value="Tap Dance">Tap Dance</option>
                <option value="Folk Dance">Folk Dance</option>
                <option value="Bollywood">Bollywood</option>
                <option value="Western">Western</option>
                <option value="Fusion">Fusion</option>
                <option value="Acro">Acro</option>
                <option value="Jazz Funk">Jazz Funk</option>
                <option value="Ballroom">Ballroom</option>
                <option value="Indian Classical Dance">Indian Classical Dance</option>
                <option value="Urban Dance">Urban Dance</option>
                <option value="Other">Other</option>
              </Form.Control>
            </Form.Group>
 
            <Form.Group controlId="formYearsOfExperience">
  <Form.Label>Years Of Experience</Form.Label>
  <Form.Control
    as="select"
    name="YearsOfExperience"
    value={newClass10.YearsOfExperience}
    onChange={handleInputChange}
  >
    <option value="">Select Years of Experience</option>
    <option value="0">0 years</option>
    <option value="1">1 year</option>
    <option value="2">2 years</option>
    <option value="3">3 years</option>
    <option value="4">4 years</option>
    <option value="5">5 years</option>
    <option value="6">6 years</option>
    <option value="7">7 years</option>
    <option value="8">8 years</option>
    <option value="9">9 years</option>
  </Form.Control>
</Form.Group>
 
 
<Form.Group controlId="formInterestedInClasses">
  <Form.Label>Interested In Classes</Form.Label>
  <Form.Control
    as="select"
    name="InterestedInClasses"
    value={newClass10.InterestedInClasses}
    onChange={handleInputChange}
  >
    <option value="">Select an Option</option>
    <option value="Yes">Yes</option>
    <option value="No">No</option>
    <option value="Maybe">Maybe</option>
    <option value="Online">Online</option>
    <option value="In-Person">In-Person</option>
    <option value="Morning">Morning</option>
    <option value="Afternoon">Afternoon</option>
    <option value="Evening">Evening</option>
    <option value="Weekends">Weekends</option>
    <option value="Weekdays">Weekdays</option>
  </Form.Control>
</Form.Group>
 
<Form.Group controlId="formAvailability">
  <Form.Label>Availability</Form.Label>
  <Form.Control
    as="select"
    name="Availability"
    value={newClass10.Availability}
    onChange={handleInputChange}
  >
    <option value="">Select Availability</option>
    <option value="Full-Time">Full-Time</option>
    <option value="Part-Time">Part-Time</option>
    <option value="Weekdays">Weekdays</option>
    <option value="Weekends">Weekends</option>
    <option value="Mornings">Mornings</option>
    <option value="Afternoons">Afternoons</option>
    <option value="Evenings">Evenings</option>
    <option value="Nights">Nights</option>
    <option value="Flexible">Flexible</option>
    <option value="Not Available">Not Available</option>
  </Form.Control>
</Form.Group>
 
 
<Form.Group controlId="formGeneralAvailability">
  <Form.Label>General Availability</Form.Label>
  <Form.Control
    as="select"
    name="GeneralAvailability"
    value={newClass10.GeneralAvailability}
    onChange={handleInputChange}
  >
    <option value="">Select General Availability</option>
    <option value="Immediate">Immediate</option>
    <option value="Within 1 Week">Within 1 Week</option>
    <option value="Within 2 Weeks">Within 2 Weeks</option>
    <option value="Within 1 Month">Within 1 Month</option>
    <option value="Weekdays Only">Weekdays Only</option>
    <option value="Weekends Only">Weekends Only</option>
    <option value="Mornings Only">Mornings Only</option>
    <option value="Afternoons Only">Afternoons Only</option>
    <option value="Evenings Only">Evenings Only</option>
    <option value="Flexible">Flexible</option>
  </Form.Control>
</Form.Group>
 
            {error && <div className="text-danger mt-3">{error}</div>}
          </Form>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={handleClose}>
            Close
          </Button>
          <Button variant="primary" onClick={handleAddClass10}>
            {editIndex !== null ? "Update Dance Style" : "Add Dance Style"}
          </Button>
        </Modal.Footer>
      </Modal>
    </div>
  );
};
 
export default Class10;
 
 