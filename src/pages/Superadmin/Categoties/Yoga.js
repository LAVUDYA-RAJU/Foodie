import React, { useState, useEffect } from 'react';
import { Modal, Button, Form, Table } from 'react-bootstrap';
import axios from 'axios';
import './Class10.css';
 
const Yoga = () => {
  const [show, setShow] = useState(false);
  const [newClass10, setNewClass10] = useState({
    Yoga_Style: '',
    Purpose_Yoga: '',
    Gender_Student: '',
    Age_Group: '',
    Yoga_Classes: '',
    Available_Classes1: '',
    Attend_Classes: ''
  });
  const [Class10List, setClass10List] = useState([]);
  const [editIndex, setEditIndex] = useState(null);
  const [error, setError] = useState(null);
 
  useEffect(() => {
    fetchClass10Data();
  }, []);
 
  const fetchClass10Data = async () => {
    try {
      const response = await axios.get("http://localhost:3002/api/get/Yoga_Classes");
      setClass10List(response.data);
    } catch (error) {
      console.error("Error fetching Class10 data:", error);
      setError("Failed to fetch Class10 data");
    }
  };
 
  const handleClose = () => {
    setShow(false);
    setNewClass10({
      Yoga_Style: '',
      Purpose_Yoga: '',
      Gender_Student: '',
      Age_Group: '',
      Yoga_Classes: '',
      Available_Classes1: '',
      Attend_Classes: ''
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
      if (!newClass10.Yoga_Style || !newClass10.Purpose_Yoga) {
        setError("Yoga_Style and Purpose_Yoga are required fields");
        return;
      }
 
      if (editIndex !== null) {
        await axios.put(`http://localhost:3002/api/Yoga_Classes/${Class10List[editIndex].ID}`, newClass10);
        const updatedClass10List = [...Class10List];
        updatedClass10List[editIndex] = newClass10;
        setClass10List(updatedClass10List);
      } else {
        const response = await axios.post("http://localhost:3002/api/Yoga_Classes", newClass10);
        setClass10List([...Class10List, response.data]);
      }
      handleClose();
      fetchClass10Data();
    } catch (error) {
      console.error(error.response ? error.response.data : error.message);
      setError(editIndex !== null ? "Failed to update Yoga Class data" : "Failed to add Yoga Class data");
    }
  };
 
  const handleEditClass10 = (index) => {
    const {
      ID, Yoga_Style, Purpose_Yoga, Gender_Student, Age_Group, Yoga_Classes, Available_Classes1, Attend_Classes
    } = Class10List[index];
    setNewClass10({ ID, Yoga_Style, Purpose_Yoga, Gender_Student, Age_Group, Yoga_Classes, Available_Classes1, Attend_Classes });
    setEditIndex(index);
    handleShow();
  };
 
  const handleDeleteClass10 = async (index) => {
    const Class10Id = Class10List[index].ID;
    try {
      await axios.delete(`http://localhost:3002/api/Yoga_Classes/${Class10Id}`);
      const updatedClass10List = [...Class10List];
      updatedClass10List.splice(index, 1);
      setClass10List(updatedClass10List);
    } catch (error) {
      console.error("Error deleting Class10 data:", error);
      setError("Failed to delete Class10 data");
    }
  };
 
  return (
    <div className="Class10-container">
      <h1>Yoga Classes Management</h1>
      <Button variant="primary" onClick={handleShow} style={{ position: 'absolute', right: "20px" }}>
        Add Yoga Class
      </Button>
 <br /> <br />
      <Table striped bordered hover>
        <thead>
          <tr>
            <th>ID</th>
            <th>Yoga Style</th>
            <th>Purpose of Yoga</th>
            <th>Gender</th>
            <th>Age Group</th>
            <th>Classes</th>
            <th>Available Classes</th>
            <th>Attend Classes</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {Class10List.map((Class10, index) => (
            <tr key={index}>
            <td>{index + 1}</td>
              <td>{Class10.Yoga_Style}</td>
              <td>{Class10.Purpose_Yoga}</td>
              <td>{Class10.Gender_Student}</td>
              <td>{Class10.Age_Group}</td>
              <td>{Class10.Yoga_Classes}</td>
              <td>{Class10.Available_Classes1}</td>
              <td>{Class10.Attend_Classes}</td>
              <td>
                <Button variant="info" onClick={() => handleEditClass10(index)}>
                  Edit
                </Button>{" "}
                <Button variant="danger" onClick={() => handleDeleteClass10(index)}>
                  Delete
                </Button>
              </td>
            </tr>
          ))}
        </tbody>
      </Table>
 
      <Modal show={show} onHide={handleClose}>
        <Modal.Header closeButton>
          <Modal.Title>{editIndex !== null ? "Edit Yoga Class" : "Add Yoga Class"}</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Form>
<Form.Group controlId="Yoga_Style">
  <Form.Label>Yoga Style</Form.Label>
  <Form.Control
    as="select"
    name="Yoga_Style"
    value={newClass10.Yoga_Style}
    onChange={handleInputChange}
  >
    <option value="">Select a Yoga Style</option>
    <option value="Hatha">Hatha</option>
    <option value="Vinyasa">Vinyasa</option>
    <option value="Ashtanga">Ashtanga</option>
    <option value="Iyengar">Iyengar</option>
    <option value="Bikram">Bikram</option>
    <option value="Kundalini">Kundalini</option>
    <option value="Yin">Yin</option>
    <option value="Restorative">Restorative</option>
    <option value="Power">Power</option>
    <option value="Jivamukti">Jivamukti</option>
    <option value="Anusara">Anusara</option>
    <option value="Kripalu">Kripalu</option>
    <option value="Sivananda">Sivananda</option>
    <option value="Prenatal">Prenatal</option>
    <option value="Aerial">Aerial</option>
    <option value="Viniyoga">Viniyoga</option>
    <option value="Chair">Chair</option>
    <option value="Soma">Soma</option>
    <option value="Forest">Forest</option>
    <option value="Laughter">Laughter</option>
    <option value="Acro">Acro</option>
  </Form.Control>
</Form.Group>
 
<Form.Group controlId="Purpose_Yoga">
  <Form.Label>Purpose of Yoga</Form.Label>
  <Form.Control
    as="select"
    name="Purpose_Yoga"
    value={newClass10.Purpose_Yoga}
    onChange={handleInputChange}
  >
    <option value="">Select an option</option>
    <option value="Fitness">Fitness</option>
    <option value="Stress Relief">Stress Relief</option>
    <option value="Flexibility">Flexibility</option>
    <option value="Mental Clarity">Mental Clarity</option>
    <option value="Strength Building">Strength Building</option>
    <option value="Balance">Balance</option>
    <option value="Relaxation">Relaxation</option>
    <option value="Improved Posture">Improved Posture</option>
    <option value="Breathing Techniques">Breathing Techniques</option>
    <option value="Detoxification">Detoxification</option>
    <option value="Spiritual Growth">Spiritual Growth</option>
    <option value="Pain Relief">Pain Relief</option>
    <option value="Overall Well-being">Overall Well-being</option>
    <option value="Increased Energy">Increased Energy</option>
    <option value="Mindfulness">Mindfulness</option>
  </Form.Control>
</Form.Group>
 
<Form.Group controlId="Gender_Student">
  <Form.Label>Gender</Form.Label>
  <Form.Control
    as="select"
    name="Gender_Student"
    value={newClass10.Gender_Student}
    onChange={handleInputChange}
  >
    <option value="">Select Gender</option>
    <option value="Male">Male</option>
    <option value="Female">Female</option>
    <option value="Non-binary">Non-binary</option>
    <option value="Genderqueer">Genderqueer</option>
    <option value="Genderfluid">Genderfluid</option>
    <option value="Agender">Agender</option>
    <option value="Other">Other</option>
    <option value="Prefer not to say">Prefer not to say</option>
  </Form.Control>
</Form.Group>
 
<Form.Group controlId="Age_Group">
  <Form.Label>Age Group</Form.Label>
  <Form.Control
    as="select"
    name="Age_Group"
    value={newClass10.Age_Group}
    onChange={handleInputChange}
  >
    <option value="">Select an option</option>
    <option value="0-5">0-5 years</option>
    <option value="6-10">6-10 years</option>
    <option value="11-15">11-15 years</option>
    <option value="16-18">16-18 years</option>
    <option value="19-24">19-24 years</option>
    <option value="25-34">25-34 years</option>
    <option value="35-44">35-44 years</option>
    <option value="45-54">45-54 years</option>
    <option value="55-64">55-64 years</option>
    <option value="65+">65 years and older</option>
    <option value="All Ages">All Ages</option>
  </Form.Control>
</Form.Group>
 
<Form.Group controlId="Yoga_Classes">
  <Form.Label>Yoga Classes</Form.Label>
  <Form.Control
    as="select"
    name="Yoga_Classes"
    value={newClass10.Yoga_Classes}
    onChange={handleInputChange}
  >
    <option value="">Select a Yoga Class</option>
    <option value="Hatha Yoga">Hatha Yoga</option>
    <option value="Vinyasa Yoga">Vinyasa Yoga</option>
    <option value="Ashtanga Yoga">Ashtanga Yoga</option>
    <option value="Kundalini Yoga">Kundalini Yoga</option>
    <option value="Bikram Yoga">Bikram Yoga</option>
    <option value="Iyengar Yoga">Iyengar Yoga</option>
    <option value="Yin Yoga">Yin Yoga</option>
    <option value="Restorative Yoga">Restorative Yoga</option>
    <option value="Power Yoga">Power Yoga</option>
    <option value="Jivamukti Yoga">Jivamukti Yoga</option>
    <option value="Anusara Yoga">Anusara Yoga</option>
    <option value="Sivananda Yoga">Sivananda Yoga</option>
    <option value="Prenatal Yoga">Prenatal Yoga</option>
    <option value="Children's Yoga">Children's Yoga</option>
    <option value="Chair Yoga">Chair Yoga</option>
    <option value="Aerial Yoga">Aerial Yoga</option>
    <option value="Therapeutic Yoga">Therapeutic Yoga</option>
  </Form.Control>
</Form.Group>
 
 <Form.Group controlId="Available_Classes">
  <Form.Label>Available Classes</Form.Label>
  <Form.Control
    as="select"
    name="Available_Classes1"
    value={newClass10.Available_Classes1}
    onChange={handleInputChange}>
    <option value="">Select an option</option>
    <option value="LiveInstructor">LiveInstructor</option>
    <option value="RecordedSessions">RecordedSessions</option>
  </Form.Control>
</Form.Group>

 
<Form.Group controlId="Attend_Classes">
  <Form.Label>Attend Classes</Form.Label>
  <Form.Control
    as="select"
    name="Attend_Classes"
    value={newClass10.Attend_Classes}
    onChange={handleInputChange}
  >
    <option value="">Select an option</option>
    <option value="Online">Online</option>
    <option value="Offline">Offline</option>
    <option value="Hybrid">Hybrid</option>
    <option value="In-Person">In-Person</option>
    <option value="Blended Learning">Blended Learning</option>
    <option value="Self-paced">Self-paced</option>
    <option value="Evening">Evening</option>
    <option value="Weekend">Weekend</option>
    <option value="Morning">Morning</option>
    <option value="Afternoon">Afternoon</option>
    <option value="Night">Night</option>
    <option value="Accelerated">Accelerated</option>
    <option value="Project-based">Project-based</option>
    <option value="Workshop">Workshop</option>
    <option value="Seminar">Seminar</option>
    <option value="Certification Prep">Certification Prep</option>
    <option value="One-on-One">One-on-One</option>
    <option value="Group Study">Group Study</option>
    <option value="Lab Sessions">Lab Sessions</option>
  </Form.Control>
</Form.Group>
 
          </Form>
          {error && <p className="text-danger">{error}</p>}
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={handleClose}>
            Close
          </Button>
          <Button variant="primary" onClick={handleAddClass10}>
            {editIndex !== null ? "Update Yoga" : "Add Yoga"}
          </Button>
        </Modal.Footer>
      </Modal>
    </div>
  );
};
 
export default Yoga;
 
 