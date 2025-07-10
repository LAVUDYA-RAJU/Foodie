import React, { useState, useEffect } from 'react';
import { FaSearch } from 'react-icons/fa';
import './Tutors.css';
import { Button } from 'react-bootstrap';
import axios from 'axios';
import BtechTution from '../Categoties/BTechTution';
import BcomTution from '../Categoties/BcomTution';
import Class10 from '../Categoties/Class10';
 
const Tution = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({ subject: '' });
  const [classesData, setClassesData] = useState([]);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [editIndex, setEditIndex] = useState(null);
  const [editSubject, setEditSubject] = useState('');
  const [viewComponent, setViewComponent] = useState(null);  // To track which component to show
 
  // Fetch data from the server
  const fetchClassesData = () => {
    axios
      .get("http://localhost:3002/api/get/tution")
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
 
  const filteredTeachers = classesData.filter(teacher =>
    teacher.subject && teacher.subject.toLowerCase().includes(searchTerm.toLowerCase())
  );
 
  const handleAddNewClick = () => {
    setShowForm(!showForm);
  };
 
  const handleFormSubmit = (event) => {
    event.preventDefault();
    axios.post("http://localhost:3002/api/tution", formData)
      .then((response) => {
        setFormData({ subject: '' });
        setShowForm(false);
        setSuccess('Subject added successfully!');
        fetchClassesData();  // Fetch updated data
      })
      .catch((error) => {
        console.error('Error adding subject:', error);
        setError('Failed to add subject.');
      });
  };
 
  const handleEdit = (index) => {
    setEditIndex(index);
    setEditSubject(classesData[index].subject);
  };
 
  const handleEditSubmit = (event) => {
    event.preventDefault();
    if (editSubject.trim()) {
      const id = classesData[editIndex].id;
      axios.put(`http://localhost:3002/api/tution/${id}`, { subject: editSubject })
        .then((response) => {
          fetchClassesData();  // Fetch updated data
          setEditIndex(null);
          setEditSubject('');
          setSuccess('Subject updated successfully!');
        })
        .catch((error) => {
          console.error('Error updating subject:', error);
          setError('Failed to update subject.');
        });
    } else {
      setError('Subject cannot be empty.');
    }
  };
 
  const handleDelete = (index) => {
    if (window.confirm('Are you sure you want to delete this subject?')) {
      const id = classesData[index].id;
      axios.delete(`http://localhost:3002/api/tution/${id}`)
        .then(() => {
          fetchClassesData();  // Fetch updated data
          setSuccess('Subject deleted successfully!');
        })
        .catch((error) => {
          console.error('Error deleting subject:', error);
          setError('Failed to delete subject.');
        });
    }
  };
 
  const handleView = (index) => {
    const selectedSubject = classesData[index].subject.toLowerCase();
 
    // Show different components based on the subject selected
    if (selectedSubject.includes('btech')) {
      setViewComponent(<BtechTution />);
    } else if (selectedSubject.includes('bcom')) {
      setViewComponent(<BcomTution />);
    }else if (['class 10', 'class i-v', 'class 12', 'class 11', 'class 8', 'class 7', 'class 6', 'class 9'].some(cls => selectedSubject.includes(cls))) {
      setViewComponent(<Class10/>);
     
    }
     else {
      setViewComponent(null); // or any other fallback logic
    }
  };
 
  return (
    <div className="teacher-list-container">
      <header className="teacher-list-header">
        <h1>Tution</h1>
        <div className="teacher-list-search-bar">
          <FaSearch />
          <input
            type="text"
            placeholder="Search by subject..."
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
            <h4>Subject:</h4>
            <input
              type="text"
              name="subject"
              value={formData.subject}
              onChange={e => setFormData({ subject: e.target.value })}
              required
            />
          </label>
          <Button type="submit">Submit</Button>
        </form>
      )}
 
      {editIndex !== null && (
        <div className="teacher-list-blur" />
      )}
 
      {editIndex !== null && (
        <form className="teacher-list-form" onSubmit={handleEditSubmit}>
          <label>
            <h4>Edit Subject:</h4>
            <input
              type="text"
              value={editSubject}
              onChange={e => setEditSubject(e.target.value)}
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
                <Button variant="warning" onClick={() => handleEdit(index)}>Edit</Button>
                <Button variant="danger" className="ml-2" onClick={() => handleDelete(index)}>Delete</Button>
                <Button variant="info" onClick={() => handleView(index)}>View</Button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
 
      {/* Render the selected component below */}
      {viewComponent && (
        <div className="view-component">
          {viewComponent}
        </div>
      )}
    </div>
  );
};
 
export default Tution;
 