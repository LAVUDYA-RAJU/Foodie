
// import React, { useState, useEffect } from 'react';
// import { MenuItem, Select, Checkbox, ListItemText } from '@mui/material';
// import axios from 'axios';
// import './LoginPage.css';
// import fig from '../../Assets/fig.jpg';
// import SignupForm from './SignupForm';
// import Headernav from '../Mainpage/Headernav';
// import Footer1 from '../Menu/footer1';
// import { toast } from 'react-toastify';
// import { TextField,  InputAdornment, IconButton, Button } from '@mui/material';
// import AlertMessage from '../../Login/AlertMessage';
// import { useNavigate } from 'react-router-dom';
// import Visibility from '@mui/icons-material/Visibility';
// import VisibilityOff from '@mui/icons-material/VisibilityOff';


// const LoginPage = () => {
//   const [currentForm, setCurrentForm] = useState('login');
//   const [error, setError] = useState(null);
//   const [formData, setFormData] = useState({
//     firstName: '',
//     lastName: '',
//     email: '',
//     phone: '',
//     Grade: '',
//     password: '',
    
//   });
//   const [LoginList, setLoginList] = useState([]);
//   const [mobileError, setMobileError] = useState('');
//   const [showPassword, setShowPassword] = useState(false);
//   const [errors, setErrors] = useState({});
//   const [alertOpen, setAlertOpen] = useState(false);
//   const [alertMessage, setAlertMessage] = useState('');
//   const [alertSeverity, setAlertSeverity] = useState('error');


//   const navigate = useNavigate();

//   const handleCloseAlert = () => {
//     setAlertOpen(false);
//   };
//   useEffect(() => {
//     fetchLoginData();
//   }, []);

//   const fetchLoginData = async () => {
//     try {
//       const response = await axios.get("http://localhost:3002/api/get/Login");
//       setLoginList(response.data);
//     } catch (error) {
//       console.error("Error fetching Login data:", error);
//       setError("Failed to fetch Login data");
//     }
//   };

//   const handleSignupClick = (e) => {
//     e.preventDefault();
//     setCurrentForm('signup');
//   };

//   const isEmptyOrSpaces = (str) => {
//     return !str || str.trim() === '';
//   };

//   const validate = () => {
//     let tempErrors = {};
//     tempErrors.user_name = formData.user_name ? "" : "This field is required."; // Added validation for username
//     tempErrors.firstName = formData.firstName ? "" : "This field is required.";
//     tempErrors.lastName = formData.lastName ? "" : "This field is required.";
//     tempErrors.email = (/^[^@\s]+@[^@\s]+\.[^@\s]+$/).test(formData.email) ? "" : "Email is not valid.";
//     tempErrors.phone = formData.phone.length === 10 ? "" : "Mobile number must be 10 digits.";
//     tempErrors.Grade = formData.Grade ? "" : "This field is required.";
//     tempErrors.password = formData.password ? "" : "This field is required.";

//     setErrors(tempErrors);
//     return Object.values(tempErrors).every(x => x === "");
//   };
//   const handleLoginFormSubmit = async (e) => {
//     e.preventDefault();

//     if (!validate()) {
//       return;
//     }

//     try {
//       const response = await axios.post("http://localhost:3002/api/Login", formData);
      
//         if (response.status === 200 || response.status === 201) {
//           setAlertMessage("Login successful!"); // Success message
//           setAlertSeverity('success'); // Set severity to success
//           setAlertOpen(true);
//           setTimeout(() => {
//             navigate('/login'); // Redirect to /login page
//           }, 2000);
//         setFormData({
//           user_name: '',
//           firstName: '',
//           lastName: '',
//           email: '',
//           phone: '',
//           Grade: '',
//           password: '',
         
//         });
//       }
//     } catch (error) {
//       console.error('There was an error!', error);

