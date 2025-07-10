import React, { useState, useEffect } from 'react';
import { Button, Container, Form } from 'react-bootstrap';
import 'bootstrap/dist/css/bootstrap.min.css';
import './Courses.css';
import axios from 'axios';
import Demo08 from '../Demo/Demo08';

// Basic Component
const Basic = ({ courseDetails, handleCourseDetailsChange }) => {
  return (
    <div className="basic-course">
      <div className="basic-course-1">
        <label className="label-1">CourseName:</label>
        <input
          placeholder="Enter Course Name"
          className="input-1"
          name="CourseName"
          value={courseDetails.CourseName}
          onChange={handleCourseDetailsChange}
        />
        <label className="label-1">Description:</label>
        <input
          placeholder="Enter Course Description Here"
          className="input-1"
          name="Description"
          value={courseDetails.Description}
          onChange={handleCourseDetailsChange}
        />
      </div>
    </div>
  );
};

// TeacherCard Component
const TeacherCard = ({ teacher }) => (
  <div className="teacher-card">
    <h3>{teacher.name}</h3>
    <p>
      <strong>Subject:</strong> {teacher.subject}
    </p>
    {teacher.image && (
      <img src={teacher.image} alt={`${teacher.name}'s profile`} className="teacher-image" style={{ width: '400px' }} />
    )}
    <p>
      <strong>Bio:</strong> {teacher.bio}
    </p>
    <p>
      <strong>Contact:</strong> {teacher.contact}
    </p>
    {teacher.video && (
      <div className="video-container">
        <video width="400" height="250" controls>
          <source src={teacher.video} type="video/mp4" />
          Your browser does not support the video tag.
        </video>
      </div>
    )}
  </div>
);

