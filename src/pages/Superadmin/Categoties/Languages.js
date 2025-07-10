import React, { useState, useEffect } from 'react';
import { FaSearch } from 'react-icons/fa';
import './Tutors.css';
import { Button } from 'react-bootstrap';
import axios from 'axios';
import French from '../Categoties/French';
import German from '../Categoties/German';
import SpokenEng from '../Categoties/SpokenEng';
import Spanish from '../Categoties/Spanish';
import TOEFL from '../Categoties/TOEFL';
import Ielts from '../Categoties/Ielts';
const Language = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({ language: '' });
  const [classesData, setClassesData] = useState([]);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [editIndex, setEditIndex] = useState(null);
  const [editLanguage, setEditLanguage] = useState('');
  const [viewComponent, setViewComponent] = useState(null);
  useEffect(() => {
    fetchLanguages();
  }, []);
 
  const fetchLanguages = () => {
    axios.get("http://localhost:3002/api/get/languages")
      .then((response) => {
        setClassesData(response.data);
      })
      .catch((error) => {
        console.log(error);
      });
  };
 
  const filteredLanguages = classesData.filter(language =>
    language.language && language.language.toLowerCase().includes(searchTerm.toLowerCase())
  );
 
  const handleAddNewClick = () => {
    setShowForm(!showForm);
  };
 
  const handleFormSubmit = (event) => {
    event.preventDefault();
 
    axios.post("http://localhost:3002/api/languages", formData)
      .then(() => {
        setFormData({ language: '' });
        setShowForm(false);
        fetchLanguages(); // Fetch updated languages after successful addition
        setSuccess('Language added successfully!');
      })
      .catch((error) => {
        console.error('Error adding language:', error);
        setError('Failed to add language.');
      });
  };
 
  const handleEdit = (index) => {
    setEditIndex(index);
    setEditLanguage(classesData[index].language);
  };
 
  const handleEditSubmit = (event) => {
    event.preventDefault();
    if (editLanguage.trim()) {
      const id = classesData[editIndex].id;
      axios.put(`http://localhost:3002/api/languages/${id}`, { language: editLanguage })
        .then(() => {
          fetchLanguages(); // Fetch updated languages after successful update
          setEditIndex(null);
          setEditLanguage('');
          setSuccess('Language updated successfully!');
        })
        .catch((error) => {
          console.error('Error updating language:', error);
          setError('Failed to update language.');
        });
    } else {
      setError('Language cannot be empty.');
    }
  };
 
  const handleDelete = (index) => {
    if (window.confirm('Are you sure you want to delete this language?')) {
      const id = classesData[index].id;
      axios.delete(`http://localhost:3002/api/languages/${id}`)
        .then(() => {
          fetchLanguages(); // Fetch updated languages after successful deletion
          setSuccess('Language deleted successfully!');
        })
        .catch((error) => {
          console.error('Error deleting language:', error);
          setError('Failed to delete language.');
        });
    }
  };
  const handleView = (index) => {
    const selectedLanguage = classesData[index].language.toLowerCase();
    if (selectedLanguage.includes('spoken english')) {
      setViewComponent(<SpokenEng />);
    } else if (selectedLanguage.includes('french')) {
      setViewComponent(<French />);
    }
    else if (selectedLanguage.includes('spanish')) {
      setViewComponent(<Spanish />);
    }
    else if (selectedLanguage.includes('german')) {
      setViewComponent(<German />);
    }
     else if (selectedLanguage.includes('toefl')) {
      setViewComponent(<TOEFL />);
    }
    else if (selectedLanguage.includes('ielts')) {
      setViewComponent(<Ielts/>);
    }  
    else {
      setViewComponent(null);
    }
  };
 
 
  return (
    <div className="teacher-list-container">
      <header className="teacher-list-header">
        <h1>Languages</h1>
        <div className="teacher-list-search-bar">
          <FaSearch />
          <input
            type="text"
            placeholder="Search by language..."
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
            <h4>Language:</h4>
            <input
              type="text"
              name="language"
              value={formData.language}
              onChange={e => setFormData({ language: e.target.value })}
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
            <h4>Edit Language:</h4>
            <input
              type="text"
              value={editLanguage}
              onChange={e => setEditLanguage(e.target.value)}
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
            <th>Language</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {filteredLanguages.map((language, index) => (
            <tr key={index}>
              <td>{index + 1}</td>
              <td>{language.language}</td>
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
 
export default Language;
 
 
 
 
 