//       if (error.response && error.response.data && error.response.data.error) {
//         const errorMessage = error.response.data.error;
//         setAlertMessage(errorMessage);
//         setAlertSeverity('error');
//         setAlertOpen(true);
//       } else {
//         setAlertMessage("An error occurred during registration");
//         setAlertSeverity('error');
//         setAlertOpen(true);
//       }
//     }
//   };
 


//   const handleChange = (e) => {
//     const { name, value } = e.target;
//     if (name === 'mobileNo' && value.length > 10) {
//       setMobileError('Mobile number cannot exceed 10 digits');
//       return;
//     } else {
//       setMobileError('');
//     }
//     setFormData({
//       ...formData,
//       [name]: value,
//     });
//   };

//   return (
//     <div>
//       <Headernav /> 
//       <div className="login-page">
//         <div className="background">
//           <div className="background-img" style={{ backgroundImage: `url(${fig})` }} />
//           <div className="form-overlay">
//             {currentForm === 'login' && (
//               <form className="login-form" onSubmit={handleLoginFormSubmit}>
//                 <p className="form-title">LOG IN TO YOUR ACCOUNT</p>
//                 <div className="input-container">
//                   <TextField
//                     name="user_name"
//                     label="Username" // Added Username field
//                     fullWidth
//                     margin="normal"
//                     value={formData.user_name}
//                     onChange={handleChange}
//                     className="text-field"
//                     error={!!errors.user_name}
//                     helperText={errors.user_name}
//                   />
//                   <TextField
//                     name="firstName"
//                     label="First Name"
//                     fullWidth
//                     margin="normal"
//                     value={formData.firstName}
//                     onChange={handleChange}
//                     className="text-field"
//                     error={!!errors.firstName}
//                     helperText={errors.firstName}
//                   />
//                   <TextField
//                     name="lastName"
//                     label="Last Name"
//                     fullWidth
//                     margin="normal"
//                     value={formData.lastName}
//                     onChange={handleChange}
//                     className="text-field"
//                     error={!!errors.lastName}
//                     helperText={errors.lastName}
//                   />
//                   <TextField
//                     name="email"
//                     label="Email"
//                     fullWidth
//                     margin="normal"
//                     value={formData.email}
//                     onChange={handleChange}
//                     className="text-field"
//                     error={!!errors.email}
//                     helperText={errors.email}
//                   />
//                   <TextField
//                     name="phone"
//                     label="phone"
//                     fullWidth
//                     margin="normal"
//                     value={formData.phone}
//                     onChange={handleChange}
//                     className="text-field"
//                     error={!!errors.phone}
//                     helperText={errors.phone}
//                   />
//                   <TextField
//                     name="Grade"
//                     label="Class"
//                     fullWidth
//                     margin="normal"
//                     value={formData.Grade}
//                     onChange={handleChange}
//                     className="text-field"
//                     error={!!errors.Grade}
//                     helperText={errors.Grade}
//                   />
//                   <TextField
//         name="password"
//         label="Password"
//         type={showPassword ? 'text' : 'password'}
//         fullWidth
//         margin="normal"
//         value={formData.password}
//         onChange={handleChange}
//         className="text-field"
//         error={!!errors.password}
//         helperText={errors.password}
//         InputProps={{
//           endAdornment: (
//             <InputAdornment position="end">
//               <IconButton
//                 onClick={() => setShowPassword(!showPassword)}
//                 edge="end"
//               >
//                 {showPassword ? <VisibilityOff /> : <Visibility />}
//               </IconButton>
//             </InputAdornment>
//           ),
//         }}
//       />
//                   <Button type="submit" fullWidth variant="contained" color="primary" className="submit-btn">
//                     LOGIN
//                   </Button>
//                 </div>
//                 <p className="signup-link">
//                   Don't have an account? <a href="#" onClick={handleSignupClick}>Sign up</a>
//                 </p>
//               </form>
//             )}
//             {currentForm === 'signup' && <SignupForm />}
//           </div>
//         </div>
//       </div>
//       <Footer1 />
//       <AlertMessage 
//         open={alertOpen} 
//         severity={alertSeverity} 
//         message={alertMessage} 
//         handleClose={handleCloseAlert} 
//       />
//     </div>
//   );
// };

