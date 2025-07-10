import React, { useState } from 'react';
import axios from 'axios';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import './SignupForm.css';
import TopNav from '../components/Mainpage/TopNav';

import { TextField, Button, Grid, Container, Typography, IconButton, InputAdornment, InputLabel, Select, MenuItem, FormControl } from '@mui/material';
import { Visibility, VisibilityOff } from '@mui/icons-material';

const Signup = () => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [role, setRole] = useState('');
  const [email, setEmail] = useState('');
  const [phonenumber, setPhonenumber] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (password !== confirmPassword) {
      toast.error('Passwords do not match');
      return;
    }

    try {
      const response = await axios.post('http://localhost:3002/register', {
        username,
        password,
        role,
        email,
        phonenumber,
      });

      if (response.data.success) { 
        toast.success('Registration successful!');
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
  };

  const handleClickShowPassword = () => {
    setShowPassword(!showPassword);
  };

  const handleClickShowConfirmPassword = () => {
    setShowConfirmPassword(!showConfirmPassword);
  };

  return (
    <div>
    {/* <TopNav/><br /><br /><br /> */}
    <div className="signup-body">
        <Container maxWidth="xs">
            <div className="signup-container">
                <Typography variant="h4" align="center" gutterBottom>
                            Sign up
                </Typography>
                <form onSubmit={handleSubmit}>
                          <Grid container spacing={2}>
                              <Grid item xs={12}>
                                <TextField
                                  fullWidth
                                  label="Username"
                                  variant="outlined"
                                  value={username}
                                  onChange={(e) => setUsername(e.target.value)}
                                  required
                                />
                          </Grid>
                          <Grid item xs={12}>
                                <TextField
                                  fullWidth
                                  label="Password"
                                  type={showPassword ? 'text' : 'password'}
                                  variant="outlined"
                                  value={password}
                                  onChange={(e) => setPassword(e.target.value)}
                                  required
                                  InputProps={{
                                    endAdornment: (
                              <InputAdornment position="end">
                              <IconButton onClick={handleClickShowPassword} edge="end">
                                {showPassword ? <VisibilityOff /> : <Visibility />}
                              </IconButton>
                              </InputAdornment>
                              ),
                              }}/>
                          </Grid>
                          <Grid item xs={12}>
                                <TextField
                                  fullWidth
                                  label="Confirm Password"
                                  type={showConfirmPassword ? 'text' : 'password'}
                                  variant="outlined"
                                  value={confirmPassword}
                                  onChange={(e) => setConfirmPassword(e.target.value)}
                                  required
                                  InputProps={{
                                    endAdornment: (
                                  <InputAdornment position="end">
                                  <IconButton onClick={handleClickShowConfirmPassword} edge="end">
                                   {showConfirmPassword ? <VisibilityOff /> : <Visibility />}
                                  </IconButton>
                                  </InputAdornment>
                                    ),
                                  }}/>
                            </Grid>
                            <Grid item xs={12}>
                                  <FormControl fullWidth variant="outlined" required>
                                  <InputLabel id="role-label">Role</InputLabel>
                                  <Select
                                    labelId="role-label"
                                    value={role}
                                    onChange={(e) => setRole(e.target.value)}
                                    label="Role"
                                  >
                                <MenuItem value="admin">Admin</MenuItem>
                                <MenuItem value="user">User</MenuItem>
                                <MenuItem value="manager">SuperAdmin</MenuItem>
                                </Select>
                                </FormControl>
                            </Grid>
                            <Grid item xs={12}>
                                <TextField
                                  fullWidth
                                  label="Email"
                                  type="email"
                                  variant="outlined"
                                  value={email}
                                  onChange={(e) => setEmail(e.target.value)}
                                  required
                                />
                            </Grid>
                            <Grid item xs={12}>
                            <TextField
                                  fullWidth
                                  label="Phone Number"
                                  type="tel"
                                  variant="outlined"
                                  value={phonenumber}
                                  onChange={(e) => setPhonenumber(e.target.value)}
                                  required
                                />
                            </Grid>
                            <Grid item xs={12}>
                                <Button
                                  className="buttonsign"
                                  type="submit"
                                  fullWidth
                                  variant="contained"
                                  // color="primary" 
                                  
                                  >
                                  Sign up
                                </Button>
                            </Grid>
                          </Grid>
                  </form>
                  <ToastContainer position="top-right" autoClose={3000} hideProgressBar />
            </div>
        </Container>
  </div>
  </div>
  );
};

export default Signup;
