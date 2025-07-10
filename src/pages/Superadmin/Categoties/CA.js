import React, { useState, useEffect } from 'react';
import { Modal, Button, Form, Table } from 'react-bootstrap';
import axios from 'axios';
 
 
const CA = () => {
  const [show, setShow] = useState(false);
  const [newCA, setNewCA] = useState({
    classes: '',
    level: '',
    plan: '',
    needtutor: '',
    plantoexam: ''
  });
  const [CAList, setCAList] = useState([]);
  const [editIndex, setEditIndex] = useState(null);
  const [error, setError] = useState(null);
 
  useEffect(() => {
    fetchCAData();
  }, []);
 
  const fetchCAData = async () => {
    try {
      const response = await axios.get("http://localhost:3002/api/get/CA");
      setCAList(response.data);
    } catch (error) {
      console.error("Error fetching CA data:", error);
    }
  };
 
  const handleClose = () => {
    setShow(false);
    setNewCA({
      classes: '',
      level: '',
      plan: '',
      needtutor: '',
      plantoexam: ''
    });
    setEditIndex(null);
    setError(null);
  };
 
  const handleShow = () => {
    setShow(true);
  };
 
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setNewCA({ ...newCA, [name]: value });
  };
 
  const handleAddCA = async () => {
    try {
      if (!newCA.classes || !newCA.level) {
        setError("Classes and level are required fields");
        return;
      }
 
      if (editIndex !== null) {
        const recordId = CAList[editIndex].ID;
        await axios.put(`http://localhost:3002/api/CA/${recordId}`, newCA);
        const updatedCAList = [...CAList];
        updatedCAList[editIndex] = { ...newCA, ID: recordId };
        setCAList(updatedCAList);
      } else {
        const response = await axios.post("http://localhost:3002/api/CA", newCA);
        setCAList([...CAList, { ...newCA, ID: response.data.id }]);
      }
      handleClose();
    } catch (error) {
      console.error(error.response ? error.response.data : error.message);
      setError(editIndex !== null ? "Failed to update CA data" : "Failed to add CA data");
    }
  };
 
  const handleEditCA = (index) => {
    setNewCA(CAList[index]);
    setEditIndex(index);
    handleShow();
  };
 
  const handleDeleteCA = async (index) => {
    const CAId = CAList[index].ID;
    try {
      await axios.delete(`http://localhost:3002/api/CA/${CAId}`);
      setCAList(CAList.filter((_, i) => i !== index));
    } catch (error) {
      console.error("Error deleting CA data:", error);
      setError("Failed to delete CA data");
    }
  };
 
  return (
    <div className="place">
      <div className="containern my-5">
        <div className="service" style={{ textAlign: 'right' }}>
          <Button onClick={handleShow} style={{ backgroundColor: "#1976D2", color: "white" }}>
            Add New Data
          </Button>
        </div>
 
        <Modal show={show} onHide={handleClose} centered className="modl">
          <Modal.Header className="mh">
            <Modal.Title className="title">
              {editIndex !== null ? 'Edit CA Details' : 'Add CA Details'}
            </Modal.Title>
          </Modal.Header>
          <Modal.Body className="mob">
            <Form>
            <Form.Group controlId="formCAclasses">
  <Form.Label>Available Classes</Form.Label>
  <Form.Control
    as="select"
    name="classes"
    value={newCA.classes}
    onChange={handleInputChange}
  >
    <option value="">Select Papers</option>
    <option value="Online">Online</option>
    <option value="Offline">Offline</option>
    <option value="Hybrid">Hybrid (Online/Offline)</option>
    <option value="Evening">Evening Classes</option>
    <option value="Weekend">Weekend Classes</option>
    <option value="Full-Time">Full-Time</option>
    <option value="Part-Time">Part-Time</option>
    <option value="Intensive">Intensive</option>
    <option value="Modular">Modular</option>
    <option value="Self-Paced">Self-Paced</option>
  </Form.Control>
</Form.Group>
 
 
<Form.Group controlId="formCAlevel">
  <Form.Label>Which level do you wish to take?</Form.Label>
  <Form.Control
    as="select"
    name="level"
    value={newCA.level}
    onChange={handleInputChange}
  >
    <option value="">Select level</option>
    <option value="Foundation">CA Foundation</option>
    <option value="IPCC1">IPCC Group 1</option>
    <option value="IPCC2">IPCC Group 2</option>
    <option value="Inter1">CA Intermediate Group 1</option>
    <option value="Inter2">CA Intermediate Group 2</option>
    <option value="Final1">CA Final Group 1</option>
    <option value="Final2">CA Final Group 2</option>
    <option value="ATC">Accounting Technician Course (ATC)</option>
    <option value="CMA">Certified Management Accountant (CMA)</option>
    <option value="CFA">Chartered Financial Analyst (CFA)</option>
  </Form.Control>
</Form.Group>
 
 
<Form.Group controlId="formCAplan">
  <Form.Label>Plan to start</Form.Label>
  <Form.Control
    as="select"
    name="plan"
    value={newCA.plan}
    onChange={handleInputChange}
  >
    <option value="">Select Plan</option>
    <option value="immediately">Immediately</option>
    <option value="within_a_week">Within a Week</option>
    <option value="within_a_month">Within a Month</option>
    <option value="within_three_months">Within 3 Months</option>
    <option value="within_six_months">Within 6 Months</option>
    <option value="within_a_year">Within a Year</option>
    <option value="next_year">Next Year</option>
    <option value="unspecified">Unspecified</option>
    <option value="pending_approval">Pending Approval</option>
    <option value="on_hold">On Hold</option>
    <option value="completed">Completed</option>
  </Form.Control>
</Form.Group>
 
 
<Form.Group controlId="formCAneedtutor">
  <Form.Label>Following exams need a tutor</Form.Label>
  <Form.Control
    as="select"
    name="needtutor"
    value={newCA.needtutor}
    onChange={handleInputChange}
  >
    <option value="">Select Options</option>
    <option value="FundamentalsofAccounting">Fundamentals of Accounting</option>
    <option value="BusinessLaw">Business Law</option>
    <option value="FinancialManagement">Financial Management</option>
    <option value="Auditing">Auditing</option>
    <option value="Taxation">Taxation</option>
    <option value="CostAccounting">Cost Accounting</option>
    <option value="Economics">Economics</option>
    <option value="BusinessStatistics">Business Statistics</option>
    <option value="InformationTechnology">Information Technology</option>
    <option value="StrategicManagement">Strategic Management</option>
  </Form.Control>
</Form.Group>
 
 
<Form.Group controlId="formCAplantoexam">
  <Form.Label>Plan to take the exam</Form.Label>
  <Form.Control
    as="select"
    name="plantoexam"
    value={newCA.plantoexam}
    onChange={handleInputChange}
  >
    <option value="">Select an option</option>
    <option value="within1Month">Within 1 month</option>
    <option value="1To3Months">1 to 3 months</option>
    <option value="3To6Months">3 to 6 months</option>
    <option value="6To12Months">6 to 12 months</option>
    <option value="1To2Years">1 to 2 years</option>
    <option value="2To3Years">2 to 3 years</option>
    <option value="3To5Years">3 to 5 years</option>
    <option value="5To10Years">5 to 10 years</option>
    <option value="MoreThan10Years">More than 10 years</option>
    <option value="Unsure">Unsure</option>
  </Form.Control>
</Form.Group>
 
              {error && <p className="error-message">{error}</p>}
            </Form>
          </Modal.Body>
          <Modal.Footer>
            <Button variant="secondary" onClick={handleClose}>
              Close
            </Button>
            <Button variant="primary" onClick={handleAddCA}>
              {editIndex !== null ? 'Update' : 'Save Changes'}
            </Button>
          </Modal.Footer>
        </Modal>
 
        <div className="data-table">
          <Table striped bordered hover>
            <thead>
              <tr>
              <th>id</th>
                <th>Classes</th>
                <th>Level</th>
                <th>Plan</th>
                <th>Need Tutor</th>
                <th>Plan to Exam</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {CAList.map((ca, index) => (
                <tr key={index}>
                <td>{index+1}</td>
                  <td>{ca.classes}</td>
                  <td>{ca.level}</td>
                  <td>{ca.plan}</td>
                  <td>{ca.needtutor}</td>
                  <td>{ca.plantoexam}</td>
                  <td>
                    <Button
                      variant="info"
                      onClick={() => handleEditCA(index)}
                      className="mr-2"
                    >
                      Edit
                    </Button>
                    <Button
                      variant="danger"
                      onClick={() => handleDeleteCA(index)}
                    >
                      Delete
                    </Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </Table>
        </div>
      </div>
    </div>
  );
};
 
export default CA;
 
 
 