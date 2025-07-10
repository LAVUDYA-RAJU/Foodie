import React, { useState, useEffect } from 'react';
import { Modal, Button, Form, Table } from 'react-bootstrap';
import axios from 'axios';
import './Class10.css';
 
const Sing = () => {
  const [show, setShow] = useState(false);
  
const [newSing, setNewSing] = useState({
  VocalStyles: '',
  AgeGroup: '',
  Fee: '',
  PlantoStart: '',
  AvaiClasses: '' 
});

  const [singList, setSingList] = useState([]);
  const [editIndex, setEditIndex] = useState(null);
  const [error, setError] = useState(null);
 
  useEffect(() => {
    fetchSingData();
  }, []);
 
  const fetchSingData = async () => {
    try {
      const response = await axios.get("http://localhost:3002/api/get/Sing");
      setSingList(response.data);
    } catch (error) {
      console.error("Error fetching sing data:", error);
      setError("Failed to fetch Sing data");
    }
  };
 
  const handleClose = () => {
    setShow(false);
    setNewSing({
       VocalStyles: '',
    AgeGroup: '',
     Fee: '',
      PlantoStart: '',
    AvaiClasses: ''
    });
    setEditIndex(null);
    setError(null);
  };
 
  const handleShow = () => {
    setShow(true);
  };
 
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setNewSing({ ...newSing, [name]: value });
  };
 
  const handleAddSing = async () => {
    try {
        // Validate required fields before sending the request
        if (!newSing.VocalStyles || !newSing.AgeGroup || !newSing.PlantoStart) {
            setError("VocalStyles, AgeGroup, and PlanToStart are required fields");
            return;
        }

        if (editIndex !== null) {
          await axios.put(`http://localhost:3002/api/Sing/${singList[editIndex].ID}`, newSing);
          const updatedSingList = [...singList];
          updatedSingList[editIndex] = newSing;
          setSingList(updatedSingList);
      } else {
          const response = await axios.post("http://localhost:3002/api/Sing", newSing);
          setSingList([...singList, response.data]);
      }
      
        handleClose(); // Close the modal after successful submission
        fetchSingData(); // Fetch the updated data
    } catch (error) {
        console.error(error.response ? error.response.data : error.message);
        setError(editIndex !== null ? "Failed to update Sing data" : "Failed to add Sing data");
    }
};

 
 
  const handleEditSing = (index) => {
    const {  VocalStyles,  AgeGroup,  Fee,  PlantoStart,AvaiClasses } = singList[index];
    setNewSing({  VocalStyles:  VocalStyles,  AgeGroup:  AgeGroup,  Fee: Fee, PlantoStart: PlantoStart, AvaiClasses: AvaiClasses  });
    setEditIndex(index);
    handleShow();
  };
 
  const handleDeleteSing = async (index) => {
    const singId = singList[index].ID;
    try {
      await axios.delete(`http://localhost:3002/api/Sing/${singId}`);
      const updatedSingList = singList.filter((_, i) => i !== index);
      setSingList(updatedSingList);
    } catch (error) {
      console.error("Error deleting sing data:", error);
      setError("Failed to delete Sing data");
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
            <Modal.Title className='title'>{editIndex !== null ? 'Edit Sing Details' : 'Add Sing Details'}</Modal.Title>
          </Modal.Header>
          <Modal.Body className='mob'>
            <Form>
            <Form.Group controlId="formSingVocalStyles">
  <Form.Label>Vocal Styles</Form.Label>
  <Form.Control
    as="select"
    name="VocalStyles"
    value={newSing.VocalStyles}
    onChange={handleInputChange}
  >
    <option value="">Select an option</option>
    <option value="WesternSinging">Western Singing</option>
    <option value="FolkSinging">Folk Singing</option>
    <option value="HindustaniSinging">Hindustani Singing</option>
    <option value="ClassicalSinging">Classical Singing</option>
    <option value="PopSinging">Pop Singing</option>
    <option value="JazzSinging">Jazz Singing</option>
    <option value="RockSinging">Rock Singing</option>
    <option value="BluesSinging">Blues Singing</option>
    <option value="OperaSinging">Opera Singing</option>
    <option value="R&B">R&B</option>
    <option value="ReggaeSinging">Reggae Singing</option>
    <option value="GospelSinging">Gospel Singing</option>
    <option value="SoulSinging">Soul Singing</option>
    <option value="AcapellaSinging">Acapella Singing</option>
    <option value="ElectronicSinging">Electronic Singing</option>
    <option value="FolkRockSinging">Folk Rock Singing</option>
    <option value="MusicalTheatreSinging">Musical Theatre Singing</option>
    <option value="ExperimentalSinging">Experimental Singing</option>
    <option value="ChildrenSongs">Children's Songs</option>
    <option value="ChoralSinging">Choral Singing</option>
    <option value="IndieSinging">Indie Singing</option>
  </Form.Control>
</Form.Group>

 
<Form.Group controlId="formSingAgeGroup">
  <Form.Label>Age Group</Form.Label>
  <Form.Control
    as="select"
    name="AgeGroup"
    value={newSing.AgeGroup}
    onChange={handleInputChange}
  >
    <option value="">Select an option</option>
    <option value="0-1Years-old">0-1 Years Old</option>
    <option value="1-2Years-old">1-2 Years Old</option>
    <option value="2-3Years-old">2-3 Years Old</option>
    <option value="3-4Years-old">3-4 Years Old</option>
    <option value="4-5Years-old">4-5 Years Old</option>
    <option value="5-6Years-old">5-6 Years Old</option>
    <option value="6-7Years-old">6-7 Years Old</option>
    <option value="7-8Years-old">7-8 Years Old</option>
    <option value="8-9Years-old">8-9 Years Old</option>
    <option value="9-10Years-old">9-10 Years Old</option>
    <option value="10-11Years-old">10-11 Years Old</option>
    <option value="11-12Years-old">11-12 Years Old</option>
    <option value="12-13Years-old">12-13 Years Old</option>
    <option value="13-14Years-old">13-14 Years Old</option>
    <option value="14-15Years-old">14-15 Years Old</option>
    <option value="15-16Years-old">15-16 Years Old</option>
    <option value="16-17Years-old">16-17 Years Old</option>
    <option value="17-18Years-old">17-18 Years Old</option>
    <option value="18-21Years-old">18-21 Years Old</option>
    <option value="22-50Years-old">22-50 Years Old</option>
  </Form.Control>
</Form.Group>

 
 
              <Form.Group controlId="formSingFee">
                <Form.Label>Fee</Form.Label>
                <Form.Control
                  type="text"
                  placeholder="Enter fee"
                  name="Fee"
                  value={newSing.Fee}
                  onChange={handleInputChange}
                />
              </Form.Group>
              <Form.Group controlId="formSingPlantoStart">
  <Form.Label>PlantoStart</Form.Label>
  <Form.Control
    as="select"
    name="PlantoStart"
    value={newSing.PlantoStart}
    onChange={handleInputChange}
  >
    <option value="">Select an option</option>
    <option value="Immediate">Immediate</option>
    <option value="Next Week">Next Week</option>
    <option value="15 Days">15 Days</option>
    <option value="Next Month">Next Month</option>
    <option value="1 Month">1 Month</option>
    <option value="2 Months">2 Months</option>
    <option value="3 Months">3 Months</option>
    <option value="4 Months">4 Months</option>
    <option value="5 Months">5 Months</option>
    <option value="6 Months">6 Months</option>
    <option value="7 Months">7 Months</option>
    <option value="8 Months">8 Months</option>
    <option value="9 Months">9 Months</option>
    <option value="10 Months">10 Months</option>
    <option value="11 Months">11 Months</option>
    <option value="1 Year">1 Year</option>
    <option value="2 Years">2 Years</option>
    <option value="3 Years">3 Years</option>
    <option value="4 Years">4 Years</option>
    <option value="5 Years">5 Years</option>
    <option value="More than 5 Years">More than 5 Years</option>
  </Form.Control>
</Form.Group>

 
<Form.Group controlId="formSingAvaiClasses">
  <Form.Label>Available Classes</Form.Label>
  <Form.Control
    as="select"
    name="AvaiClasses"
    value={newSing.AvaiClasses}
    onChange={handleInputChange}
  >
    <option value="">Select an option</option>
    <option value="Online">Online</option>
    <option value="Offline">Offline</option>
    <option value="Hybrid">Hybrid</option>
    <option value="Weekend">Weekend</option>
    <option value="Weekday">Weekday</option>
    <option value="Evening">Evening</option>
    <option value="Morning">Morning</option>
    <option value="Afternoon">Afternoon</option>
    <option value="Private">Private</option>
    <option value="Group">Group</option>
    <option value="Seminar">Seminar</option>
    <option value="Workshop">Workshop</option>
    <option value="Webinar">Webinar</option>
    <option value="Self-paced">Self-paced</option>
    <option value="Live Class">Live Class</option>
    <option value="Recorded">Recorded</option>
    <option value="Short Course">Short Course</option>
    <option value="Long-term Course">Long-term Course</option>
    <option value="Certification Course">Certification Course</option>
    <option value="Degree Course">Degree Course</option>
    <option value="Advanced Course">Advanced Course</option>
  </Form.Control>
</Form.Group>

 
            </Form>
            {error && <p className="text-danger">{error}</p>}
          </Modal.Body>
          <Modal.Footer>
            <Button variant="secondary" onClick={handleClose}>Cancel</Button>
            <Button variant="primary" onClick={handleAddSing}>
              {editIndex !== null ? 'Update Data' : 'Add New Data'}
            </Button>
          </Modal.Footer>
        </Modal>
        <div className="mt-4">
          {singList.length > 0 ? (
            <Table striped bordered hover>
              <thead>
                <tr>
                  <th>S.NO</th>
                  <th>VocalStyles</th>
                  <th>AgeGroup</th>
                  <th>Fee</th>
                  <th>PlantoStart</th>
                  <th>AvaiClasses</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {singList.map((Sing, index) => (
                  <tr key={index}>
                    <td>{index + 1}</td>
                    <td>{Sing.VocalStyles}</td>
                    <td>{Sing.AgeGroup}</td>
                    <td>{Sing.Fee}</td>
                    <td>{Sing.PlantoStart}</td>
                    <td>{Sing.AvaiClasses}</td>
                    <td className="text-right">
                      <Button variant="warning" onClick={() => handleEditSing(index)}>Edit</Button>
                      <Button variant="danger" className="ml-2" onClick={() => handleDeleteSing(index)}>Delete</Button>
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
 
export default Sing;