import React, { useState, useEffect } from 'react';
import Container from 'react-bootstrap/Container';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar'; 
import 'bootstrap/dist/css/bootstrap.min.css';
import Button from 'react-bootstrap/Button';
import './navbar.css';
import A1 from '../../Assets/A1.jpeg';
import { Link } from 'react-router-dom';
import { MarginTwoTone } from '@mui/icons-material';

function TopNav() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const toggleSidebar = () => {
    setIsSidebarOpen(!isSidebarOpen);
  };

  const [isTop, setIsTop] = useState(true);
  const buttonStyle = {
    height: '40px',
    border: 'none',
    backgroundColor: isTop ? '#f8f9fa' : '#32A9FE',
    color: isTop ? 'black' : 'black',
    marginRight: '10px',
    marginTop:'6px',
  };

  useEffect(() => {
    const handleScroll = () => {
      const scrolled = window.scrollY < 50;
      if (scrolled !== isTop) {
        setIsTop(scrolled);
      }
    };

    document.addEventListener('scroll', handleScroll);

    return () => {
      document.removeEventListener('scroll', handleScroll);
    };
  }, [isTop]);

  return (
    <div>
      <Navbar collapseOnSelect expand="lg" className={isTop ? 'navbar-dark fixed-top' : 'navbar-light fixed-top'} style={{ backgroundColor: isTop ? '#CCEAF4' : 'white' }}>
        <Container>
          <Navbar.Brand href="#home" style={{ color: isTop ? 'white' : 'black', fontSize: '35px', fontFamily: '-moz-initial'}}>
            <img src={A1} style={{ width: '170px', borderRadius: '5px' }} alt="Urban Logo"/>
          </Navbar.Brand>
          <Navbar.Toggle aria-controls="responsive-navbar-nav" />
          <Navbar.Collapse id="responsive-navbar-nav" className="justify-content-end">
            <Nav>
              <Button style={buttonStyle}>
                <Link to='/signuppage' style={{textDecoration:'none',color:'black'}}><b>Signup as a Tutor</b></Link>
              </Button>
              <Button style={buttonStyle}>
              <Link to='/loginpage' style={{textDecoration:'none',color:'black'}}><b>Signup as a user</b></Link> 
              </Button>
              <Nav.Link href="#deets" style={{ color: isTop ? 'white' : 'black', marginRight: '20px', fontSize: '20px' }}>
              {/* <Button style={buttonStyle}>
              <Link to='/loginpage' style={{textDecoration:'none',color:'black'}}>Signup as a user</Link> 
              </Button> */}
              </Nav.Link>
              <button className="menu-icon" onClick={toggleSidebar}>
                &#9776;
              </button>
              {isSidebarOpen && (
                <div className="sidebar">
                  <Link to = "/login" style={{textDecoration:'none'}}><p>Login</p></Link><hr />
                  <Link to='/askanswer' style={{textDecoration:'none'}}><p>Ask & Answer</p></Link><hr />
                  <Link to='/successstories' style={{textDecoration:'none'}}><p>Success Stories</p></Link><hr />
                  <Link to='/paidcourses' style={{textDecoration:'none'}}><p>Paid Courses</p></Link><hr />
                  <Link to='/tutionclasses' style={{textDecoration:'none'}}><p>Tuition & Classes Fees</p></Link><hr />
                  <Link to='/review' style={{textDecoration:'none'}}><p>Write a Review</p></Link><hr />
                  <div className="button-container">
                    <button>POST YOUR LEARNING NEED</button>          
                  </div>          
                  <Link to='/signuppage' style={{textDecoration:'none'}}><h6 className="signup-tutor">SIGNUP AS A TUTOR</h6></Link>
                </div>
              )}
            </Nav>
          </Navbar.Collapse>
        </Container>
      </Navbar>
    </div>
  );
}

export default TopNav;
