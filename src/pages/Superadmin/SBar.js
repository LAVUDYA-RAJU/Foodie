
import React, { useState, useEffect } from 'react';
import axios from 'axios';
import {
  Box, Drawer, List, ListItem, ListItemIcon, ListItemText, IconButton, AppBar, Toolbar, Typography,
  Avatar, Button, CssBaseline, Grid, useMediaQuery, 
} from '@mui/material';
import { useTheme } from '@mui/material/styles';
import {
  Menu as MenuIcon, Home as HomeIcon, Event as EventIcon, LocalOffer as LocalOfferIcon,
  AccountCircle as AccountCircleIcon, ManageAccounts as ManageAccountsIcon, Description as DescriptionIcon,
  Details as DetailsIcon, School as SchoolIcon,Category as CategoryIcon,
  SupervisedUserCircle as SupervisedUserCircleIcon, CastForEducation as CastForEducationIcon, MenuBook as MenuBookIcon,
  Language as LanguageIcon, SportsEsports as SportsEsportsIcon, Computer as ComputerIcon,Mic as MicIcon ,MusicNote as MusicNoteIcon
,Code  as CodeIcon ,Class as ClassIcon
} from '@mui/icons-material';
import SpaIcon from '@mui/icons-material/Spa';
import EmojiPeopleIcon from '@mui/icons-material/EmojiPeople';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faGuitar } from '@fortawesome/free-solid-svg-icons';
import { useNavigate } from 'react-router-dom';
import SvgIcon from '@mui/material/SvgIcon';
import Class10 from '././Categoties/Class10';
import StudentList from './Details/StudentList';
import Tutors from './Details/Tutors';
import Categories from '././Categoties/Categories';
import OnlineClasses from '././Categoties/OnlineClasses';
import Tuition from '././Categoties/Tuition';
import Dashboard from './Superdetails/Dashboard';
import Languages from '././Categoties/Languages';
import Manager from './Superdetails/Manager';
import ProfileM from './Superdetails/ProfileM';
import Hobby from '././Categoties/Hobby';
import IT from '././Categoties/IT';
import Details from './Details/Details';
import Cookies from "js-cookie";
import { jwtDecode } from "jwt-decode";
import Examcoaching from '././Categoties/examcoaching';
import BCom from '././Categoties/BcomTution';
import BTech from '././Categoties/BTechTution';
import SpokenEng from '././Categoties/SpokenEng';
import Phy from '././Categoties/Phy';
import Adjava from '././Categoties/Adjava';
import Sing from '././Categoties/Sing';
import Cprgm from '././Categoties/Cprgm';
import Ielts from '././Categoties/Ielts';
import './SBar.css';
import TOEFL from './Categoties/TOEFL';
import Spanish from './Categoties/Spanish';
import German from './Categoties/German';
import French from './Categoties/French';
import '@fortawesome/fontawesome-free/css/all.min.css';
import CA from './Categoties/CA';
import EE from './Categoties/EE';
import Dance from './Categoties/Dance';
import Yoga from './Categoties/Yoga';
import Guitar from './Categoties/Guitar';
import Successtories from './Superdetails/Successtories';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import  Paymentss from './Superdetails/Paymentss';
const drawerWidth = 240;
 
