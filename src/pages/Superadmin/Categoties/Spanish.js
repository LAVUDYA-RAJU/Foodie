import React, { useState, useEffect } from 'react';
import { Modal, Button, Form, Table } from 'react-bootstrap';
import axios from 'axios';
import './Class10.css';
 
const Spanish = () => {
  const [show, setShow] = useState(false);
  const [newFSG, setNewFSG] = useState({
    level: '',
    learn: '',
    plan: '',
    availableclasses: '',
    attendclasses: '',
  });
  const [FSGList, setFSGList] = useState([]);
  const [editIndex, setEditIndex] = useState(null);
  const [error, setError] = useState(null);
 
  useEffect(() => {
    fetchFSGData();
  }, []);
 
  const fetchFSGData = async () => {
    try {
      const response = await axios.get('http://localhost:3002/api/get/FSG');
      setFSGList(response.data);
    } catch (error) {
      console.error('Error fetching FSG data:', error);
      setError('Failed to fetch FSG data');
    }
  };
 
  const handleClose = () => {
    setShow(false);
    setNewFSG({
      level: '',
      learn: '',
      plan: '',
      availableclasses: '',
      attendclasses: '',
    });
    setEditIndex(null);
    setError(null);
  };
 
  const handleShow = () => setShow(true);
 
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setNewFSG({ ...newFSG, [name]: value });
  };
 
  const handleAddFSG = async () => {
    try {
        if (editIndex !== null) {
            const FSGId = FSGList[editIndex]?.id;
            console.log('FSGId to update:', FSGId);
            if (FSGId) {
                const response = await axios.put(`http://localhost:3002/api/FSG/${FSGId}`, newFSG);
                if (response.status === 200) {
                    const updatedFSGList = [...FSGList];
                    updatedFSGList[editIndex] = { ...updatedFSGList[editIndex], ...newFSG }; // Merge the updated data
                    setFSGList(updatedFSGList);
                    setError(null);
                } else {
                    setError('Failed to update FSG data');
                }
            } else {
                console.error('FSGId is undefined, update aborted.');
                setError('FSGId is undefined, update aborted.');
            }
        } else {
            const response = await axios.post('http://localhost:3002/api/FSG', newFSG);
            if (response.status === 201) {
                setFSGList([...FSGList, response.data]);
                setError(null);
            } else {
                setError('Failed to add new FSG data');
            }
        }
        handleClose();
    } catch (error) {
        console.error('Error during FSG operation:', error);
        setError('Failed to update FSG data');
    }
};
 
 
  const handleEditFSG = (index) => {
    const { level, learn, plan, availableclasses, attendclasses } = FSGList[index];
    setNewFSG({ level, learn, plan, availableclasses, attendclasses });
    setEditIndex(index);
    handleShow();
  };
 
  const handleDeleteFSG = async (index) => {
   
    console.log('Index:', index);
    console.log('FSGList item:', FSGList[index]);
    const FSGId = FSGList[index]?.id;
    console.log('FSGId to delete:', FSGId);
    if (FSGId) {
        try {
            await axios.delete(`http://localhost:3002/api/FSG/${FSGId}`);
            const updatedFSGList = FSGList.filter((_, i) => i !== index);
            setFSGList(updatedFSGList);
        } catch (error) {
            console.error("Error deleting FSG data:", error);
            setError("Failed to delete FSG data");
        }
    } else {
        console.error('FSGId is undefined, deletion aborted.');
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
            <Modal.Title className='title'>{editIndex !== null ? 'Edit FSG Details' : 'Add FSG Details'}</Modal.Title>
          </Modal.Header>
          <Modal.Body className='mob'>
            <Form>
              {/* <Form.Group controlId="formFSGLanguage">
                <Form.Label>Language</Form.Label>
                <Form.Control
                  type="text"
                  placeholder="Enter Language"
                  name="Language"
                  value={newFSG.Language}
                  onChange={handleInputChange}
                />
              </Form.Group> */}
 
              <Form.Group controlId="formFSGlevel">
  <Form.Label>Level</Form.Label>
  <Form.Control
    as="select"
    name="level"
    value={newFSG.level}
    onChange={handleInputChange}
  >
    <option value="">Select an option</option>
    <option value="A1">A1</option>
    <option value="A2">A2</option>
    <option value="B1">B1</option>
    <option value="B2">B2</option>
    <option value="C1">C1</option>
    <option value="C2">C2</option>
    <option value="A1.1">A1.1</option>
    <option value="A1.2">A1.2</option>
    <option value="A2.1">A2.1</option>
    <option value="A2.2">A2.2</option>
    <option value="B1.1">B1.1</option>
    <option value="B1.2">B1.2</option>
    <option value="B2.1">B2.1</option>
    <option value="B2.2">B2.2</option>
    <option value="C1.1">C1.1</option>
    <option value="C1.2">C1.2</option>
    <option value="C2.1">C2.1</option>
    <option value="C2.2">C2.2</option>
    <option value="Beginner">Beginner</option>
    <option value="Intermediate">Intermediate</option>
    <option value="Advanced">Advanced</option>
  </Form.Control>
</Form.Group>

 
<Form.Group controlId="formFSGlearn">
  <Form.Label>Learn</Form.Label>
  <Form.Control
    as="select"
    name="learn"
    value={newFSG.learn}
    onChange={handleInputChange}
  >
    <option value="">Select an option</option>
    <option value="ForSchoolCurriculum">For School Curriculum</option>
    <option value="ToLearnItAsAHobby">To learn it as a Hobby</option>
    <option value="ForCareerDevelopment">For Career Development</option>
    <option value="ForPersonalGrowth">For Personal Growth</option>
    <option value="ForExamPreparation">For Exam Preparation</option>
    <option value="ForSkillEnhancement">For Skill Enhancement</option>
    <option value="ToLearnNewLanguage">To Learn a New Language</option>
    <option value="ForCertification">For Certification</option>
    <option value="ForProfessionalDevelopment">For Professional Development</option>
    <option value="ForFunAndEntertainment">For Fun and Entertainment</option>
    <option value="ToImproveSoftSkills">To Improve Soft Skills</option>
    <option value="ToUnderstandTechnology">To Understand Technology</option>
    <option value="ForCreativeExpression">For Creative Expression</option>
    <option value="ToBecomeAnExpert">To Become an Expert</option>
    <option value="ForFamilyEducation">For Family Education</option>
    <option value="ForCommunityService">For Community Service</option>
    <option value="ToExploreNewInterests">To Explore New Interests</option>
    <option value="ForHealthAndWellness">For Health and Wellness</option>
    <option value="ForTravelPreparation">For Travel Preparation</option>
    <option value="ForEntrepreneurship">For Entrepreneurship</option>
    <option value="ToBecomeMoreIndependent">To Become More Independent</option>
  </Form.Control>
</Form.Group>

 
<Form.Group controlId="formFSGplan">
  <Form.Label>Plan To Start</Form.Label>
  <Form.Control
    as="select"
    name="plan"
    value={newFSG.plan}
    onChange={handleInputChange}
  >
    <option value="">Select an option</option>
    <option value="withinamonth">Within a month</option>
    <option value="immediately">Immediately</option>
    <option value="nextweek">Next week</option>
    <option value="nextmonth">Next month</option>
    <option value="3months">In 3 months</option>
    <option value="6months">In 6 months</option>
    <option value="1year">In 1 year</option>
    <option value="2years">In 2 years</option>
    <option value="asap">As soon as possible</option>
    <option value="afterconsultation">After consultation</option>
    <option value="afterassessment">After assessment</option>
    <option value="uponavailability">Upon availability</option>
    <option value="notdecided">Not decided yet</option>
    <option value="duringnextterm">During the next term</option>
    <option value="aftervacation">After vacation</option>
    <option value="upongraduation">Upon graduation</option>
    <option value="afternewyear">After the new year</option>
    <option value="beforeendofyear">Before the end of the year</option>
    <option value="postponed">Postponed</option>
    <option value="other">Other</option>
  </Form.Control>
</Form.Group>

 
<Form.Group controlId="formFSGavailableclasses">
  <Form.Label>Available Classes</Form.Label>
  <Form.Control
    as="select"
    name="availableclasses"
    value={newFSG.availableclasses}
    onChange={handleInputChange}
  >
    <option value="">Select an option</option>
    <option value="Weekday">Weekday</option>
    <option value="Weekend">Weekend</option>
    <option value="Morning Classes">Morning Classes</option>
    <option value="Afternoon Classes">Afternoon Classes</option>
    <option value="Evening Classes">Evening Classes</option>
    <option value="Online Classes">Online Classes</option>
    <option value="Hybrid Classes">Hybrid Classes</option>
    <option value="One-on-One Sessions">One-on-One Sessions</option>
    <option value="Group Sessions">Group Sessions</option>
    <option value="Short Courses">Short Courses</option>
    <option value="Intensive Courses">Intensive Courses</option>
    <option value="Weekend Workshops">Weekend Workshops</option>
    <option value="Evening Workshops">Evening Workshops</option>
    <option value="Summer Classes">Summer Classes</option>
    <option value="Fall Classes">Fall Classes</option>
    <option value="Winter Classes">Winter Classes</option>
    <option value="Spring Classes">Spring Classes</option>
    <option value="Customized Schedule">Customized Schedule</option>
    <option value="Self-paced Learning">Self-paced Learning</option>
    <option value="Corporate Training">Corporate Training</option>
    <option value="Certification Programs">Certification Programs</option>
  </Form.Control>
</Form.Group>

 
<Form.Group controlId="formFSGattendclasses">
  <Form.Label>Attend Classes</Form.Label>
  <Form.Control
    as="select"
    name="attendclasses"
    value={newFSG.attendclasses}
    onChange={handleInputChange}
  >
    <option value="">Select an option</option>
    <option value="LiveInteractiveOnlineClasses">Live Interactive Online Classes</option>
    <option value="OfflineatmyHomeClasses">Offline at my Home Classes</option>
    <option value="WeekendWorkshops">Weekend Workshops</option>
    <option value="EveningClasses">Evening Classes</option>
    <option value="WeekendClasses">Weekend Classes</option>
    <option value="OneOnOneTutoring">One-on-One Tutoring</option>
    <option value="GroupClasses">Group Classes</option>
    <option value="SummerIntensiveClasses">Summer Intensive Classes</option>
    <option value="CorporateTrainingSessions">Corporate Training Sessions</option>
    <option value="ProjectBasedLearning">Project-Based Learning</option>
    <option value="Webinars">Webinars</option>
    <option value="SelfPacedOnlineCourses">Self-Paced Online Courses</option>
    <option value="HybridClasses">Hybrid Classes</option>
    <option value="StudyAbroadPrograms">Study Abroad Programs</option>
    <option value="FieldTrips">Field Trips</option>
    <option value="ExtracurricularActivities">Extracurricular Activities</option>
    <option value="MentorshipPrograms">Mentorship Programs</option>
    <option value="OnlineSeminars">Online Seminars</option>
    <option value="LiveQandASessions">Live Q&A Sessions</option>
    <option value="CommunityClasses">Community Classes</option>
    <option value="SkillDevelopmentCourses">Skill Development Courses</option>
  </Form.Control>
</Form.Group>

            </Form>
            {error && <p className="text-danger">{error}</p>}
          </Modal.Body>
          <Modal.Footer>
            <Button variant="secondary" onClick={handleClose}>Cancel</Button>
            <Button variant="primary" onClick={handleAddFSG}>
              {editIndex !== null ? 'Update Data' : 'Add New Data'}
            </Button>
          </Modal.Footer>
        </Modal>
 
        <div className="mt-4">
          {FSGList.length > 0 ? (
            <Table striped bordered hover>
              <thead>
                <tr>
                  <th>S.NO</th>
                  <th>level</th>
                  <th>learn</th>
                  <th>plan</th>
                  <th>availableclasses</th>
                  <th>attendclasses</th>
                </tr>
              </thead>
              <tbody>
                {FSGList.map((FSG, index) => (
                  <tr key={index}>
                    <td>{index + 1}</td>
                    <td>{FSG.level}</td>
                    <td>{FSG.learn}</td>
                    <td>{FSG.plan}</td>
                    <td>{FSG.availableclasses}</td>
                    <td>{FSG.attendclasses}</td>
                    <td className="text-right">
                      <Button variant="warning" onClick={() => handleEditFSG(index)}>Edit</Button>
                      <Button variant="danger" className="ml-2" onClick={() => handleDeleteFSG(index)}>Delete</Button>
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
 
export default Spanish;
 
 