// import React from 'react';
// import Button from 'react-bootstrap/Button';
// import Container from 'react-bootstrap/Container';
// import Nav from 'react-bootstrap/Nav';
// import Navbar from 'react-bootstrap/Navbar';
// import Offcanvas from 'react-bootstrap/Offcanvas';
// import './Header.css';
// // import urbanpro1 from './Images/urbanpro1.jpg';
// import Dropdown from 'react-bootstrap/Dropdown';
// import { Link } from 'react-router-dom';
// import { FaSearch } from 'react-icons/fa'; // Import the search icon
// import searchicon from './Images/searchicon.jpg';

// function Header() {
//   return (
//     <>
//       {[false].map((expand) => (
//         <Navbar key={expand} expand={expand} className="bg-body mb-3 position-relative">
//           <Container>
//             <Navbar.Brand href="#">
//               <img src={urbanpro1} className="urbanpro-img" alt="urbanpro logo" />
//             </Navbar.Brand>
//             <FaSearch className="search-icon" /> {searchicon}
//             <Navbar.Offcanvas
//               id={`offcanvasNavbar-expand-${expand}`}
//               placement="end"
//             >
//               <Offcanvas.Header closeButton>
//               </Offcanvas.Header>
//               <Offcanvas.Body>
//                 <Nav className="justify-content-end flex-grow-1 pe-3">
//                   <Nav.Link href="#action1">Login</Nav.Link>
//                   <Dropdown.Divider />
//                   <Nav.Link href="#action2">Ask & Answer</Nav.Link>
//                   <Dropdown.Divider />
//                   <Nav.Link href="#action2">Success Stories</Nav.Link>
//                   <Dropdown.Divider />
//                   <Nav.Link href="#action2">Paid Courses</Nav.Link>
//                   <Dropdown.Divider />
//                   <Nav.Link href="#action2">Free Classes</Nav.Link>
//                   <Dropdown.Divider />
//                   <Nav.Link href="#action2">Tuition & Classes Fees</Nav.Link>
//                   <Dropdown.Divider />
//                   <Nav.Link href="#action2">Write a Review</Nav.Link>
//                   <Dropdown.Divider />
//                   <Nav.Link href="#action2">All Categories</Nav.Link>
//                   <Dropdown.Divider />
//                   <Nav.Link href="#action2">Help Center</Nav.Link>
//                   <Dropdown.Divider />
//                   <Button className="button1">POST YOUR LEARNING NEED</Button>
//                   <Dropdown.Divider />
//                   <Nav.Link>
//                     <p className="signup-para"><a href="#signup">SIGNUP AS A TUTOR</a></p>
//                   </Nav.Link>
//                 </Nav>
//               </Offcanvas.Body>
//             </Navbar.Offcanvas>
//           </Container>
//         </Navbar>
//       ))}
//     </>
//   );
// }

// export default Header;
