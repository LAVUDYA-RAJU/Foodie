import React, { useState } from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import axios from 'axios';
import { Button, Container, Form } from 'react-bootstrap';
 
const RegisterForm = () => {
    const [teachers, setTeachers] = useState([]);
    const [newTeacher, setNewTeacher] = useState({
        Course: '',
        // Subject: '',
        Topic: '',
    });
    const [imageFile, setImageFile] = useState(null);
    const [videoFile, setVideoFile] = useState(null);
 
    const handleChange = (e) => {
        setNewTeacher({
            ...newTeacher,
            [e.target.name]: e.target.value,
        });
    };
 
    const handleImageChange = (e) => {
        setImageFile(e.target.files[0]);
    };
 
    const handleVideoChange = (e) => {
        setVideoFile(e.target.files[0]);
    };
 
    const handleSaveClick = async () => {
        try {
            const formData = new FormData();
            formData.append('Course', newTeacher.Course);
            // formData.append('Subject', newTeacher.Subject);
            formData.append('Topic', newTeacher.Topic);
 
            if (imageFile) {
                formData.append('image', imageFile);
            }
 
            if (videoFile) {
                formData.append('video', videoFile);
            }
 
            const response = await axios.post('http://localhost:3002/api/Demo08', formData, {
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
                        Image: imageFile ? URL.createObjectURL(imageFile) : '',
                        Video: videoFile ? URL.createObjectURL(videoFile) : '',
                    },
                ]);
                setNewTeacher({
                    Course: '',
                    // Subject: '',
                    Topic: '',
                });
                setImageFile(null);
                setVideoFile(null);
            }
        } catch (error) {
            console.error('Error adding record:', error);
            alert('Failed to add record');
        }
    };
 
    return (
        <Container className="teacher-form">
            <Form>
                <Form.Group>
                    <Form.Label>Upload Image:</Form.Label>
                    <Form.Control type="file" accept="image/*" onChange={handleImageChange} />
                </Form.Group>
                <Form.Group>
                    <Form.Label>Course Name:</Form.Label>
                    <Form.Control
                        type="text"
                        name="Course"
                        value={newTeacher.Course}
                        onChange={handleChange}
                    />
                </Form.Group>
                {/* <Form.Group>
                    <Form.Label>Subject:</Form.Label>
                    <Form.Control
                        type="text"
                        name="Subject"
                        value={newTeacher.Subject}
                        onChange={handleChange}
                    />
                </Form.Group> */}
                <Form.Group>
                    <Form.Label>Topic:</Form.Label>
                    <Form.Control
                        as="textarea"
                        name="Topic"
                        value={newTeacher.Topic}
                        onChange={handleChange}
                    />
                </Form.Group>
                <Form.Group>
                    <Form.Label>Upload Video:</Form.Label>
                    <Form.Control type="file" accept="video/*" onChange={handleVideoChange} />
                </Form.Group>
                <Button variant="primary" onClick={handleSaveClick}>
                    Submit
                </Button>
            </Form>
        </Container>
    );
};
 
export default RegisterForm;
 
 