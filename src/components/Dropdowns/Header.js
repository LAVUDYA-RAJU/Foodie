import React from 'react'
import Button from 'react-bootstrap/Button';
import Container from 'react-bootstrap/Container';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import Offcanvas from 'react-bootstrap/Offcanvas';
import './Header.css';
import urbanpro1 from '../../Assets/urbanpro1.jpg';
import Dropdown from 'react-bootstrap/Dropdown';
import NavDropdown from 'react-bootstrap/NavDropdown';
import {Link} from 'react-router-dom';



function Header() {
  return (
 <>
    {[false].map((expand) => (
      <Navbar key={expand} expand={expand} className="bg-body mb-3 position-relative">
        <Container >
          <Navbar.Brand href="#"> <img src={urbanpro1} className="urbanpro-img" alt=""img/></Navbar.Brand>
          <Button className="button bg-white">signup as tutor</Button>
         <p className="loginpara"><a href="Login">Login</a></p>



     <Navbar.Toggle aria-controls={`offcanvasNavbar-expand-${expand}`} />
          <Navbar.Offcanvas
            id={`offcanvasNavbar-expand-${expand}`}

            placement="end"
          >
            <Offcanvas.Header closeButton>
            </Offcanvas.Header>
             <Offcanvas.Body>
              <Nav className="justify-content-end flex-grow-1 pe-3">
                <Nav.Link href="#action1">Login</Nav.Link>
                <Dropdown.Divider />
                <Nav.Link href="#action2">Ask & Answer</Nav.Link>
                <Dropdown.Divider />
                <Nav.Link href="#action2">Success Stories</Nav.Link>
                <Dropdown.Divider />
                <Nav.Link href="#action2">Paid Courses</Nav.Link>
                <Dropdown.Divider />
                <Nav.Link href="#action2">Free Classes</Nav.Link>
                <Dropdown.Divider />
                <Nav.Link href="#action2">Tuition & Classes Fees</Nav.Link>
                <Dropdown.Divider />
                <Nav.Link href="#action2">Write a Review</Nav.Link>
                <Dropdown.Divider />
                <Nav.Link href="#action2">All Categories</Nav.Link>
                <Dropdown.Divider />
                <Nav.Link href="#action2">Help Center</Nav.Link>
                <Dropdown.Divider />
                <Button className="button1">POST YOUR LEARNING NEED</Button>
                <Dropdown.Divider />
                <Nav.Link><p className="singup-para"><a> SIGNUP AS A TUTOR</a></p></Nav.Link>
                 </Nav>
           </Offcanvas.Body>
          </Navbar.Offcanvas>
        </Container>
        </Navbar>
    ))}
 </>
 )
}

export default Header;

