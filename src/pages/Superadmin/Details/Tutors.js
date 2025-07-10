import React, { useState, useEffect } from 'react';
import { FaSearch} from 'react-icons/fa';
import './Tutors.css'; 
import axios from 'axios';
import { FaTrash } from 'react-icons/fa';
import Button from 'react-bootstrap/Button';
 
 
const Tutors = () => {
  const [teachers, setteachers] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
 
  useEffect(() => {
    const fetchteachers = async () => {
      try {
        const response = await axios.get('http://localhost:3002/api/get/TutorPage', {
          params: { search: searchTerm },
        });
        setteachers(response.data);
      } catch (error) {
        console.error('Error fetching students:', error);
      }
    };
 
    fetchteachers();
  }, [searchTerm]);

  const handleDelete = async (id) => {
    try {
      await axios.delete(`http://localhost:3002/api/TutorPage/${id}`);
      setteachers(teachers.filter(teacher => teacher.ID !== id));
      console.log(`Deleted teacher with ID: ${id}`);
    } catch (error) {
      console.error('Error deleting teacher:', error);
    }
  };
  const filteredTeachers = teachers.filter(teacher =>
    teacher.FullName.toLowerCase().includes(searchTerm.toLowerCase())
  );
 
  return (
    <div className="teacher-list-container">
      <header className="teacher-list-header">
        <h1>Tutors</h1>
        <div className="teacher-list-search-bar">
          <FaSearch />
          <input
            type="text"
            placeholder="Search here..."
            value={searchTerm}
            onChange={e => setSearchTerm(e.target.value)}
          />
        </div>
      </header>
      <table className="teacher-list-table">
        <thead>
          <tr>
            <th>ID</th>
            <th>UserCategory</th>
            <th>FullName</th>
            <th>Email</th>
            <th>MobileNumber</th>
            <th>Gender</th>
            <th>Category</th>
            <th>PinCode</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {filteredTeachers.length > 0 ? (
            filteredTeachers.map((teacher, index) => (
              <tr key={index}>
                <td>{index + 1}</td>
                <td>{teacher.UserCategory || 'N/A'}</td>
                <td>{teacher.FullName || 'N/A'}</td>
                <td>{teacher.Email || 'N/A'}</td>
                <td>{teacher.MobileNumber || 'N/A'}</td>
                <td>{teacher.Gender || 'N/A'}</td>
                <td>{teacher.Category || 'N/A'}</td>
                <td>{teacher.PinCode || 'N/A'}</td>
                <td>
                  <Button variant="danger" onClick={() => handleDelete(teacher.ID)}>Delete <FaTrash /></Button>
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="9">No tutors found</td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
};
 
export default Tutors;
 
 