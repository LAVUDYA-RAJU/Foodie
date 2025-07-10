import React, { useState } from 'react';
import axios from 'axios';

const AddUserTutorSubject = () => {
    const [formData, setFormData] = useState({
        usersubject: '',
        tutorsubject: '',
        usernameoftutor: '',
        usernameofuser: '',
        booking_date: '',
        booking_time: '',
        status: '',
        rating: '',
        created_at: '',
        updated_at: ''
    });

    // Handle input field change
    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    // Handle form submission
    const handleSubmit = async (e) => {
        e.preventDefault();
        
        try {
            const response = await axios.post('http://localhost:3002/api/UserTutorSubject', formData);
            console.log(response.data);
            alert('Data inserted successfully');
        } catch (error) {
            console.error('Error inserting data:', error);
            alert('Failed to insert data');
        }
    };

    return (
        <div>
            <h2>Insert UserTutorSubject Data</h2>
            <form onSubmit={handleSubmit}>
                <input 
                    type="text" 
                    name="usersubject" 
                    placeholder="User Subject"
                    value={formData.usersubject} 
                    onChange={handleChange} 
                />
                <input 
                    type="text" 
                    name="tutorsubject" 
                    placeholder="Tutor Subject"
                    value={formData.tutorsubject} 
                    onChange={handleChange} 
                />
                <input 
                    type="text" 
                    name="usernameoftutor" 
                    placeholder="Username of Tutor"
                    value={formData.usernameoftutor} 
                    onChange={handleChange} 
                />
                <input 
                    type="text" 
                    name="usernameofuser" 
                    placeholder="Username of User"
                    value={formData.usernameofuser} 
                    onChange={handleChange} 
                />
                <input 
                    type="date" 
                    name="booking_date" 
                    value={formData.booking_date} 
                    onChange={handleChange} 
                />
                <input 
                    type="time" 
                    name="booking_time" 
                    value={formData.booking_time} 
                    onChange={handleChange} 
                />
                <input 
                    type="text" 
                    name="status" 
                    placeholder="Status"
                    value={formData.status} 
                    onChange={handleChange} 
                />
                <input 
                    type="number" 
                    name="rating" 
                    placeholder="Rating"
                    value={formData.rating} 
                    onChange={handleChange} 
                />
                <input 
                    type="datetime-local" 
                    name="created_at" 
                    value={formData.created_at} 
                    onChange={handleChange} 
                />
                <input 
                    type="datetime-local" 
                    name="updated_at" 
                    value={formData.updated_at} 
                    onChange={handleChange} 
                />
                <button type="submit">Submit</button>
            </form>
        </div>
    );
};

export default AddUserTutorSubject;
