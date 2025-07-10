import React, { useState, useEffect } from 'react';
import { Modal, Button, Form, Table } from 'react-bootstrap';
import axios from 'axios';
import './Class10.css';
 
const BTech= () => {
  const [show, setShow] = useState(false);
  const [newBcomTui, setNewBcomTui] = useState({
    Subject: '',
    GroupSessions: '',
    AvailableClasses: '',
    Plantostart: ''
  });
  const [BcomTuiList, setBcomTuiList] = useState([]);
  const [editIndex, setEditIndex] = useState(null);
  const [error, setError] = useState(null);
 
  useEffect(() => {
    fetchBcomTuiData();
  }, []);
 
  const fetchBcomTuiData = async () => {
    try {
      const response = await axios.get("http://localhost:3002/api/get/BcomTui");
      setBcomTuiList(response.data);
    } catch (error) {
      console.error("Error fetching BcomTui data:", error);
      setError("Failed to fetch BcomTui data");
    }
  };
 
  const handleClose = () => {
    setShow(false);
    setNewBcomTui({
      Subject: '',
      GroupSessions: '',
      AvailableClasses: '',
      Plantostart: ''
    });
    setEditIndex(null);
    setError(null);
  };
 
  const handleShow = () => {
    setShow(true);
  };
 
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setNewBcomTui({ ...newBcomTui, [name]: value });
  };
 
  const handleAddBcomTui = async () => {
    try {
      // Validate required fields before sending the request
      if (!newBcomTui.Subject) {
        setError("Subject is a required field");
        return;
      }
 
      if (editIndex !== null) {
        // Update existing record
        await axios.put(`http://localhost:3002/api/BcomTui/${BcomTuiList[editIndex].ID}`, newBcomTui);
        // Update the local state after successful update
        const updatedBcomTuiList = [...BcomTuiList];
        updatedBcomTuiList[editIndex] = newBcomTui;
        setBcomTuiList(updatedBcomTuiList);
      } else {
        // Add new record
        const response = await axios.post("http://localhost:3002/api/BcomTui", newBcomTui);
        setBcomTuiList([...BcomTuiList, response.data]); // Update the local state with new data
      }
      handleClose(); // Close the modal after successful submission
      fetchBcomTuiData(); // Fetch the updated data
    } catch (error) {
      console.error(error.response ? error.response.data : error.message);
      setError(editIndex !== null ? "Failed to update BcomTui data" : "Failed to add BcomTui data");
    }
  };
 
  const handleEditBcomTui = (index) => {
    const { Subject, GroupSessions, AvailableClasses, Plantostart } = BcomTuiList[index];
    setNewBcomTui({ Subject, GroupSessions, AvailableClasses, Plantostart });
    setEditIndex(index);
    handleShow();
  };
 
  const handleDeleteBcomTui = async (index) => {
    const BcomTuiId = BcomTuiList[index].ID;
    try {
      await axios.delete(`http://localhost:3002/api/BcomTui/${BcomTuiId}`);
      const updatedBcomTuiList = BcomTuiList.filter((_, i) => i !== index);
      setBcomTuiList(updatedBcomTuiList);
    } catch (error) {
      console.error("Error deleting BcomTui data:", error);
      setError("Failed to delete BcomTui data");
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
            <Modal.Title className='title'>{editIndex !== null ? 'Edit BcomTui Details' : 'Add BcomTui Details'}</Modal.Title>
          </Modal.Header>
          <Modal.Body className='mob'>
            <Form>
            <Form.Group controlId="formBTechSubject">
  <Form.Label>Subject</Form.Label>
  <Form.Control
    as="select" // Change to a dropdown
    name="Subject"
    value={newBcomTui.Subject}
    onChange={handleInputChange}
  >
    <option value="">Select subject</option> {/* Placeholder option */}
    <option value="Financial Accounting">FinancialAccounting</option>
    <option value="Business Law">BusinessLaw</option>
    <option value="Cost Accounting">CostAccounting</option>
    <option value="Management Accounting">ManagementAccounting</option>
    <option value="Corporate Accounting">CorporateAccounting</option>
    <option value="Income Tax Law">IncomeTaxLaw</option>
    <option value="Business Communication">BusinessCommunication</option>
    <option value="Principles of Management">PrinciplesofManagement</option>
    <option value="Entrepreneurship Development">EntrepreneurshipDevelopment</option>
    <option value="Marketing Management">MarketingManagement</option>
    <option value="Human Resource Management">HumanResourceManagement</option>
    <option value="E-Commerce">E-Commerce</option>
    <option value="Statistics for Business">StatisticsforBusiness</option>
    {/* BTech Options */}
    <option value="Data Structures">Data Structures</option>
    <option value="Operating Systems">Operating Systems</option>
    <option value="Database Management Systems">Database Management Systems</option>
    <option value="Software Engineering">Software Engineering</option>
    <option value="Computer Networks">Computer Networks</option>
    <option value="Web Technologies">Web Technologies</option>
    <option value="Artificial Intelligence">Artificial Intelligence</option>
    <option value="Machine Learning">Machine Learning</option>
    <option value="Cloud Computing">Cloud Computing</option>
    <option value="Mobile Application Development">Mobile Application Development</option>
  </Form.Control>
</Form.Group>

<Form.Group controlId="formBcomTuiGroupSessions">
  <Form.Label>Group Sessions</Form.Label>
  <Form.Control
    as="select"
    name="GroupSessions"
    value={newBcomTui.GroupSessions}
    onChange={handleInputChange}
  >
    <option value="">Select an option</option>
    <option value="Morning">Morning</option>
    <option value="Afternoon">Afternoon</option>
    <option value="Evening">Evening</option>
    <option value="Weekend">Weekend</option>
    <option value="Weekdays">Weekdays</option>
    <option value="Early Morning">Early Morning</option>
    <option value="Late Evening">Late Evening</option>
    <option value="Flexible Timing">Flexible Timing</option>
    <option value="Short Sessions">Short Sessions</option>
    <option value="Long Sessions">Long Sessions</option>
    <option value="Intensive Sessions">Intensive Sessions</option>
    <option value="Bi-weekly Sessions">Bi-weekly Sessions</option>
    <option value="Monthly Sessions">Monthly Sessions</option>
  </Form.Control>
</Form.Group>

<Form.Group controlId="formBcomTuiAvailableClasses">
  <Form.Label>Available Classes</Form.Label>
  <Form.Control
    as="select"
    name="AvailableClasses"
    value={newBcomTui.AvailableClasses}
    onChange={handleInputChange}
  >
    <option value="">Select an option</option>
    <option value="Online">Online</option>
    <option value="Offline">Offline</option>
    <option value="Hybrid">Hybrid</option>
    <option value="Weekend Classes">Weekend Classes</option>
    <option value="Evening Classes">Evening Classes</option>
    <option value="Intensive Course">Intensive Course</option>
    <option value="Short-Term Course">Short-Term Course</option>
    <option value="Long-Term Course">Long-Term Course</option>
    <option value="Self-Paced">Self-Paced</option>
    <option value="Group Sessions">Group Sessions</option>
    <option value="One-on-One Tutoring">One-on-One Tutoring</option>
    <option value="Recorded Sessions">Recorded Sessions</option>
    <option value="Workshops">Workshops</option>
    <option value="Seminars">Seminars</option>
    <option value="Mentorship Program">Mentorship Program</option>
  </Form.Control>
</Form.Group>

<Form.Group controlId="formBcomTuiPlantostart">
  <Form.Label>Plantostart</Form.Label>
  <Form.Control
    as="select"
    name="Plantostart"
    value={newBcomTui.Plantostart}
    onChange={handleInputChange}
  >
    <option value="">Select an option</option>
    <option value="Immediate">Immediate</option>
    <option value="Next Week">Next Week</option>
    <option value="Next Month">Next Month</option>
    <option value="Specific Date">Specific Date</option>
    <option value="To Be Determined">To Be Determined</option>
    <option value="In 3 Months">In 3 Months</option>
    <option value="In 6 Months">In 6 Months</option>
    <option value="January 2025">January 2025</option>
    <option value="February 2025">February 2025</option>
    <option value="March 2025">March 2025</option>
    <option value="After Summer Break">After Summer Break</option>
    <option value="After Final Exams">After Final Exams</option>
    <option value="Waiting List">Waiting List</option>
  </Form.Control>
</Form.Group>

            </Form>
            {error && <p className="text-danger">{error}</p>}
          </Modal.Body>
          <Modal.Footer>
            <Button variant="secondary" onClick={handleClose}>Cancel</Button>
            <Button variant="primary" onClick={handleAddBcomTui}>
              {editIndex !== null ? 'Update Data' : 'Add New Data'}
            </Button>
          </Modal.Footer>
        </Modal>
        <div className="mt-4">
          {BcomTuiList.length > 0 ? (
            <Table striped bordered hover>
              <thead>
                <tr>
                  <th>S.NO</th>
                  <th>Subject</th>
                  <th>Group Sessions</th>
                  <th>Available Classes</th>
                  <th>Plantostart</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {BcomTuiList.map((BcomTui, index) => (
                  <tr key={index}>
                    <td>{index + 1}</td>
                    <td>{BcomTui.Subject}</td>
                    <td>{BcomTui.GroupSessions}</td>
                    <td>{BcomTui.AvailableClasses}</td>
                    <td>{BcomTui.Plantostart}</td>
                    <td className="text-right">
                      <Button variant="warning" onClick={() => handleEditBcomTui(index)}>Edit</Button>
                      <Button variant="danger" className="ml-2" onClick={() => handleDeleteBcomTui(index)}>Delete</Button>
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
 
export default BTech;