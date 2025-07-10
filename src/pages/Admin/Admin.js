import React, { useEffect, useState } from 'react';
import axios from 'axios';
import {
  Box, Drawer, List, ListItem, ListItemIcon, ListItemText, IconButton, AppBar, Toolbar, Typography,
  Avatar, Button, CssBaseline, Grid, useMediaQuery, useTheme
} from '@mui/material';
import {
  Menu as MenuIcon, Home as HomeIcon, TableChart as TableChartIcon, LocalOffer as LocalOfferIcon,
  AccountCircle as AccountCircleIcon, ExitToApp as ExitToAppIcon, ManageAccounts as ManageAccountsIcon,
  Category as CategoryIcon, Description as DescriptionIcon, Event as EventIcon, BrowserUpdated as BrowserUpdatedIcon
} from '@mui/icons-material';
import { useNavigate } from 'react-router-dom';
import HomePage from './Adminhome/HomePage';
import Calender from './Calender/Calender';
import Courses from './Courses/Courses';
import UpdatedCourses from './Adminhome/UpdatedCourses';
import Studentform from './Adminhome/Studentform';
import ProfileT from './Adminhome/ProfileT';
import DemoAvailability from './Demo/DemoAvailability';
import CurrencyRupeeIcon from '@mui/icons-material/CurrencyRupee';
import Payment from './Adminhome/Payment';
import Cookies from "js-cookie";
import { jwtDecode } from 'jwt-decode';
 
import './SBar.css';
 
const drawerWidth = 240;
 