const Sbar = () => {
  const [selectedMenuItem, setSelectedMenuItem] = useState('Dashboard');
  const [sidebarVisible, setSidebarVisible] = useState(true);
  const [userProfile, setUserProfile] = useState(null);
  const [latestImage, setLatestImage] = useState(''); 
  const theme = useTheme();
  const isSmallScreen = useMediaQuery(theme.breakpoints.down('md'));
  const navigate = useNavigate();
  const [showDetails, setShowDetails] = useState(false);
  const [showSubcategories, setShowSubcategories] = useState(false);
  const [showSubitems, setShowSubitems] = useState({
    OnlineClasses: false,
    Tuition: false,
    Languages: false,
    Hobby: false,
    IT: false,
    Examcoaching:false,
  });
  const [userProfiles, setUserProfiles] = useState([]); 
 
  const handleMenuItemClick = (menuItem) => {
    setSelectedMenuItem(menuItem);
    switch (menuItem) {
      case 'Details':
        setShowDetails(!showDetails);
        break;
      case 'Categories':
        setShowSubcategories(!showSubcategories);
        setShowSubitems({ OnlineClasses: false, Tuition: false, Languages: false, Hobby: false, IT: false, Examcoaching: false });
        break;
      case 'OnlineClasses':
      case 'Tuition':
      case 'Languages':
      case 'Hobby':
      case 'IT':
      case 'Examcoaching':
        setShowSubitems((prev) => ({ ...prev, [menuItem]: !prev[menuItem] }));
        break;
      default:
        setShowDetails(false);
        setShowSubcategories(false);
        setShowSubitems({ OnlineClasses: false, Tuition: false, Languages: false, Hobby: false, IT: false, Examcoaching: false });
        break;
    }
  };
  const handleLogout = () => {
     Cookies.remove("token");
     localStorage.clear();
     window.location.href = '/';
   };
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
       if (decoded.role !== "manager") {
         navigate("/");
       }
     }
   }, [navigate]);
  
 
  const handleToggleSidebar = () => {
    setSidebarVisible(!sidebarVisible);
  };
  
  const handleClassesClick = () => {
    
    console.log('Classes clicked'); 
  };
  return (
    <div className="siden">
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
            SuperAdmin 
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
        <Toolbar />
        <Box role="presentation" className="role-presentation" style={{ position: 'absolute', top: 0, width: '100%' }}>
          <List>
         
  <IconButton color="inherit" onClick={() => handleMenuItemClick('')}>
    <Avatar  />
  </IconButton>

 
 
 <ListItem button onClick={() => handleMenuItemClick('Dashboard')}>
              <ListItemIcon><HomeIcon /></ListItemIcon>
              <ListItemText primary="Home" />
            </ListItem>
            <ListItem button onClick={() => handleMenuItemClick('Categories')}>
              <ListItemIcon><CategoryIcon /></ListItemIcon>
              <ListItemText primary="Categories" />
            </ListItem>
            {showSubcategories && (
              <>
                {/* <ListItem button onClick={() => handleMenuItemClick('OnlineClasses')}>
                  <ListItemIcon><CastForEducationIcon className='exittoapp-sru' /></ListItemIcon>
                  <ListItemText className='contentsmi' primary="Online Classes" />
                </ListItem> */}
                {showSubitems.OnlineClasses && (
                  <>
                    {/* <ListItem button onClick={() => handleMenuItemClick('Class10')}>
                      <ListItemIcon><MenuBookIcon className='subitemicon-sru' /></ListItemIcon>
                      <ListItemText className='subitemscontnet-sr' primary="V to XII" />
                    </ListItem> */}
                  </>
                )}
                {/* <ListItem button onClick={() => handleMenuItemClick('Tuition')}>
                  <ListItemIcon><MenuBookIcon className='exittoapp-sru' /></ListItemIcon>
                  <ListItemText className='contentsmi' primary="Tuition" />
                </ListItem> */}
                {showSubitems.Tuition && (
                  <>
                    {/* <ListItem button onClick={() => handleMenuItemClick('Tuition1')}>
                      <ListItemIcon><MenuBookIcon className='subitemicon-sru' /></ListItemIcon>
                      <ListItemText className='subitemscontnet-sr' primary="class-12" />
                    </ListItem>
                    
                    <ListItem button onClick={handleClassesClick}>
                      <ListItemIcon><MenuBookIcon className='subitemicon-sru' /></ListItemIcon>
                      <ListItemText className='subitemscontnet-sr' primary="class-I-V" />
                    </ListItem> */}
                    {/* <ListItem button onClick={() => handleMenuItemClick('BCom')}>
                      <ListItemIcon><MenuBookIcon className='subitemicon-sru' /></ListItemIcon>
                      <ListItemText className='subitemscontnet-sr' primary="BCom" />
                    </ListItem>
                    <ListItem button onClick={() => handleMenuItemClick('BTech')}>
                      <ListItemIcon><MenuBookIcon className='subitemicon-sru' /></ListItemIcon>
                      <ListItemText className='subitemscontnet-sr' primary="BTech" />
                    </ListItem> */}
                  </>
                )}
                {/* <ListItem button onClick={() => handleMenuItemClick('Languages')}>
                  <ListItemIcon><LanguageIcon className='exittoapp-sru' /></ListItemIcon>
                  <ListItemText className='contentsmi' primary="Languages" />
                </ListItem>  */}
                {showSubitems.Languages && (
                  <>
                    <ListItem button onClick={() => handleMenuItemClick('SpokenEng')}>
                      <ListItemIcon><svg className='subitemicon-sru' width="100px" height="30px" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
  <path d="M20 2H4C2.89543 2 2 2.89543 2 4V16C2 17.1046 2.89543 18 4 18H6V21.586C6 21.851 6.10536 22.1054 6.29289 22.2929C6.48043 22.4804 6.73478 22.586 7 22.586C7.13397 22.586 7.26746 22.5606 7.39426 22.5108L11.6 20.8H20C21.1046 20.8 22 19.9046 22 18.8V4C22 2.89543 21.1046 2 20 2Z" fill="#000000"/>
</svg>
</ListItemIcon>
                      <ListItemText className='subitemscontnet-sr' primary="SpokenEng" />
                    </ListItem>
                    <ListItem button onClick={() => handleMenuItemClick('Ielts')}>
                      <ListItemIcon><svg className='subitemicon-sru' xmlns="http://www.w3.org/2000/svg" viewBox="0 0 490 150" width="100" height="30">
 
  <circle cx="125" cy="125" r="100" fill="#e31b23" />
  
  <circle cx="375" cy="125" r="100" fill="#29a345" />
  
  <circle cx="125" cy="125" r="100" fill="#0072ce" />
 
  <circle cx="375" cy="125" r="100" fill="#f6d41c" />
 
  <text x="50%" y="50%" dominant-baseline="middle" text-anchor="middle" font-family="Arial, sans-serif" font-size="50" fill="white">IELTS</text>
</svg>
</ListItemIcon>
                      {/* <ListItemText className='subitemscontnet-sr' primary="IELTS" />
                    </ListItem>
                    <ListItem button onClick={() => handleMenuItemClick('Toefl')}>
                      <ListItemIcon><svg className='subitemicon-sru' xmlns="http://www.w3.org/2000/svg" viewBox="0 0 50 50" width="100" height="30">
  <ellipse cx="25" cy="25" rx="20" ry="15" fill="#005A9C" />
  <text x="50%" y="50%" dominant-baseline="middle" text-anchor="middle" font-family="Arial, sans-serif" font-size="10" fill="white">TOEFL</text>
</svg>
</ListItemIcon> */}
                      {/* <ListItemText className='subitemscontnet-sr' primary="TOEFL" /> */}
                    </ListItem>
                    <ListItem button onClick={() => handleMenuItemClick('Spanish')}>
                      <ListItemIcon><svg className='subitemicon-sru' xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="24" height="24">
      <g fill="none" stroke="currentColor" strokeWidth="2">
        <rect x="2" y="2" width="20" height="20" fill="#d52b1e" />
        <rect x="2" y="6" width="20" height="4" fill="#f1c232" />
        <rect x="2" y="10" width="20" height="4" fill="#f1c232" />
        <rect x="2" y="14" width="20" height="4" fill="#f1c232" />
        <circle cx="12" cy="12" r="3" fill="#002f6c" />
      </g>
    </svg></ListItemIcon>
                      <ListItemText className='subitemscontnet-sr' primary="Spanish" />
                    </ListItem>
                    <ListItem button onClick={() => handleMenuItemClick('German')}>
                      <ListItemIcon>
                      <svg className='subitemicon-sru' xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="24" height="24">
      <path d="M0 0h24v24H0z" fill="none"/>
      <path d="M0 0h24v8H0zM0 8h24v8H0zM0 16h24v8H0z" fill="#000"/>
      <path d="M0 0h24v2.67H0z" fill="#ffce00"/>
      <path d="M0 16h24v2.67H0z" fill="#ffce00"/>
    </svg></ListItemIcon>
                      <ListItemText className='subitemscontnet-sr' primary="German" />
                    </ListItem>
                    <ListItem button onClick={() => handleMenuItemClick('French')}>
                      <ListItemIcon><svg className='subitemicon-sru' xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="24" height="24">
      <path d="M0 0h24v24H0z" fill="none"/>
      <path d="M0 0h8v24H0zm16 0h8v24h-8zM8 0h8v24H8z" fill="#000"/>
    </svg></ListItemIcon>
                      <ListItemText className='subitemscontnet-sr' primary="French" />
                    </ListItem>
                  </>
                )}
                {/* <ListItem button onClick={() => handleMenuItemClick('Hobby')}>
                  <ListItemIcon><SportsEsportsIcon className='exittoapp-sru' /></ListItemIcon>
                  <ListItemText className='contentsmi' primary="Hobby Classes" />
                </ListItem> */}
                {showSubitems.Hobby && (
                  <>
                    <ListItem button onClick={() => handleMenuItemClick('Sing')}>
                      <ListItemIcon><MusicNoteIcon className='subitemicon-sru' /></ListItemIcon>
                      <ListItemText className='subitemscontnet-sr' primary="Sing" />
                    </ListItem>
                    <ListItem button onClick={() => handleMenuItemClick('Dance')}>
                      <ListItemIcon><EmojiPeopleIcon className='subitemicon-sru' />  </ListItemIcon>
                      <ListItemText className='subitemscontnet-sr' primary="Dancing" />
                    </ListItem>
                    <ListItem button onClick={() => handleMenuItemClick('Yoga')}>
                      <ListItemIcon><SpaIcon className='subitemicon-sru' />  </ListItemIcon>
                      <ListItemText className='subitemscontnet-sr' primary="Yoga" />
                    </ListItem>
                    <ListItem button onClick={() => handleMenuItemClick('Guitar')}>
                      <ListItemIcon>   <FontAwesomeIcon icon={faGuitar} className='subitemicon-sru' />  </ListItemIcon>
                      <ListItemText className='subitemscontnet-sr' primary="Guitar" />
                    </ListItem>
                  </>
                )}
                {/* <ListItem button onClick={() => handleMenuItemClick('IT')}>
                  <ListItemIcon><ComputerIcon className='exittoapp-sru' /></ListItemIcon>
                  <ListItemText className='contentsmi' primary="IT Courses" />
                </ListItem> */}
                {showSubitems.IT && (
                  <>
                    <ListItem button onClick={() => handleMenuItemClick('Phy')}>
                      <ListItemIcon><svg className='subitemicon-sru'  xmlns="http://www.w3.org/2000/svg" x="0px" y="0px" width="100" height="30" viewBox="0 0 48 48">
<path fill="#0277BD" d="M24.047,5c-1.555,0.005-2.633,0.142-3.936,0.367c-3.848,0.67-4.549,2.077-4.549,4.67V14h9v2H15.22h-4.35c-2.636,0-4.943,1.242-5.674,4.219c-0.826,3.417-0.863,5.557,0,9.125C5.851,32.005,7.294,34,9.931,34h3.632v-5.104c0-2.966,2.686-5.896,5.764-5.896h7.236c2.523,0,5-1.862,5-4.377v-8.586c0-2.439-1.759-4.263-4.218-4.672C27.406,5.359,25.589,4.994,24.047,5z M19.063,9c0.821,0,1.5,0.677,1.5,1.502c0,0.833-0.679,1.498-1.5,1.498c-0.837,0-1.5-0.664-1.5-1.498C17.563,9.68,18.226,9,19.063,9z"></path><path fill="#FFC107" d="M23.078,43c1.555-0.005,2.633-0.142,3.936-0.367c3.848-0.67,4.549-2.077,4.549-4.67V34h-9v-2h9.343h4.35c2.636,0,4.943-1.242,5.674-4.219c0.826-3.417,0.863-5.557,0-9.125C41.274,15.995,39.831,14,37.194,14h-3.632v5.104c0,2.966-2.686,5.896-5.764,5.896h-7.236c-2.523,0-5,1.862-5,4.377v8.586c0,2.439,1.759,4.263,4.218,4.672C19.719,42.641,21.536,43.006,23.078,43z M28.063,39c-0.821,0-1.5-0.677-1.5-1.502c0-0.833,0.679-1.498,1.5-1.498c0.837,0,1.5,0.664,1.5,1.498C29.563,38.32,28.899,39,28.063,39z"></path>
</svg> </ListItemIcon>
                      <ListItemText className='subitemscontnet-sr' primary="Python" />
                    </ListItem>
                    <ListItem button onClick={() => handleMenuItemClick('Adjava')}>
                      <ListItemIcon><svg className='subitemicon-sru' xmlns="http://www.w3.org/2000/svg" x="0px" y="0px" width="100" height="30" viewBox="0 0 48 48">
<path fill="#F44336" d="M23.65,24.898c-0.998-1.609-1.722-2.943-2.725-5.455C19.229,15.2,31.24,11.366,26.37,3.999c2.111,5.089-7.577,8.235-8.477,12.473C17.07,20.37,23.645,24.898,23.65,24.898z"></path><path fill="#F44336" d="M23.878,17.27c-0.192,2.516,2.229,3.857,2.299,5.695c0.056,1.496-1.447,2.743-1.447,2.743s2.728-0.536,3.579-2.818c0.945-2.534-1.834-4.269-1.548-6.298c0.267-1.938,6.031-5.543,6.031-5.543S24.311,11.611,23.878,17.27z"></path><g><path fill="#1565C0" d="M32.084 25.055c1.754-.394 3.233.723 3.233 2.01 0 2.901-4.021 5.643-4.021 5.643s6.225-.742 6.225-5.505C37.521 24.053 34.464 23.266 32.084 25.055zM29.129 27.395c0 0 1.941-1.383 2.458-1.902-4.763 1.011-15.638 1.147-15.638.269 0-.809 3.507-1.638 3.507-1.638s-7.773-.112-7.773 2.181C11.683 28.695 21.858 28.866 29.129 27.395z"></path><path fill="#1565C0" d="M27.935,29.571c-4.509,1.499-12.814,1.02-10.354-0.993c-1.198,0-2.974,0.963-2.974,1.889c0,1.857,8.982,3.291,15.63,0.572L27.935,29.571z"></path><path fill="#1565C0" d="M18.686,32.739c-1.636,0-2.695,1.054-2.695,1.822c0,2.391,9.76,2.632,13.627,0.205l-2.458-1.632C24.271,34.404,17.014,34.579,18.686,32.739z"></path><path fill="#1565C0" d="M36.281,36.632c0-0.936-1.055-1.377-1.433-1.588c2.228,5.373-22.317,4.956-22.317,1.784c0-0.721,1.807-1.427,3.477-1.093l-1.42-0.839C11.26,34.374,9,35.837,9,37.017C9,42.52,36.281,42.255,36.281,36.632z"></path><path fill="#1565C0" d="M39,38.604c-4.146,4.095-14.659,5.587-25.231,3.057C24.341,46.164,38.95,43.628,39,38.604z"></path></g>
</svg></ListItemIcon>
                      <ListItemText className='subitemscontnet-sr' primary="Java" />
                    </ListItem>
                    <ListItem button onClick={() => handleMenuItemClick('Cprgm')}>
                      <ListItemIcon><svg className='subitemicon-sru' xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48" width="100px" height="30px">
    <path fill="#1e88e5" d="M24 0L3.607 12v24L24 48l20.393-12V12z"/>
    <path fill="#1976d2" d="M43.393 12L24 0 4.607 12 24 24z"/>
    <path fill="#0d47a1" d="M24 24l20.393-12L24 0v24z"/>
    <path fill="#42a5f5" d="M24 24L4.607 12v24L24 48z"/>
    <path fill="#90caf9" d="M4.607 12v24L24 24z"/>
    <path fill="#1976d2" d="M43.393 12L24 24v24L43.393 36V12z"/>
    <path fill="#0d47a1" d="M43.393 36L24 24v24z"/>
    <path fill="#e3f2fd" d="M18 30h12v-3H18zM18 35h12v-3H18z"/>
</svg></ListItemIcon>
                      <ListItemText className='subitemscontnet-sr' primary="C" />
                    </ListItem>

                  </>
                )}
                {/* <ListItem button onClick={() => handleMenuItemClick('Examcoaching')}>
                  <ListItemIcon><ClassIcon className='exittoapp-sru' /></ListItemIcon>
                  <ListItemText className='contentsmi' primary="Exam Coaching" />
                </ListItem> */}
                {showSubitems.Examcoaching && (
                  <>
                    <ListItem button onClick={() => handleMenuItemClick('EE')}>
                      <ListItemIcon><svg style={{marginLeft:'70px'}} width="40" height="40" xmlns="http://www.w3.org/2000/svg">
  <circle cx="20" cy="20" r="15" fill="#007bff" />
  <text x="50%" y="50%" font-family="Arial, sans-serif" font-size="12" fill="#ffffff" text-anchor="middle" dominant-baseline="middle">
    EE
  </text>
</svg>
</ListItemIcon>
                      <ListItemText className='subitemscontnet-sr' primary="EE" />
                    </ListItem>
                    <ListItem button onClick={() => handleMenuItemClick('CA')}>
                      <ListItemIcon>   <svg style={{marginLeft:'70px'}} width="40" height="40" xmlns="http://www.w3.org/2000/svg">
  <circle cx="20" cy="20" r="15" fill="Yellow" />
  <text x="50%" y="50%" font-family="Arial, sans-serif" font-size="12" fill="#1F2020" text-anchor="middle" dominant-baseline="middle">
    CA
  </text>
</svg>  </ListItemIcon>
                      <ListItemText className='subitemscontnet-sr' primary="CA" />
                    </ListItem>
                  </>
                )}
              </>
            )}
            <ListItem button onClick={() => handleMenuItemClick('Details')}>
              <ListItemIcon><DescriptionIcon /></ListItemIcon>
              <ListItemText primary="Details" />
            </ListItem>
            {showDetails && (
              <>
                <ListItem button onClick={() => handleMenuItemClick('StudentList')}>
                  <ListItemIcon><AccountCircleIcon className='exittoapp-sru' /></ListItemIcon>
                  <ListItemText className='contentsmi' primary="Users" />
                </ListItem>
                <ListItem button onClick={() => handleMenuItemClick('Tutors')}>
                  <ListItemIcon><SupervisedUserCircleIcon className='exittoapp-sru' /></ListItemIcon>
                  <ListItemText className='contentsmi' primary="Tutors" />
                </ListItem>
              </>
            )}
            <ListItem button onClick={() => handleMenuItemClick('Manager')}>
              <ListItemIcon><ManageAccountsIcon /></ListItemIcon>
              <ListItemText primary="Manage Admin" />
            </ListItem>
            <ListItem button onClick={() => handleMenuItemClick('Paymentss')}>
              <ListItemIcon><LocalOfferIcon /></ListItemIcon>
              <ListItemText primary="Payments" />
            </ListItem>
            <ListItem button onClick={() => handleMenuItemClick('Successtories')}>
              <ListItemIcon><CheckCircleIcon  /></ListItemIcon>
              <ListItemText primary="Successtories" />
            </ListItem>
            {/* <ListItem button onClick={() => handleMenuItemClick('ProfileM')}>
              <ListItemIcon><AccountCircleIcon /></ListItemIcon>
              <ListItemText primary="Profile" />
            </ListItem> */}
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
            {selectedMenuItem === 'Dashboard' && <Dashboard/>}
            {selectedMenuItem === 'Categories' && <Categories/>}
            {selectedMenuItem === 'Tutors' && <Tutors />}
            {selectedMenuItem === 'StudentList' && <StudentList/>}
            {selectedMenuItem === 'Paymentss' && <Paymentss/>}
            {selectedMenuItem === 'Class10' && <Class10/>}
            {selectedMenuItem === 'OnlineClasses' && <OnlineClasses/>}
            {selectedMenuItem === 'Tuition' && <Tuition/>}
            {selectedMenuItem === 'Languages' && <Languages/>}
            {selectedMenuItem === 'Manager' && <Manager/>}
            {selectedMenuItem === 'ProfileM' && <ProfileM/>}
            {selectedMenuItem === 'Hobby' && <Hobby/>}
            {selectedMenuItem === 'IT' && <IT/>}
            {selectedMenuItem === 'Phy' && <Phy/>}
            {selectedMenuItem === 'Sing' && <Sing/>}
            {selectedMenuItem === 'SpokenEng' && <SpokenEng/>}
            {selectedMenuItem === 'Details' && <Details/>}
            {selectedMenuItem === 'Examcoaching' && <Examcoaching/>}
            {selectedMenuItem === 'BCom' && <BCom/>}
            {selectedMenuItem === 'BTech' && <BTech/>}
            {selectedMenuItem === 'Adjava' && <Adjava/>}
            {selectedMenuItem === 'Cprgm' && <Cprgm/>}
            {selectedMenuItem === 'Ielts' && <Ielts/>}
            {selectedMenuItem === 'Toefl' && <TOEFL/>}
            {selectedMenuItem === 'Spanish' && <Spanish/>}
            {selectedMenuItem === 'German' && <German/>}
            {selectedMenuItem === 'French' && <French/>}
            {selectedMenuItem === 'CA' && <CA/>}
            {selectedMenuItem === 'EE' && <EE/>}
            {selectedMenuItem === 'Dance' && <Dance/>}
            {selectedMenuItem === 'Yoga' && <Yoga/>}
            {selectedMenuItem === 'Guitar' && <Guitar/>}
            {selectedMenuItem === 'Successtories' && <Successtories/>}
          </Grid>
        </Grid>
      </Box>
    </div>
  );
};
 
export default Sbar;






























