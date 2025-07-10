import React, { useState, useEffect } from 'react';
import {
  Box, Drawer, List, ListItem,useTheme, useMediaQuery,ListItemIcon, ListItemText, IconButton, AppBar, Toolbar, Typography, Avatar, Button,CssBaseline, Grid, Collapse
} from '@mui/material';
// import { useTheme } from '@mui/material/styles';
import HomeIcon from '@mui/icons-material/Home';
import BookIcon from '@mui/icons-material/Book';
import PeopleIcon from '@mui/icons-material/People';
import AccountCircleIcon from '@mui/icons-material/AccountCircle';
import MenuIcon from '@mui/icons-material/Menu';
import PersonIcon from '@mui/icons-material/Person';
import StarIcon from '@mui/icons-material/Star';
import GroupIcon from '@mui/icons-material/Group';
import ExpandLess from '@mui/icons-material/ExpandLess';
import ExpandMore from '@mui/icons-material/ExpandMore';
import HistoryIcon from '@mui/icons-material/History'; 
import ExitToAppIcon from '@mui/icons-material/ExitToApp'; 
import Home from './UserHome/Home';
import Profile from './UserHome/Profile';
import Reviews from './Community/Reviews';
import Following from './Community/Following';
import Billinghistory from './Account/Billinghistory';
import Learningneeds from './UserHome/Learningneeds';
import { useNavigate } from "react-router-dom";
import Cookies from "js-cookie";
import { jwtDecode } from "jwt-decode";
import axios from 'axios';
// import LogoutComponent from "../Admin/Logout";
const drawerWidth = 240;

