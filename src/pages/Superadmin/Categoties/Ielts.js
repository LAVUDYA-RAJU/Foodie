import React, { useState, useEffect } from 'react';
import { Modal, Button, Form, Table } from 'react-bootstrap';
import axios from 'axios';
import './Class10.css';

const Ielts = () => {
  const [show, setShow] = useState(false);
  const [newIelts, setNewIelts] = useState({
    Papers:'', 
    BackgroundInfo:'',
    PreviousAppearances:'', 
    SectionHelp:'', 
    TakeClasses:'', 
    PlanToStartCoaching:''
  });
  const [IeltsList, setIeltsList] = useState([]);
  const [editIndex, setEditIndex] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchIeltsData();
  }, []);

  const fetchIeltsData = async () => {
    try {
      const response = await axios.get("http://localhost:3002/api/Ielts");
      console.log("Fetched data:", response.data);
      setIeltsList(response.data);  
    } catch (error) {
      console.error("Error fetching Ielts data:", error);
    }
  };
  const handleClose = () => {
    setShow(false);
    setNewIelts({
      Papers:'', 
      BackgroundInfo:'',
      PreviousAppearances:'', 
      SectionHelp:'', 
      TakeClasses:'', 
      PlanToStartCoaching:''
    });
    setEditIndex(null);
    setError(null);
  };

  const handleShow = () => {
    setShow(true);
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setNewIelts({ ...newIelts, [name]: value });
  };

  const handleAddIelts = async () => {
    try {
      if (!newIelts.Papers || !newIelts.BackgroundInfo) {
        setError("Papers and BackgroundInfo are required fields");
        return;
      }
  
      if (editIndex !== null) {
        const record = IeltsList[editIndex];
        console.log("Record to be edited:", record);
        const recordId = record?.ID;
        console.log("Editing record with ID:", recordId);
  
        if (!recordId) {
          throw new Error("Record ID is not available");
        }
  
        await axios.put(`http://localhost:3002/api/Ielts/${recordId}`, newIelts);
        const updatedIeltsList = [...IeltsList];
        updatedIeltsList[editIndex] = { ...newIelts, ID: recordId };
        setIeltsList(updatedIeltsList);
      } else {
        const response = await axios.post("http://localhost:3002/api/Ielts", newIelts);
        setIeltsList([...IeltsList, { ...newIelts, ID: response.data.id }]);
      }
      handleClose();
      fetchIeltsData();
    } catch (error) {
      console.error(error.response ? error.response.data : error.message);
      setError(editIndex !== null ? "Failed to update Ielts data" : "Failed to add Ielts data");
    }
  };
  const handleEditIelts = (index) => {
    const { Papers, BackgroundInfo, PreviousAppearances, SectionHelp, TakeClasses, PlanToStartCoaching } = IeltsList[index];
    setNewIelts({ Papers, BackgroundInfo, PreviousAppearances, SectionHelp, TakeClasses, PlanToStartCoaching });
    setEditIndex(index);
    handleShow();
  };
  const handleDeleteIelts = async (index) => {
    const IeltsId = IeltsList[index].ID;
    try {
      await axios.delete(`http://localhost:3002/api/Ielts/${IeltsId}`);
      const updatedIeltsList = IeltsList.filter((_, i) => i !== index);
      setIeltsList(updatedIeltsList);
    } catch (error) {
      console.error("Error deleting Ielts data:", error);
      setError("Failed to delete Ielts data");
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
            <Modal.Title className='title'>{editIndex !== null ? 'EditIelts Details' : 'Add Ielts Details'}</Modal.Title>
          </Modal.Header>
          <Modal.Body className='mob'>
            <Form>
            <Form.Group controlId="formIeltsPapers">
  <Form.Label>Papers</Form.Label>
  <Form.Control
    as="select"
    name="Papers"
    value={newIelts.Papers}
    onChange={handleInputChange}>
    <option value="">Select Papers</option>
    <option value="General">General</option>
    <option value="Academic">Academic</option>
    <option value="Others">Others</option>
    <option value="Listening">Listening</option>
    <option value="Reading">Reading</option>
    <option value="Writing">Writing</option>
    <option value="Speaking">Speaking</option>
    <option value="Practice Test">Practice Test</option>
    <option value="Full Test">Full Test</option>
    <option value="Mock Test">Mock Test</option>
    <option value="Sample Papers">Sample Papers</option>
  </Form.Control>
</Form.Group>


<Form.Group controlId="formIeltsBackgroundInfo">
  <Form.Label>Background Info</Form.Label>
  <Form.Control
    as="select"
    name="BackgroundInfo"
    value={newIelts.BackgroundInfo}
    onChange={handleInputChange}
  >
    <option value="">Select Background Info</option>
    <option value="Undergraduate">Undergraduate</option>
    <option value="Graduate">Graduate</option>
    <option value="Postgraduate">Postgraduate</option>
    <option value="High School">High School</option>
    <option value="Diploma">Diploma</option>
    <option value="Associate Degree">Associate Degree</option>
    <option value="Master's Degree">Master's Degree</option>
    <option value="PhD">PhD</option>
    <option value="Professional Certification">Professional Certification</option>
    <option value="Other">Other</option>
  </Form.Control>
</Form.Group>


<Form.Group controlId="formIeltsPreviousAppearances">
  <Form.Label>Previous Appearances</Form.Label>
  <Form.Control
    as="select"
    name="PreviousAppearances"
    value={newIelts.PreviousAppearances}
    onChange={handleInputChange}
  >
    <option value="">Select Previous Appearances</option>
    <option value="None">None</option>
    <option value="1-2 Times">1-2 Times</option>
    <option value="3-4 Times">3-4 Times</option>
    <option value="5-6 Times">5-6 Times</option>
    <option value="More than 6 Times">More than 6 Times</option>
    <option value="Regularly (Monthly)">Regularly (Monthly)</option>
    <option value="Occasionally">Occasionally</option>
    <option value="Once a Year">Once a Year</option>
    <option value="Twice a Year">Twice a Year</option>
    <option value="Three Times a Year">Three Times a Year</option>
    <option value="Frequently">Frequently</option>
    <option value="As Needed">As Needed</option>
    <option value="I have lost count">I have lost count</option>
  </Form.Control>
</Form.Group>

<Form.Group controlId="formIeltsSectionHelp">
  <Form.Label>Section Help</Form.Label>
  <Form.Control
    as="select"
    name="SectionHelp"
    value={newIelts.SectionHelp}
    onChange={handleInputChange}
  >
    <option value="">Select Section Help</option>
    <option value="Reading">Reading</option>
    <option value="Writing">Writing</option>
    <option value="Listening">Listening</option>
    <option value="Speaking">Speaking</option>
    <option value="Grammar">Grammar</option>
    <option value="Vocabulary">Vocabulary</option>
    <option value="Test Strategies">Test Strategies</option>
    <option value="Time Management">Time Management</option>
    <option value="Mock Tests">Mock Tests</option>
    <option value="Pronunciation">Pronunciation</option>
    <option value="Essay Writing">Essay Writing</option>
    <option value="Reading Comprehension">Reading Comprehension</option>
    <option value="Listening Skills">Listening Skills</option>
    <option value="Speaking Fluency">Speaking Fluency</option>
    <option value="Task Achievement">Task Achievement</option>
    <option value="Coherence and Cohesion">Coherence and Cohesion</option>
    <option value="Idiomatic Expressions">Idiomatic Expressions</option>
    <option value="Academic Writing">Academic Writing</option>
    <option value="General Training Writing">General Training Writing</option>
    <option value="Study Techniques">Study Techniques</option>
  </Form.Control>
</Form.Group>

<Form.Group controlId="formIeltsTakeClasses">
  <Form.Label>Take Classes</Form.Label>
  <Form.Control
    as="select"
    name="TakeClasses"
    value={newIelts.TakeClasses}
    onChange={handleInputChange}
  >
    <option value="">Select Take Classes</option>
    <option value="Online">Online</option>
    <option value="Offline">Offline</option>
    <option value="Hybrid">Hybrid</option>
    <option value="One-on-One">One-on-One</option>
    <option value="Group Class">Group Class</option>
    <option value="Weekend Classes">Weekend Classes</option>
    <option value="Weekday Classes">Weekday Classes</option>
    <option value="Evening Classes">Evening Classes</option>
    <option value="Morning Classes">Morning Classes</option>
    <option value="Intensive Course">Intensive Course</option>
    <option value="Short-term Course">Short-term Course</option>
    <option value="Long-term Course">Long-term Course</option>
    <option value="Test Preparation Course">Test Preparation Course</option>
    <option value="Private Tutoring">Private Tutoring</option>
    <option value="Corporate Training">Corporate Training</option>
    <option value="Distance Learning">Distance Learning</option>
    <option value="Self-Paced Learning">Self-Paced Learning</option>
    <option value="Supplementary Classes">Supplementary Classes</option>
    <option value="Crash Course">Crash Course</option>
    <option value="E-Learning Modules">E-Learning Modules</option>
    <option value="Workshops">Workshops</option>
  </Form.Control>
</Form.Group>

<Form.Group controlId="formIeltsPlanToStartCoaching">
  <Form.Label>Plan To Start Coaching</Form.Label>
  <Form.Control
    as="select"
    name="PlanToStartCoaching"
    value={newIelts.PlanToStartCoaching}
    onChange={handleInputChange}
  >
    <option value="">Select Plan to Start Coaching</option>
    <option value="Immediate">Immediate</option>
    <option value="Next Week">Next Week</option>
    <option value="Next Month">Next Month</option>
    <option value="In 2 Months">In 2 Months</option>
    <option value="In 3 Months">In 3 Months</option>
    <option value="In 4 Months">In 4 Months</option>
    <option value="In 5 Months">In 5 Months</option>
    <option value="In 6 Months">In 6 Months</option>
    <option value="In 7 Months">In 7 Months</option>
    <option value="In 8 Months">In 8 Months</option>
    <option value="In 9 Months">In 9 Months</option>
    <option value="In 10 Months">In 10 Months</option>
    <option value="In 11 Months">In 11 Months</option>
    <option value="Next Semester">Next Semester</option>
    <option value="Next Year">Next Year</option>
    <option value="After Summer">After Summer</option>
    <option value="After Fall">After Fall</option>
    <option value="After Winter">After Winter</option>
    <option value="After Holiday Break">After Holiday Break</option>
    <option value="Not Sure">Not Sure</option>
  </Form.Control>
</Form.Group>

            </Form>
            {error && <p className="text-danger">{error}</p>}
          </Modal.Body>
          <Modal.Footer>
            <Button variant="secondary" onClick={handleClose}>Cancel</Button>
            <Button variant="primary" onClick={handleAddIelts}>
              {editIndex !== null ? 'Update Data' : 'Add New Data'}
            </Button>
          </Modal.Footer>
        </Modal>
        <div className="mt-4">
          {IeltsList.length > 0 ? (
            <Table striped bordered hover>
              <thead>
                <tr>
                  <th>S.NO</th>
                  <th>Papers</th>
                  <th>Background Info</th>
                  <th>Previous Appearances</th>
                  <th>Section Help</th>
                  <th>Take Classes</th>
                  <th>Plan To Start Coaching</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {IeltsList.map((Ielts, index) => (
                  <tr key={index}>
                    <td>{index + 1}</td>
                    <td>{Ielts.Papers}</td>
                    <td>{Ielts.BackgroundInfo}</td>
                    <td>{Ielts.PreviousAppearances}</td>
                    <td>{Ielts.SectionHelp}</td>
                    <td>{Ielts.TakeClasses}</td>
                    <td>{Ielts.PlanToStartCoaching}</td>
                    <td className="text-right">
                      <Button variant="warning" onClick={() => handleEditIelts(index)}>Edit</Button>
                      <Button variant="danger" className="ml-2" onClick={() => handleDeleteIelts(index)}>Delete</Button>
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

export default Ielts;
