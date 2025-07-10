import React, { useState } from "react";
import {
  TextField,
  Button,
  MenuItem,
  Box,
  Paper,
  Typography,
} from "@mui/material";
import { Form } from "react-bootstrap";
import axios from "axios";
 
const StudentProfile = () => {
  const [profile, setProfile] = useState({
    fullName: "",
    email: "",
    city: "",
    country: "",
    degree: "",
    phoneNumber: "",
    address: "",
    image: null,
  });
  const [imagePreviewUrl, setImagePreviewUrl] = useState("");
 
  const handleChange = (e) => {
    const { name, value } = e.target;
    setProfile({ ...profile, [name]: value });
  };
 
  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setProfile({ ...profile, image: file });
      setImagePreviewUrl(URL.createObjectURL(file));
    }
  };
 
  const handleSubmit = async (e) => {
    e.preventDefault();
 
    const formData = new FormData();
    formData.append("fullName", profile.fullName);
    formData.append("email", profile.email);
    formData.append("city", profile.city);
    formData.append("country", profile.country);
    formData.append("degree", profile.degree);
    formData.append("phoneNumber", profile.phoneNumber);
    formData.append("address", profile.address);
    if (profile.image) {
      formData.append("image", profile.image);
    }
 
    try {
      const response = await axios.post(
        "http://localhost:3002/api/users",
        formData,
        {
          headers: {
            "Content-Type": "multipart/form-data",
          },
        }
      );
      console.log(response.data);
      alert("Profile saved successfully!");
    } catch (error) {
      console.error("Error saving profile:", error);
      alert("Failed to save profile.");
    }
  };
 
  return (
    <Box
      display="flex"
      justifyContent="center"
      alignItems="center"
      minHeight="100vh"
      bgcolor="#f5f5f5"
    >
      <Paper
        elevation={3}
        sx={{
          padding: 4,
          width: 700,
          boxShadow: "0px 4px 20px rgba(0, 0, 0, 0.1)",
        }}
      >
        <Typography
          variant="h5"
          component="h2"
          gutterBottom
          style={{ fontWeight: "bold", textAlign: "center" }}
        >
          Student Profile
        </Typography>
        <form onSubmit={handleSubmit}>
          <Form.Group controlId="image">
            <Form.Label className="form-label">Profile Image</Form.Label>
            <Form.Control type="file" onChange={handleImageChange} required />
          </Form.Group>
          {imagePreviewUrl && (
            <div>
              <strong>Image Preview:</strong>
              <br />
              <img
                src={imagePreviewUrl}
                alt="Preview"
                style={{
                  maxWidth: "200px",
                  maxHeight: "200px",
                  marginTop: "5px",
                }}
              />
            </div>
          )}
          <TextField
            fullWidth
            label="Full Name"
            name="fullName"
            value={profile.fullName}
            onChange={handleChange}
            margin="normal"
            variant="outlined"
          />
          <TextField
            fullWidth
            label="Email"
            name="email"
            value={profile.email}
            onChange={handleChange}
            margin="normal"
            variant="outlined"
          />
          <TextField
            fullWidth
            label="City"
            name="city"
            value={profile.city}
            onChange={handleChange}
            margin="normal"
            variant="outlined"
          />
          <TextField
            fullWidth
            label="Country"
            name="country"
            value={profile.country}
            onChange={handleChange}
            margin="normal"
            variant="outlined"
          />
          <TextField
            fullWidth
            select
            label="Degree"
            name="degree"
            value={profile.degree}
            onChange={handleChange}
            margin="normal"
            variant="outlined"
          >
            <MenuItem value="completed">Completed</MenuItem>
            <MenuItem value="notCompleted">Not Completed</MenuItem>
          </TextField>
          <TextField
            fullWidth
            label="Phone Number"
            name="phoneNumber"
            value={profile.phoneNumber}
            onChange={handleChange}
            margin="normal"
            variant="outlined"
          />
          <TextField
            fullWidth
            label="Address"
            name="address"
            value={profile.address}
            onChange={handleChange}
            margin="normal"
            variant="outlined"
          />
          <Button
            type="submit"
            variant="contained"
            color="primary"
            fullWidth
            sx={{ marginTop: 2 }}
          >
            Submit
          </Button>
        </form>
      </Paper>
    </Box>
  );
};
 
export default StudentProfile;
 
 