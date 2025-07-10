import React, { useState, useEffect } from 'react';
import { FaSearch } from 'react-icons/fa';
import './Tutors.css';
import { Button } from 'react-bootstrap';
import axios from 'axios';
import EE from './EE';
import CA from './CA';
 
const Examcoaching = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({ education: '' });
  const [classesData, setClassesData] = useState([]);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [editIndex, setEditIndex] = useState(null);
  const [editEducation, setEditEducation] = useState('');
  const [viewComponent, setViewComponent] = useState(null);
 
 
  const fetchClassesData = () => {
    axios.get("http://localhost:3002/api/get/examcoaching")
      .then((response) => {
        setClassesData(response.data);
      })
      .catch((error) => {
        console.log(error);
      });
  };
 
  useEffect(() => {
    fetchClassesData();
  }, []);
 
 
  const filteredExamCoaching = classesData.filter(education =>
    education.education && education.education.toLowerCase().includes(searchTerm.toLowerCase())
  );
 
 
  const handleAddNewClick = () => {
    setShowForm(!showForm);
  };
 
 
  const handleFormSubmit = (event) => {
    event.preventDefault();
    axios.post('http://localhost:3002/api/examcoaching', formData)
      .then(() => {
        fetchClassesData();
        setFormData({ education: '' });
        setShowForm(false);
        setSuccess('Education added successfully!');
      })
      .catch((error) => {
        console.error('Error adding education:', error);
        setError('Failed to add education.');
      });
  };
 
 
  const handleEdit = (index) => {
    setEditIndex(index);
    setEditEducation(classesData[index].education);
  };
 
 
  const handleEditSubmit = (event) => {
    event.preventDefault();
    if (editEducation.trim()) {
      const id = classesData[editIndex].id;
      axios.put(`http://localhost:3002/api/examcoaching/${id}`, { education: editEducation })
        .then(() => {
          fetchClassesData();
          setEditIndex(null);
          setEditEducation('');
          setSuccess('Education updated successfully!');
        })
        .catch((error) => {
          console.error('Error updating education:', error);
          setError('Failed to update education.');
        });
    } else {
      setError('Education cannot be empty.');
    }
  };
 
 
  const handleDelete = (index) => {
    if (window.confirm('Are you sure you want to delete this education?')) {
      const id = classesData[index].id;
      axios.delete(`http://localhost:3002/api/examcoaching/${id}`)
        .then(() => {
          fetchClassesData();
          setSuccess('Education deleted successfully!');
        })
        .catch((error) => {
          console.error('Error deleting education:', error);
          setError('Failed to delete education.');
        });
    }
  };
 
 
  const handleView = (index) => {
    const selectedEducation = classesData[index].education.toLowerCase();
 
    if (selectedEducation.includes('ee')) {
      setViewComponent(<EE />);
    } else if (selectedEducation.includes('ca')) {
      setViewComponent(<CA />);
    } else {
      setViewComponent(null);
    }
  };
 
  return (
    <div className="teacher-list-container">
      <header className="teacher-list-header">
        <h1>Exam Coaching</h1>
        <div className="teacher-list-search-bar">
          <FaSearch />
          <input
            type="text"
            placeholder="Search by education..."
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
            <h4>Education:</h4>
            <input
              type="text"
              name="education"
              value={formData.education}
              onChange={e => setFormData({ ...formData, education: e.target.value })}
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
            <h4>Edit education:</h4>
            <input
              type="text"
              value={editEducation}
              onChange={e => setEditEducation(e.target.value)}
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
            <th>Education</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {filteredExamCoaching.map((education, index) => (
            <tr key={index}>
              <td>{index + 1}</td>
              <td>{education.education}</td>
              <td className="text-right">
                <Button variant="warning" onClick={() => handleEdit(index)}>Edit</Button>
                <Button variant="danger" className="ml-2" onClick={() => handleDelete(index)}>Delete</Button>
                <Button variant="info" onClick={() => handleView(index)}>View</Button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
 
      {viewComponent && (
        <div className="view-component">
          {viewComponent}
        </div>
      )}
    </div>
  );
};
 
export default Examcoaching;
 
 
 