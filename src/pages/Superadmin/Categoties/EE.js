import React, { useState, useEffect } from 'react';
import { Modal, Button, Form, Table } from 'react-bootstrap';
import axios from 'axios';
import './Class10.css';
 
const EE = () => {
  const [show, setShow] = useState(false);
  const [newEE, setNewEE] = useState({
    availableclasses: '',
    types: '',
    plan: '',
    needtutor: ''
  });
  const [EEList, setEEList] = useState([]);
  const [editIndex, setEditIndex] = useState(null); // To track the index of the item being edited
  const [error, setError] = useState(null);
 
  useEffect(() => {
    fetchEEData();
  }, []);
 
  const fetchEEData = async () => {
    try {
      const response = await axios.get("http://localhost:3002/api/get/EE");
      console.log("Fetched data:", response.data);
      setEEList(response.data);
    } catch (error) {
      console.error("Error fetching EE data:", error);
      setError("Failed to fetch EE data");
    }
  };
 
  const handleClose = () => {
    setShow(false);
    setNewEE({
      availableclasses: '',
      types: '',
      plan: '',
      needtutor: ''
    });
    setEditIndex(null);
    setError(null);
  };
 
  const handleShow = () => {
    setShow(true);
  };
 
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setNewEE({ ...newEE, [name]: value });
  };
 
  const handleAddEE = async () => {
    try {
      if (!newEE.availableclasses || !newEE.types) {
        setError("Available classes and types are required fields");
        return;
      }
 
      if (editIndex !== null) {
        // Update existing record
        const recordId = EEList[editIndex].ID; // Ensure the ID is correctly fetched
        await axios.put(`http://localhost:3002/api/EE/${recordId}`, newEE);
        const updatedEEList = [...EEList];
        updatedEEList[editIndex] = { ...newEE, ID: recordId };
        setEEList(updatedEEList);
      } else {
        // Add new record
        const response = await axios.post("http://localhost:3002/api/EE", newEE);
        setEEList([...EEList, { ...newEE, ID: response.data.id }]);
      }
 
      handleClose();
    } catch (error) {
      console.error(error.response ? error.response.data : error.message);
      setError(editIndex !== null ? "Failed to update EE data" : "Failed to add EE data");
    }
  };
 
  const handleEditEE = (index) => {
    const selectedEE = EEList[index];
    setNewEE({
      availableclasses: selectedEE.availableclasses,
      types: selectedEE.types,
      plan: selectedEE.plan,
      needtutor: selectedEE.needtutor
    });
    setEditIndex(index);
    handleShow();
  };
 
  const handleDeleteEE = async (index) => {
    const EEId = EEList[index].ID;
    try {
      await axios.delete(`http://localhost:3002/api/EE/${EEId}`);
      const updatedEEList = EEList.filter((_, i) => i !== index);
      setEEList(updatedEEList);
    } catch (error) {
      console.error("Error deleting EE data:", error);
      setError("Failed to delete EE data");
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
            <Modal.Title className='title'>{editIndex !== null ? 'Edit EE Details' : 'Add EE Details'}</Modal.Title>
          </Modal.Header>
          <Modal.Body className='mob'>
            <Form>
              {/* Available Classes */}
              <Form.Group controlId="formEEavailableclasses">
                <Form.Label>Available Classes</Form.Label>
                <Form.Control
                  as="select"
                  name="availableclasses"
                  value={newEE.availableclasses}
                  onChange={handleInputChange}
                >
                 <option value="">Select Papers</option>
    <option value="Online">Online</option>
    <option value="Offline">Offline</option>
    <option value="Hybrid">Hybrid</option>
    <option value="Evening">Evening</option>
    <option value="Weekend">Weekend</option>
    <option value="Self-paced">Self-paced</option>
    <option value="Accelerated">Accelerated</option>
    <option value="Morning">Morning</option>
    <option value="Afternoon">Afternoon</option>
    <option value="Night">Night</option>
    <option value="Summer Intensive">SummerIntensive</option>
    <option value="Winter Intensive">WinterIntensive</option>
    <option value="In-person with Lab">In-personwithLab</option>
    <option value="Field Work">FieldWork</option>
    <option value="One-on-One Tutoring">One-on-OneTutoring</option>
    <option value="Group Study">GroupStudy</option>
    <option value="Lecture Series">LectureSeries</option>
    <option value="Workshop">Workshop</option>
    <option value="Webinar">Webinar</option>
    <option value="Synchronous">Synchronous</option>
    <option value="Asynchronous">Asynchronous</option>
                </Form.Control>
              </Form.Group>
 
              {/* Type of Classes */}
              <Form.Group controlId="formEEtypes">
                <Form.Label>Type of Classes</Form.Label>
                <Form.Control
                  as="select"
                  name="types"
                  value={newEE.types}
                  onChange={handleInputChange}
                >
                 <option value="">Select Background Info</option>
    <option value="RegularClasses">RegularClasses</option>
    <option value="Crashcourse">CrashCourse</option>
    <option value="RemedialClasses">RemedialClasses</option>
    <option value="AdvancedClasses">AdvancedClasses</option>
    <option value="PreparatoryClasses">PreparatoryClasses</option>
    <option value="ElectiveClasses">ElectiveClasses</option>
    <option value="CreditCourses">CreditCourses</option>
    <option value="NonCreditCourses">Non-CreditCourses</option>
    <option value="IntensiveCourses">IntensiveCourses</option>
    <option value="Seminar">Seminar</option>
    <option value="Workshop">Workshop</option>
    <option value="SkillDevelopment">SkillDevelopment</option>
    <option value="LanguageCourses">LanguageCourses</option>
    <option value="VocationalTraining">VocationalTraining</option>
    <option value="Internship">Internship</option>
    <option value="CertificationCourse">CertificationCourse</option>
    <option value="ProfessionalDevelopment">ProfessionalDevelopment</option>
    <option value="SummerSchool">SummerSchool</option>
    <option value="WinterSchool">WinterSchool</option>
    <option value="OnlineBootcamp">OnlineBootcamp</option>
                </Form.Control>
              </Form.Group>
 
              {/* Plan to Start */}
              <Form.Group controlId="formEEplan">
                <Form.Label>Plan to Start</Form.Label>
                <Form.Control
                  as="select"
                  name="plan"
                  value={newEE.plan}
                  onChange={handleInputChange}
                >
                  <option value="Notsure">Not Sure, Just want to look at options</option>
    <option value="immediately">Immediately</option>
    <option value="Withinamonth">Withinamonth</option>
    <option value="Within3months">Within 3 months</option>
    <option value="Within6months">Within 6 months</option>
    <option value="Nextsemester">Next Semester</option>
    <option value="Nextyear">Next Year</option>
    <option value="WhenIgetsufficientfunds">When I get sufficient funds</option>
    <option value="Uponcompletionofcurrentstudies">Upon completion of current studies</option>
    <option value="Uponjobconfirmation">Upon job confirmation</option>
    <option value="Aftervacation">After vacation</option>
                </Form.Control>
              </Form.Group>
 
              {/* Need Tutor for Following Exams */}
              <Form.Group controlId="formEEneedtutor">
                <Form.Label>Following exams to need a tutor</Form.Label>
                <Form.Control
                  as="select"
                  name="needtutor"
                  value={newEE.needtutor}
                  onChange={handleInputChange}
                >
                 <option value="SelectOptions">Select Options</option>
    <option value="IITJEE">IIT JEE Coaching Classes</option>
    <option value="GATE">GATE Coaching Classes</option>
    <option value="BITSAT">BITSAT Coaching Classes</option>
    <option value="DelhiCEE">Delhi CEE Coaching Classes</option>
    <option value="EAMCET">EAMCET Coaching Classes</option>
    <option value="NEET">NEET Coaching Classes</option>
    <option value="CAT">CAT Coaching Classes</option>
    <option value="UPSC">UPSC Coaching Classes</option>
    <option value="GRE">GRE Coaching Classes</option>
    <option value="GMAT">GMAT Coaching Classes</option>
    <option value="SAT">SAT Coaching Classes</option>
    <option value="TOEFL">TOEFL Coaching Classes</option>
    <option value="IELTS">IELTS Coaching Classes</option>
    <option value="CLAT">CLAT Coaching Classes</option>
    <option value="SSC">SSC Coaching Classes</option>
    <option value="BankPO">Bank PO Coaching Classes</option>
    <option value="RailwayExams">Railway Exams Coaching Classes</option>
    <option value="DefenceExams">Defence Exams Coaching Classes</option>
    <option value="CA">CA Coaching Classes</option>
    <option value="CS">CS Coaching Classes</option>
    <option value="ICWA">ICWA Coaching Classes</option>
    <option value="XAT">XAT Coaching Classes</option>
    <option value="CMAT">CMAT Coaching Classes</option>
    <option value="MH-CET">MH-CET Coaching Classes</option>
    <option value="TANCET">TANCET Coaching Classes</option>
                </Form.Control>
              </Form.Group>
            </Form>
            {error && <p className="text-danger">{error}</p>}
          </Modal.Body>
          <Modal.Footer>
            <Button variant="secondary" onClick={handleClose}>Cancel</Button>
            <Button variant="primary" onClick={handleAddEE}>
              {editIndex !== null ? 'Update Data' : 'Add New Data'}
            </Button>
          </Modal.Footer>
        </Modal>
 
        <div className="mt-4">
          {EEList.length > 0 ? (
            <Table striped bordered hover>
              <thead>
                <tr>
                  <th>S.NO</th>
                  <th>Available Classes</th>
                  <th>Types</th>
                  <th>Plan To Start Coaching</th>
                  <th>Need Tutor for Coaching</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {EEList.map((EE, index) => (
                  <tr key={index}>
                    <td>{index + 1}</td>
                    <td>{EE.availableclasses}</td>
                    <td>{EE.types}</td>
                    <td>{EE.plan}</td>
                    <td>{EE.needtutor}</td>
                    <td className="text-right">
                      <Button variant="warning" onClick={() => handleEditEE(index)}>Edit</Button>
                      <Button variant="danger" className="ml-2" onClick={() => handleDeleteEE(index)}>Delete</Button>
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
 
export default EE;
 
 
 