import React, { useState, useEffect } from 'react';
import { Modal, Button, Form, Table } from 'react-bootstrap';
import axios from 'axios';
import './Class10.css';
 
const PTE = () => {
  const [show, setShow] = useState(false);
  const [newptelan, setNewptelan] = useState({
    classes:'',
    plan:''
  });
  const [ptelanList, setptelanList] = useState([]);
  const [editIndex, setEditIndex] = useState(null);
  const [error, setError] = useState(null);
 
  useEffect(() => {
    fetchptelanData();
  }, []);
 
  const fetchptelanData = async () => {
    try {
      const response = await axios.get("http://localhost:3002/api/ptelan");
      console.log("Fetched data:", response.data);
      setptelanList(response.data);  
    } catch (error) {
      console.error("Error fetching ptelan data:", error);
    }
  };
  const handleClose = () => {
    setShow(false);
    setNewptelan({
        classes:'',
        plan:''
    });
    setEditIndex(null);
    setError(null);
  };
 
  const handleShow = () => {
    setShow(true);
  };
 
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setNewptelan({ ...newptelan, [name]: value });
  };
 
  const handleAddptelan = async () => {
    try {
      if (!newptelan.classes || !newptelan.plan) {
        setError("classes and plan are required fields");
        return;
      }
 
      if (editIndex !== null) {
        const record = ptelanList[editIndex];
        console.log("Record to be edited:", record);
        const recordId = record?.ID;
        console.log("Editing record with ID:", recordId);
 
        if (!recordId) {
          throw new Error("Record ID is not available");
        }
 
        await axios.put(`http://localhost:3002/api/ptelan/${recordId}`, newptelan);
        const updatedptelanList = [...ptelanList];
        updatedptelanList[editIndex] = { ...newptelan, ID: recordId };
        setptelanList(updatedptelanList);
      } else {
        const response = await axios.post("http://localhost:3002/api/ptelan", newptelan);
        setptelanList([...ptelanList, { ...newptelan, ID: response.data.id }]);
      }
      handleClose();
      fetchptelanData();
    } catch (error) {
      console.error(error.response ? error.response.data : error.message);
      setError(editIndex !== null ? "Failed to update ptelan data" : "Failed to add ptelan data");
    }
  };
  const handleEditptelan = (index) => {
    const { classes, plan } = ptelanList[index];
    setNewptelan({ classes, plan });
    setEditIndex(index);
    handleShow();
  };
  const handleDeleteptelan = async (index) => {
    const ptelanId = ptelanList[index].ID;
    try {
      await axios.delete(`http://localhost:3002/api/ptelan/${ptelanId}`);
      const updatedptelanList = ptelanList.filter((_, i) => i !== index);
      setptelanList(updatedptelanList);
    } catch (error) {
      console.error("Error deleting ptelan data:", error);
      setError("Failed to delete ptelan data");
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
            <Modal.Title className='title'>{editIndex !== null ? 'Editptelan Details' : 'Add ptelan Details'}</Modal.Title>
          </Modal.Header>
          <Modal.Body className='mob'>
            <Form>
              
 
              {/* <Form.Group controlId="formPTEBackgroundInfo">
                <Form.Label>Background Info</Form.Label>
                <Form.Control
                  as="select"
                  name="BackgroundInfo"
                  value={newPTE.BackgroundInfo}
                  onChange={handleInputChange}>
                  <option value="">Select Background Info</option>
                  <option value="Undergraduate">Undergraduate</option>
                  <option value="Graduate">Graduate</option>
                  <option value="Postgraduate">Postgraduate</option>
                </Form.Control>
              </Form.Group> */}
 
              <Form.Group controlId="formptelanavailableclasses">
  <Form.Label>Available Classes</Form.Label>
  <Form.Control
    as="select"
    name="classes"
    value={newptelan.classes}
    onChange={handleInputChange}
  >
    <option value="">Select Available Classes</option>
    <option value="PTE Academic Preparation">PTE Academic</option>
    <option value="PTE General Preparation">PTE General</option>
    <option value="PTE Speaking and Listening">PTE Speaking</option>
    <option value="PTE Reading">PTE Reading</option>
    <option value="PTE Writing">PTE Writing</option>
    <option value="PTE Test Strategies">PTE Test</option>
    <option value="PTE Mock Tests">PTE Mock Tests</option>
    <option value="PTE Vocabulary Building">PTE Vocabulary</option>
    <option value="PTE Listening Skills">PTE Skills</option>
    <option value="PTE Speaking Skills">PTE Speaking</option>
    <option value="PTE Writing Skills">PTE Writing Skills</option>
    <option value="PTE Reading Skills">PTE Reading</option>
    <option value="PTE Grammar and Usage">PTE Grammar</option>
    <option value="PTE Fluency and Pronunciation">PTE Fluency</option>
    <option value="PTE Study Skills">PTE Study</option>
    <option value="PTE for Immigration">PTE Immigration</option>
    <option value="PTE Academic Coaching">PTE Coaching</option>
    <option value="PTE Test Day Preparation">PTE Preparation</option>
    <option value="PTE Review Sessions">PTE Sessions</option>
    <option value="PTE Personalized Tutoring">PTE Tutoring</option>
  </Form.Control>
</Form.Group>
             <Form.Group controlId="formptelanPlanToStartCoaching">
  <Form.Label>Plan To Start Coaching</Form.Label>
  <Form.Control
    as="select"
    name="plan"
    value={newptelan.plan}
    onChange={handleInputChange}
  >
    <option value="">Select Plan to Start Coaching</option>
    <option value="Immediate">Immediate</option>
    <option value="Next Week">NextWeek</option>
    <option value="Next Month">NextMonth</option>
    <option value="In Two Weeks">InTwoWeeks</option>
    <option value="In Three Weeks">InThreeWeeks</option>
    <option value="In Four Weeks">InFourWeeks</option>
    <option value="In a Month">InaMonth</option>
    <option value="In Six Weeks">InSixWeeks</option>
    <option value="In Two Months">InTwoMonths</option>
    <option value="In Three Months">InThreeMonths</option>
    <option value="After Summer Break">After Break</option>
    <option value="Start of Next Quarter">Start Quarter</option>
    <option value="End of This Month">EndofThis Month</option>
    <option value="After Holiday Season">After Season</option>
    <option value="In January">In January</option>
    <option value="In February">In February</option>
    <option value="In March">In March</option>
    <option value="In April">In April</option>
    <option value="In May">In May</option>
    <option value="In June">In June</option>
  </Form.Control>
</Form.Group>

            </Form>
            {error && <p className="text-danger">{error}</p>}
          </Modal.Body>
          <Modal.Footer>
            <Button variant="secondary" onClick={handleClose}>Cancel</Button>
            <Button variant="primary" onClick={handleAddptelan}>
              {editIndex !== null ? 'Update Data' : 'Add New Data'}
            </Button>
          </Modal.Footer>
        </Modal>
        <div className="mt-4">
          {ptelanList.length > 0 ? (
            <Table striped bordered hover>
              <thead>
                <tr>
                  <th>S.NO</th>
                  <th>AvailableClasses</th>
                  <th>Plan To Start Coaching</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {ptelanList.map((ptelan, index) => (
                  <tr key={index}>
                    <td>{index + 1}</td>
                    <td>{ptelan.classes}</td>
                    <td>{ptelan.plan}</td>
                    <td className="text-right">
                      <Button variant="warning" onClick={() => handleEditptelan(index)}>Edit</Button>
                      <Button variant="danger" className="ml-2" onClick={() => handleDeleteptelan(index)}>Delete</Button>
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
 
export default PTE;
 