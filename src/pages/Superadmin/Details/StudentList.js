
import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { FaSearch } from 'react-icons/fa';  
import './StudentList.css';
import { Button } from 'react-bootstrap';
 
const StudentList = () => {
  const [students, setStudents] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
 
  useEffect(() => {
    const fetchStudents = async () => {
      try {
        const response = await axios.get('http://localhost:3002/api/get/Login', {
          params: { search: searchTerm },
        });
        setStudents(response.data);
      } catch (error) {
        console.error('Error fetching students:', error);
      }
    };
 
    fetchStudents();
  }, [searchTerm]);
 
  const deleteStudent = async (id) => {
    try {
      await axios.delete(`http://localhost:3002/api/Login/${id}`);
      setStudents(students.filter(student => student.id !== id));  // Update state
    } catch (error) {
      console.error('Error deleting student:', error);
    }
  };
  
 
  const filteredStudents = students.filter(student =>
    student['first name'] && student['first name'].toLowerCase().includes(searchTerm.toLowerCase())
  );
 
  return (
    <div className="student-list-container">
      <header className="student-list-header">
        <h1>Students</h1>
        <div className="student-list-search-bar">
          <FaSearch />
          <input
            type="text"
            placeholder="Search here..."
            value={searchTerm}
            onChange={e => setSearchTerm(e.target.value)}
          />
        </div>
      </header>
      <table className="student-list-table">
        <thead>
          <tr>
            <th>ID</th>
            <th>First Name</th>
            <th>Last Name</th>
            <th>Subject</th>
            <th>Email</th>
            <th>Phone</th>
            <th>Grade</th>
            <th>Actions</th> {/* Add a column for actions */}
          </tr>
        </thead>
        <tbody>
          {filteredStudents.length > 0 ? (
            filteredStudents.map((student, index) => (
           <tr key={index}>
              <td>{index + 1}</td> 
                <td>{student['first name'] || 'N/A'}</td>
                <td>{student['last name'] || 'N/A'}</td>
                <td>{student.subject || 'N/A'}</td>
                <td>{student.email || 'N/A'}</td>
                <td>{student.phone || 'N/A'}</td>
                <td>{student.Grade || 'N/A'}</td>
                <td>
                <Button
                    variant="danger"
                    onClick={() => deleteStudent(student.id)}>Delete 
                  </Button>
                  {/* <button
                    className="delete-button"
                    onClick={() => deleteStudent(student.id)}
                  >
                    <FaTrash />
                  </button> */}
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="8">No students found</td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
};
 
export default StudentList;
 