import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Container, TextField, Button, Radio, RadioGroup, FormControl,
  FormControlLabel, FormLabel, MenuItem, Select, InputLabel, Checkbox,
  ListItemText, Typography, Box,  InputAdornment, IconButton
} from '@mui/material';
import axios from 'axios';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import './SignupPage.css';
import ipl5 from '../../Assets/ipl5.jpg';
import profile4 from '../../Assets/profile4.jpg';
import profile3 from '../../Assets/profile3.jpg';
import TopNav from '../Mainpage/TopNav';
import Footer1 from '../Menu/footer1';
import Visibility from '@mui/icons-material/Visibility';
import VisibilityOff from '@mui/icons-material/VisibilityOff';

 
const SignupPage = () => {
  const [formData, setFormData] = useState({
    User_name: '',
    individualOrInstitute: 'individual',
    FullName: '',
    Email: '',
    MobileNumber: '',
    Gender: '',
    teachingCategory: [],
    Password: ''
  });
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState({});
  const navigate = useNavigate();
 
  const validate = () => {
    let tempErrors = {};
    tempErrors.User_name = formData.User_name ? "" : "This field is required.";
    tempErrors.FullName = formData.FullName ? "" : "This field is required.";
    tempErrors.Email = (/^[^@\s]+@[^@\s]+\.[^@\s]+$/).test(formData.Email) ? "" : "Email is not valid.";
    tempErrors.MobileNumber = formData.MobileNumber.length === 10 ? "" : "Mobile number must be 10 digits.";
    tempErrors.Gender = formData.Gender ? "" : "This field is required.";
    tempErrors.teachingCategory = formData.teachingCategory.length > 0 ? "" : "This field is required.";
    tempErrors.Password = formData.Password ? "" : "This field is required.";
 
    setErrors(tempErrors);
    return Object.values(tempErrors).every(x => x === "");
  };
 
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value
    });
  };
 
  const handleCategoryChange = (event) => {
    const { value } = event.target;
    setFormData({
      ...formData,
      teachingCategory: typeof value === 'string' ? value.split(',') : value,
    });
  };
 
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (validate()) {
      try {
        const response = await axios.post('http://localhost:3002/api/TutorPage', {
          User_name: formData.User_name,
          UserCategory: formData.individualOrInstitute,
          FullName: formData.FullName,
          Email: formData.Email,
          MobileNumber: formData.MobileNumber,
          Gender: formData.Gender,
          Category: formData.teachingCategory.join(', '),
          Password: formData.Password
        });
 
        if (response.data.success) {
          toast.success('Registration successful!');
          setTimeout(() => {
            navigate('/login'); // Redirect to /login page
          }, 3000);
        } else {
          if (response.data.message === 'Email is already registered') {
            toast.error('Email is already registered. Try another email to register.');
          } else if (response.data.message === 'Username is already taken') {
            toast.error('Username is already taken. Please choose another username.');
          } else {
            toast.error(response.data.message);
          }
        }
      } catch (error) {
        if (error.response && error.response.data.message === 'Email is already registered') {
          toast.error('Email is already registered. Try another email to register.');
        } else if (error.response && error.response.data.message === 'Username is already taken') {
          toast.error('Username is already taken. Please choose another username.');
        } else {
          toast.error('An error occurred. Please try again.');
        }
      }
    } else {
      console.log('Validation failed:', errors);
    }
  };
 
  const categories = ['Class 12 Tution', 'Class 11 Tution', 'Class 10 Tution','Class 9 Tution','Class 8 Tution','Class 7 Tution','Class 6 Tution','Class I-V Tution','Bcom Tution','Btech Tution','Spoken English','French Language','Spanish Language','German Language','TOEFL','IELTS','Singing','Yoga','Dance','Guitar','Java','Python','C','javaFull stack','CA','EE'];
 
 
  return (
    <div>
      <TopNav />
      <div className="signup-page">
        <img src={ipl5} alt="Background" className="bg-image" />
        <Container className='form-container' maxWidth="lg">
          <Box className='form-box'>
            <Typography variant="h5" className='form-title' align="center" gutterBottom style={{color:'black'}}>
              Signup as a Tutor
            </Typography>
            <form onSubmit={handleSubmit}>
              <FormControl component="fieldset" fullWidth margin="normal" className="form-control" error={!!errors.individualOrInstitute}>
                <FormLabel component="legend">Are you an Individual or Institute?</FormLabel>
              </FormControl>
              <TextField
                name="User_name"
                label="Enter your Username"
                fullWidth
                margin="normal"
                value={formData.User_name}
                onChange={handleChange}
                className="text-field"
                error={!!errors.User_name}
                helperText={errors.User_name}
              />
              <RadioGroup row name="individualOrInstitute" value={formData.individualOrInstitute} onChange={handleChange} style={{color:'black'}}>
                  <FormControlLabel value="individual" control={<Radio />} label="I am an Individual" />
                  <FormControlLabel value="institute" control={<Radio />} label="I run an Institute" />
              </RadioGroup>
              <TextField
                name="FullName"
                label="Enter your Full name (e.g., Amit Singh)"
                fullWidth
                margin="normal"
                value={formData.FullName}
                onChange={handleChange}
                className="text-field"
                error={!!errors.FullName}
                helperText={errors.FullName}
              />
              <TextField
                name="Email"
                label="Enter your Email (e.g., amit@gmail.com)"
                type="email"
                fullWidth
                margin="normal"
                value={formData.Email}
                onChange={handleChange}
                className="text-field"
                error={!!errors.Email}
                helperText={errors.Email}
              />
              <TextField
                name="MobileNumber"
                label="Enter your Mobile Number"
                type="tel"
                fullWidth
                margin="normal"
                value={formData.MobileNumber}
                onChange={handleChange}
                className="text-field"
                error={!!errors.MobileNumber}
                helperText={errors.MobileNumber}
                inputProps={{ maxLength: 10 }}
              />
              <FormControl fullWidth margin="normal" className="form-control" error={!!errors.Gender}>
  <InputLabel id="gender-label">Select Gender</InputLabel>
  <Select
    label="gender-label"
    type="Gen"
    name="Gender"
    value={formData.Gender}
    onChange={handleChange}
    className='text-field'
    renderValue={(selected) => selected} // This is to display the selected value
    MenuProps={{
      disableCloseOnSelect: true, // To keep the menu open when selecting
    }}
  >
    <MenuItem value="male">
      <Checkbox checked={formData.Gender === 'male'} />
      Male
    </MenuItem>
    <MenuItem value="female">
      <Checkbox checked={formData.Gender === 'female'} />
      Female
    </MenuItem>
    <MenuItem value="other">
      <Checkbox checked={formData.Gender === 'other'} />
      Other
    </MenuItem>
  </Select>
</FormControl>
 
 
 <FormControl fullWidth margin="normal" className="form-control" error={!!errors.teachingCategory}>
                <InputLabel id="teaching-category-label">Select Teaching subject </InputLabel>
                <Select
                  label="teaching-category-label"
                  name="teachingCategory"
                  value={formData.teachingCategory}
                  onChange={handleCategoryChange}
                  renderValue={(selected) => selected.join(', ')}
                  MenuProps={{
                    PaperProps: {
                      style: { maxHeight: 130 }, // Optional: To control the dropdown's height
                    },
                    disableCloseOnSelect: true,
 
                  }}
                >
                  {categories.map((category) => (
                    <MenuItem key={category} value={category}>
                      <Checkbox checked={formData.teachingCategory.indexOf(category) > -1} />
                      <ListItemText primary={category} />
                    </MenuItem>
                  ))}
                </Select>
              </FormControl>
  <TextField
        name="Password"
        label="Password"
        type={showPassword ? 'text' : 'password'}
        fullWidth
        margin="normal"
        value={formData.Password}
        onChange={handleChange}
        className="text-field"
        error={!!errors.Password}
        helperText={errors.Password}
        InputProps={{
          endAdornment: (
            <InputAdornment position="end">
              <IconButton
                onClick={() => setShowPassword(!showPassword)}
                edge="end"
              >
                {showPassword ? <VisibilityOff /> : <Visibility />}
              </IconButton>
            </InputAdornment>
          ),
        }}
      />
              <Button type="submit" variant="contained" color="primary" fullWidth className="submit-button">
                Create Profile
              </Button>
            </form>
          </Box>
        </Container>
      </div>
      <div className="stats-section">
        <div className="how-it-works">
          <h3>How UrbanPro Works</h3>
        </div>
        <div className="work-step">
          <img src="https://cdn-icons-png.flaticon.com/512/1236/1236851.png" alt="step 1" />
          <p className="step-number">1</p>
          <p>Post your Learning Need</p>
        </div>
        <div className="work-step">
          <img src={profile4} alt="step 2" />
          <p className="step-number">2</p>
          <p>Get customized responses</p>
        </div>
        <div className="work-step">
          <img src={profile3} alt="step 3" />
          <p className="step-number">3</p>
          <p>Choose from the best Tutors</p>
        </div>
      </div>
      {/* <Signup/> */}
      <Footer1 />
      <ToastContainer />
    </div>
  );
};
 
export default SignupPage;
 
 