// TeacherProfile Component
const TeacherProfile = ({ courseDetails }) => {
  const [teachers, setTeachers] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [newTeacher, setNewTeacher] = useState({
    name: '',
    // subject: '',
    // bio: '',
    contact: '',
    price: ''
  });
  const [imageFile, setImageFile] = useState(null);
  const [videoFile, setVideoFile] = useState(null);
  const [pdfFile, setPdfFile] = useState(null);

  const handleChange = (e) => {
    setNewTeacher({
      ...newTeacher,
      [e.target.name]: e.target.value,
    });
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setImageFile(file);
    }
  };

  const handleVideoChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setVideoFile(file);
    }
  };
  const handlePdfChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setPdfFile(file);
    }
  };
  const handleAddClick = () => {
    setShowForm(true);
  };

  const handleSaveClick = async () => {
    try {
      const formData = new FormData();
      formData.append('CourseName', courseDetails.CourseName);
      formData.append('Description', courseDetails.Description);
      formData.append('pName', newTeacher.name);
      // formData.append('Subject', newTeacher.subject);
      // formData.append('Bio', newTeacher.bio);
      formData.append('Contact', newTeacher.contact);
      formData.append('Price', newTeacher.price);

      if (imageFile) {
        formData.append('Image', imageFile);
      }

      if (videoFile) {
        formData.append('Vedio', videoFile);
      }
      if (pdfFile) {
        formData.append('Pdf_file', pdfFile);
      }

      const response = await axios.post('http://localhost:3002/api/CourseTable1', formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });

      if (response.status === 200) {
        alert('Record added successfully');
        setTeachers([
          ...teachers,
          {
            ...newTeacher,
            image: imageFile ? URL.createObjectURL(imageFile) : newTeacher.image,
            video: videoFile ? URL.createObjectURL(videoFile) : newTeacher.video,
            pdf: pdfFile ? URL.createObjectURL(pdfFile) : newTeacher.pdf,
          },
        ]);
        setShowForm(false);
        setNewTeacher({
          name: '',
          // subject: '',
          // bio: '',
          contact: '',
          price: ''
        });
        setImageFile(null);
        setVideoFile(null);
        setPdfFile(null);
      }
    } catch (error) {
      console.error('Error adding record:', error);
      alert('Failed to add record');
    }
  };

  return (
    <div className="teacher-course" style={{OverflowX: 'hidden'}}>
      <Container>
        {teachers.map((teacher, index) => (
          <TeacherCard key={index} teacher={teacher} />
        ))}

        {!showForm && (
          <Button className="add-button" onClick={handleAddClick}>
            Add Details about Course
          </Button>
        )}

        {showForm && (
          <div className="teacher-form">
            <Form>
              <Form.Group>
                <Form.Label>Tutor-Name:</Form.Label>
                <Form.Control
                  type="text"
                  name="name"
                  value={newTeacher.name}
                  onChange={handleChange}
                />
              </Form.Group>
              {/* <Form.Group>
                <Form.Label>Subject:</Form.Label>
                <Form.Control
                  type="text"
                  name="subject"
                  value={newTeacher.subject}
                  onChange={handleChange}
                />
              </Form.Group> */}
              {/* <Form.Group>
                <Form.Label>Bio:</Form.Label>
                <Form.Control
                  as="textarea"
                  name="bio"
                  value={newTeacher.bio}
                  onChange={handleChange}
                />
              </Form.Group> */}
              <Form.Group>
                <Form.Label>Course-Price:</Form.Label>
                <Form.Control
                  type="text"
                  name="price"
                  value={newTeacher.price}
                  onChange={handleChange}
                />
              </Form.Group>
              <Form.Group>
                <Form.Label>Tutor- Contact:</Form.Label>
                <Form.Control
                  type="text"
                  name="contact"
                  value={newTeacher.contact}
                  onChange={handleChange}
                />
              </Form.Group>
              <Form.Group>
                <Form.Label>Upload Image:</Form.Label>
                <Form.Control type="file" accept="image/*" onChange={handleImageChange} />
              </Form.Group>
              <Form.Group>
                <Form.Label>Upload Video:</Form.Label>
                <Form.Control type="file" accept="video/*" onChange={handleVideoChange} />
              </Form.Group>
              <Form.Group>
                <Form.Label>Upload PDF:</Form.Label>
                <Form.Control type="file" accept="application/pdf" onChange={handlePdfChange} />
              </Form.Group>
              <Button variant="primary" onClick={handleSaveClick}>
                Save
              </Button>
            </Form>
          </div>
        )}
      </Container>
    </div>
  );
};

// Nav Component
const Nav = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [courseDetails, setCourseDetails] = useState({
    CourseName: '',
    Description: ''
  });

  const handleCourseDetailsChange = (e) => {
    setCourseDetails({
      ...courseDetails,
      [e.target.name]: e.target.value,
    });
  };

  const handleClick = (index) => {
    setCurrentIndex(index);
  };

  const handleNext = () => {
    setCurrentIndex((prevIndex) => (prevIndex + 1) % components.length);
  };

  const handlePrevious = () => {
    setCurrentIndex((prevIndex) => (prevIndex - 1 + components.length) % components.length);
  };

  const components = ['Basic', 'TeacherProfile'];
  const titles = {
    Basic: 'Basic Course Details',
    TeacherProfile: 'Upload-Courses'
  };

  const renderComponent = () => {
    switch (components[currentIndex]) {
      case 'TeacherProfile':
        return <TeacherProfile courseDetails={courseDetails} />;
      case 'Basic':
      default:
        return <Basic courseDetails={courseDetails} handleCourseDetailsChange={handleCourseDetailsChange} />;
    }
  };

  return (
    <div>
      <Container>
        <h1>{titles[components[currentIndex]]}</h1>
        {renderComponent()}
        <div className="nav-buttons">
          <Button variant="secondary" onClick={handlePrevious} className="mr-2">
            Previous
          </Button>
          <Button variant="secondary" onClick={handleNext}>
            Next
          </Button>
        </div>
      </Container><br/>
      <h1>Demo</h1>
      <Demo08 />
    </div>
  );
};

export default Nav;
