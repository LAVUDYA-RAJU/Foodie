import React, { useState, useEffect } from 'react';
import { FaSearch } from 'react-icons/fa';
import './Tutors.css';
import { Button } from 'react-bootstrap';
import axios from 'axios';
import Singing from '../Categoties/Sing';
import Yoga from '../Categoties/Yoga';
import Dance from '../Categoties/Dance';
import Guitar from '../Categoties/Guitar';
 
const Hobby = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({ hobby: '' });
  const [classesData, setClassesData] = useState([]);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [editIndex, setEditIndex] = useState(null);
  const [editHobby, setEditHobby] = useState('');
  const [viewComponent, setViewComponent] = useState(null);
  // Fetch existing hobbies from the backend
  const fetchHobbies = () => {
    axios.get("http://localhost:3002/api/get/hobbyclasses")
      .then((response) => {
        setClassesData(response.data);
      })
      .catch((error) => {
        console.log(error);
      });
  };
 
  useEffect(() => {
    fetchHobbies();
  }, []);
 
  // Filter teachers based on search term
  const filteredTeachers = classesData.filter(classData =>
    classData.hobby && classData.hobby.toLowerCase().includes(searchTerm.toLowerCase())
  );
 
  // Toggle the form visibility
  const handleAddNewClick = () => {
    setShowForm(!showForm);
  };
 
  // Handle form submission
  const handleFormSubmit = (event) => {
    event.preventDefault(); // Prevent page refresh
 
    axios.post("http://localhost:3002/api/hobbyclasses", formData)
      .then(() => {
        fetchHobbies(); // Fetch updated list of hobbies
        setFormData({ hobby: '' }); // Reset form input
        setShowForm(false); // Hide the form
        setSuccess('Hobby added successfully!');
      })
      .catch((error) => {
        console.error('Error adding hobby:', error);
        setError('Failed to add hobby.');
      });
  };
 
  // Handle edit button click
  const handleEdit = (index) => {
    setEditIndex(index);
    setEditHobby(classesData[index].hobby);
  };
 
  // Handle edit form submission
  const handleEditSubmit = (event) => {
    event.preventDefault();
    if (editHobby.trim()) {
      const id = classesData[editIndex].id;
      axios.put(`http://localhost:3002/api/hobbyclasses/${id}`, { hobby: editHobby })
        .then(() => {
          fetchHobbies(); // Fetch updated list of hobbies
          setEditIndex(null);
          setEditHobby('');
          setSuccess('Hobby updated successfully!');
        })
        .catch((error) => {
          console.error('Error updating hobby:', error);
          setError('Failed to update hobby.');
        });
    } else {
      setError('Hobby cannot be empty.');
    }
  };
 
  // Handle delete button click
  const handleDelete = (index) => {
    if (window.confirm('Are you sure you want to delete this hobby?')) {
      const id = classesData[index].id;
      axios.delete(`http://localhost:3002/api/hobbyclasses/${id}`)
        .then(() => {
          fetchHobbies(); // Fetch updated list of hobbies
          setSuccess('Hobby deleted successfully!');
        })
        .catch((error) => {
          console.error('Error deleting hobby:', error);
          setError('Failed to delete hobby.');
        });
    }
  };
  const handleView = (index) => {
    const selectedHobby = classesData[index].hobby.toLowerCase();
 
    if (selectedHobby.includes('singing')) {
      setViewComponent(<Singing />);
    } else if (selectedHobby.includes('yoga')) {
      setViewComponent(<Yoga />);
    } else if (selectedHobby.includes('dance')) {
      setViewComponent(<Dance />);
    } else if (selectedHobby.includes('guitar')) {
      setViewComponent(<Guitar />);
    } else {
      setViewComponent(null);
    }
  };
 
  return (
    <div className="teacher-list-container">
      <header className="teacher-list-header">
        <h1>Hobby Classes</h1>
        <div className="teacher-list-search-bar">
          <FaSearch />
          <input
            type="text"
            placeholder="Search by hobby..."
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
            <h4>Hobby:</h4>
            <input
              type="text"
              name="hobby"
              value={formData.hobby}
              onChange={e => setFormData({ hobby: e.target.value })}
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
            <h4>Edit Hobby:</h4>
            <input
              type="text"
              value={editHobby}
              onChange={e => setEditHobby(e.target.value)}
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
            <th>Hobby</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {filteredTeachers.map((teacher, index) => (
            <tr key={index}>
              <td>{index + 1}</td>
              <td>{teacher.hobby}</td>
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
 
export default Hobby;
 
 
 