 
import React, { useState, useEffect } from 'react';
import { FaSearch } from 'react-icons/fa';
import './Tutors.css';
import { Button } from 'react-bootstrap';
import axios from 'axios';
 
const IT = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({ courses: '' });
  const [classesData, setClassesData] = useState([]);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [editIndex, setEditIndex] = useState(null);
  const [editCourse, setEditCourse] = useState('');
 
  useEffect(() => {
    fetchClasses();
  }, []);
 
  const fetchClasses = () => {
    axios.get('http://localhost:3002/api/get/itcourses')
      .then((response) => {
        setClassesData(response.data);
      })
      .catch((error) => {
        console.log(error);
      });
  };
 
  // Filter classes based on search term
  const filteredClasses = classesData.filter(course =>
    course.courses && course.courses.toLowerCase().includes(searchTerm.toLowerCase())
  );
 
  // Toggle the form visibility
  const handleAddNewClick = () => {
    setShowForm(true);
  };
 
  // Handle form submission
  const handleFormSubmit = (event) => {
    event.preventDefault(); // Prevent page refresh
 
    axios.post('http://localhost:3002/api/itcourses', formData)
      .then((response) => {
        setFormData({ courses: '' }); // Reset form input
        setShowForm(false); // Hide the form
        setSuccess('Course added successfully!');
        fetchClasses(); // Refresh the course list
      })
      .catch((error) => {
        console.error('Error adding course:', error);
        setError('Failed to add course.');
      });
  };
 
  // Handle edit button click
  const handleEdit = (index) => {
    setEditIndex(index);
    setEditCourse(classesData[index].courses);
  };
 
  // Handle edit form submission
  const handleEditSubmit = (event) => {
    event.preventDefault();
    if (editCourse.trim()) {
      const id = classesData[editIndex].id;
      axios.put(`http://localhost:3002/api/itcourses/${id}`, { courses: editCourse })
        .then(() => {
          fetchClasses(); // Refresh the course list
          setEditIndex(null);
          setEditCourse('');
          setSuccess('Course updated successfully!');
        })
        .catch((error) => {
          console.error('Error updating course:', error);
          setError('Failed to update course.');
        });
    } else {
      setError('Course cannot be empty.');
    }
  };
 
  // Handle delete button click
  const handleDelete = (index) => {
    if (window.confirm('Are you sure you want to delete this course?')) {
      const id = classesData[index].id;
      axios.delete(`http://localhost:3002/api/itcourses/${id}`)
        .then(() => {
          fetchClasses(); // Refresh the course list
          setSuccess('Course deleted successfully!');
        })
        .catch((error) => {
          console.error('Error deleting course:', error);
          setError('Failed to delete course.');
        });
    }
  };
 
  return (
    <div className="teacher-list-container">
      <header className="teacher-list-header">
        <h1>IT Courses</h1>
        <div className="teacher-list-search-bar">
          <FaSearch />
          <input
            type="text"
            placeholder="Search by course..."
            value={searchTerm}
            onChange={e => setSearchTerm(e.target.value)}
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
            <h4>Course:</h4>
            <input
              type="text"
              name="courses"
              value={formData.courses}
              onChange={e => setFormData({ ...formData, courses: e.target.value })}
              required
            />
          </label>
          <Button type="submit">Submit</Button>
          <Button type="button" onClick={() => setShowForm(false)}>Cancel</Button>
        </form>
      )}
 
      {editIndex !== null && (
        <div className="teacher-list-blur" />
      )}
 
      {editIndex !== null && (
        <form className="teacher-list-form" onSubmit={handleEditSubmit}>
          <label>
            <h4>Edit Course:</h4>
            <input
              type="text"
              value={editCourse}
              onChange={e => setEditCourse(e.target.value)}
              required
            />
          </label>
          <Button type="submit">Update</Button>
          <Button type="button" onClick={() => setEditIndex(null)}>Cancel</Button>
        </form>
      )}
 
      <table className="teacher-list-table">
        <thead>
          <tr>
            <th>ID</th>
            <th>Course</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {filteredClasses.map((course, index) => (
            <tr key={course.id}>
              <td>{index + 1}</td>
              <td>{course.courses}</td>
              <td className="text-right">
                <Button variant="warning" onClick={() => handleEdit(index)}>Edit</Button>
                <Button variant="danger" className="ml-2" onClick={() => handleDelete(index)}>Delete</Button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};
 
export default IT;
 
 
 