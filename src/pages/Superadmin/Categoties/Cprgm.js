import React, { useState, useEffect } from 'react';
import { Modal, Button, Form, Table } from 'react-bootstrap';
import axios from 'axios';
import './Class10.css';
 
const Cprgm = () => {
  const [show, setShow] = useState(false);
  const [newCprgm, setNewCprgm] = useState({
    InterestArea: '',
    StartTimeline: '',
    AvailableSessionTypes: '',
    AttendanceMode: ''
  });
  const [cprgmList, setCprgmList] = useState([]);
  const [editIndex, setEditIndex] = useState(null);
  const [error, setError] = useState(null);
 
  useEffect(() => {
    fetchCprgmData();
  }, []);
 
  const fetchCprgmData = async () => {
    try {
      const response = await axios.get("http://localhost:3002/api/get/Cprgm");
      console.log("Fetched data:", response.data);
      setCprgmList(response.data);
    } catch (error) {
      console.error("Error fetching Cprgm data:", error);
      setError("Failed to fetch Cprgm data");
    }
  };
 
 
 
 
  const handleClose = () => {
    setShow(false);
    setNewCprgm({
      InterestArea: '',
      StartTimeline: '',
      AvailableSessionTypes: '',
      AttendanceMode: ''
    });
    setEditIndex(null);
    setError(null);
  };
 
  const handleShow = () => {
    setShow(true);
  };
 
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setNewCprgm({ ...newCprgm, [name]: value });
  };
 
  const handleAddCprgm = async () => {
    try {
      if (!newCprgm.InterestArea || !newCprgm.StartTimeline) {
        setError("InterestArea and StartTimeline are required fields");
        return;
      }
      if (editIndex !== null) {
        await axios.put(`http://localhost:3002/api/Cprgm/${cprgmList[editIndex].ID}`, newCprgm);
        const updatedCprgmList = [...cprgmList];
        updatedCprgmList[editIndex] = { ...newCprgm, ID: cprgmList[editIndex].ID };
        setCprgmList(updatedCprgmList);
      } else {
        const response = await axios.post("http://localhost:3002/api/Cprgm", newCprgm);
        setCprgmList([...cprgmList, { ...newCprgm, ID: response.data.id }]);
      }
      handleClose();
      fetchCprgmData();
    } catch (error) {
      console.error(error.response ? error.response.data : error.message);
      setError(editIndex !== null ? "Failed to update Cprgm data" : "Failed to add Cprgm data");
    }
  };
 
  const handleEditCprgm = (index) => {
    const { InterestArea, StartTimeline, AvailableSessionTypes, AttendanceMode } = cprgmList[index];
    setNewCprgm({ InterestArea, StartTimeline, AvailableSessionTypes, AttendanceMode });
    setEditIndex(index);
    handleShow();
  };
 
  const handleDeleteCprgm = async (index) => {
    const cprgmId = cprgmList[index].ID;
    try {
      await axios.delete(`http://localhost:3002/api/Cprgm/${cprgmId}`);
      const updatedCprgmList = cprgmList.filter((_, i) => i !== index);
      setCprgmList(updatedCprgmList);
    } catch (error) {
      console.error("Error deleting Cprgm data:", error);
      setError("Failed to delete Cprgm data");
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
            <Modal.Title className='title'>{editIndex !== null ? 'Edit Cprgm Details' : 'Add Cprgm Details'}</Modal.Title>
          </Modal.Header>
          <Modal.Body className='mob'>
            <Form>
            <Form.Group controlId="formCprgmInterestArea">
  <Form.Label>Interest Area</Form.Label>
  <Form.Control
    as="select"
    name="InterestArea"
    value={newCprgm.InterestArea}
    onChange={handleInputChange}
  >
    <option value="">Select an option</option>
    <option value="C-Program">C-Program</option>
    <option value="AdvanceC-Program">AdvanceC-Program</option>
    <option value="C++">C++</option>
    <option value="Java">Java</option>
    <option value="Python">Python</option>
    <option value="JavaScript">JavaScript</option>
    <option value="Ruby">Ruby</option>
    <option value="PHP">PHP</option>
    <option value="SQL">SQL</option>
    <option value="Web Development">Web Development</option>
    <option value="Data Science">Data Science</option>
    <option value="Machine Learning">Machine Learning</option>
    <option value="Artificial Intelligence">Artificial Intelligence</option>
    <option value="Mobile Development">Mobile Development</option>
    <option value="Cloud Computing">Cloud Computing</option>
    <option value="Blockchain">Blockchain</option>
    <option value="Cybersecurity">Cybersecurity</option>
    <option value="Game Development">Game Development</option>
    <option value="Internet of Things (IoT)">Internet of Things (IoT)</option>
    <option value="DevOps">DevOps</option>
  </Form.Control>
</Form.Group>
 
 
<Form.Group controlId="formCprgmStartTimeline">
  <Form.Label>Start Timeline</Form.Label>
  <Form.Control
    as="select"
    name="StartTimeline"
    value={newCprgm.StartTimeline}
    onChange={handleInputChange}
  >
    <option value="">Select an option</option>
    <option value="Immediate">Immediate</option>
    <option value="15-Days">15-Days</option>
    <option value="Next Week">Next Week</option>
    <option value="Next Month">Next Month</option>
    <option value="In 3 Months">In 3 Months</option>
    <option value="In 6 Months">In 6 Months</option>
    <option value="In 1 Year">In 1 Year</option>
    <option value="Flexible">Flexible</option>
    <option value="Quarterly">Quarterly</option>
    <option value="Biannual">Biannual</option>
    <option value="Annual">Annual</option>
    <option value="TBD">To Be Determined</option>
  </Form.Control>
</Form.Group>
 
<Form.Group controlId="formCprgmAvailableSessionTypes">
  <Form.Label>Available Session Types</Form.Label>
  <Form.Control
    as="select"
    name="AvailableSessionTypes"
    value={newCprgm.AvailableSessionTypes}
    onChange={handleInputChange}
  >
    <option value="">Select an option</option>
    <option value="Private">Private</option>
    <option value="Group">Group</option>
    <option value="One-on-One">One-on-One</option>
    <option value="Workshop">Workshop</option>
    <option value="Seminar">Seminar</option>
    <option value="Lecture Series">Lecture Series</option>
    <option value="Lab Sessions">Lab Sessions</option>
    <option value="Field Work">Field Work</option>
    <option value="Online Course">Online Course</option>
    <option value="In-person Course">In-person Course</option>
    <option value="Bootcamp">Bootcamp</option>
    <option value="Roundtable">Roundtable</option>
    <option value="Panel Discussion">Panel Discussion</option>
    <option value="Certification Exam Prep">Certification Exam Prep</option>
    <option value="Mentorship">Mentorship</option>
    <option value="Case Studies">Case Studies</option>
  </Form.Control>
</Form.Group>
 
 
<Form.Group controlId="formCprgmAttendanceMode">
  <Form.Label>Attendance Mode</Form.Label>
  <Form.Control
    as="select"
    name="AttendanceMode"
    value={newCprgm.AttendanceMode}
    onChange={handleInputChange}
  >
    <option value="">Select an option</option>
    <option value="Online">Online</option>
    <option value="Offline">Offline</option>
    <option value="Hybrid">Hybrid</option>
    <option value="Self-paced">Self-paced</option>
    <option value="Blended Learning">Blended Learning</option>
    <option value="Evening">Evening</option>
    <option value="Weekend">Weekend</option>
    <option value="Flexible">Flexible</option>
    <option value="On-Demand">On-Demand</option>
    <option value="Live">Live</option>
    <option value="Recorded">Recorded</option>
    <option value="Asynchronous">Asynchronous</option>
    <option value="Synchronous">Synchronous</option>
    <option value="Seminar">Seminar</option>
  </Form.Control>
</Form.Group>
 
            </Form>
            {error && <p className="text-danger">{error}</p>}
          </Modal.Body>
          <Modal.Footer>
            <Button variant="secondary" onClick={handleClose}>Cancel</Button>
            <Button variant="primary" onClick={handleAddCprgm}>
              {editIndex !== null ? 'Update Data' : 'Add New Data'}
            </Button>
          </Modal.Footer>
        </Modal>
        <div className="mt-4">
          {cprgmList.length > 0 ? (
            <Table striped bordered hover>
              <thead>
                <tr>
                  <th>S.NO</th>
                  <th>Interest Area</th>
                  <th>Start Timeline</th>
                  <th>Available Session Types</th>
                  <th>Attendance Mode</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {cprgmList.map((Cprgm, index) => (
                  <tr key={index}>
                    <td>{index + 1}</td>
                    <td>{Cprgm.InterestArea}</td>
                    <td>{Cprgm.StartTimeline}</td>
                    <td>{Cprgm.AvailableSessionTypes}</td>
                    <td>{Cprgm.AttendanceMode}</td>
                    <td className="text-right">
                      <Button variant="warning" onClick={() => handleEditCprgm(index)}>Edit</Button>
                      <Button variant="danger" className="ml-2" onClick={() => handleDeleteCprgm(index)}>Delete</Button>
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
 
export default Cprgm;
 
 