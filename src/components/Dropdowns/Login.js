// import React, { useState, useEffect } from 'react';
// import Container from 'react-bootstrap/Container';
// import Nav from 'react-bootstrap/Nav';
// import Navbar from 'react-bootstrap/Navbar';
// import NavDropdown from 'react-bootstrap/NavDropdown';
// import 'bootstrap/dist/css/bootstrap.min.css';
// import Button from 'react-bootstrap/Button';
// // import urbanpro1 from './urbanpro1.jpeg';
// // import urbanpro1 from './Images/urbanpro1.jpg'
// import { Link } from 'react-router-dom';
// import './Login.css';
// import { fontSize, width } from '@mui/system';

// function Login() {
//   const [isSidebarOpen, setIsSidebarOpen] = useState(false);
//   const [openDropdown, setOpenDropdown] = useState(null);

//   const toggleSidebar = () => {
//     setIsSidebarOpen(!isSidebarOpen);
//   };

//   const toggleDropdown = (dropdown) => {
//     setOpenDropdown(openDropdown === dropdown ? null : dropdown);
//   };

//   const [isTop, setIsTop] = useState(true);
//   const buttonStyle = {
//     height: '50px',
//     width:'150px',
//     border: 'none',
//     backgroundColor: isTop ? '#f8f9fa' : '#32A9FE',
//     color: isTop ? 'black' : 'black',
//     marginRight: '10px',
//     marginTop:"15px",
//     fontSize:"15px"
//   };

//   useEffect(() => {
//     const handleScroll = () => {
//       const scrolled = window.scrollY < 50;
//       if (scrolled !== isTop) {
//         setIsTop(scrolled);
//       }
//     };

//     document.addEventListener('scroll', handleScroll);

//     return () => {
//       document.removeEventListener('scroll', handleScroll);
//     };
//   }, [isTop]);

