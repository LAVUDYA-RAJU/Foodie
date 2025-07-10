import React, { useState, useEffect } from 'react';
import { Modal, Button, Form, Table } from 'react-bootstrap';
import axios from 'axios';
import './Class10.css';

const ApplyGuitar = () => {
  const [show, setShow] = useState(false);
  const [newClass10, setNewClass10] = useState({
    ID: '',
    Styles_Dance: '',
    Reason_Apply: '',
    Age_Person: '',
    Budget_Playing: '',
    Start_Applying: '',
    Available_Now: ''
  });
  const [Class10List, setClass10List] = useState([]);
  const [editIndex, setEditIndex] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchClass10Data();
  }, []);

  const fetchClass10Data = async () => {
    try {
      const response = await axios.get("http://localhost:3002/api/get/Applying_Guitar");
      setClass10List(response.data);
    } catch (error) {
      console.error("Error fetching Class10 data:", error);
      setError("Failed to fetch Class10 data");
    }
  };

  const handleClose = () => {
    setShow(false);
    setNewClass10({
      ID: '',
      Styles_Dance: '',
      Reason_Apply: '',
      Age_Person: '',
      Budget_Playing: '',
      Start_Applying: '',
      Available_Now: ''
    });
    setEditIndex(null);
    setError(null);
  };

  const handleShow = () => {
    setShow(true);
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setNewClass10({ ...newClass10, [name]: value });
  };

  const handleAddClass10 = async () => {
    try {
      if (!newClass10.Styles_Dance || !newClass10.Reason_Apply) {
        setError("Styles_Dance and Reason_Apply are required fields");
        return;
      }

      if (editIndex !== null) {
        await axios.put(`http://localhost:3002/api/Applying_Guitar/${Class10List[editIndex].ID}`, newClass10);
        const updatedClass10List = [...Class10List];
        updatedClass10List[editIndex] = newClass10;
        setClass10List(updatedClass10List);
      } else {
        await axios.post("http://localhost:3002/api/Applying_Guitar", newClass10);
        fetchClass10Data();
      }
      handleClose();
    } catch (error) {
      console.error(error.response ? error.response.data : error.message);
      setError(editIndex !== null ? "Failed to update Class10 data" : "Failed to add Class10 data");
    }
  };

  const handleEditClass10 = (index) => {
    const { ID, Styles_Dance, Reason_Apply, Age_Person, Budget_Playing, Start_Applying, Available_Now } = Class10List[index];
    setNewClass10({ ID, Styles_Dance, Reason_Apply, Age_Person, Budget_Playing, Start_Applying, Available_Now });
    setEditIndex(index);
    handleShow();
  };

  const handleDeleteClass10 = async (index) => {
    const Class10Id = Class10List[index].ID;
    try {
      await axios.delete(`http://localhost:3002/api/Applying_Guitar/${Class10Id}`);
      const updatedClass10List = [...Class10List];
      updatedClass10List.splice(index, 1);
      setClass10List(updatedClass10List);
    } catch (error) {
      console.error("Error deleting Class10 data:", error);
      setError("Failed to delete Class10 record");
    }
  };

  return (
    <div className="Class10">
      <h1>Guitar Management</h1>
      <Button className='GuitarAdd-New-Entry' variant="primary" onClick={handleShow} style={{ position: 'absolute', right: "20px" }}>
        Add New Entry
      </Button>
      <Table striped bordered hover style={{ marginTop: "60px" }}>
        <thead>
          <tr>
            <th>ID</th>
            <th>Styles Guitar</th>
            <th>Reason Apply</th>
            <th>Age Person</th>
            <th>Budget Playing</th>
            <th>Start Applying</th>
            <th>Available Now</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {Class10List.map((Class10, index) => (
            <tr key={index}>
              <td>{index + 1}</td>
              <td>{Class10.Styles_Dance}</td>
              <td>{Class10.Reason_Apply}</td>
              <td>{Class10.Age_Person}</td>
              <td>{Class10.Budget_Playing}</td>
              <td>{Class10.Start_Applying}</td>
              <td>{Class10.Available_Now}</td>
              <td>
                <Button variant="warning" onClick={() => handleEditClass10(index)}>Edit</Button>{' '}
                <Button variant="danger" onClick={() => handleDeleteClass10(index)}>Delete</Button>
              </td>
            </tr>
          ))}
        </tbody>
      </Table>

      <Modal show={show} onHide={handleClose}>
        <Modal.Header closeButton>
          <Modal.Title>{editIndex !== null ? 'Edit Applying_Guitar Record' : 'Add Applying_Guitar Record'}</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Form>
            <Form.Group controlId="formStyles_Dance">
              <Form.Label>Styles Dance</Form.Label>
              <Form.Control 
                as="select" 
                name="Styles_Dance" 
                value={newClass10.Styles_Dance} 
                onChange={handleInputChange}
              >
                <option value="">Select a guitar style</option>
                <option value="Classical">Classical</option>
                <option value="Flamenco">Flamenco</option>
                <option value="Jazz">Jazz</option>
                <option value="Blues">Blues</option>
                <option value="Rock">Rock</option>
                <option value="Metal">Metal</option>
                <option value="Country">Country</option>
                <option value="Folk">Folk</option>
                <option value="Acoustic">Acoustic</option>
                <option value="Electric">Electric</option>
                <option value="Slide">Slide</option>
                <option value="Fingerstyle">Fingerstyle</option>
                <option value="Jazz Fusion">Jazz Fusion</option>
                <option value="Progressive Rock">Progressive Rock</option>
                <option value="Country Rock">Country Rock</option>
                <option value="Pop Rock">Pop Rock</option>
                <option value="Surf Rock">Surf Rock</option>
                <option value="R&B">R&B</option>
                <option value="Metalcore">Metalcore</option>
                <option value="Industrial Rock">Industrial Rock</option>
                <option value="Hard Rock">Hard Rock</option>
                <option value="Guitar Solos">Guitar Solos</option>
              </Form.Control>
            </Form.Group>

            <Form.Group controlId="formReason_Apply">
              <Form.Label>Reason Apply</Form.Label>
              <Form.Control as="select" name="Reason_Apply" value={newClass10.Reason_Apply} onChange={handleInputChange} required>
                <option value="">Select a reason</option>
                <option value="Career Advancement">Career Advancement</option>
                <option value="Skill Development">Skill Development</option>
                <option value="Personal Interest">Personal Interest</option>
                <option value="Certification">Certification</option>
                <option value="Job Requirement">Job Requirement</option>
                <option value="Higher Education">Higher Education</option>
                <option value="Professional Networking">Professional Networking</option>
                <option value="Improving Knowledge">Improving Knowledge</option>
                <option value="Entrepreneurship">Entrepreneurship</option>
                <option value="Changing Careers">Changing Careers</option>
                <option value="Gaining Experience">Gaining Experience</option>
                <option value="Family Support">Family Support</option>
                <option value="Pursuing a Passion">Pursuing a Passion</option>
                <option value="Peer Recommendation">Peer Recommendation</option>
                <option value="Flexible Learning">Flexible Learning</option>
                <option value="Access to Resources">Access to Resources</option>
                <option value="Industry Trends">Industry Trends</option>
                <option value="Support from Mentors">Support from Mentors</option>
                <option value="Competitive Advantage">Competitive Advantage</option>
                <option value="Diverse Learning Environment">Diverse Learning Environment</option>
                <option value="Reputation of the Institute">Reputation of the Institute</option>
              </Form.Control>
            </Form.Group>

            <Form.Group controlId="formAge_Person">
  <Form.Label>Age of Person</Form.Label>
  <Form.Control 
    type="number" 
    name="Age_Person" 
    value={newClass10.Age_Person} 
    onChange={handleInputChange} 
    min={1} // Assuming age should be a positive number
    required 
  />
</Form.Group>

<Form.Group controlId="formBudget_Playing">
  <Form.Label>Budget for Playing</Form.Label>
  <Form.Control 
    type="number" 
    name="Budget_Playing" 
    value={newClass10.Budget_Playing} 
    onChange={handleInputChange} 
    min={0} // Assuming budget cannot be negative
    required 
  />
</Form.Group>

<Form.Group controlId="formStart_Applying">
  <Form.Label>Start Applying Date</Form.Label>
  <Form.Control 
    type="date" 
    name="Start_Applying" 
    value={newClass10.Start_Applying} 
    onChange={handleInputChange} 
    required 
  />
</Form.Group>

<Form.Group controlId="formAvailable_Now">
  <Form.Label>Available for Classes Now?</Form.Label>
  <Form.Control 
    as="select" 
    name="Available_Now" 
    value={newClass10.Available_Now} 
    onChange={handleInputChange} 
    required 
  >
    <option value="">Select availability</option>
    <option value="Yes">Yes, I am available</option>
    <option value="No">No, I am not available</option>
  </Form.Control>
</Form.Group>

{error && <p className="text-danger">{error}</p>}
</Form>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={handleClose}>Close</Button>
          <Button variant="primary" onClick={handleAddClass10}>
            {editIndex !== null ? 'Update' : 'Add'}
          </Button>
        </Modal.Footer>
      </Modal>
    </div>
  );
};

export default ApplyGuitar;
