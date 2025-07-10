import React, { useState, useEffect } from 'react';
import { FaSearch } from 'react-icons/fa';
import './Tutors.css';
import { Button, Dropdown } from 'react-bootstrap';
import axios from 'axios';
import { useNavigate } from 'react-router-dom'; // Updated import
import Class10 from './Class10'; // Importing BcomTution
 
const OnlineClasses = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [showForm, setShowForm] = useState(false);
  const [newSubject, setNewSubject] = useState('');
  const [editIndex, setEditIndex] = useState(null);
  const [editSubject, setEditSubject] = useState('');
  const [teachers, setTeachers] = useState([]);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [showClass10, setShowClass10] = useState(false); // Added state for showing BcomTution
  const navigate = useNavigate(); // Replaced useHistory with useNavigate
 
  useEffect(() => {
    axios
      .get('http://localhost:3002/api/get/onlineclasses')
      .then((response) => {
        setTeachers(response.data);
      })
      .catch((error) => {
        console.log(error);
      });
  }, []);
 
  const filteredTeachers = teachers.filter((teacher) =>
    teacher.subject.toLowerCase().includes(searchTerm.toLowerCase())
  );
 
  const handleAddNewClick = () => {
    setShowForm(!showForm);
  };
 
  const handleFormSubmit = async (e) => {
    e.preventDefault();
    if (newSubject.trim()) {
      try {
        const response = await axios.post(
          'http://localhost:3002/api/onlineclasses',
          { subject: newSubject }
        );
 
        if (response.status === 200) {
          const newTeacher = {
            id: response.data.id,
            subject: newSubject,
          };
          setTeachers([...teachers, newTeacher]);
          setNewSubject('');
          setShowForm(false);
          setSuccess('Subject added successfully!');
        } else {
          setError('Failed to add online classes record.');
        }
      } catch (err) {
        console.error('Error adding online classes record:', err);
        setError('Error adding online classes record.');
      }
    } else {
      setError('Subject cannot be empty.');
    }
  };
 
  const handleEdit = (index) => {
    setEditIndex(index);
    setEditSubject(teachers[index].subject);
  };
 
  const handleEditSubmit = async (e) => {
    e.preventDefault();
    if (editSubject.trim()) {
      try {
        const teacherId = teachers[editIndex].id;
        const response = await axios.put(
          `http://localhost:3002/api/onlineclasses/${teacherId}`,
          { subject: editSubject }
        );
 
        if (response.status === 200) {
          const updatedClasses = teachers.map((teacher, i) =>
            i === editIndex ? { ...teacher, subject: editSubject } : teacher
          );
          setTeachers(updatedClasses);
          setEditIndex(null);
          setEditSubject('');
          setSuccess('Subject updated successfully!');
        } else {
          setError('Failed to update online classes record.');
        }
      } catch (err) {
        console.error('Error updating online classes record:', err);
        setError('Error updating online classes record.');
      }
    } else {
      setError('Subject cannot be empty.');
    }
  };
 
  const handleDelete = async (index) => {
    if (window.confirm('Are you sure you want to delete this class?')) {
      try {
        const teacherId = teachers[index].id;
        const response = await axios.delete(
          `http://localhost:3002/api/onlineclasses/${teacherId}`
        );
 
        if (response.status === 200) {
          const updatedClasses = teachers.filter((_, i) => i !== index);
          setTeachers(updatedClasses);
          setSuccess('Subject deleted successfully!');
        } else {
          setError('Failed to delete online classes record.');
        }
      } catch (err) {
        console.error('Error deleting online classes record:', err);
        setError('Error deleting online classes record.');
      }
    }
  };
 
  const handleView = (subject) => {
    if (subject === 'V to XII') {
      navigate('/Class10'); // Navigating to Class10 component when V to XII is clicked
    } else if (subject === 'Class10') {
      setShowClass10(true); // Show BcomTution component when BCom is clicked
    }
  };
 
  return (
    <div className="teacher-list-container">
      <header className="teacher-list-header">
        <h1>Online Classes</h1>
        <div className="teacher-list-search-bar">
          <FaSearch />
          <input
            type="text"
            placeholder="Search by subject..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <button className="teacher-list-new-teacher-button" onClick={handleAddNewClick}>
          + Add New
        </button>
      </header>
 
      {showForm && <div className="teacher-list-blur" />}
 
      {showForm && (
        <form className="teacher-list-form" onSubmit={handleFormSubmit}>
          <label>
            <h4>Subject:</h4>
            <input
              type="text"
              value={newSubject}
              onChange={(e) => setNewSubject(e.target.value)}
              required
            />
          </label>
          <Button type="submit">Submit</Button>
        </form>
      )}
 
      {editIndex !== null && <div className="teacher-list-blur" />}
 
      {editIndex !== null && (
        <form className="teacher-list-form" onSubmit={handleEditSubmit}>
          <label>
            <h4>Edit Subject:</h4>
            <input
              type="text"
              value={editSubject}
              onChange={(e) => setEditSubject(e.target.value)}
              required
            />
          </label>
          <Button type="submit">Update</Button>
          <Button type="button" onClick={() => setEditIndex(null)}>
            Cancel
          </Button>
        </form>
      )}
 
      <table className="teacher-list-table">
        <thead>
          <tr>
            <th>ID</th>
            <th>Subject</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {filteredTeachers.map((teacher, index) => (
            <tr key={index}>
              <td>{index + 1}</td>
              <td>{teacher.subject}</td>
              <td className="text-right">
                <Button variant="warning" onClick={() => handleEdit(index)}>
                  Edit
                </Button>
                <Button variant="danger" className="ml-2" onClick={() => handleDelete(index)}>
                  Delete
                </Button>
                <Dropdown className="ml-2">
                  <Dropdown.Toggle variant="info">View</Dropdown.Toggle>
                  <Dropdown.Menu>
                    {['V to XII', 'Class10'].map((grade) => (
                      <Dropdown.Item key={grade} onClick={() => handleView(grade)}>
                        Class {grade}
                      </Dropdown.Item>
                    ))}
                  </Dropdown.Menu>
                </Dropdown>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
 
      {showClass10 && <Class10 />} 
    </div>
  );
};
 
export default OnlineClasses;
 
 
 
 
 