//   return (
//     <div>
//       <Navbar collapseOnSelect expand="lg" className={isTop ? 'navbar-dark fixed-top' : 'navbar-light fixed-top'} style={{ backgroundColor: isTop ? '#0890F1' : 'white' }}>
//         <Container>
//           <Navbar.Brand href="#home" style={{ color: isTop ? 'white' : 'black', fontSize: '35px', fontFamily: '-moz-initial' }}>
//             <img className='urbanlogo' src={urbanpro1} style={{ width: '170px', borderRadius: '5px',textAlign:"left",alignItems:"left" }} alt="Urban Logo" />
//           </Navbar.Brand>
//           <Navbar.Toggle aria-controls="responsive-navbar-nav" />
//           <Navbar.Collapse id="responsive-navbar-nav" className="justify-content-end">
//             <Nav>
//               <NavDropdown title="Online Classes" show={openDropdown === 'onlineClasses'} onClick={() => toggleDropdown('onlineClasses')} className='colums'>
//                 <div className="dropdown-columns">
//                   <div className="column">
//                     <NavDropdown.Item href="Class1">Tuitions</NavDropdown.Item>
//                     <NavDropdown.Item href="SpokenEnglish">Languages</NavDropdown.Item>
//                     <NavDropdown.Item href="Singing">Hobbies</NavDropdown.Item>
//                     <NavDropdown.Item href="#action4">More</NavDropdown.Item>
//                   </div>
//                 </div>
//               </NavDropdown>
//               <NavDropdown title="Tuition" show={openDropdown === 'tuition'} onClick={() => toggleDropdown('tuition')}className='colums'>
//                 <div className="dropdown-columns">
//                   <div className="column">
//                     <NavDropdown.Item href="Tuition12">Class 12 Tuition</NavDropdown.Item>
//                     <NavDropdown.Item href="Tuition11">Class 11 Tuition</NavDropdown.Item>
//                     <NavDropdown.Item href="Tuition10">Class 10 Tuition</NavDropdown.Item>
//                     <NavDropdown.Item href="Tuition9">Class 9 Tuition</NavDropdown.Item>
//                     <NavDropdown.Item href="Tuition8">Class 8 Tuition</NavDropdown.Item>
//                   </div>
//                   <div className="column">
//                     <NavDropdown.Item href="Tuition7">Class 7 Tuition</NavDropdown.Item>
//                     <NavDropdown.Item href="Tuition6">Class 6 Tuition</NavDropdown.Item>
//                     <NavDropdown.Item href="Tuition1to5">Class I-V Tuition</NavDropdown.Item>
//                     <NavDropdown.Item href="BComTuition">BCom Tuition</NavDropdown.Item>
//                     <NavDropdown.Item href="BTechTuition">BTech Tuition</NavDropdown.Item>
//                   </div>
//                 </div>
//               </NavDropdown>
//               <NavDropdown title="Languages" show={openDropdown === 'languages'} onClick={() => toggleDropdown('languages')} className='colums'>
//                 <div className="dropdown-columns">
//                   <div className="column">
//                     <NavDropdown.Item href="SpokenEnglish">Spoken English</NavDropdown.Item>
//                     <NavDropdown.Item href="FrenchLanguage">French Language</NavDropdown.Item>
//                     <NavDropdown.Item href="SpanishLanguage">Spanish Language</NavDropdown.Item>
//                     <NavDropdown.Item href="GermanLanguage">German Language</NavDropdown.Item>
//                   </div>
//                   <div className="column">
//                     <NavDropdown.Item href="HindiLanguage">Hindi Language</NavDropdown.Item>
//                     <NavDropdown.Item href="IELTS">IELTS</NavDropdown.Item>
//                     <NavDropdown.Item href="PTE">PTE</NavDropdown.Item>
//                     <NavDropdown.Item href="TOEFL">TOEFL</NavDropdown.Item>
//                   </div>
//                 </div>
//               </NavDropdown>
//               <NavDropdown title="Hobby Classes" show={openDropdown === 'hobbyClasses'} onClick={() => toggleDropdown('hobbyClasses')} className='colums'>
//                 <div className="dropdown-columns">
//                   <div className="column">
//                     <NavDropdown.Item href="Singing">Singing</NavDropdown.Item>
//                     <NavDropdown.Item href="Yoga">Yoga</NavDropdown.Item>
//                     <NavDropdown.Item href="Dance">Dance</NavDropdown.Item>
//                   </div>
//                   <div className="column">
//                     <NavDropdown.Item href="Guitar">Guitar</NavDropdown.Item>
//                   </div>
//                 </div>
//               </NavDropdown>
//               <NavDropdown title="IT Courses" show={openDropdown === 'itCourses'} onClick={() => toggleDropdown('itCourses')} className='colums'>
//                 <div className="dropdown-columns">
//                   <div className="column">
//                     <NavDropdown.Item href="Python">Course 1</NavDropdown.Item>
//                     <NavDropdown.Item href="Java">Course 2</NavDropdown.Item>
//                   </div>
//                 </div>
//               </NavDropdown>
//               <NavDropdown title="Exam Coaching" show={openDropdown === 'examCoaching'} onClick={() => toggleDropdown('examCoaching')} className='colums'>
//                 <div className="dropdown-columns">
//                   <div className="column">
//                     <NavDropdown.Item href="EEcoaching">Coaching 1</NavDropdown.Item>
//                     <NavDropdown.Item href="CAcoaching">Coaching 2</NavDropdown.Item>
//                   </div>
//                 </div>
//               </NavDropdown>
//               <Button style={buttonStyle}>
//                 <Link to="/" style={{ textDecoration: "none", color: isTop ? '#000' : '#fff' }}>
//                   <b>Signup as a Tutor</b>
//                 </Link>
//               </Button>
//               <Nav.Link href="#deets" style={{ color: isTop ? 'white' : 'black', marginRight: '20px', fontSize: '20px',marginTop:"16px" }}>
//                 <Link to="/Login1" style={{ color: isTop ? 'white' : 'black', textDecoration: "none" }}>Login</Link>
//               </Nav.Link>
//               <button className="menu-icon" onClick={toggleSidebar}>
//                 &#9776;
//               </button>
//               {isSidebarOpen && (
//                 <div className="sidebar">
//                   <p>Login</p><hr />
//                   <p>Ask & Answer</p><hr />
//                   <p>Success Stories</p><hr />
//                   <p>Paid Courses</p><hr />
//                   <p>Tuition & Classes Fees</p><hr />
//                   <p>Write a Review</p><hr />
//                   <div className="button-container">
//                     <button>POST YOUR LEARNING NEED</button>
//                     <h4 className="signup-tutor">SIGNUP AS A TUTOR</h4>
//                   </div>
//                 </div>
//               )}
//             </Nav>
//           </Navbar.Collapse>
//         </Container>
//       </Navbar>
//     </div>
//   );
// }

// export default Login;