// export default LoginPage;

import React, { useState, useEffect } from 'react';
import { MenuItem, Select, Checkbox, ListItemText, FormControl, InputLabel, TextField, InputAdornment, IconButton, Button } from '@mui/material';
import axios from 'axios';
import './LoginPage.css';
import fig from '../../Assets/fig.jpg';
import SignupForm from './SignupForm';
import Headernav from '../Mainpage/Headernav';
import Footer1 from '../Menu/footer1';
import { toast } from 'react-toastify';
import { useNavigate } from 'react-router-dom';
import Visibility from '@mui/icons-material/Visibility';
import VisibilityOff from '@mui/icons-material/VisibilityOff';
import AlertMessage from '../../Login/AlertMessage';
 
const LoginPage = () => {
  const [currentForm, setCurrentForm] = useState('login');
  const [error, setError] = useState(null);
  const [formData, setFormData] = useState({
    user_name: '',
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    Grade: '',
    password: '',
    teachingCategory: []
  });
  const [LoginList, setLoginList] = useState([]);
  const [mobileError, setMobileError] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState({});
  const [alertOpen, setAlertOpen] = useState(false);
  const [alertMessage, setAlertMessage] = useState('');
  const [alertSeverity, setAlertSeverity] = useState('error');
  const navigate = useNavigate();
 
  const handleCloseAlert = () => {
    setAlertOpen(false);
  };
 
  useEffect(() => {
    fetchLoginData();
  }, []);
 
  const fetchLoginData = async () => {
    try {
      const response = await axios.get("http://localhost:3002/api/get/Login");
      setLoginList(response.data);
    } catch (error) {
      console.error("Error fetching Login data:", error);
      setError("Failed to fetch Login data");
    }
  };
 
  const handleSignupClick = (e) => {
    e.preventDefault();
    setCurrentForm('signup');
  };
 
  const isEmptyOrSpaces = (str) => {
    return !str || str.trim() === '';
  };
 
  const validate = () => {
    let tempErrors = {};
    tempErrors.user_name = formData.user_name ? "" : "This field is required.";
    tempErrors.firstName = formData.firstName ? "" : "This field is required.";
    tempErrors.lastName = formData.lastName ? "" : "This field is required.";
    tempErrors.email = (/^[^@\s]+@[^@\s]+\.[^@\s]+$/).test(formData.email) ? "" : "Email is not valid.";
    tempErrors.phone = formData.phone.length === 10 ? "" : "Mobile number must be 10 digits.";
    tempErrors.Grade = formData.Grade ? "" : "This field is required.";
    tempErrors.password = formData.password ? "" : "This field is required.";
 
    setErrors(tempErrors);
    return Object.values(tempErrors).every(x => x === "");
  };
 
  const handleLoginFormSubmit = async (e) => {
    e.preventDefault();
 
    if (!validate()) {
      return;
    }
 
    try {
      const response = await axios.post("http://localhost:3002/api/Login", formData);
      if (response.status === 200 || response.status === 201) {
        setAlertMessage("Login successful!");
        setAlertSeverity('success');
        setAlertOpen(true);
        setTimeout(() => {
          navigate('/login');
        }, 2000);
        setFormData({
          user_name: '',
          firstName: '',
          lastName: '',
          email: '',
          phone: '',
          Grade: '',
          password: '',
          teachingCategory: []
        });
      }
    } catch (error) {
      console.error('There was an error!', error);
      if (error.response && error.response.data && error.response.data.error) {
        setAlertMessage(error.response.data.error);
        setAlertSeverity('error');
        setAlertOpen(true);
      } else {
        setAlertMessage("An error occurred during login");
        setAlertSeverity('error');
        setAlertOpen(true);
      }
    }
  };
 
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value,
    });
  };
 
  const handleCategoryChange = (e) => {
    const value = e.target.value;
    setFormData({
      ...formData,
      teachingCategory: typeof value === 'string' ? value.split(',') : value,
    });
  };
 
  const categories = ['Class 12 Tution', 'Class 11 Tution', 'Class 10 Tution','Class 9 Tution','Class 8 Tution','Class 7 Tution','Class 6 Tution','Class I-V Tution','Bcom Tution','Btech Tution','Spoken English','French Language','Spanish Language','German Language','TOEFL','IELTS','Singing','Yoga','Dance','Guitar','Java','Python','C','javaFull stack','CA','EE']; // Example categories
 
  return (
    <div>
      <Headernav />
      <div className="login-page">
        <div className="background">
          <div className="background-img" style={{ backgroundImage: `url(${fig})` }} />
          <div className="form-overlay">
            {currentForm === 'login' && (
              <form className="login-form" onSubmit={handleLoginFormSubmit}>
                <p className="form-title">LOG IN TO YOUR ACCOUNT</p>
                <div className="input-container">
                  <TextField
                    name="user_name"
                    label="Username"
                    fullWidth
                    margin="normal"
                    value={formData.user_name}
                    onChange={handleChange}
                    className="text-field"
                    error={!!errors.user_name}
                    helperText={errors.user_name}
                  />
                  <TextField
                    name="firstName"
                    label="First Name"
                    fullWidth
                    margin="normal"
                    value={formData.firstName}
                    onChange={handleChange}
                    className="text-field"
                    error={!!errors.firstName}
                    helperText={errors.firstName}
                  />
                  <TextField
                    name="lastName"
                    label="Last Name"
                    fullWidth
                    margin="normal"
                    value={formData.lastName}
                    onChange={handleChange}
                    className="text-field"
                    error={!!errors.lastName}
                    helperText={errors.lastName}
                  />
                  <TextField
                    name="email"
                    label="Email"
                    fullWidth
                    margin="normal"
                    value={formData.email}
                    onChange={handleChange}
                    className="text-field"
                    error={!!errors.email}
                    helperText={errors.email}
                  />
                  <TextField
                    name="phone"
                    label="Phone"
                    fullWidth
                    margin="normal"
                    value={formData.phone}
                    onChange={handleChange}
                    className="text-field"
                    error={!!errors.phone}
                    helperText={errors.phone}
                  />
                  <TextField
                    name="Grade"
                    label="Degree/Class"
                    fullWidth
                    margin="normal"
                    value={formData.Grade}
                    onChange={handleChange}
                    className="text-field"
                    error={!!errors.Grade}
                    helperText={errors.Grade}
                  />
                  <FormControl fullWidth margin="normal" className="form-control" error={!!errors.teachingCategory}>
                    <InputLabel id="teaching-category-label">Select Teaching Subject</InputLabel>
                    <Select
                      labelId="teaching-category-label"
                      name="teachingCategory"
                      value={formData.teachingCategory}
                      onChange={handleCategoryChange}
                      renderValue={(selected) => selected.join(', ')}
                      MenuProps={{
                        PaperProps: {
                          style: { maxHeight: 130 },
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
                    name="password"
                    label="Password"
                    type={showPassword ? 'text' : 'password'}
                    fullWidth
                    margin="normal"
                    value={formData.password}
                    onChange={handleChange}
                    className="text-field"
                    error={!!errors.password}
                    helperText={errors.password}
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
                  <Button type="submit" fullWidth variant="contained" color="primary" className="submit-btn">
                    LOGIN
                  </Button>
                </div>
                <p className="signup-link">
                  Don't have an account? <a href="#" onClick={handleSignupClick}>Sign up</a>
                </p>
              </form>
            )}
            {currentForm === 'signup' && <SignupForm />}
          </div>
        </div>
      </div>
      <Footer1 />
      <AlertMessage
        open={alertOpen}
        severity={alertSeverity}
        message={alertMessage}
        handleClose={handleCloseAlert}
      />
    </div>
  );
};
 
export default LoginPage;
 
 