const AdminSidebar = () => {
  const [selectedMenuItem, setSelectedMenuItem] = useState('HomePage');
  const [sidebarVisible, setSidebarVisible] = useState(true);
  const [latestImage, setLatestImage] = useState('');
  const theme = useTheme();
  const isSmallScreen = useMediaQuery(theme.breakpoints.down('md'));
  const navigate = useNavigate();
  const [username, setUsername] = useState("");
  const [firstname, setFirstname] = useState("");
  const [lastname, setLastname] = useState("");
 
  
  useEffect(() => {
    const token = Cookies.get("token");
    if (!token) {
      navigate("/");
    } else {
      const decoded = jwtDecode(token);
      setUsername(decoded.username);
      
      // Fetch the profile data once username is set
      if (decoded.username) {
        axios.get(`http://localhost:3002/profile/${decoded.username}`)
          .then(response => {
            if (response.data) {
              // Check if response contains firstname and lastname
              setFirstname(response.data.firstname);
              setLastname(response.data.lastname);
              
              const imageUrl = response.data.profileImage
                ? `http://localhost:3002${response.data.profileImage}`
                : '/default-image.jpg';
              setLatestImage(imageUrl);
            } else {
              // Fallback image if no data returned
              setLatestImage('/default-image.jpg');
            }
          })
          .catch(error => {
            console.error("Error fetching profile image:", error);
            setLatestImage('/default-image.jpg'); // fallback image
          });
      }
    }
  }, [navigate]);
  
 
  const handleMenuItemClick = (menuItem) => {
    setSelectedMenuItem(menuItem);
  };
 
  const handleToggleSidebar = () => {
    setSidebarVisible(!sidebarVisible);
  };
 
  const handleLogout = () => {
    Cookies.remove("token");
    localStorage.clear();
    navigate('/');
  };
 
  return (
    <div className="siden" style={{ overflowX: 'hidden' }}>
      <CssBaseline />
      <AppBar position="fixed" sx={{ zIndex: (theme) => theme.zIndex.drawer + 1, width: `calc(100% - ${sidebarVisible ? drawerWidth : 0}px)`, ml: `${sidebarVisible ? drawerWidth : 0}px` }}>
        <Toolbar>
          <IconButton edge="start" color="inherit" aria-label="menu" onClick={handleToggleSidebar}>
            <MenuIcon />
          </IconButton>
          <Typography variant="h6" sx={{ flexGrow: 1, textAlign: "left", fontSize: isSmallScreen ? "24px" : "30px", fontFamily: "sans-serif, Helvetica Neue" }}>
            Admin Dashboard
          </Typography>
          <Button color="inherit" onClick={handleLogout}>Logout</Button>
        </Toolbar>
      </AppBar>
      <Drawer
        variant="persistent"
        anchor="left"
        open={sidebarVisible}
        sx={{
          width: drawerWidth,
          flexShrink: 0,
          '& .MuiDrawer-paper': {
            width: drawerWidth,
            boxSizing: 'border-box',
          },
        }}
      >
        <Toolbar /><br />
        <Box role="presentation" style={{ position: 'absolute', top: 0, width: '100%' }}>
          <List>
            <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
            {latestImage ? (
              <>
                <Avatar src={latestImage} style={{ width: 70, height: 70, marginRight: '10px' }} />
                <Typography variant="h6">{firstname} {lastname}</Typography>
              </>
            ) : (
              <>
                <Avatar style={{ width: 70, height: 70, marginRight: '10px' }}>
                  <AccountCircleIcon />
                </Avatar>
                <Typography variant="h6">{username}</Typography>
              </>
            )}
          </Box>
            <Button
              variant="outlined"
              color="primary"
              onClick={() => handleMenuItemClick('ProfileT')}
              sx={{ marginBottom: 2, marginRight: 2, marginLeft: '4%' }}
            >
              Edit Profile
            </Button>
            <ListItem button onClick={() => handleMenuItemClick('HomePage')}>
              <ListItemIcon><HomeIcon /></ListItemIcon>
              <ListItemText primary="Home" />
            </ListItem>
            <ListItem button onClick={() => handleMenuItemClick('Calendar')}>
              <ListItemIcon><EventIcon /></ListItemIcon>
              <ListItemText primary="Calendar" />
            </ListItem>
            <ListItem button onClick={() => handleMenuItemClick('DemoAvailability')}>
              <ListItemIcon><DescriptionIcon /></ListItemIcon>
              <ListItemText primary="Demo Availability" />
            </ListItem>
            <ListItem button onClick={() => handleMenuItemClick('ProfileT')}>
              <ListItemIcon><ManageAccountsIcon /></ListItemIcon>
              <ListItemText primary="Profile" />
            </ListItem>
            <ListItem button onClick={() => handleMenuItemClick('Courses')}>
              <ListItemIcon><LocalOfferIcon /></ListItemIcon>
              <ListItemText primary="Create Courses" />
            </ListItem>
            <ListItem button onClick={() => handleMenuItemClick('UpdatedCourses')}>
              <ListItemIcon><BrowserUpdatedIcon /></ListItemIcon>
              <ListItemText primary="Updated Courses" />
            </ListItem>
            <ListItem button onClick={() => handleMenuItemClick('Payment')}>
              <ListItemIcon><CurrencyRupeeIcon /></ListItemIcon>
              <ListItemText primary="Payments" />
            </ListItem>
            <ListItem button onClick={() => handleMenuItemClick('Studentform')}>
              <ListItemIcon><AccountCircleIcon /></ListItemIcon>
              <ListItemText primary="Student Data" />
            </ListItem>
          </List>
        </Box>
      </Drawer>
      <Box
        component="main"
        sx={{
          flexGrow: 1,
          bgcolor: 'background.default',
          p: 3,
          marginLeft: sidebarVisible ? `${drawerWidth}px` : '0',
          transition: 'margin-left 0.3s',
        }}
      >
        <Toolbar />
        <Grid container spacing={2}>
          <Grid item xs={12}>
            {selectedMenuItem === 'HomePage' && <HomePage />}
            {selectedMenuItem === 'Calendar' && <Calender />}
            {selectedMenuItem === 'Courses' && <Courses />}
            {selectedMenuItem === 'DemoAvailability' && <DemoAvailability />}
            {selectedMenuItem === 'Payment' && <Payment />}
            {selectedMenuItem === 'ProfileT' && <ProfileT />}
            {selectedMenuItem === 'UpdatedCourses' && <UpdatedCourses />}
            {selectedMenuItem === 'Studentform' && <Studentform />}
          </Grid>
        </Grid>
      </Box>
    </div>
  );
};
 
export default AdminSidebar;
 