export default function Sidebar() {
  const theme = useTheme(); // Initialize theme here
  const isSmallScreen = useMediaQuery(theme.breakpoints.down('md'));
  const [selectedMenuItem, setSelectedMenuItem] = useState('home');
  const [sidebarVisible, setSidebarVisible] = useState(true);
  const [openCommunity, setOpenCommunity] = useState(false);
  const [openAccount, setOpenAccount] = useState(false);
  const [selectedItem, setSelectedItem] = useState(null);
  const [latestImage, setLatestImage] = useState(null);
  

  const handleToggleSidebar = () => {
    setSidebarVisible(!sidebarVisible);
  };

  const handleClickCommunity = () => {
    setOpenCommunity(!openCommunity);
  };

  const handleClickAccount = () => {
    setOpenAccount(!openAccount);
  };

  const handleItemClick = (item) => {
    setSelectedItem(item);
  };

  const handleMenuItemClick = (menuItem) => {
    setSelectedMenuItem(menuItem);
    if (menuItem === 'Logout') {
      handleLogout();
    }
  };
   const handleLogout = () => {
    Cookies.remove("token");
    localStorage.clear();
    window.location.href = '/';
  };
  useEffect(() => {
    axios.get('http://localhost:3002/api/get/Users')
      .then(response => {
        console.log('API Response:', response.data);
        const sortedContacts = response.data.sort((a, b) => b.id - a.id);
        if (sortedContacts.length > 0) {
          const latestContact = sortedContacts[0];
          console.log('Latest Contact:', latestContact);
       
          const imagePath = latestContact.Profile_Image.replace(/\\/g, '/');
          const imageUrl = `http://localhost:3002/${imagePath}`;
          console.log('Constructed Image URL:', imageUrl);
         
          setLatestImage(imageUrl);
        }
      })
      .catch(error => {
        console.error('Error fetching contacts:', error);
      });
  }, []);
  const navigate = useNavigate();
    const [username, setUsername] = useState("");
    const [role, setRole] = useState("");
    useEffect(() => {
      const token = Cookies.get("token");
      if (!token) {
        navigate("/");
      } else {
        const decoded = jwtDecode(token);
        setUsername(decoded.username);
        setRole(decoded.role);
        if (decoded.role !== "user") {
          navigate("/");
        }
      }
    }, [navigate]);
  return (
    <div className="side">
      <CssBaseline />
      <AppBar position="fixed" sx={{ zIndex: (theme) => theme.zIndex.drawer + 1, width: `calc(100% - ${sidebarVisible ? drawerWidth : 0}px)`, ml: `${sidebarVisible ? drawerWidth : 0}px` }}>
        <Toolbar>
          <IconButton edge="start" color="inherit" aria-label="menu" onClick={handleToggleSidebar}>
            <MenuIcon />
          </IconButton>
          <Typography variant="h6" sx={{
            flexGrow: 1,
            textAlign: "left",
            fontSize: isSmallScreen ? "24px" : "30px",
            fontFamily: "sans-serif, Helvetica Neue"
          }}>
            User
          </Typography>
          {/* <Button color="inherit" onClick={handleLogout}>Logout</Button> */}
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
        <Toolbar />
        {latestImage ? (
              <IconButton color="inherit" onClick={() => handleMenuItemClick('profile')}>
                <Avatar src={latestImage} style={{ width: 100, height: 100,marginLeft:'0px' }} />
              </IconButton>
            ) : (
              <Typography variant="body2">No Image Available</Typography>
            )}
        <Box role="presentation">
          <List>
            <ListItem
              button
              selected={selectedItem === 'home'}
              onClick={() => handleMenuItemClick('home')}
              sx={{ 
               backgroundColor: selectedItem === 'home' ? '#A9D1F4' : 'inherit'
              }}
            >
              <ListItemIcon><HomeIcon /></ListItemIcon>
              <ListItemText primary="Home" />
            </ListItem>
            <ListItem
              button
              selected={selectedItem === 'learningNeeds'}
              onClick={() => handleMenuItemClick('learningNeeds')}
              sx={{ 
                backgroundColor: selectedItem === 'learningNeeds' ? theme.palette.action.selected : 'inherit'
              }}
            >
              <ListItemIcon><BookIcon /></ListItemIcon>
              <ListItemText primary="Learning Needs" />
            </ListItem>
            <ListItem
              button
              selected={selectedItem === 'profile'}
              onClick={() => handleMenuItemClick('profile')}
              sx={{ 
                backgroundColor: selectedItem === 'profile' ? theme.palette.action.selected : 'inherit'
              }}
            >
              <ListItemIcon><PersonIcon /></ListItemIcon>
              <ListItemText primary="Profile" />
            </ListItem>
            <ListItem button onClick={handleClickCommunity}>
              <ListItemIcon><PeopleIcon /></ListItemIcon>
              <ListItemText primary="Community" />
              {openCommunity ? <ExpandLess /> : <ExpandMore />}
            </ListItem>
            <Collapse in={openCommunity} timeout="auto" unmountOnExit>
              <List component="div" disablePadding>
                <ListItem
                  button
                  sx={{ pl: 4 }}
                  selected={selectedItem === 'writeReview'}
                  onClick={() =>handleMenuItemClick('writeReview')}
                  sx1={{ 
                    backgroundColor: selectedItem === 'writeReview' ? theme.palette.action.selected : 'inherit'
                  }}
                >
                  <ListItemIcon><StarIcon /></ListItemIcon>
                  <ListItemText primary="Write a Review" />
                </ListItem>
                <ListItem
                  button
                  sx={{ pl: 4 }}
                  selected={selectedItem === 'following'}
                  onClick={() => handleMenuItemClick('following')}
                  sx1={{ 
                    backgroundColor: selectedItem === 'following' ? theme.palette.action.selected : 'inherit'
                  }}
                >
                  <ListItemIcon><GroupIcon /></ListItemIcon>
                  <ListItemText primary="Following" />
                </ListItem>
              </List>
            </Collapse>
            <ListItem button onClick={handleClickAccount}>
              <ListItemIcon><AccountCircleIcon /></ListItemIcon>
              <ListItemText primary="Account" />
              {openAccount ? <ExpandLess /> : <ExpandMore />}
            </ListItem>
            <Collapse in={openAccount} timeout="auto" unmountOnExit>
              <List component="div" disablePadding>
                <ListItem
                  button
                  sx={{ pl: 4 }}
                  selected={selectedItem === 'billingHistory'}
                  onClick={() => handleMenuItemClick('billingHistory')}
                  sx1={{ 
                    backgroundColor: selectedItem === 'billingHistory' ? theme.palette.action.selected : 'inherit'
                  }}
                >
                  <ListItemIcon><HistoryIcon /></ListItemIcon>
                  <ListItemText primary="Billing History" />
                </ListItem>
                <ListItem
              button
              onClick={() => handleMenuItemClick('Logout')}
              sx={{
                '&:hover': {
                  backgroundColor: 'transparent',
                },
              }}
            >
              <ListItemIcon sx={{ color: theme.palette.primary.main }}>
                <ExitToAppIcon />
              </ListItemIcon>
              <ListItemText primary="Logout" sx={{ color: theme.palette.primary.main }} />
            </ListItem>
              </List>
            </Collapse>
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
            {/* Conditional rendering for different content */}
            {selectedMenuItem === 'home' && <Home/>}
            {selectedMenuItem === 'profile' && <Profile/>}
            {selectedMenuItem === 'learningNeeds' && <Learningneeds/>}
            {selectedMenuItem === 'writeReview' && <Reviews/>}
            {selectedMenuItem === 'following' && <Following/>}
            {selectedMenuItem === 'billingHistory' && <Billinghistory/>}
            {/* {selectedMenuItem === 'Logout' && <LogoutComponent />} */}
          </Grid>
        </Grid>
      </Box>
    </div>
  );
}


