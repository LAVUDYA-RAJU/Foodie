import React, { useState, useEffect } from 'react';
import axios from 'axios';
import 'bootstrap/dist/css/bootstrap.min.css';
import { Button } from 'react-bootstrap';
import { FaEye, FaSearch } from 'react-icons/fa';
import './Categories.css';
const TeacherCards = () => {
  const [profiles, setProfiles] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCard, setSelectedCard] = useState(null);
  const [newCategory, setNewCategory] = useState('');
  const [newSubject, setNewSubject] = useState('');
  const [showModal, setShowModal] = useState(false);
  const [showForm, setShowForm] = useState(false); // Control form visibility
  const [filteredTeachers, setFilteredTeachers] = useState([]);
  const [error, setError] = useState('');
  const [editSubjectId, setEditSubjectId] = useState(null);
  useEffect(() => {
    fetchCategories();
  }, []);
 
  const fetchCategories = async () => {
    try {
      const response = await axios.get('http://localhost:3002/api/categories');
      setProfiles(response.data);
    } catch (error) {
      console.error('Error fetching categories:', error);
    }
  };
  const fetchTeachers = async (course) => {
    try {
      const endpoint = course === 'all'
        ? `http://localhost:3002/api/categories`
        : `http://localhost:3002/api/subcategories/${course}`;
 
      const response = await axios.get(endpoint);
      setFilteredTeachers(response.data);
    } catch (error) {
      console.error('Error fetching teachers:', error);
    }
  };
  const handleCardClick = (cardTitle) => {
    setSelectedCard(cardTitle);
    // Check if the clicked card is "All Categories"
    if (cardTitle === 'All Categories') {
      fetchTeachers('all'); // Fetch all teachers
    } else {
      fetchTeachers(cardTitle); // Fetch teachers for the specific category
    }
  };
  const handleAddCategory = async (e) => {
    e.preventDefault();
    try {
      await axios.post('http://localhost:3002/categories', { Courses: newCategory });
      setNewCategory('');
      fetchCategories();
      setShowModal(false);
    } catch (error) {
      console.error('Error adding category:', error);
    }
  };
  const handleFormSubmit = async (e) => {
    e.preventDefault();
    if (newSubject.trim()) {
      try {
        // Use the selectedCard (or any relevant variable) to determine the course name
        const courseName = selectedCard; // Assuming selectedCard holds the course name
        const response = await axios.post(`http://localhost:3002/api/subcategories/${courseName}`, {
          sub_topics: newSubject,
        });
        if (response.status === 200 || response.status === 201) {
          fetchTeachers(selectedCard);
          setNewSubject('');
          setShowForm(false);
          alert('Subject added successfully!');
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
  const filteredProfiles = profiles.filter((profile) =>
    profile.Courses.toLowerCase().includes(searchTerm.toLowerCase())
  );
 
  const handleAddNewClick = () => {
    setShowForm(true);
  };
 
  const handleCloseModal = (e) => {
    if (e.target.classList.contains('modal')) {
      setShowModal(false);
    }
  };
  const handleEditClick = (teacher) => {
    setNewSubject(teacher.Sub_topics); // Set the subject for editing
    setEditSubjectId(teacher.ID); // Set the subject ID for the edit
    setShowForm(true); // Show the form for editing
  };
 
  const handleUpdateSubject = async (e) => {
    e.preventDefault();
    if (newSubject.trim() && editSubjectId) {
      try {
        const response = await axios.put(`http://localhost:3002/api/subcategories/${editSubjectId}`, {
          sub_topics: newSubject,
        });
 
        if (response.status === 200) {
          fetchTeachers(selectedCard); // Refresh the teachers list
          setNewSubject('');
          setEditSubjectId(null); // Clear the edit ID
          setShowForm(false); // Hide the form
          alert('Subject updated successfully!');
        } else {
          setError('Failed to update the subject.');
        }
      } catch (error) {
        console.error('Error updating subject:', error);
        setError('Error updating subject.');
      }
    } else {
      setError('Subject cannot be empty.');
    }
  };
 
  const handleDeleteSubject = async (id) => {
    if (window.confirm('Are you sure you want to delete this subject?')) {
      try {
        const response = await axios.delete(`http://localhost:3002/api/subcategories/${id}`);
        if (response.status === 200) {
          fetchTeachers(selectedCard); // Refresh the teachers list
          alert('Subject deleted successfully!');
        }
      } catch (error) {
        console.error('Error deleting subject:', error);
      }
    }
  };
 
  return (
    <>
      {!selectedCard && (
        <nav className="navbar navbar-expand-lg navbar-light bg-light">
          <div className="container-fluid">
            <a
              className="navbar-brand"
              href="#"
              style={{ fontWeight: 'bold', color: '#007bff' }}
            >
              Categories
            </a>
            <button
              className="navbar-toggler"
              type="button"
              data-bs-toggle="collapse"
              data-bs-target="#navbarNav"
            >
              <span className="navbar-toggler-icon"></span>
            </button>
            <div className="collapse navbar-collapse" id="navbarNav">
              <form className="d-flex ms-auto">
                <input
                  className="form-control me-1"
                  type="search"
                  placeholder="Search"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  style={{
                    borderRadius: '50px',
                    boxShadow: '0 2px 4px rgba(0, 0, 0, 0.1)',
                    borderColor: '#007bff'
                  }}
                />
                <button
                  type="button"
                  className="btn btn-primary"
                  onClick={() => setShowModal(true)}
                  // style={{fontSize:"10px"}}
                >
                  Add Category
                </button>
              </form>
            </div>
          </div>
        </nav>
      )}
      {/* Modal for Adding New Category */}
      <div className={`modal ${showModal ? 'show' : ''}`} style={{ display: showModal ? 'block' : 'none' }} onClick={handleCloseModal}>
        <div className="modal-dialog" style={{ marginTop: "150px" }}>
          <div className="modal-content">
            <div className="modal-header">
              <h5 className="modal-title">Add New Category</h5>
              <button type="button" className="close" onClick={() => setShowModal(false)}>
                <span>&times;</span>
              </button>
            </div>
            <div className="modal-body">
              <form onSubmit={handleAddCategory}>
                <div className="mb-3">
                  <input
                    type="text"
                    className="form-control"
                    placeholder="New Category"
                    value={newCategory}
                    onChange={(e) => setNewCategory(e.target.value)}
                    required
                  />
                </div>
                <button type="submit" className="btn btn-primary">Add Category</button>
              </form>
            </div>
          </div>
        </div>
      </div>
      {/* Dynamically updated <h1> */}
      <div className="container mt-4">
        <header className="teacher-list-header">
          <h1>{selectedCard ? `${selectedCard}: ` : ''}</h1>
          {selectedCard && (
            <>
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
            </>
          )}
        </header>
        {showForm && (
          <form className="teacher-list-form" onSubmit={handleFormSubmit}>
          <label>
            <h4>Subject:</h4>
            <input
              type="text"
              value={newSubject}
              onChange={e => setNewSubject(e.target.value)}
              required
            />
          </label>
          <Button type="submit">Submit</Button>
        </form>
        )}
 
        {/* Display Teachers */}
        {selectedCard ? (
          <div className="container mt-5">
            <table className="teacher-list-table">
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Subject</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredTeachers.length > 0 ? (
                  filteredTeachers.map((teacher, index) => (
                    <tr key={teacher.ID}>
                      <td>{index + 1}</td>
                      {/* <td>{teacher.Sub_topics}</td> */}
                      <td>{teacher.Courses || teacher.Sub_topics}</td>
                      <td>
                        <Button variant="warning" onClick={() => handleEditClick(teacher)}>Edit</Button>
                        <Button variant="danger" onClick={() => handleDeleteSubject(teacher.ID)}>Delete</Button>
                        <Button variant="info" className="ml-2">
                          <span style={{ display: 'flex', alignItems: 'center' }}>
                            View <FaEye style={{ marginLeft: '5px' }} />
                          </span>
                        </Button>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="3">No subjects found.</td>
                  </tr>
                )}
              </tbody>
            </table>
            <button
              // className="btn btn-secondary mt-3"
              className="btn btn-custom mt-3"
              onClick={() => setSelectedCard(null)}
            >
              Back to Categories
            </button>
          </div>
        ) : (
          <div className="container mt-5">
            <div className="row">
              {filteredProfiles.map((profile) => (
                <div className="col-md-4 mb-4" key={profile.Id}>
                  <div
                    className="card h-100"
                    onClick={() => handleCardClick(profile.Courses)}
                    style={{
                      background: 'linear-gradient(135deg, #f0f9ff 0%, #c2e9fb 25%, #a1c4fd 50%, #cfd9df 100%)',
                      minHeight: '150px',
                      border: 'none',
                      boxShadow: '0 4px 8px rgba(0, 0, 0, 0.1)',
                      cursor: 'pointer',
                      transition: 'transform 0.2s ease-in-out',
                      color: '#000',
                    }}
                    onMouseEnter={(e) => e.currentTarget.style.transform = 'scale(1.05)'}
                    onMouseLeave={(e) => e.currentTarget.style.transform = 'scale(1.0)'}
                  >
                    <div className="card-body d-flex justify-content-center align-items-center">
                      <h5>{profile.Courses}</h5>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </>
  );
};
export default TeacherCards;
 






