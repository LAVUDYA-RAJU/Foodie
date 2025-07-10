import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Container, TextField, Button, Card, CardContent, CardMedia, Typography, Grid, Box } from '@mui/material';
import CloudUploadIcon from '@mui/icons-material/CloudUpload';

function SuccessStories() {
    const [successStories, setSuccessStories] = useState([]);
    const [formData, setFormData] = useState({
        Photo: null,
        Honor: '',
        Announcement: ''
    });
    const [editing, setEditing] = useState(false);
    const [currentId, setCurrentId] = useState(null);

    useEffect(() => {
        fetchSuccessStories();
    }, []);

    const fetchSuccessStories = async () => {
        try {
            const response = await axios.get('http://localhost:3002/api/successstories');
            setSuccessStories(response.data);
        } catch (error) {
            console.error('Error fetching success stories:', error);
        }
    };

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormData({ ...formData, [name]: value });
    };

    const handleFileChange = (e) => {
        setFormData({ ...formData, Photo: e.target.files[0] });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        
        const data = new FormData();
        data.append('Photo', formData.Photo);
        data.append('Honor', formData.Honor);
        data.append('Announcement', formData.Announcement);
        
        try {
            if (editing) {
                await axios.put(`http://localhost:3002/api/successstories/${currentId}`, data);
            } else {
                await axios.post('http://localhost:3002/api/successstories', data);
            }
            setFormData({ Photo: null, Honor: '', Announcement: '' });
            setEditing(false);
            fetchSuccessStories();
        } catch (error) {
            console.error('Error saving success story:', error);
        }
    };

    const handleEdit = (story) => {
        setFormData({ Honor: story.Honor, Announcement: story.Announcement, Photo: null });
        setEditing(true);
        setCurrentId(story.ID);
    };
    
    const handleDelete = async (id) => {
        try {
            await axios.delete(`http://localhost:3002/api/successstories/${id}`);
            fetchSuccessStories();
        } catch (error) {
            console.error('Error deleting success story:', error);
        }
    };

    return (
        <Container maxWidth="md">
            <Typography variant="h4" gutterBottom>Success Stories</Typography>

            <Box component="form" onSubmit={handleSubmit} sx={{ mb: 4 }}>
                <Button
                    variant="contained"
                    component="label"
                    startIcon={<CloudUploadIcon />}
                    sx={{ mb: 2 }}>
                    Upload Photo
                    <input
                        type="file"
                        hidden
                        onChange={handleFileChange}/>
                </Button>
                <TextField
                    fullWidth
                    label="Honor Title"
                    name="Honor"
                    value={formData.Honor}
                    onChange={handleInputChange}
                    margin="normal"
                    required/>
                <TextField
                    fullWidth
                    label="Award Announcement"
                    name="Announcement"
                    value={formData.Announcement}
                    onChange={handleInputChange}
                    margin="normal"
                    multiline
                    rows={4}
                    required
                />
                <Button variant="contained" color="primary" type="submit" sx={{ mt: 2 }}>
                    {editing ? 'Update' : 'Create'} Success Story
                </Button>
            </Box>

            {/* Display success stories one after another */}
            {successStories.map((story) => (
                <Card 
                    key={story.ID} 
                    sx={{ mb: 4, display: 'flex', flexDirection: { xs: 'column', sm: 'row' } }}>
                    <CardMedia
                        component="img"
                        height="150"
                        image={`http://localhost:3002/${story.Photo}`} 
                        alt={story.Honor}
                        sx={{ 
                            width: { xs: '100%', sm: '190px' }, // Full width on mobile, fixed width on larger screens
                            height: '150px', 
                            objectFit: 'cover', 
                            margin: { xs: '0 auto', sm: '3% 10px' } // Center image on mobile
                        }} 
                    />
                    <CardContent sx={{ flex: '1' }}>
                        <Typography variant="h6" gutterBottom>{story.Honor}</Typography>
                        <Typography variant="body2" color="text.secondary">{story.Announcement}</Typography>
                        <Button
                            variant="outlined"
                            color="primary"
                            onClick={() => handleEdit(story)}
                            sx={{ mt: 2, mr: 1 }}
                        >
                            Edit
                        </Button>
                        <Button
                            variant="outlined"
                            color="secondary"
                            onClick={() => handleDelete(story.ID)}
                            sx={{ mt: 2 }}
                        >
                            Delete
                        </Button>
                    </CardContent>
                </Card>
            ))}
        </Container>
    );
}

export default SuccessStories;
