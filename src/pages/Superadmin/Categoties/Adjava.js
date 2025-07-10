import React, { useState, useEffect } from 'react';
import { Modal, Button, Form, Table } from 'react-bootstrap';
import axios from 'axios';
import './Class10.css';
 
const Adjava = () => {
  const [show, setShow] = useState(false);
  const [newAdjava, setNewAdjava] = useState({
    InterestLevel:'',
    StartPlan:'',
    ClassesAvailable:'',
    ClassAttendance:''
  });
  const [adjavaList, setAdjavaList] = useState([]);
  const [editIndex, setEditIndex] = useState(null);
  const [error, setError] = useState(null);
 
  useEffect(() => {
    fetchAdjavaData();
  }, []);
 
  const fetchAdjavaData = async () => {
    try {
      const response = await axios.get("http://localhost:3002/api/get/Adjava");
      setAdjavaList(response.data);
    } catch (error) {
      console.error("Error fetching Adjava data:", error);
      setError("Failed to fetch Adjava data");
    }
  };
 
 
 
  const handleClose = () => {
    setShow(false);
    setNewAdjava({
      InterestLevel:'',
    StartPlan:'',
    ClassesAvailable:'',
    ClassAttendance:''
    });
    setEditIndex(null);
    setError(null);
  };
 
  const handleShow = () => {
    setShow(true);
  };
 
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setNewAdjava({ ...newAdjava, [name]: value });
  };
 
  const handleAddAdjava = async () => {
    try {
      // Validate required fields before sending the request
      if (!newAdjava.InterestLevel || !newAdjava.StartPlan) {
        setError("InterestLevel and StartPlan are required fields");
        return;
      }
 
      if (editIndex !== null) {
        // Update existing record
        await axios.put(`http://localhost:3002/api/Adjava/${adjavaList[editIndex].ID}`, newAdjava);
        // Update the local state after successful update
        const updatedAdjavaList = [...adjavaList];
        updatedAdjavaList[editIndex] = { ...newAdjava, ID: adjavaList[editIndex].ID };
        setAdjavaList(updatedAdjavaList);
      } else {
        // Add new record
        const response = await axios.post("http://localhost:3002/api/Adjava", newAdjava);
        setAdjavaList([...adjavaList, { ...newAdjava, ID: response.data.id }]);
      }
      handleClose(); // Close the modal after successful submission
      fetchAdjavaData(); // Fetch the updated data
    } catch (error) {
      console.error(error.response ? error.response.data : error.message);
      setError(editIndex !== null ? "Failed to update Adjava data" : "Failed to add Adjava data");
    }
  };
 
  const handleEditAdjava = (index) => {
    const { InterestLevel, StartPlan, ClassesAvailable, ClassAttendance } = adjavaList[index];
    setNewAdjava({ InterestLevel, StartPlan, ClassesAvailable, ClassAttendance });
    setEditIndex(index);
    handleShow();
  };
 
  const handleDeleteAdjava = async (index) => {
    const adjavaId = adjavaList[index].ID;
    try {
      await axios.delete(`http://localhost:3002/api/Adjava/${adjavaId}`);
      const updatedAdjavaList = adjavaList.filter((_, i) => i !== index);
      setAdjavaList(updatedAdjavaList);
    } catch (error) {
      console.error("Error deleting Adjava data:", error);
      setError("Failed to delete Adjava data");
    }
  };
 
  return (
    <div className='place'>
      <div className="containern my-5">
        <div className="service" style={{ textAlign: 'right' }}>
          <button className="btn" onClick={handleShow} style={{ backgroundColor: "#1976D2", color: "white" }}>
            Add New Data
          </button>
        </div>
 
        <Modal show={show} onHide={handleClose} centered className='modl'>
          <Modal.Header className='mh'>
            <Modal.Title className='title'>{editIndex !== null ? 'Edit Adjava Details' : 'Add Adjava Details'}</Modal.Title>
          </Modal.Header>
          <Modal.Body className='mob'>
            <Form>
            <Form.Group controlId="formAdjavaInterested">
  <Form.Label>Interest Level</Form.Label>
  <Form.Control
    as="select"
    name="InterestLevel"
    value={newAdjava.InterestLevel}
    onChange={handleInputChange}
  >
    <option value="">Select an option</option>
    <option value="Java">Java</option>
    <option value="AdvancedJava">Advanced Java</option>
    <option value="CoreJava">Core Java</option>
    <option value="JavaScript">JavaScript</option>
    <option value="Python">Python</option>
    <option value="CSharp">C#</option>
    <option value="Ruby">Ruby</option>
    <option value="Kotlin">Kotlin</option>
    <option value="Swift">Swift</option>
    <option value="PHP">PHP</option>
    <option value="Scala">Scala</option>
    <option value="Groovy">Groovy</option>
    <option value="SQL">SQL</option>
    <option value="HTML">HTML</option>
    <option value="CSS">CSS</option>
    <option value="Other">Other</option>
  </Form.Control>
</Form.Group>
 
 
<Form.Group controlId="formAdjavaPlantoStart">
  <Form.Label>Start Plan</Form.Label>
  <Form.Control
    as="select"
    name="StartPlan"
    value={newAdjava.StartPlan}
    onChange={handleInputChange}
  >
    <option value="">Select an option</option>
    <option value="Immediate">Immediate</option>
    <option value="15-Days">15-Days</option>
    <option value="Next Week">Next Week</option>
    <option value="Next Month">Next Month</option>
    <option value="In 2 Months">In 2 Months</option>
    <option value="In 3 Months">In 3 Months</option>
    <option value="In 6 Months">In 6 Months</option>
    <option value="In 1 Year">In 1 Year</option>
    <option value="AsSoonAsPossible">AsSoonAsPossible</option>
    <option value="UponCompletionofCurrentProject">UponCompletionofCurrentProject</option>
    <option value="When Resources are Available">WhenResourcesareAvailable</option>
    <option value="Upon Approval">UponApproval</option>
    <option value="After Training">AfterTraining</option>
    <option value="During Next Quarter">DuringNextQuarter</option>
    <option value="DuringSummer">DuringSummer</option>
    <option value="DuringWinter">DuringWinter</option>
  </Form.Control>
</Form.Group>
 
 
<Form.Group controlId="formAdjavaAvailableClasses">
  <Form.Label>Classes Available</Form.Label>
  <Form.Control
    as="select"
    name="ClassesAvailable"
    value={newAdjava.ClassesAvailable}
    onChange={handleInputChange}
  >
    <option value="">Select an option</option>
    <option value="Private">Private</option>
    <option value="Group">Group</option>
    <option value="Online">Online</option>
    <option value="Offline">Offline</option>
    <option value="Hybrid">Hybrid</option>
    <option value="One-on-One">One-on-One</option>
    <option value="Workshop">Workshop</option>
    <option value="Seminar">Seminar</option>
    <option value="Webinar">Webinar</option>
    <option value="Lab Sessions">Lab Sessions</option>
    <option value="Field Work">Field Work</option>
    <option value="Intensive">Intensive</option>
    <option value="Introductory">Introductory</option>
    <option value="Advanced">Advanced</option>
    <option value="Certification">Certification</option>
    <option value="ContinuingEducation">ContinuingEducation</option>
    <option value="Self-paced">Self-paced</option>
    <option value="Accelerated">Accelerated</option>
    <option value="Weekend">Weekend</option>
    <option value="Evening">Evening</option>
  </Form.Control>
</Form.Group>
 
<Form.Group controlId="formAdjavaAttendClasses">
  <Form.Label>Class Attend</Form.Label>
  <Form.Control
    as="select"
    name="ClassAttendance"
    value={newAdjava.ClassAttendance}
    onChange={handleInputChange}
  >
    <option value="">Select an option</option>
    <option value="Online">Online</option>
    <option value="Offline">Offline</option>
    <option value="Hybrid">Hybrid</option>
    <option value="Synchronous">Synchronous</option>
    <option value="Asynchronous">Asynchronous</option>
    <option value="Evening">Evening</option>
    <option value="Weekend">Weekend</option>
    <option value="Morning">Morning</option>
    <option value="Afternoon">Afternoon</option>
    <option value="Night">Night</option>
    <option value="Self-paced">Self-paced</option>
    <option value="Accelerated">Accelerated</option>
    <option value="BlendedLearning">BlendedLearning</option>
    <option value="One-on-One">One-on-One</option>
    <option value="Group Study">Group Study</option>
    <option value="Workshop">Workshop</option>
    <option value="Lecture Series">Lecture Series</option>
    <option value="Field Work">Field Work</option>
    <option value="Project-Based">Project-Based</option>
    <option value="Lab Sessions">Lab Sessions</option>
    <option value="Virtual Reality">Virtual Reality</option>
  </Form.Control>
</Form.Group>
 
            </Form>
            {error && <p className="text-danger">{error}</p>}
          </Modal.Body>
          <Modal.Footer>
            <Button variant="secondary" onClick={handleClose}>Cancel</Button>
            <Button variant="primary" onClick={handleAddAdjava}>
              {editIndex !== null ? 'Update Data' : 'Add New Data'}
            </Button>
          </Modal.Footer>
        </Modal>
        <div className="mt-4">
          {adjavaList.length > 0 ? (
            <Table striped bordered hover>
              <thead>
                <tr>
                  <th>S.NO</th>
                  <th>InterestLevel</th>
                  <th>StartPlan</th>
                  <th>ClassesAvailable</th>
                  <th>ClassAttendance</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {adjavaList.map((Adjava, index) => (
                  <tr key={index}>
                    <td>{index + 1}</td>
                    <td>{Adjava.InterestLevel}</td>
                    <td>{Adjava.StartPlan}</td>
                    <td>{Adjava.ClassesAvailable}</td>
                    <td>{Adjava.ClassAttendance}</td>
                    <td className="text-right">
                      <Button variant="warning" onClick={() => handleEditAdjava(index)}>Edit</Button>
                      <Button variant="danger" className="ml-2" onClick={() => handleDeleteAdjava(index)}>Delete</Button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </Table>
          ) : (
            <p>No data available</p>
          )}
        </div>
      </div>
    </div>
  );
};
 
export default Adjava;
 
 