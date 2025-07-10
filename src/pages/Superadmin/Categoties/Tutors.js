import React, { useState, useEffect } from 'react';
import { FaSearch} from 'react-icons/fa';
import './Tutors.css'; // You can style the component using CSS
import axios from 'axios';
 
 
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
        {/* <button className="teacher-list-new-teacher-button">+ New Teacher</button> */}
      </header>
      <table className="teacher-list-table">
        <thead>
          <tr>
            <th>ID</th>
            {/* <th>ID</th> */}
            {/* <th>Date</th> */}
            <th>UserCategory</th>
            <th>FullName</th>
            <th>Email</th>
            <th>MobileNumber</th>
            <th>Gender</th>
            <th>Category</th>
            <th>PinCode</th>
          </tr>
        </thead>
        <tbody>
        {filteredTeachers.length > 0 ? (
          filteredTeachers.map((teachers,index) => (
            <tr key={index}>
                <td>{index + 1}</td>
                 <td>{teachers.UserCategory || 'N/A'}</td>
                <td>{teachers.FullName || 'N/A'}</td>
                <td>{teachers.Email  || 'N/A'}</td>
                <td>{teachers.MobileNumber  || 'N/A'}</td>
                <td>{teachers.Gender  || 'N/A'}</td>
                <td>{teachers.Category  || 'N/A'}</td>
                <td>{teachers.PinCode  || 'N/A'}</td>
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
 
export default Tutors;
 
 