import React, { useState, useEffect } from 'react';
import { Modal, Button, Form, Table } from 'react-bootstrap';
import axios from 'axios';
import './Class10.css';
 
const SpokenEng = () => {
  const [show, setShow] = useState(false);
  const [newSpokenEng, setNewSpokenEng] = useState({
    Language: '',
    level: '',
    AgeGroup: '',
    PlanToStart: '',
    AvailableClasses: ''
  });
  const [spokenEngList, setSpokenEngList] = useState([]);
  const [editIndex, setEditIndex] = useState(null);
  const [error, setError] = useState(null);
 
  useEffect(() => {
    fetchSpokenEngData();
  }, []);
 
  const fetchSpokenEngData = async () => {
    try {
      const response = await axios.get("http://localhost:3002/api/get/SpokenEng");
      setSpokenEngList(response.data);
    } catch (error) {
      console.error("Error fetching SpokenEng data:", error);
      setError("Failed to fetch SpokenEng data");
    }
  };
 
  const handleClose = () => {
    setShow(false);
    setNewSpokenEng({
        Language: '',
        level: '',
        AgeGroup: '',
        PlanToStart: '',
        AvailableClasses: ''
    });
    setEditIndex(null);
    setError(null);
  };
 
  const handleShow = () => {
    setShow(true);
  };
 
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setNewSpokenEng({ ...newSpokenEng, [name]: value });
  };
 
  const handleAddSpokenEng = async () => {
    try {
      if (!newSpokenEng.Language || !newSpokenEng.level) {
        setError("Language and level are required fields");
        return;
      }
 
      if (editIndex !== null) {
        await axios.put(`http://localhost:3002/api/SpokenEng/${spokenEngList[editIndex].ID}`, newSpokenEng);
        const updatedSpokenEngList = [...spokenEngList];
        updatedSpokenEngList[editIndex] = newSpokenEng;
        setSpokenEngList(updatedSpokenEngList);
      } else {
        const response = await axios.post("http://localhost:3002/api/SpokenEng", newSpokenEng);
        setSpokenEngList([...spokenEngList, response.data]);
      }
      handleClose();
      fetchSpokenEngData();
    } catch (error) {
      console.error(error.response ? error.response.data : error.message);
      setError(editIndex !== null ? "Failed to update SpokenEng data" : "Failed to add SpokenEng data");
    }
  };
 
  const handleEditSpokenEng = (index) => {
    const { Language, level, AgeGroup, PlanToStart, AvailableClasses } = spokenEngList[index];
    setNewSpokenEng({ Language, level, AgeGroup, PlanToStart, AvailableClasses });
    setEditIndex(index);
    handleShow();
  };
 
  const handleDeleteSpokenEng = async (index) => {
    const spokenEngId = spokenEngList[index].ID;
    try {
      await axios.delete(`http://localhost:3002/api/SpokenEng/${spokenEngId}`);
      const updatedSpokenEngList = spokenEngList.filter((_, i) => i !== index);
      setSpokenEngList(updatedSpokenEngList);
    } catch (error) {
      console.error("Error deleting spokenEng data:", error);
      setError("Failed to delete SpokenEng data");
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
            <Modal.Title className='title'>{editIndex !== null ? 'Edit SpokenEng Details' : 'Add SpokenEng Details'}</Modal.Title>
          </Modal.Header>
          <Modal.Body className='mob'>
            <Form>
            <Form.Group controlId="formSpokenEngLanguage">
  <Form.Label>Language</Form.Label>
  <Form.Select
    name="Language"
    value={newSpokenEng.Language}
    onChange={handleInputChange}
  >
    <option value="">Select Language</option>
    <option value="English">English</option>
    <option value="Spanish">Spanish</option>
    <option value="French">French</option>
    <option value="German">German</option>
    <option value="Mandarin">Mandarin</option>
    <option value="Hindi">Hindi</option>
    <option value="Arabic">Arabic</option>
    <option value="Russian">Russian</option>
    <option value="Japanese">Japanese</option>
    <option value="Korean">Korean</option>
    <option value="Italian">Italian</option>
    <option value="Portuguese">Portuguese</option>
    <option value="Turkish">Turkish</option>
    <option value="Dutch">Dutch</option>
    <option value="Swedish">Swedish</option>
    <option value="Norwegian">Norwegian</option>
    <option value="Danish">Danish</option>
    <option value="Finnish">Finnish</option>
    <option value="Thai">Thai</option>
    <option value="Vietnamese">Vietnamese</option>
    <option value="Bengali">Bengali</option>
    <option value="Other">Other</option>
  </Form.Select>
</Form.Group>

 
<Form.Group controlId="formSpokenEnglevel">
  <Form.Label>Level</Form.Label>
  <Form.Control
    as="select"
    name="level"
    value={newSpokenEng.level}
    onChange={handleInputChange}
  >
    <option value="">Select an option</option>
    <option value="Absolute Beginner">Absolute Beginner</option>
    <option value="Beginner">Beginner</option>
    <option value="Elementary">Elementary</option>
    <option value="Pre-Intermediate">Pre-Intermediate</option>
    <option value="Intermediate">Intermediate</option>
    <option value="Upper-Intermediate">Upper-Intermediate</option>
    <option value="Advanced">Advanced</option>
    <option value="Proficient">Proficient</option>
    <option value="Fluent">Fluent</option>
    <option value="Near-Native">Near-Native</option>
    <option value="Native">Native</option>
    <option value="Expert">Expert</option>
    <option value="C2 (Mastery)">C2 (Mastery)</option>
    <option value="C1 (Advanced)">C1 (Advanced)</option>
    <option value="B2 (Upper-Intermediate)">B2 (Upper-Intermediate)</option>
    <option value="B1 (Intermediate)">B1 (Intermediate)</option>
    <option value="A2 (Elementary)">A2 (Elementary)</option>
    <option value="A1 (Beginner)">A1 (Beginner)</option>
  </Form.Control>
</Form.Group>

 
<Form.Group controlId="formSpokenEngAgeGroup">
  <Form.Label>Age Group</Form.Label>
  <Form.Control
    as="select"
    name="AgeGroup"
    value={newSpokenEng.AgeGroup}
    onChange={handleInputChange}
  >
    <option value="">Select an option</option>
    <option value="Below 10Yrs">Below 10 Yrs</option>
    <option value="10Yrs to 12Yrs">10 Yrs to 12 Yrs</option>
    <option value="13Yrs to 15Yrs">13 Yrs to 15 Yrs</option>
    <option value="16Yrs to 18Yrs">16 Yrs to 18 Yrs</option>
    <option value="19Yrs to 25Yrs">19 Yrs to 25 Yrs</option>
    <option value="26Yrs to 30Yrs">26 Yrs to 30 Yrs</option>
    <option value="31Yrs to 35Yrs">31 Yrs to 35 Yrs</option>
    <option value="36Yrs to 40Yrs">36 Yrs to 40 Yrs</option>
    <option value="41Yrs to 45Yrs">41 Yrs to 45 Yrs</option>
    <option value="46Yrs to 50Yrs">46 Yrs to 50 Yrs</option>
    <option value="51Yrs to 55Yrs">51 Yrs to 55 Yrs</option>
    <option value="56Yrs to 60Yrs">56 Yrs to 60 Yrs</option>
    <option value="61Yrs and above">61 Yrs and above</option>
  </Form.Control>
</Form.Group>

 
<Form.Group controlId="formSpokenEngPlanToStart">
  <Form.Label>Plan To Start</Form.Label>
  <Form.Control
    as="select"
    name="PlanToStart"
    value={newSpokenEng.PlanToStart}
    onChange={handleInputChange}
  >
    <option value="">Select an option</option>
    <option value="Immediate">Immediate</option>
    <option value="Next Week">Next Week</option>
    <option value="Next Month">Next Month</option>
    <option value="In 2 Months">In 2 Months</option>
    <option value="In 3 Months">In 3 Months</option>
    <option value="Next Quarter">Next Quarter</option>
    <option value="Next Semester">Next Semester</option>
    <option value="Next Year">Next Year</option>
    <option value="Undecided">Undecided</option>
  </Form.Control>
</Form.Group>

 
<Form.Group controlId="formSpokenEngAvailableClasses">
  <Form.Label>Available Classes</Form.Label>
  <Form.Control
    as="select"
    name="AvailableClasses"
    value={newSpokenEng.AvailableClasses}
    onChange={handleInputChange}
  >
    <option value="">Select an option</option>
    <option value="Online">Online</option>
    <option value="Offline">Offline</option>
    <option value="Hybrid">Hybrid</option>
    <option value="Weekend">Weekend</option>
    <option value="Evening">Evening</option>
    <option value="Private">Private</option>
    <option value="Group">Group</option>
    <option value="Short-Term">Short-Term</option>
    <option value="Long-Term">Long-Term</option>
    <option value="Intensive">Intensive</option>
    <option value="Conversational">Conversational</option>
    <option value="Business English">Business English</option>
    <option value="Exam Preparation">Exam Preparation</option>
    <option value="Academic English">Academic English</option>
    <option value="Children's Classes">Children's Classes</option>
    <option value="Adult Classes">Adult Classes</option>
  </Form.Control>
</Form.Group>

            </Form>
            {error && <p className="text-danger">{error}</p>}
          </Modal.Body>
          <Modal.Footer>
            <Button variant="secondary" onClick={handleClose}>Cancel</Button>
            <Button variant="primary" onClick={handleAddSpokenEng}>
              {editIndex !== null ? 'Update Data' : 'Add New Data'}
            </Button>
          </Modal.Footer>
        </Modal>
 
        <div className="mt-4">
          {spokenEngList.length > 0 ? (
            <Table striped bordered hover>
              <thead>
                <tr>
                  <th>S.NO</th>
                  <th>Language</th>
                  <th>level</th>
                  <th>AgeGroup</th>
                  <th>PlanToStart</th>
                  <th>AvailableClasses</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {spokenEngList.map((SpokenEng, index) => (
                  <tr key={index}>
                    <td>{index + 1}</td>
                    <td>{SpokenEng.Language}</td>
                    <td>{SpokenEng.level}</td>
                    <td>{SpokenEng.AgeGroup}</td>
                    <td>{SpokenEng.PlanToStart}</td>
                    <td>{SpokenEng.AvailableClasses}</td>
                    <td className="text-right">
                      <Button variant="warning" onClick={() => handleEditSpokenEng(index)}>Edit</Button>
                      <Button variant="danger" className="ml-2" onClick={() => handleDeleteSpokenEng(index)}>Delete</Button>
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
 
export default SpokenEng;
 