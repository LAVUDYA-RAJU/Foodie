import "./HomePage.css";
import 'bootstrap/dist/css/bootstrap.min.css';
import { CiFilter } from "react-icons/ci";
import { MdOutlineInbox } from "react-icons/md";
import React, { useState } from "react";
import { Accordion, Button, Modal, Form } from "react-bootstrap";

const enquiries = [
  { name: 'Sachin Kumar', class: 'Class I-V Tuition', type: 'Online class', location: 'India', daysAgo: '2 days ago' },
  { name: 'Purella Susmitha', class: 'Class I-V Tuition', type: "Student's home", location: 'Dayara, Hyderabad', daysAgo: '2 days ago' },
  // Add more enquiries here
];

const Enquires = () => {
  const [data, setData] = useState(enquiries);
  const [showModal, setShowModal] = useState(false);
  const [showButton, setShowButton] = useState(false);
  const [newEnquiry, setNewEnquiry] = useState({
    name: '',
    class: '',
    type: '',
    location: '',
    daysAgo: '0 days ago'
  });

  const handleModalClose = () => setShowModal(false);
  const handleModalShow = () => setShowModal(true);

  const filterResult = (catItem) => {
    const result = enquiries.filter(curData => curData.type === catItem);
    setData(result);
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setNewEnquiry({ ...newEnquiry, [name]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setData([...data, newEnquiry]);
    handleModalClose();
  };

  return (
    <div className="container mt-3">
      <div className="row">
        <ul className="d-flex topbar">
          <li className="col-lg-4 toplink" onClick={() => setShowButton(false)}>Enquiries</li>
          <li className="col-lg-4 toplink" onClick={() => setShowButton(false)}>Students</li>
          <li className="col-lg-4 toplink" onClick={() => setShowButton(true)}>Groups</li>
        </ul>
      </div>
      <div className="row position-relative">
        {!showButton && (
          <>
            <ul className="col-lg-6 d-flex secondbar">
              <li onClick={() => { setData(enquiries); setShowButton(false); }}>All</li>
              <li onClick={() => { filterResult("Online class"); setShowButton(false); }}>Online Classes</li>
              <li onClick={() => { filterResult("Student's home"); setShowButton(false); }}>Student's Home</li>
              <li>Contacted</li>
              <li>Demos</li>
              <li>Starred</li>
            </ul>
            <ul className="col-lg-3 d-flex secondbar1">
              <li className="second1link"><MdOutlineInbox />Achieved Enquiries</li>
              <li className="second1link">
                <Button variant="white" data-bs-toggle="offcanvas" data-bs-target="#offcanvasRight" aria-controls="offcanvasRight">
                  <CiFilter />Filter
                </Button>
              </li>
            </ul>
          </>
        )} 
        <div>
        <div className="offcanvas offcanvas-end" tabIndex="1" id="offcanvasRight" aria-labelledby="offcanvasRightLabel">
          <div className="offcanvas-header" style={{marginTop:'80px'}}>
            <h5 id="offcanvasRightLabel" >Filter</h5>
            <button type="button" className="btn-close text-reset" data-bs-dismiss="offcanvas" aria-label="Close"></button>
          </div>
          <hr />
          <div className="offcanvas-body">
            <Accordion defaultActiveKey="0">
              <Accordion.Item eventKey="0" className="accordionitem">
                <Accordion.Header>Class Location</Accordion.Header>
                <Accordion.Body>
                  <div className="form-check">
                    <input  type="checkbox" value="Tutor's home" id="flexCheckDefault1" onChange={(e) => filterResult(e.target.value)} />
                    <label  htmlFor="flexCheckDefault1">Tutor's Home</label>
                  </div>
                  
                  <div className="form-check">
                    <input  type="checkbox" value="Student's home" id="flexCheckDefault2" onChange={(e) => filterResult(e.target.value)} />
                    <label  htmlFor="flexCheckDefault2">Student's Home</label>
                  </div>
                  
                  <div className="form-check">
                    <input  type="checkbox" value="Online class" id="flexCheckDefault3" onChange={(e) => filterResult(e.target.value)} />
                    <label  htmlFor="flexCheckDefault3">Online classes</label>
                  </div>
                </Accordion.Body>
              </Accordion.Item>
              <Accordion.Item eventKey="1" className="accordionitem">
                <Accordion.Header>Students Location</Accordion.Header>
                <Accordion.Body>
                  {/* Add your filtering logic here if needed */}
                </Accordion.Body>
              </Accordion.Item>
            </Accordion>
          </div>
        </div>
      </div>
      </div>
      
      {!showButton && data.map((enquiry, index) => (
        <div key={index} className="d-flex justify-content-between align-items-center border-bottom py-2">
          <div>
            <h5>{enquiry.name} <span className="badge bg-success">New</span></h5>
            <p>{enquiry.class}</p>
            <p>{enquiry.type}</p>
            <p>{enquiry.location}</p>
          </div>
          <div>
            <p>{enquiry.daysAgo}</p>
          </div>
        </div>
      ))}
      {showButton && (
        <div className="text-center mt-3">
          <Button variant="primary" onClick={handleModalShow}>Create Group</Button>
        </div>
      )}
      <Modal show={showModal} onHide={handleModalClose}>
        <Modal.Header closeButton>
          <Modal.Title>Create Group</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Form onSubmit={handleSubmit}>
            <Form.Group className="mb-3" controlId="formName">
              <Form.Label>Name</Form.Label>
              <Form.Control type="text" placeholder="Enter name" name="name" value={newEnquiry.name} onChange={handleInputChange} />
            </Form.Group>
            <Form.Group className="mb-3" controlId="formClass">
              <Form.Label>Class</Form.Label>
              <Form.Control type="text" placeholder="Enter class" name="class" value={newEnquiry.class} onChange={handleInputChange} />
            </Form.Group>
            <Form.Group className="mb-3" controlId="formType">
              <Form.Label>Type</Form.Label>
              <Form.Control type="text" placeholder="Enter type" name="type" value={newEnquiry.type} onChange={handleInputChange} />
            </Form.Group>
            <Form.Group className="mb-3" controlId="formLocation">
              <Form.Label>Location</Form.Label>
              <Form.Control type="text" placeholder="Enter location" name="location" value={newEnquiry.location} onChange={handleInputChange} />
            </Form.Group>
            <Button variant="primary" type="submit">
              Create
            </Button>
          </Form>
        </Modal.Body>
      </Modal>
    </div>
  );
};

export default Enquires;
