import React, { useState, useEffect } from 'react';
import { Modal, Button, Form, Table } from 'react-bootstrap';
import axios from 'axios';
import './Class10.css';
 
const Class10 = () => {
  const [show, setShow] = useState(false);
  const [newClass10, setNewClass10] = useState({
    Board: '',
    Subject: '',
    GroupSessions: '',
    Fee: '',
    AvailableClasses: '',
    Plantostart: ''
  });
  const [class10List, setClass10List] = useState([]);
  const [editIndex, setEditIndex] = useState(null);
  const [error, setError] = useState(null);
 
  useEffect(() => {
    fetchClass10Data();
  }, []);
 
  const fetchClass10Data = async () => {
    try {
      const response = await axios.get("http://localhost:3002/api/get/class10");
      setClass10List(response.data);
    } catch (error) {
      console.error("Error fetching class10 data:", error);
      setError("Failed to fetch Class10 data");
    }
  };
 
  const handleClose = () => {
    setShow(false);
    setNewClass10({
      Board: '',
      Subject: '',
      GroupSessions: '',
      Fee: '',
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
    setNewClass10({ ...newClass10, [name]: value });
  };
 
  const handleAddClass10 = async () => {
    try {
 
      // Validate required fields before sending the request
      if (!newClass10.Board || !newClass10.Subject) {
        setError("Board and Subject are required fields");
        return;
      }
 
      if (editIndex !== null) {
        // Update existing record
        await axios.put(`http://localhost:3002/api/class10/${class10List[editIndex].ID}`, newClass10);
        // Update the local state after successful update
        const updatedClass10List = [...class10List];
        updatedClass10List[editIndex] = newClass10;
        setClass10List(updatedClass10List);
      } else {
        // Add new record
        const response = await axios.post("http://localhost:3002/api/class10", newClass10);
        setClass10List([...class10List, response.data]); // Update the local state with new data
      }
      handleClose(); // Close the modal after successful submission
      fetchClass10Data(); // Fetch the updated data
    } catch (error) {
      console.error(error.response ? error.response.data : error.message);
      setError(editIndex !== null ? "Failed to update Class10 data" : "Failed to add Class10 data");
    }
  };
 
 
  const handleEditClass10 = (index) => {
    const { Board, Subject, GroupSessions, Fee, AvailableClasses, Plantostart } = class10List[index];
    setNewClass10({ Board: Board, Subject: Subject, GroupSessions:GroupSessions, Fee: Fee, AvailableClasses:AvailableClasses, Plantostart:Plantostart });
    setEditIndex(index);
    handleShow();
  };
 
  const handleDeleteClass10 = async (index) => {
    const class10Id = class10List[index].ID;
    try {
      await axios.delete(`http://localhost:3002/api/class10/${class10Id}`);
      const updatedClass10List = class10List.filter((_, i) => i !== index);
      setClass10List(updatedClass10List);
    } catch (error) {
      console.error("Error deleting class10 data:", error);
      setError("Failed to delete Class10 data");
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
            <Modal.Title className='title'>{editIndex !== null ? 'Edit Class10 Details' : 'Add Class10 Details'}</Modal.Title>
          </Modal.Header>
          <Modal.Body className='mob'>
            <Form>
              <Form.Group controlId="formClass10Board">
                <Form.Label>Board</Form.Label>
                <Form.Control
                  type="text"
                  placeholder="Enter board"
                  name="Board"
                  value={newClass10.Board}
                  onChange={handleInputChange}
                />
              </Form.Group>
              <Form.Group controlId="formClass10Subject">
                <Form.Label>Subject</Form.Label>
                <Form.Control
                  type="text"
                  placeholder="Enter subject"
                  name="Subject"
                  value={newClass10.Subject}
                  onChange={handleInputChange}
                />
              </Form.Group>
              <Form.Group controlId="formClass10GroupSessions">
  <Form.Label>Group Sessions</Form.Label>
  <Form.Control
    as="select"
    name="GroupSessions"
    value={newClass10.GroupSessions}
    onChange={handleInputChange}
  >
    <option value="">Select an option</option>
    <option value="Morning">Morning</option>
    <option value="Afternoon">Afternoon</option>
    <option value="Evening">Evening</option>
  </Form.Control>
</Form.Group>
 
              <Form.Group controlId="formClass10Fee">
                <Form.Label>Fee</Form.Label>
                <Form.Control
                  type="text"
                  placeholder="Enter fee"
                  name="Fee"
                  value={newClass10.Fee}
                  onChange={handleInputChange}
                />
              </Form.Group>
              <Form.Group controlId="formClass10AvailableClasses">
  <Form.Label>Available Classes</Form.Label>
  <Form.Control
    as="select"
    name="AvailableClasses"
    value={newClass10.AvailableClasses}
    onChange={handleInputChange}
  >
    <option value="">Select an option</option>
    <option value="Online">Online</option>
    <option value="Offline">Offline</option>
  </Form.Control>
</Form.Group>
 
<Form.Group controlId="formClass10Plantostart">
  <Form.Label>Plantostart</Form.Label>
  <Form.Control
    as="select"
    name="Plantostart"
    value={newClass10.Plantostart}
    onChange={handleInputChange}
  >
    <option value="">Select an option</option>
    <option value="Immediate">Immediate</option>
    <option value="Next Week">15-Days</option>
    <option value="Next Week">Next Week</option>
    <option value="Next Month">Next Month</option>
  </Form.Control>
</Form.Group>
 
            </Form>
            {error && <p className="text-danger">{error}</p>}
          </Modal.Body>
          <Modal.Footer>
            <Button variant="secondary" onClick={handleClose}>Cancel</Button>
            <Button variant="primary" onClick={handleAddClass10}>
              {editIndex !== null ? 'Update Data' : 'Add New Data'}
            </Button>
          </Modal.Footer>
        </Modal>
        <div className="mt-4">
          {class10List.length > 0 ? (
            <Table striped bordered hover>
              <thead>
                <tr>
                  <th>S.NO</th>
                  <th>Board</th>
                  <th>Subject</th>
                  <th>GroupSessions</th>
                  <th>Fee</th>
                  <th>AvailableClasses</th>
                  <th>Plantostart</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {class10List.map((class10, index) => (
                  <tr key={index}>
                    <td>{index + 1}</td>
                    <td>{class10.Board}</td>
                    <td>{class10.Subject}</td>
                    <td>{class10.GroupSessions}</td>
                    <td>{class10.Fee}</td>
                    <td>{class10.AvailableClasses}</td>
                    <td>{class10.Plantostart}</td>
                    <td className="text-right">
                      <Button variant="warning" onClick={() => handleEditClass10(index)}>Edit</Button>
                      <Button variant="danger" className="ml-2" onClick={() => handleDeleteClass10(index)}>Delete</Button>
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
 
export default Class10;
 