import React, { useState, useEffect } from 'react';
import { Modal, Button, Form, Table } from 'react-bootstrap';
import axios from 'axios';
import './Class10.css';
 
const Phy = () => {
  const [show, setShow] = useState(false);
  const [newPhy, setNewPhy] = useState({
    Interested: '',
    PlantoStart: '',
    AvailableClasses: '',
    AttendClasses: '',
  });
  const [phyList, setPhyList] = useState([]);
  const [editIndex, setEditIndex] = useState(null);
  const [error, setError] = useState(null);
 
  useEffect(() => {
    fetchPhyData();
  }, []);
 
  const fetchPhyData = async () => {
    try {
      const response = await axios.get("http://localhost:3002/api/get/Phy");
      setPhyList(response.data);
    } catch (error) {
      console.error("Error fetching phy data:", error);
      setError("Failed to fetch Phy data");
    }
  };
 
  const handleClose = () => {
    setShow(false);
    setNewPhy({
        Interested: '',
        PlantoStart: '',
        AvailableClasses: '',
        AttendClasses: '',
    });
    setEditIndex(null);
    setError(null);
  };
 
  const handleShow = () => {
    setShow(true);
  };
 
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setNewPhy({ ...newPhy, [name]: value });
  };
 
  const handleAddPhy = async () => {
    try {
      // Validate required fields before sending the request
      if (!newPhy.Interested || !newPhy.PlantoStart) {
        setError("Interested and PlantoStart are required fields");
        return;
      }
 
      if (editIndex !== null) {
        // Update existing record
        await axios.put(`http://localhost:3002/api/Phy/${phyList[editIndex].ID}`, newPhy);
        // Update the local state after successful update
        const updatedPhyList = [...phyList];
        updatedPhyList[editIndex] = newPhy;
        setPhyList(updatedPhyList);
      } else {
        // Add new record
        const response = await axios.post("http://localhost:3002/api/Phy", newPhy);
        setPhyList([...phyList, response.data]); // Update the local state with new data
      }
      handleClose(); // Close the modal after successful submission
      fetchPhyData(); // Fetch the updated data
    } catch (error) {
      console.error(error.response ? error.response.data : error.message);
      setError(editIndex !== null ? "Failed to update Phy data" : "Failed to add Phy data");
    }
  };
 
  const handleEditPhy = (index) => {
    const {  Interested,  PlantoStart, AvailableClasses,AttendClasses } = phyList[index];
    setNewPhy({ Interested, PlantoStart, AvailableClasses,AttendClasses });
    setEditIndex(index);
    handleShow();
  };
 
  const handleDeletePhy = async (index) => {
    const phyId = phyList[index].ID;
    try {
      await axios.delete(`http://localhost:3002/api/Phy/${phyId}`);
      const updatedPhyList = phyList.filter((_, i) => i !== index);
      setPhyList(updatedPhyList);
    } catch (error) {
      console.error("Error deleting phy data:", error);
      setError("Failed to delete Phy data");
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
            <Modal.Title className='title'>{editIndex !== null ? 'Edit Phy Details' : 'Add Phy Details'}</Modal.Title>
          </Modal.Header>
          <Modal.Body className='mob'>
            <Form>
            <Form.Group controlId="formPhyInterested">
  <Form.Label>Interested</Form.Label>
  <Form.Control
    as="select"
    name="Interested"
    value={newPhy.Interested}
    onChange={handleInputChange}
  >
    <option value="">Select an option</option>
    <option value="TestingWithPython">Testing with Python</option>
    <option value="CorePython">Core Python</option>
    <option value="DataScience">Data Science</option>
    <option value="MachineLearning">Machine Learning</option>
    <option value="WebDevelopment">Web Development</option>
    <option value="Automation">Automation</option>
    <option value="ArtificialIntelligence">Artificial Intelligence</option>
    <option value="DataAnalysis">Data Analysis</option>
    <option value="CloudComputing">Cloud Computing</option>
    <option value="GameDevelopment">Game Development</option>
    <option value="Networking">Networking</option>
    <option value="DatabaseManagement">Database Management</option>
    <option value="CyberSecurity">Cyber Security</option>
    <option value="EmbeddedSystems">Embedded Systems</option>
    <option value="DevOps">DevOps</option>
    <option value="Blockchain">Blockchain</option>
    <option value="InternetOfThings">Internet of Things (IoT)</option>
    <option value="SoftwareEngineering">Software Engineering</option>
    <option value="MobileAppDevelopment">Mobile App Development</option>
    <option value="QuantumComputing">Quantum Computing</option>
    <option value="Other">Other</option>
  </Form.Control>
</Form.Group>
 
 
<Form.Group controlId="formPhyPlantoStart">
  <Form.Label>PlantoStart</Form.Label>
  <Form.Control
    as="select"
    name="PlantoStart"
    value={newPhy.PlantoStart}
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
    <option value="On Specific Date">On Specific Date</option>
    <option value="After Project Completion">After Project Completion</option>
    <option value="Pending Approval">Pending Approval</option>
    <option value="As Soon as Feasible">As Soon as Feasible</option>
    <option value="Postponed Indefinitely">Postponed Indefinitely</option>
  </Form.Control>
</Form.Group>
 
 
<Form.Group controlId="formPhyAvailableClasses">
  <Form.Label>Available Classes</Form.Label>
  <Form.Control
    as="select"
    name="AvailableClasses"
    value={newPhy.AvailableClasses}
    onChange={handleInputChange}
  >
    <option value="">Select an option</option>
    <option value="Private">Private</option>
    <option value="Group">Group</option>
    <option value="Online">Online</option>
    <option value="Offline">Offline</option>
    <option value="Hybrid">Hybrid</option>
    <option value="Individual">Individual</option>
    <option value="Seminar">Seminar</option>
    <option value="Workshop">Workshop</option>
    <option value="Lecture">Lecture</option>
    <option value="Lab">Lab</option>
    <option value="Tutorial">Tutorial</option>
    <option value="Intensive">Intensive</option>
    <option value="Webinar">Webinar</option>
    <option value="Self-paced">Self-paced</option>
    <option value="Accelerated">Accelerated</option>
    <option value="Evening">Evening</option>
    <option value="Weekend">Weekend</option>
    <option value="Morning">Morning</option>
    <option value="Afternoon">Afternoon</option>
  </Form.Control>
</Form.Group>
 
 
<Form.Group controlId="formPhyAttendClasses">
  <Form.Label>Attend Classes</Form.Label>
  <Form.Control
    as="select"
    name="AttendClasses"
    value={newPhy.AttendClasses}
    onChange={handleInputChange}
  >
    <option value="">Select an option</option>
    <option value="Online">Online</option>
    <option value="Offline">Offline</option>
    <option value="Hybrid">Hybrid</option>
    <option value="Live Stream">Live Stream</option>
    <option value="Pre-recorded">Pre-recorded</option>
    <option value="Evening">Evening</option>
    <option value="Weekend">Weekend</option>
    <option value="Morning">Morning</option>
    <option value="Afternoon">Afternoon</option>
    <option value="Night">Night</option>
    <option value="One-on-One">One-on-One</option>
    <option value="Group">Group</option>
    <option value="Workshop">Workshop</option>
    <option value="Lecture">Lecture</option>
    <option value="Seminar">Seminar</option>
    <option value="Field Work">Field Work</option>
    <option value="Lab Sessions">Lab Sessions</option>
    <option value="Virtual Reality">Virtual Reality</option>
    <option value="Blended Learning">Blended Learning</option>
    <option value="Self-paced">Self-paced</option>
    <option value="Project-based">Project-based</option>
  </Form.Control>
</Form.Group>
 
              </Form>
            {error && <p className="text-danger">{error}</p>}
          </Modal.Body>
          <Modal.Footer>
            <Button variant="secondary" onClick={handleClose}>Cancel</Button>
            <Button variant="primary" onClick={handleAddPhy}>
              {editIndex !== null ? 'Update Data' : 'Add New Data'}
            </Button>
          </Modal.Footer>
        </Modal>
        <div className="mt-4">
          {phyList.length > 0 ? (
            <Table striped bordered hover>
              <thead>
                <tr>
                  <th>S.NO</th>
                  <th>Interested</th>
                  <th>PlantoStart</th>
                  <th>AvailableClasses</th>
                  <th>AttendClasses</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {phyList.map((Phy, index) => (
                  <tr key={index}>
                    <td>{index + 1}</td>
                    <td>{Phy.Interested}</td>
                    <td>{Phy.PlantoStart}</td>
                    <td>{Phy.AvailableClasses}</td>
                    <td>{Phy.AttendClasses}</td>
                    <td className="text-right">
                      <Button variant="warning" onClick={() => handleEditPhy(index)}>Edit</Button>
                      <Button variant="danger" className="ml-2" onClick={() => handleDeletePhy(index)}>Delete</Button>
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
 
export default Phy;
 