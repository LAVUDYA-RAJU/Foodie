// import React, { useState, useEffect } from 'react';
// import Container from 'react-bootstrap/Container';
// import Nav from 'react-bootstrap/Nav';
// import Navbar from 'react-bootstrap/Navbar';
// import NavDropdown from 'react-bootstrap/NavDropdown';
// import 'bootstrap/dist/css/bootstrap.min.css';
// import Button from 'react-bootstrap/Button';
// import urbanlogo from '../../Assets/urbanlogo.jpg';
// import { Link } from 'react-router-dom';
// import './Headernav.css';
// import axios from 'axios';

// function Menusideabar() {
//   const [isSidebarOpen, setIsSidebarOpen] = useState(false);
//   const [openDropdown, setOpenDropdown] = useState(null);
//   const [onlineClasses, setOnlineClasses] = useState([]);
//   const [itCourses, setItCourses] = useState([]);
//   const [hobbyClasses, setHobbyclasses] = useState([]);
//   const [languages, setLanguages] = useState([]);
//   const [tution, setTution] = useState([]);
//   const [examCoaching, setExamCoaching] = useState([]);
//   const [isTop, setIsTop] = useState(true);

//   const toggleSidebar = () => {
//     setIsSidebarOpen(!isSidebarOpen);
//   };

//   const toggleDropdown = (dropdown) => {
//     setOpenDropdown(openDropdown === dropdown ? null : dropdown);
//   };

//   const buttonStyle = {
//     height: '50px',
//     width: '150px',
//     border: 'none',
//     backgroundColor: isTop ? '#f8f9fa' : '#32A9FE',
//     color: 'black',
//     marginRight: '10px',
//     marginTop: '15px',
//     fontSize: '15px'
//   };

//   useEffect(() => {
//     const handleScroll = () => {
//       setIsTop(window.scrollY < 50);
//     };

//     document.addEventListener('scroll', handleScroll);

//     return () => {
//       document.removeEventListener('scroll', handleScroll);
//     };
//   }, []);

//   const fetchData = async (endpoint, setState) => {
//     try {
//       const response = await axios.get(`http://localhost:3002/api/get/${endpoint}`);
//       setState(response.data);
//     } catch (err) {
//       console.error(`Error fetching ${endpoint}:`, err);
//     }
//   };

//   useEffect(() => {
//     fetchData('onlineclasses', setOnlineClasses);
//     fetchData('itcourses', setItCourses);
//     fetchData('languages', setLanguages);
//     fetchData('hobbyclasses', setHobbyclasses);
//     fetchData('tution', setTution);
//     fetchData('examcoaching', setExamCoaching);
    
//   }, []);

//   return (
//     <div>
//       <Navbar collapseOnSelect expand="lg" className={isTop ? 'navbar-dark fixed-top' : 'navbar-light fixed-top'} style={{ backgroundColor: isTop ? '#CCEAF4' : 'white' }}>
//         <Container>
//           <Navbar.Brand href="#home" style={{ color: 'black', fontSize: '35px', fontFamily: '-moz-initial' }}>
//             <img className='urbanlogo' src={urbanlogo} style={{ width: '170px', borderRadius: '5px', textAlign: "left", alignItems: "left" }} alt="Urban Logo" />
//           </Navbar.Brand>
//           <Navbar.Toggle aria-controls="responsive-navbar-nav" />
//           <Navbar.Collapse id="responsive-navbar-nav" className="justify-content-end">
//             <Nav>
//               <NavDropdown
//                 title={<span className="dropdown-title">Online Classes</span>}
//                 show={openDropdown === 'onlineClasses'}
//                 onClick={() => toggleDropdown('onlineClasses')}
//                 className='colums'
//               >
//                 <div className="dropdown-columns">
//                   <div className="column">
//                     {onlineClasses.length > 0 ? (
//                       onlineClasses.map(onlineClass => (
//                         <NavDropdown.Item key={onlineClass.id} href={`#action${onlineClass.id}`}>
//                           {onlineClass.subject}
//                         </NavDropdown.Item>
//                       ))
//                     ) : (
//                       <NavDropdown.Item disabled>No Online Classes Available</NavDropdown.Item>
//                     )}
//                   </div>
//                 </div>
//               </NavDropdown>

//               <NavDropdown
//                 title={<span className="dropdown-title">Tuition</span>}
//                 show={openDropdown === 'tuition'}
//                 onClick={() => toggleDropdown('tuition')}
//                 className='colums'
//               >
//                 <div className="dropdown-columns">
//                   <div className="column">
//                     {tution.length > 0 ? (
//                       tution.map(tutionItem => {
//                         const path = `/tuition${tutionItem.id}`;
//                         return (
//                           <NavDropdown.Item key={tutionItem.id}>
//                             <Link to={path} style={{ textDecoration: 'none', color: 'black' }}>
//                               {tutionItem.subject}
//                             </Link>
//                           </NavDropdown.Item>
//                         );
//                       })
//                     ) : (
//                       <NavDropdown.Item disabled>No Online Classes Available</NavDropdown.Item>
//                     )}
//                   </div>
//                 </div>
//               </NavDropdown>

//               <NavDropdown
//                 title={<span className="dropdown-title">Languages</span>}
//                 show={openDropdown === 'languages'}
//                 onClick={() => toggleDropdown('languages')}
//                 className='colums'
//               >
//                 <div className="dropdown-columns">
//                   <div className="column">
//                     {languages.length > 0 ? (
//                       languages.map(language => (
//                         <NavDropdown.Item
//                           key={language.id}
//                           href={`/${language.language?.toLowerCase().replace(' ', '')}`}
//                         >
//                           {language.language}
//                         </NavDropdown.Item>
//                       ))
//                     ) : (
//                       <NavDropdown.Item disabled>No Online Classes Available</NavDropdown.Item>
//                     )}
//                   </div>
//                 </div>
//               </NavDropdown>

//               <NavDropdown
//                 title={<span className="dropdown-title">Hobby Classes</span>}
//                 show={openDropdown === 'hobbyClasses'}
//                 onClick={() => toggleDropdown('hobbyClasses')}
//                 className='colums'
//               >
//                 <div className="dropdown-columns">
//                   <div className="column">
//                     {hobbyClasses.length > 0 ? (
//                       hobbyClasses.map(hobbyClass => (
//                         <NavDropdown.Item
//                           key={hobbyClass.id}
//                           href={`/${hobbyClass.hobby?.toLowerCase().replace(' ', '')}`}
//                         >
//                           {hobbyClass.hobby}
//                         </NavDropdown.Item>
//                       ))
//                     ) : (
//                       <NavDropdown.Item disabled>No Online Classes Available</NavDropdown.Item>
//                     )}
//                   </div>
//                 </div>
//               </NavDropdown>

//               <NavDropdown
//                 title={<span className="dropdown-title">IT Courses</span>}
//                 show={openDropdown === 'itCourses'}
//                 onClick={() => toggleDropdown('itCourses')}
//                 className='colums'
//               >
//                 <div className="dropdown-columns">
//                   <div className="column">
//                     {itCourses.length > 0 ? (
//                       itCourses.map(itCourse => {
//                         let path = "";
//                         switch (itCourse.courses?.toLowerCase()) {
//                           case 'java':
//                             path = "/java";
//                             break;
//                           case 'python':
//                             path = "/python";
//                             break;
//                           case 'c':
//                             path = "/c";
//                             break;
//                           default:
//                             path = `/action${itCourse.id}`;
//                             break;
//                         }
//                         return (
//                           <NavDropdown.Item key={itCourse.id} href={path}>
//                             {itCourse.courses}
//                           </NavDropdown.Item>
//                         );
//                       })
//                     ) : (
//                       <NavDropdown.Item disabled>No IT Courses Available</NavDropdown.Item>
//                     )}
//                   </div>
//                 </div>
//               </NavDropdown>

//               <NavDropdown
//                 title={<span className="dropdown-title">Exam Coaching</span>}
//                 show={openDropdown === 'examCoaching'}
//                 onClick={() => toggleDropdown('examCoaching')}
//                 className='colums'
//                 style={{ marginRight: '20px' }}
//               >
//                 <div className="dropdown-columns">
//                   <div className="column">
//                   {examCoaching.length > 0 ? (
//   examCoaching.map(coaching => {
//     return (
//       <NavDropdown.Item
//         key={coaching.id}
//         href={`/${coaching.education?.toLowerCase().replace(' ', '')}`}
//       >
//         {coaching.education}
//       </NavDropdown.Item>
//     );
//   })
// ) : (
//   <NavDropdown.Item disabled>No Exam Coaching Available</NavDropdown.Item>
// )}

//                   </div>
//                 </div>
//               </NavDropdown>
//               <Button style={buttonStyle}>
//               <Link to='/loginpage' style={{textDecoration:'none',color:'black'}}><b>Signup as a user</b></Link> 
//               </Button>
//               {/* <Nav.Link href="#deets" style={{ color: isTop ? 'black' : 'black', marginRight: '50px', fontSize: '20px', marginTop: "10px" }}>
//                 <Link to="/loginpage" style={{ color: isTop ? 'black' : 'black', textDecoration: "none" }}>user</Link>
//               </Nav.Link> */}

//               <button className="menu-icon" onClick={toggleSidebar} style={{ marginTop: '15px' }}>
//                 &#9776;
//               </button>
//               {isSidebarOpen && (
//                 <div className="sidebar">
//                 <Link to = "/login" style={{textDecoration:'none'}}><p>Login</p></Link><hr />
//                   <Link to='/askanswer' style={{textDecoration:'none'}}><p>Ask & Answer</p></Link><hr />
//                   <Link to='/successstories' style={{textDecoration:'none'}}><p>Success Stories</p></Link><hr />
//                   <Link to='/paidcourses' style={{textDecoration:'none'}}><p>Paid Courses</p></Link><hr />
//                   <Link to='/tutionclasses' style={{textDecoration:'none'}}><p>Tuition & Classes Fees</p></Link><hr />
//                   <Link to='/review' style={{textDecoration:'none'}}><p>Write a Review</p></Link><hr />
//                   <div className="button-container">
//                     <button>POST YOUR LEARNING NEED</button>          
//                   </div>          
//                   <Link to='/signuppage' style={{textDecoration:'none'}}><h6 className="signup-tutor">SIGNUP AS A TUTOR</h6></Link>
//                 </div>
//               )}
//             </Nav>
//           </Navbar.Collapse>
//         </Container>
//       </Navbar>
//     </div>
//   );
// }
 
// export default Menusideabar;




 
// import React, { useState, useEffect } from 'react';
// import Container from 'react-bootstrap/Container';
// import Nav from 'react-bootstrap/Nav';
// import Navbar from 'react-bootstrap/Navbar';
// import NavDropdown from 'react-bootstrap/NavDropdown';
// import 'bootstrap/dist/css/bootstrap.min.css';
// import Button from 'react-bootstrap/Button';
// import Form from 'react-bootstrap/Form';
// import urbanlogo from '../../Assets/urbanlogo.jpg';
// import './Headernav.css';
// import axios from 'axios';

// function Menusideabar() {
//   const [isSidebarOpen, setIsSidebarOpen] = useState(false);
//   const [openDropdown, setOpenDropdown] = useState(null);
//   const [activeDropdownItem, setActiveDropdownItem] = useState(null);
//   const [formContent, setFormContent] = useState(null);
//   const [onlineClasses, setOnlineClasses] = useState([]);
//   const [itCourses, setItCourses] = useState([]);
//   const [hobbyClasses, setHobbyClasses] = useState([]);
//   const [languages, setLanguages] = useState([]);
//   const [tuition, setTuition] = useState([]);
//   const [examCoaching, setExamCoaching] = useState([]);
//   const [isTop, setIsTop] = useState(true);

//   const toggleSidebar = () => {
//     setIsSidebarOpen(!isSidebarOpen);
//   };

//   const toggleDropdown = (dropdown) => {
//     setOpenDropdown(openDropdown === dropdown ? null : dropdown);
//   };

//   // Function to handle click and update the form content based on item clicked
//   const handleDropdownItemClick = (item, category) => {
//     setActiveDropdownItem(item);
//     switch (category) {
//       case 'onlineClasses':
//         setFormContent(
//           <div>
//             <h2>{item.heading || 'Online Class Details'}</h2>
//             <Form>
//               <Form.Group controlId="onlineClassName">
//                 <Form.Label>Class Name</Form.Label>
//                 <Form.Control type="text" defaultValue={item.subject} readOnly />
//               </Form.Group>
//               <Form.Group controlId="studentName">
//                 <Form.Label>Student Name</Form.Label>
//                 <Form.Control type="text" placeholder="Enter your name" />
//               </Form.Group>
//               <Form.Group controlId="studentMessage">
//                 <Form.Label>Message</Form.Label>
//                 <Form.Control as="textarea" rows={3} placeholder="Enter your message" />
//               </Form.Group>
//               <Button variant="primary" type="submit" style={{ marginTop: '20px' }}>
//                 Submit
//               </Button>
//               <Button variant="secondary" onClick={closeForm} style={{ marginTop: '20px', marginLeft: '10px' }}>
//                 Close
//               </Button>
//             </Form>
//           </div>
//         );
//         break;

//       case 'tuition':
//         setFormContent(
//           <div>
//             <h2>{item.heading || 'Tuition Class Details'}</h2>
//             <Form>
//               <Form.Group controlId="tuitionSubject">
//                 <Form.Label>Tuition Subject</Form.Label>
//                 <Form.Control type="text" defaultValue={item.subject} readOnly />
//               </Form.Group>
//               <Form.Group controlId="studentClass">
//                 <Form.Label>Student Class</Form.Label>
//                 <Form.Control type="text" placeholder="Enter your class/grade" />
//               </Form.Group>
//               <Form.Group controlId="studentMessage">
//                 <Form.Label>Message</Form.Label>
//                 <Form.Control as="textarea" rows={3} placeholder="Enter your message" />
//               </Form.Group>
//               <Button variant="primary" type="submit" style={{ marginTop: '20px' }}>
//                 Submit
//               </Button>
//               <Button variant="secondary" onClick={closeForm} style={{ marginTop: '20px', marginLeft: '10px' }}>
//                 Close
//               </Button>
//             </Form>
//           </div>
//         );
//         break;

//       case 'languages':
//         setFormContent(
//           <div>
//             <h2>{item.heading || 'Language Class Details'}</h2>
//             <Form>
//               <Form.Group controlId="languageName">
//                 <Form.Label>Language</Form.Label>
//                 <Form.Control type="text" defaultValue={item.language} readOnly />
//               </Form.Group>
//               <Form.Group controlId="studentLevel">
//                 <Form.Label>Current Level</Form.Label>
//                 <Form.Control type="text" placeholder="Enter your current proficiency level" />
//               </Form.Group>
//               <Form.Group controlId="learningGoals">
//                 <Form.Label>Learning Goals</Form.Label>
//                 <Form.Control as="textarea" rows={3} placeholder="Enter your learning goals" />
//               </Form.Group>
//               <Button variant="primary" type="submit" style={{ marginTop: '20px' }}>
//                 Submit
//               </Button>
//               <Button variant="secondary" onClick={closeForm} style={{ marginTop: '20px', marginLeft: '10px' }}>
//                 Close
//               </Button>
//             </Form>
//           </div>
//         );
//         break;

//       // Add cases for other categories as needed
//       default:
//         setFormContent(null);
//         break;
//     }
//   };

//   const closeForm = () => {
//     setActiveDropdownItem(null);
//     setFormContent(null);
//   };

//   const buttonStyle = {
//     height: '50px',
//     width: '150px',
//     border: 'none',
//     backgroundColor: isTop ? '#f8f9fa' : '#32A9FE',
//     color: 'black',
//     marginRight: '10px',
//     marginTop: '15px',
//     fontSize: '15px',
//   };

//   useEffect(() => {
//     const handleScroll = () => {
//       setIsTop(window.scrollY < 50);
//     };

//     document.addEventListener('scroll', handleScroll);

//     return () => {
//       document.removeEventListener('scroll', handleScroll);
//     };
//   }, []);

//   const fetchData = async (endpoint, setState) => {
//     try {
//       const response = await axios.get(`http://localhost:3002/api/get/${endpoint}`);
//       setState(response.data);
//     } catch (err) {
//       console.error(`Error fetching ${endpoint}:`, err);
//     }
//   };

//   useEffect(() => {
//     fetchData('onlineclasses', setOnlineClasses);
//     fetchData('itcourses', setItCourses);
//     fetchData('languages', setLanguages);
//     fetchData('hobbyclasses', setHobbyClasses);
//     fetchData('tution', setTuition);
//     fetchData('examcoaching', setExamCoaching);
//   }, []);

//   return (
//     <div style={{ 
//       backgroundImage: 'url(https://images5.alphacoders.com/337/thumb-1920-337386.jpg)', // Replace with your image URL
//       backgroundSize: 'cover', 
//       backgroundPosition: 'center', 
//       minHeight: '100vh', 
//       display: 'flex', 
//       justifyContent: 'center', 
//       alignItems: 'center' 
//     }}>
//       <Navbar 
//         collapseOnSelect 
//         expand="lg" 
//         className={isTop ? 'navbar-dark fixed-top' : 'navbar-light fixed-top'} 
//         style={{ 
//           backgroundColor: isTop ? '#CCEAF4' : 'white',
//           width: '100%',
//           position: 'absolute',
//           top: 0,
//           zIndex: 100 
//         }}
//       >
//         <Container>
//           <Navbar.Brand href="#home" style={{ color: 'black', fontSize: '35px', fontFamily: '-moz-initial' }}>
//             <img className='urbanlogo' src={urbanlogo} style={{ width: '170px', borderRadius: '5px' }} alt="Urban Logo" />
//           </Navbar.Brand>
//           <Navbar.Toggle aria-controls="responsive-navbar-nav" />
//           <Navbar.Collapse id="responsive-navbar-nav" className="justify-content-end">
//             <Nav>
//               {/* Online Classes Dropdown */}
//               <NavDropdown 
//                 title={<span className="dropdown-title">Online Classes</span>} 
//                 show={openDropdown === 'onlineClasses'} 
//                 onClick={() => toggleDropdown('onlineClasses')} 
//                 className='colums'
//               >
//                 <div className="dropdown-columns">
//                   <div className="column">
//                     {onlineClasses.length > 0 ? (
//                       onlineClasses.map(onlineClass => (
//                         <NavDropdown.Item key={onlineClass.id} onClick={() => handleDropdownItemClick(onlineClass, 'onlineClasses')}>
//                           {onlineClass.subject}
//                         </NavDropdown.Item>
//                       ))
//                     ) : (
//                       <NavDropdown.Item disabled>No Online Classes Available</NavDropdown.Item>
//                     )}
//                   </div>
//                 </div>
//               </NavDropdown>
    
//               {/* Tuition Dropdown */}
//               <NavDropdown 
//                 title={<span className="dropdown-title">Tuition</span>} 
//                 show={openDropdown === 'tuition'} 
//                 onClick={() => toggleDropdown('tuition')} 
//                 className='colums'
//               >
//                 <div className="dropdown-columns">
//                   <div className="column">
//                     {tuition.length > 0 ? (
//                       tuition.map(tuitionItem => (
//                         <NavDropdown.Item key={tuitionItem.id} onClick={() => handleDropdownItemClick(tuitionItem, 'tuition')}>
//                           {tuitionItem.subject}
//                         </NavDropdown.Item>
//                       ))
//                     ) : (
//                       <NavDropdown.Item disabled>No Tuition Classes Available</NavDropdown.Item>
//                     )}
//                   </div>
//                 </div>
//               </NavDropdown>
              
//               {/* Languages Dropdown */}
//               <NavDropdown 
//                 title={<span className="dropdown-title">Languages</span>} 
//                 show={openDropdown === 'languages'} 
//                 onClick={() => toggleDropdown('languages')} 
//                 className='colums'
//               >
//                 <div className="dropdown-columns">
//                   <div className="column">
//                     {languages.length > 0 ? (
//                       languages.map(language => (
//                         <NavDropdown.Item key={language.id} onClick={() => handleDropdownItemClick(language, 'languages')}>
//                           {language.language}
//                         </NavDropdown.Item>
//                       ))
//                     ) : (
//                       <NavDropdown.Item disabled>No Language Classes Available</NavDropdown.Item>
//                     )}
//                   </div>
//                 </div>
//               </NavDropdown>
              
//               {/* Hobby Classes Dropdown */}
//               <NavDropdown 
//                 title={<span className="dropdown-title">Hobby Classes</span>} 
//                 show={openDropdown === 'hobbyClasses'} 
//                 onClick={() => toggleDropdown('hobbyClasses')} 
//                 className='colums'
//               >
//                 <div className="dropdown-columns">
//                   <div className="column">
//                     {hobbyClasses.length > 0 ? (
//                       hobbyClasses.map(hobbyClass => (
//                         <NavDropdown.Item key={hobbyClass.id} onClick={() => handleDropdownItemClick(hobbyClass, 'hobbyClasses')}>
//                           {hobbyClass.hobby}
//                         </NavDropdown.Item>
//                       ))
//                     ) : (
//                       <NavDropdown.Item disabled>No Hobby Classes Available</NavDropdown.Item>
//                     )}
//                   </div>
//                 </div>
//               </NavDropdown>

//               {/* IT Courses Dropdown */}
//               <NavDropdown 
//                 title={<span className="dropdown-title">IT Courses</span>} 
//                 show={openDropdown === 'itCourses'} 
//                 onClick={() => toggleDropdown('itCourses')} 
//                 className='colums'
//               >
//                 <div className="dropdown-columns">
//                   <div className="column">
//                     {itCourses.length > 0 ? (
//                       itCourses.map(itCourse => (
//                         <NavDropdown.Item key={itCourse.id} onClick={() => handleDropdownItemClick(itCourse, 'itCourses')}>
//                           {itCourse.subject}
//                         </NavDropdown.Item>
//                       ))
//                     ) : (
//                       <NavDropdown.Item disabled>No IT Courses Available</NavDropdown.Item>
//                     )}
//                   </div>
//                 </div>
//               </NavDropdown>

//               {/* Exam Coaching Dropdown */}
//               <NavDropdown 
//                 title={<span className="dropdown-title">Exam Coaching</span>} 
//                 show={openDropdown === 'examCoaching'} 
//                 onClick={() => toggleDropdown('examCoaching')} 
//                 className='colums'
//               >
//                 <div className="dropdown-columns">
//                   <div className="column">
//                     {examCoaching.length > 0 ? (
//                       examCoaching.map(coaching => (
//                         <NavDropdown.Item key={coaching.id} onClick={() => handleDropdownItemClick(coaching, 'examCoaching')}>
//                           {coaching.subject}
//                         </NavDropdown.Item>
//                       ))
//                     ) : (
//                       <NavDropdown.Item disabled>No Exam Coaching Available</NavDropdown.Item>
//                     )}
//                   </div>
//                 </div>
//               </NavDropdown>

//             </Nav>
//           </Navbar.Collapse>
//         </Container>
//       </Navbar>
  
//       {/* Form Container */}
//       <div 
//         className="form-container" 
//         style={{ 
//           backgroundColor: 'rgba(255, 255, 255, 0.9)', 
//           padding: '30px', 
//           borderRadius: '10px', 
//           boxShadow: '0 4px 8px rgba(0, 0, 0, 0.1)', 
//           width: '50%',
//           textAlign: 'center',
//           margin: 'auto',
//           position: 'absolute', 
//           top: '20%', 
//           left: '50%', 
//           transform: 'translateX(-50%)' 
//         }}
//       >
//         <h2>{activeDropdownItem ? ` ${activeDropdownItem.subject || activeDropdownItem.language || activeDropdownItem.hobby || activeDropdownItem.education}` : 'No Item Selected'}</h2>
//         {formContent}
//       </div>
//     </div>
//   );
// }

// export default Menusideabar;




// import React, { useState, useEffect } from 'react';
// import Container from 'react-bootstrap/Container';
// import Nav from 'react-bootstrap/Nav';
// import Navbar from 'react-bootstrap/Navbar';
// import NavDropdown from 'react-bootstrap/NavDropdown';
// import 'bootstrap/dist/css/bootstrap.min.css';
// import Button from 'react-bootstrap/Button';
// import Form from 'react-bootstrap/Form';
// import urbanlogo from '../../Assets/urbanlogo.jpg';
// import './Headernav.css';
// import axios from 'axios';

// function Menusideabar() {
//   const [isSidebarOpen, setIsSidebarOpen] = useState(false);
//   const [openDropdown, setOpenDropdown] = useState(null);
//   const [activeDropdownItem, setActiveDropdownItem] = useState(null);
//   const [formContent, setFormContent] = useState(null);
//   const [onlineClasses, setOnlineClasses] = useState([]);
//   const [itCourses, setItCourses] = useState([]);
//   const [hobbyClasses, setHobbyClasses] = useState([]);
//   const [languages, setLanguages] = useState([]);
//   const [tuition, setTuition] = useState([]);
//   const [examCoaching, setExamCoaching] = useState([]);
//   const [isTop, setIsTop] = useState(true);

//   const toggleSidebar = () => {
//     setIsSidebarOpen(!isSidebarOpen);
//   };

//   const toggleDropdown = (dropdown) => {
//     setOpenDropdown(openDropdown === dropdown ? null : dropdown);
//   };

//   // Function to handle click and update the form content based on item clicked
//   const handleDropdownItemClick = (item, category) => {
//     setActiveDropdownItem(item);
//     setFormContent(
//       <div>
//         <h2>{item.heading || `${category} Class Details`}</h2>
//         <Form>
//           <Form.Group controlId={`${category}Name`}>
//             <Form.Label>{category} Name</Form.Label>
//             <Form.Control type="text" defaultValue={item.subject || item.language || item.hobby} readOnly />
//           </Form.Group>
//           <Form.Group controlId="studentName">
//             <Form.Label>Student Name</Form.Label>
//             <Form.Control type="text" placeholder="Enter your name" />
//           </Form.Group>
//           <Form.Group controlId="studentMessage">
//             <Form.Label>Message</Form.Label>
//             <Form.Control as="textarea" rows={3} placeholder="Enter your message" />
//           </Form.Group>
//           <Button variant="primary" type="submit" style={{ marginTop: '20px' }}>
//             Submit
//           </Button>
//           <Button variant="secondary" onClick={closeForm} style={{ marginTop: '20px', marginLeft: '10px' }}>
//             Close
//           </Button>
//         </Form>
//       </div>
//     );
//   };

//   const closeForm = () => {
//     setActiveDropdownItem(null);
//     setFormContent(null);
//   };

//   const buttonStyle = {
//     height: '50px',
//     width: '150px',
//     border: 'none',
//     backgroundColor: isTop ? '#f8f9fa' : '#32A9FE',
//     color: 'black',
//     marginRight: '10px',
//     marginTop: '15px',
//     fontSize: '15px',
//   };

//   useEffect(() => {
//     const handleScroll = () => {
//       setIsTop(window.scrollY < 50);
//     };

//     document.addEventListener('scroll', handleScroll);

//     return () => {
//       document.removeEventListener('scroll', handleScroll);
//     };
//   }, []);

//   const fetchData = async (endpoint, setState) => {
//     try {
//       const response = await axios.get(`http://localhost:3002/api/get/${endpoint}`);
//       setState(response.data);
//     } catch (err) {
//       console.error(`Error fetching ${endpoint}:`, err);
//     }
//   };

//   useEffect(() => {
//     fetchData('onlineclasses', setOnlineClasses);
//     fetchData('itcourses', setItCourses);
//     fetchData('languages', setLanguages);
//     fetchData('hobbyclasses', setHobbyClasses);
//     fetchData('tution', setTuition);
//     fetchData('examcoaching', setExamCoaching);
//   }, []);

//   return (
//     <div style={{ 
//       backgroundImage: 'url(https://images5.alphacoders.com/337/thumb-1920-337386.jpg)', // Replace with your image URL
//       backgroundSize: 'cover', 
//       backgroundPosition: 'center', 
//       minHeight: '100vh', 
//       display: 'flex', 
//       justifyContent: 'center', 
//       alignItems: 'center' 
//     }}>
//       <Navbar 
//         collapseOnSelect 
//         expand="lg" 
//         className={isTop ? 'navbar-dark fixed-top' : 'navbar-light fixed-top'} 
//         style={{ 
//           backgroundColor: isTop ? '#CCEAF4' : 'white',
//           width: '100%',
//           position: 'absolute',
//           top: 0,
//           zIndex: 100 
//         }}
//       >
//         <Container>
//           <Navbar.Brand href="#home" style={{ color: 'black', fontSize: '35px', fontFamily: '-moz-initial' }}>
//             <img className='urbanlogo' src={urbanlogo} style={{ width: '170px', borderRadius: '5px' }} alt="Urban Logo" />
//           </Navbar.Brand>
//           <Navbar.Toggle aria-controls="responsive-navbar-nav" />
//           <Navbar.Collapse id="responsive-navbar-nav" className="justify-content-end">
//             <Nav>
//               {/* Reusable Dropdowns for Each Category */}
//               {[
//                 { title: 'Online Classes', items: onlineClasses, category: 'onlineClasses' },
//                 { title: 'Tuition', items: tuition, category: 'tuition' },
//                 { title: 'Languages', items: languages, category: 'languages' },
//                 { title: 'Hobby Classes', items: hobbyClasses, category: 'hobbyClasses' },
//                 { title: 'IT Courses', items: itCourses, category: 'itCourses' },
//                 { title: 'Exam Coaching', items: examCoaching, category: 'examCoaching' }
//               ].map(({ title, items, category }) => (
//                 <NavDropdown 
//                   key={category}
//                   title={<span className="dropdown-title">{title}</span>} 
//                   show={openDropdown === category} 
//                   onClick={() => toggleDropdown(category)} 
//                   className='colums'
//                 >
//                   <div className="dropdown-columns">
//                     <div className="column">
//                       {items.length > 0 ? (
//                         items.map(item => (
//                           <NavDropdown.Item key={item.id} onClick={() => handleDropdownItemClick(item, category)}>
//                             {item.subject || item.language || item.hobby || item.education}
//                           </NavDropdown.Item>
//                         ))
//                       ) : (
//                         <NavDropdown.Item disabled>No {title} Available</NavDropdown.Item>
//                       )}
//                     </div>
//                   </div>
//                 </NavDropdown>
//               ))}
//             </Nav>
//           </Navbar.Collapse>
//         </Container>
//       </Navbar>
  
//       {/* Form Container */}
//       <div 
//         className="form-container" 
//         style={{ 
//           backgroundColor: 'rgba(255, 255, 255, 0.9)', 
//           padding: '30px', 
//           borderRadius: '10px', 
//           boxShadow: '0 4px 8px rgba(0, 0, 0, 0.1)', 
//           width: '50%',
//           textAlign: 'center',
//           margin: 'auto',
//           position: 'absolute', 
//           top: '20%', 
//           left: '50%', 
//           transform: 'translateX(-50%)' 
//         }}
//       >
//         <h2>{activeDropdownItem ? ` ${activeDropdownItem.subject || activeDropdownItem.language || activeDropdownItem.hobby || activeDropdownItem.education}` : 'No Item Selected'}</h2>
//         {formContent}
//       </div>
//     </div>
//   );
// }

// export default Menusideabar;


// import React, { useState, useEffect } from 'react';
// import Container from 'react-bootstrap/Container';
// import Nav from 'react-bootstrap/Nav';
// import Navbar from 'react-bootstrap/Navbar';
// import NavDropdown from 'react-bootstrap/NavDropdown';
// import 'bootstrap/dist/css/bootstrap.min.css';
// import Button from 'react-bootstrap/Button';
// import Form from 'react-bootstrap/Form';
// import urbanlogo from '../../Assets/urbanlogo.jpg'; // Update path as necessary
// import './Headernav.css';
// import axios from 'axios';
 
// function Menusideabar() {
//   const [isSidebarOpen, setIsSidebarOpen] = useState(false);
//   const [openDropdown, setOpenDropdown] = useState(null);
//   const [activeDropdownItem, setActiveDropdownItem] = useState(null);
//   const [formContent, setFormContent] = useState(null);
 
//   // States for storing the fetched data for each category
//   const [onlineClasses, setOnlineClasses] = useState([]);
//   const [itCourses, setItCourses] = useState([]);
//   const [hobbyClasses, setHobbyClasses] = useState([]);
//   const [languages, setLanguages] = useState([]);
//   const [tuition, setTuition] = useState([]);
//   const [examCoaching, setExamCoaching] = useState([]);
//   const [isTop, setIsTop] = useState(true); // State to manage navbar background change on scroll
 
//   // Function to toggle the sidebar menu (if needed)
//   const toggleSidebar = () => {
//     setIsSidebarOpen(!isSidebarOpen);
//   };
 
//   // Function to toggle the visibility of dropdown menus
//   const toggleDropdown = (dropdown) => {
//     setOpenDropdown(openDropdown === dropdown ? null : dropdown);
//   };
 
//   // Function to handle the click event and display the appropriate form
//   const handleDropdownItemClick = (item, category) => {
//     setActiveDropdownItem(item);
//     setFormContent(
//       <div>
//         <h2 style={{ color: 'black' }}>{item.heading || `${category} Class Details`}</h2>
//         <Form>
//           <Form.Group controlId="courseType">
//             <Form.Label style={{ color:"black", fontSize: "17px" }}>Course Platform</Form.Label>
//             {/* Keep label "Select Course Type" for all items */}
//             <Form.Control
//               type="text"
//               name="courseType"
//               value="Select Course Type"
//               color='gray'
//               readOnly
//             />
//           </Form.Group>
//           <Form.Group controlId="studentName">
//             <Form.Label style={{ color: 'black', fontSize: "17px" }}>Training Preferences</Form.Label>
//             <Form.Control type="text" placeholder="Enter your preferences" />
//           </Form.Group>
//           <Form.Group controlId="studentMessage">
//             <Form.Label style={{ color: 'black', fontSize: "17px" }}>Learning Path</Form.Label>
//             <Form.Control as="textarea" rows={2} placeholder="Enter your Learning path" style={{ height: '40px' }} />
//           </Form.Group>
//           <Form.Group controlId="studentStart">
//             <Form.Label style={{ color: 'black', fontSize: "17px" }}>Plan to Start</Form.Label>
//             <Form.Control as="textarea" rows={2} placeholder="Enter your start date" style={{ height: '40px' }} />
//           </Form.Group>
//           <Button variant="primary" type="submit" style={{ marginTop: '20px' }}>
//             Submit
//           </Button>
//           <Button variant="secondary" onClick={closeForm} style={{ marginTop: '20px', marginLeft: '10px' }}>
//             Close
//           </Button>
//         </Form>
//       </div>
//     );
//   };
 
//   // Function to close the form
//   const closeForm = () => {
//     setActiveDropdownItem(null);
//     setFormContent(null);
//   };
 
//   // Button style for different states
//   const buttonStyle = {
//     height: '50px',
//     width: '150px',
//     border: 'none',
//     backgroundColor: isTop ? '#f8f9fa' : '#32A9FE',
//     color: 'black',
//     marginRight: '10px',
//     marginTop: '15px',
//     fontSize: '15px',
//   };
 
//   // Effect to handle the scroll event and change navbar background
//   useEffect(() => {
//     const handleScroll = () => {
//       setIsTop(window.scrollY < 50);
//     };
 
//     document.addEventListener('scroll', handleScroll);
 
//     return () => {
//       document.removeEventListener('scroll', handleScroll);
//     };
//   }, []);
 
//   // Function to fetch data from server for each category
//   const fetchData = async (endpoint, setState) => {
//     try {
//       const response = await axios.get(`http://localhost:3002/api/get/${endpoint}`);
//       setState(response.data);
//     } catch (err) {
//       console.error(`Error fetching ${endpoint}:`, err);
//     }
//   };
 
//   // Effect to fetch data on component mount
//   useEffect(() => {
//     fetchData('Onlineclasses', setOnlineClasses);
//     fetchData('tution', setTuition);
//     fetchData('languages', setLanguages);
//     fetchData('hobbyclasses', setHobbyClasses);
//     fetchData('itcourses', setItCourses);
//     fetchData('examcoaching', setExamCoaching);
//   }, []);
 
//   return (
//     <div style={{
//       backgroundImage: 'url(https://images5.alphacoders.com/337/thumb-1920-337386.jpg)', // Replace with your image URL
//       backgroundSize: 'cover',
//       backgroundPosition: 'center',
//       minHeight: '100vh',
//       display: 'flex',
//       justifyContent: 'center',
//       alignItems: 'center'
//     }}>
//       <Navbar
//         collapseOnSelect
//         expand="lg"
//         className={isTop ? 'navbar-dark fixed-top' : 'navbar-light fixed-top'}
//         style={{
//           backgroundColor: isTop ? '#CCEAF4' : 'white',
//           width: '100%',
//           position: 'absolute',
//           top: 0,
//           zIndex: 100
//         }}
//       >
//         <Container>
//           <Navbar.Brand href="#home" style={{ color: 'black', fontSize: '35px', fontFamily: '-moz-initial' }}>
//             <img className='urbanlogo' src={urbanlogo} style={{ width: '170px', borderRadius: '5px' }} alt="Urban Logo" />
//           </Navbar.Brand>
//           <Navbar.Toggle aria-controls="responsive-navbar-nav" />
//           <Navbar.Collapse id="responsive-navbar-nav" className="justify-content-end">
//             <Nav>
//               {/* Reusable Dropdowns for Each Category */}
//               {[
//                 { title: 'Online Classes', items: onlineClasses, category: 'Online Classes' },
//                 { title: 'Tuition', items: tuition, category: 'tuition' },
//                 { title: 'Languages', items: languages, category: 'languages' },
//                 { title: 'Hobby Classes', items: hobbyClasses, category: 'hobbyClasses' },
//                 { title: 'IT Courses', items: itCourses, category: 'ItCourses' },
//                 { title: 'Exam Coaching', items: examCoaching, category: 'examCoaching' }
//               ].map(({ title, items, category }) => (
//                 <NavDropdown
//                   key={category}
//                   title={<span className="dropdown-title">{title}</span>}
//                   show={openDropdown === category}
//                   onClick={() => toggleDropdown(category)}
//                   className='colums'
//                 >
//                   <div className="dropdown-columns">
//                     <div className="column">
//                       {items.length > 0 ? (
//                         items.map(item => (
//                           <NavDropdown.Item key={item.id} onClick={() => handleDropdownItemClick(item, category)}>
//                             {item.subject || item.language || item.hobby || item.courses || item.education}
//                           </NavDropdown.Item>
//                         ))
//                       ) : (
//                         <NavDropdown.Item disabled>No {title} Available</NavDropdown.Item>
//                       )}
//                     </div>
//                   </div>
//                 </NavDropdown>
//               ))}
//             </Nav>
//           </Navbar.Collapse>
//         </Container>
//       </Navbar>
 
//       {/* Form Container */}
//       <div
//         className="form-container"
//         style={{
//           backgroundColor: 'rgba(255, 255, 255, 0.9)',
//           padding: '30px',
//           borderRadius: '10px',
//           boxShadow: '0 4px 8px rgba(0, 0, 0, 0.1)',
//           width: '50%',
//           textAlign: 'center',
//           margin: 'auto',
//           position: 'absolute',
//           top: '20%',
//           left: '50%',
//           transform: 'translateX(-50%)'
//         }}
//       >
//         {activeDropdownItem && (
//           <h2 style={{ color: 'black' }}>{activeDropdownItem.subject || activeDropdownItem.language || activeDropdownItem.hobby || activeDropdownItem.education }</h2>
//         )}
//         {formContent}
//       </div>
//     </div>
//   );
// }
 
// export default Menusideabar;
 
 
// import React, { useState, useEffect } from 'react';
// import Container from 'react-bootstrap/Container';
// import Nav from 'react-bootstrap/Nav';
// import Navbar from 'react-bootstrap/Navbar';
// import NavDropdown from 'react-bootstrap/NavDropdown';
// import 'bootstrap/dist/css/bootstrap.min.css';
// import Button from 'react-bootstrap/Button';
// import urbanlogo from '../../Assets/urbanlogo.jpg';
// import { Link } from 'react-router-dom';
// import './Headernav.css';
// import axios from 'axios';
 
// function Menusideabar() {
//   const [isSidebarOpen, setIsSidebarOpen] = useState(false);
//   const [openDropdown, setOpenDropdown] = useState(null);
//   const [onlineClasses, setOnlineClasses] = useState([]);
//   const [itCourses, setItCourses] = useState([]);
//   const [hobbyClasses, setHobbyClasses] = useState([]);
//   const [tutionSubcategories, setTutionSubcategories] = useState([]);
//   const [languages, setLanguages] = useState([]);
//   const [tution, setTution] = useState([]);
//   const [examCoaching, setExamCoaching] = useState([]);
//   const [isTop, setIsTop] = useState(true);
 
//   const toggleSidebar = () => {
//     setIsSidebarOpen(!isSidebarOpen);
//   };
 
//   const toggleDropdown = (dropdown) => {
//     setOpenDropdown(openDropdown === dropdown ? null : dropdown);
//   };
 
//   const buttonStyle = {
//     height: '50px',
//     width: '150px',
//     border: 'none',
//     backgroundColor: isTop ? '#f8f9fa' : '#32A9FE',
//     color: 'black',
//     marginRight: '10px',
//     marginTop: '15px',
//     fontSize: '15px'
//   };
 
//   useEffect(() => {
//     const handleScroll = () => {
//       setIsTop(window.scrollY < 50);
//     };
 
//     document.addEventListener('scroll', handleScroll);
 
//     return () => {
//       document.removeEventListener('scroll', handleScroll);
//     };
//   }, []);
//   useEffect(() => {
//     const fetchSubcategories = async (course, setter) => {
//       try {
//         const response = await axios.get(`http://localhost:3002/api/subcategories/${course}`);
//         setter(response.data); // Set the received subcategories in the appropriate state
//       } catch (err) {
//         console.error(`Error fetching subcategories for ${course}:`, err);
//       }
//     };
 
//     // Fetching the subcategories for the different course categories
//     fetchSubcategories('Tuitions', setTutionSubcategories);
//     fetchSubcategories('Languages', setLanguages);
//     fetchSubcategories('Hobby Classes', setHobbyClasses);
//     fetchSubcategories('IT Courses', setItCourses);
//     fetchSubcategories('Exam Coaching', setExamCoaching);
 
//     // Fetching the online classes
//     const fetchOnlineClasses = async () => {
//       try {
//         const response = await axios.get('http://localhost:3002/api/categories');
//         setOnlineClasses(response.data);
//       } catch (err) {
//         console.error('Error fetching online classes:', err);
//       }
//     };
 
//     fetchOnlineClasses();
//   }, []);
// return (
//     <div>
//       <Navbar collapseOnSelect expand="lg" className={isTop ? 'navbar-dark fixed-top' : 'navbar-light fixed-top'} style={{ backgroundColor: isTop ? '#CCEAF4' : 'white' }}>
//         <Container>
//           <Navbar.Brand href="#home" style={{ color: 'black', fontSize: '35px', fontFamily: '-moz-initial' }}>
//             <img className='urbanlogo' src={urbanlogo} style={{ width: '170px', borderRadius: '5px', textAlign: "left", alignItems: "left" }} alt="Urban Logo" />
//           </Navbar.Brand>
//           <Navbar.Toggle aria-controls="responsive-navbar-nav" />
//           <Navbar.Collapse id="responsive-navbar-nav" className="justify-content-end">
//             <Nav>
//               <NavDropdown
//                 title={<span className="dropdown-title">All Categories</span>}
//                 show={openDropdown === 'onlineClasses'}
//                 onClick={() => toggleDropdown('onlineClasses')}
//                 className='colums'
//               >
//                 <div className="dropdown-columns">
//                   <div className="column">
//                     {onlineClasses.length > 0 ? (
//                       onlineClasses.map(onlineClass => (
//                         <NavDropdown.Item key={onlineClass.id} href={`#action${onlineClass.id}`}>
//                           {onlineClass.Courses}
//                         </NavDropdown.Item>
//                       ))
//                     ) : (
//                       <NavDropdown.Item disabled>No All Categoriess Available</NavDropdown.Item>
//                     )}
//                   </div>
//                 </div>
//               </NavDropdown>
//               <NavDropdown
//                 title={<span className="dropdown-title">Tuition</span>}
//                 show={openDropdown === 'tuition'}
//                 onClick={() => toggleDropdown('tuition')}
//                 className='colums'
//               >
//                 <div className="dropdown-columns">
//                   <div className="column">
//                     {tutionSubcategories.length > 0 ? (
//                       tutionSubcategories.map(tutionItem => {
//                         const path = `/${tutionItem.Sub_topics?.toLowerCase().replace(/\s+/g, '').replace(/tuition/i, '')}`;
//                         return (
//                           <NavDropdown.Item key={tutionItem.id}>
//                             <Link to={path} style={{ textDecoration: 'none', color: 'black' }}>
//                               {tutionItem.Sub_topics}
//                             </Link>
//                           </NavDropdown.Item>
//                         );
//                       })
//                     ) : (
//                       <NavDropdown.Item disabled>No Tuition Subcategories Available</NavDropdown.Item>
//                     )}
//                   </div>
//                 </div>
//               </NavDropdown>
//           {/* <NavDropdown
//   title={<span className="dropdown-title">Tuition</span>}
//   show={openDropdown === 'tuition'}
//   onClick={() => toggleDropdown('tuition')}
//   className="colums"
// >
//   <div className="dropdown-columns">
//     <div className="column">
//       {tutionSubcategories.length > 0 ? (
//         tutionSubcategories.map(tutionItem => {
//           const path = `/tuition`;
//           return (
//             <NavDropdown.Item key={tutionItem.id}>
//               <Link to={path} style={{ textDecoration: 'none', color: 'black' }}>
//                 {tutionItem.Sub_topics}
//               </Link>
//             </NavDropdown.Item>
//           );
//         })
//       ) : (
//         <NavDropdown.Item disabled>No Tuition Subcategories Available</NavDropdown.Item>
//       )}
//     </div>
//   </div>
//           </NavDropdown> */}
 
 
//               <NavDropdown
//                 title={<span className="dropdown-title">Languages</span>}
//                 show={openDropdown === 'languages'}
//                 onClick={() => toggleDropdown('languages')}
//                 className='colums'
//               >
//                 <div className="dropdown-columns">
//                   <div className="column">
//                     {languages.length > 0 ? (
//                       languages.map(language => (
//                         <NavDropdown.Item
//                           key={language.id}
//                           href={`/${language.Sub_topics?.toLowerCase().replace(' ', '')}`}
//                         >
//                           {language.Sub_topics}
//                         </NavDropdown.Item>
//                       ))
//                     ) : (
//                       <NavDropdown.Item disabled>No Languages Available</NavDropdown.Item>
//                     )}
//                   </div>
//                 </div>
//               </NavDropdown>
             
//               <NavDropdown
//                 title={<span className="dropdown-title">Hobby Classes</span>}
//                 show={openDropdown === 'hobbyClasses'}
//                 onClick={() => toggleDropdown('hobbyClasses')}
//                 className='colums'
//               >
//                 <div className="dropdown-columns">
//                   <div className="column">
//                     {hobbyClasses.length > 0 ? (
//                       hobbyClasses.map(hobbyClass => (
//                         <NavDropdown.Item
//                           key={hobbyClass.id}
//                           href={`/${hobbyClass.Sub_topics?.toLowerCase().replace(' ', '')}`}
//                         >
//                           {hobbyClass.Sub_topics}
//                         </NavDropdown.Item>
//                       ))
//                     ) : (
//                       <NavDropdown.Item disabled>No Hobby Classes Available</NavDropdown.Item>
//                     )}
//                   </div>
//                 </div>
//               </NavDropdown>
//               <NavDropdown
//                 title={<span className="dropdown-title">IT Courses</span>}
//                 show={openDropdown === 'itCourses'}
//                 onClick={() => toggleDropdown('itCourses')}
//                 className='colums'
//               >
//               <div className="dropdown-columns">
//                 <div className="column">
//                   {itCourses.length > 0 ? (
//                     itCourses.map(itCourse => (
//                       <NavDropdown.Item
//                         key={itCourse.id}
//                         href={`/${itCourse.Sub_topics?.toLowerCase().replace(' ', '')}`}
//                       >
//                         {itCourse.Sub_topics}
//                       </NavDropdown.Item>
//                     ))
//                   ) : (
//                     <NavDropdown.Item disabled>No IT Courses Available</NavDropdown.Item>
//                   )}
//                 </div>
//               </div>
//             </NavDropdown>
 
//               <NavDropdown
//                 title={<span className="dropdown-title">Exam Coaching</span>}
//                 show={openDropdown === 'examCoaching'}
//                 onClick={() => toggleDropdown('examCoaching')}
//                 className='colums'
//                 style={{ marginRight: '20px' }}
//               >
//                 <div className="dropdown-columns">
//                   <div className="column">
//                     {examCoaching.length > 0 ? (
//                       examCoaching.map(coaching => (
//                         <NavDropdown.Item
//                           key={coaching.id}
//                           href={`/${coaching.Sub_topics?.toLowerCase().replace(' ', '')}`}
//                         >
//                           {coaching.Sub_topics}
//                         </NavDropdown.Item>
//                       ))
//                     ) : (
//                       <NavDropdown.Item disabled>No Exam Coaching Available</NavDropdown.Item>
//                     )}
//                   </div>
//                 </div>
//               </NavDropdown>
//               <Button style={buttonStyle}>
//                 <Link to='/loginpage' style={{textDecoration:'none',color:'black'}}><b>Signup as a user</b></Link>
//               </Button>
 
//               <button className="menu-icon" onClick={toggleSidebar} style={{ marginTop: '15px' }}>
//                 &#9776;
//               </button>
//               {isSidebarOpen && (
//                 <div className="sidebar">
//                   <Link to="/login" style={{textDecoration:'none'}}><p>Login</p></Link><hr />
//                   <Link to='/askanswer' style={{textDecoration:'none'}}><p>Ask & Answer</p></Link><hr />
//                   <Link to='/successstories' style={{textDecoration:'none'}}><p>Success Stories</p></Link><hr />
//                   <Link to='/paidcourses' style={{textDecoration:'none'}}><p>Paid Courses</p></Link><hr />
//                   <Link to='/tutionclasses' style={{textDecoration:'none'}}><p>Tuition & Classes Fees</p></Link><hr />
//                   <Link to='/review' style={{textDecoration:'none'}}><p>Write a Review</p></Link><hr />
//                   <div className="button-container">
//                     <button>POST YOUR LEARNING NEED</button>          
//                   </div>          
//                   <Link to='/signuppage' style={{textDecoration:'none'}}><h6 className="signup-tutor">SIGNUP AS A TUTOR</h6></Link>
//                 </div>
//               )}
//             </Nav>
//           </Navbar.Collapse>
//         </Container>
//       </Navbar>
//     </div>
//   );
// }
 
// export default Menusideabar;
 



 
// import React, { useState, useEffect } from 'react';
// import Container from 'react-bootstrap/Container';
// import Nav from 'react-bootstrap/Nav';
// import Navbar from 'react-bootstrap/Navbar';
// import NavDropdown from 'react-bootstrap/NavDropdown';
// import 'bootstrap/dist/css/bootstrap.min.css';
// import Button from 'react-bootstrap/Button';
// import Form from 'react-bootstrap/Form';
// import urbanlogo from '../../Assets/urbanlogo.jpg'; // Update path as necessary
// import './Headernav.css';
// import axios from 'axios';

// function Menusideabar() {
//   const [isSidebarOpen, setIsSidebarOpen] = useState(false);
//   const [openDropdown, setOpenDropdown] = useState(null);
//   const [activeDropdownItem, setActiveDropdownItem] = useState(null);
//   const [formContent, setFormContent] = useState(null);

//   // States for storing the fetched data for each category
//   const [onlineClasses, setOnlineClasses] = useState([]);
//   const [itCourses, setItCourses] = useState([]);
//   const [hobbyClasses, setHobbyClasses] = useState([]);
//   const [languages, setLanguages] = useState([]);
//   const [tuitionSubcategories, setTuitionSubcategories] = useState([]);
//   const [examCoaching, setExamCoaching] = useState([]);
//   const [isTop, setIsTop] = useState(true); // State to manage navbar background change on scroll

//   // Function to toggle the sidebar menu (if needed)
//   const toggleSidebar = () => {
//     setIsSidebarOpen(!isSidebarOpen);
//   };

//   // Function to toggle the visibility of dropdown menus
//   const toggleDropdown = (dropdown) => {
//     setOpenDropdown(openDropdown === dropdown ? null : dropdown);
//   };

//   // Function to handle the click event and display the appropriate form
//   const handleDropdownItemClick = (item, category) => {
//     setActiveDropdownItem(item);
//     setFormContent(
//       <div>
//         <h2 style={{ color: 'black' }}>{item.heading || `${category} Class Details`}</h2>
//         <Form>
//           <Form.Group controlId="courseType">
//             <Form.Label style={{ color: "black", fontSize: "17px" }}>Course Platform</Form.Label>
//             {/* Keep label "Select Course Type" for all items */}
//             <Form.Control
//               type="text"
//               name="courseType"
//               value="Select Course Type"
//               color='gray'
//               readOnly
//             />
//           </Form.Group>
//           <Form.Group controlId="studentName">
//             <Form.Label style={{ color: 'black', fontSize: "17px" }}>Training Preferences</Form.Label>
//             <Form.Control type="text" placeholder="Enter your preferences" />
//           </Form.Group>
//           <Form.Group controlId="studentMessage">
//             <Form.Label style={{ color: 'black', fontSize: "17px" }}>Learning Path</Form.Label>
//             <Form.Control as="textarea" rows={2} placeholder="Enter your Learning path" style={{ height: '40px' }} />
//           </Form.Group>
//           <Form.Group controlId="studentStart">
//             <Form.Label style={{ color: 'black', fontSize: "17px" }}>Plan to Start</Form.Label>
//             <Form.Control as="textarea" rows={2} placeholder="Enter your start date" style={{ height: '40px' }} />
//           </Form.Group>
//           <Button variant="primary" type="submit" style={{ marginTop: '20px' }}>
//             Submit
//           </Button>
//           <Button variant="secondary" onClick={closeForm} style={{ marginTop: '20px', marginLeft: '10px' }}>
//             Close
//           </Button>
//         </Form>
//       </div>
//     );
//   };

//   // Function to close the form
//   const closeForm = () => {
//     setActiveDropdownItem(null);
//     setFormContent(null);
//   };

//   // Button style for different states
//   const buttonStyle = {
//     height: '50px',
//     width: '150px',
//     border: 'none',
//     backgroundColor: isTop ? '#f8f9fa' : '#32A9FE',
//     color: 'black',
//     marginRight: '10px',
//     marginTop: '15px',
//     fontSize: '15px',
//   };

//   // Effect to handle the scroll event and change navbar background
//   useEffect(() => {
//     const handleScroll = () => {
//       setIsTop(window.scrollY < 50);
//     };

//     document.addEventListener('scroll', handleScroll);

//     return () => {
//       document.removeEventListener('scroll', handleScroll);
//     };
//   }, []);

//   // Function to fetch data from the server for each category
//   const fetchData = async (endpoint, setState) => {
//     try {
//       const response = await axios.get(`http://localhost:3002/api/subcategories/${endpoint}`);
//       setState(response.data);
//     } catch (err) {
//       console.error(`Error fetching ${endpoint}:`, err);
//     }
//   };

//   // Effect to fetch data on component mount
//   useEffect(() => {
//     fetchData('Tuitions', setTuitionSubcategories);
//     fetchData('Languages', setLanguages);
//     fetchData('Hobby Classes', setHobbyClasses);
//     fetchData('IT Courses', setItCourses);
//     fetchData('Exam Coaching', setExamCoaching);

//     // Fetching the online classes
//     const fetchOnlineClasses = async () => {
//       try {
//         const response = await axios.get('http://localhost:3002/api/categories');
//         setOnlineClasses(response.data);
//       } catch (err) {
//         console.error('Error fetching online classes:', err);
//       }
//     };

//     fetchOnlineClasses();
//   }, []);

//   return (
//     <div style={{
//       backgroundImage: 'url(https://images5.alphacoders.com/337/thumb-1920-337386.jpg)', // Replace with your image URL
//       backgroundSize: 'cover',
//       backgroundPosition: 'center',
//       minHeight: '100vh',
//       display: 'flex',
//       justifyContent: 'center',
//       alignItems: 'center'
//     }}>
//       <Navbar
//         collapseOnSelect
//         expand="lg"
//         className={isTop ? 'navbar-dark fixed-top' : 'navbar-light fixed-top'}
//         style={{
//           backgroundColor: isTop ? '#CCEAF4' : 'white',
//           width: '100%',
//           position: 'absolute',
//           top: 0,
//           zIndex: 100
//         }}
//       >
//         <Container>
//           <Navbar.Brand href="#home" style={{ color: 'black', fontSize: '35px', fontFamily: '-moz-initial' }}>
//             <img className='urbanlogo' src={urbanlogo} style={{ width: '170px', borderRadius: '5px' }} alt="Urban Logo" />
//           </Navbar.Brand>
//           <Navbar.Toggle aria-controls="responsive-navbar-nav" />
//           <Navbar.Collapse id="responsive-navbar-nav" className="justify-content-end">
//             <Nav>
//               {/* Reusable Dropdowns for Each Category */}
//               {[
//                 { title: 'Online Classes', items: onlineClasses, category: 'onlineClasses' },
//                 { title: 'Tuition', items: tuitionSubcategories, category: 'tuition' },
//                 { title: 'Languages', items: languages, category: 'languages' },
//                 { title: 'Hobby Classes', items: hobbyClasses, category: 'hobbyClasses' },
//                 { title: 'IT Courses', items: itCourses, category: 'itCourses' },
//                 { title: 'Exam Coaching', items: examCoaching, category: 'examCoaching' }
//               ].map(({ title, items, category }) => (
//                 <NavDropdown
//                   key={category}
//                   title={<span className="dropdown-title">{title}</span>}
//                   show={openDropdown === category}
//                   onClick={() => toggleDropdown(category)}
//                   className='colums'
//                 >
//                   <div className="dropdown-columns">
//                     <div className="column">
//                       {items.length > 0 ? (
//                         items.map(item => (
//                           <NavDropdown.Item key={item.id} onClick={() => handleDropdownItemClick(item, category)}>
//                             {item.Courses || item.Sub_topics}
//                           </NavDropdown.Item>
//                         ))
//                       ) : (
//                         <NavDropdown.Item disabled>No {title} Available</NavDropdown.Item>
//                       )}
//                     </div>
//                   </div>
//                 </NavDropdown>
//               ))}
//             </Nav>
//           </Navbar.Collapse>
//         </Container>
//       </Navbar>

//       {/* Form Container */}
//       <div
//         className="form-container"
//         style={{
//           backgroundColor: 'rgba(255, 255, 255, 0.9)',
//           padding: '30px',
//           borderRadius: '10px',
//           boxShadow: '0 4px 8px rgba(0, 0, 0, 0.1)',
//           width: '50%',
//           textAlign: 'center',
//           margin: 'auto',
//           position: 'absolute',
//           top: '20%',
//           left: '50%',
//           transform: 'translateX(-50%)'
//         }}
//       >
//         {activeDropdownItem && (
//           <h2 style={{ color: 'black' }}>{activeDropdownItem.subject || activeDropdownItem.language || activeDropdownItem.hobby || activeDropdownItem.education}</h2>
//         )}
//         {formContent}
//       </div>
//     </div>
//   );
// }

// export default Menusideabar;


 

import React, { useState, useEffect } from 'react';
import Container from 'react-bootstrap/Container';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import NavDropdown from 'react-bootstrap/NavDropdown';
import 'bootstrap/dist/css/bootstrap.min.css';
import Button from 'react-bootstrap/Button';
import Form from 'react-bootstrap/Form';
import urbanlogo from '../../Assets/urbanlogo.jpg'; // Update path as necessary
import './Headernav.css';
import axios from 'axios';
 
const MultiStepForm = ({ onClose, item }) => {
  const [currentCaseIndex, setCurrentCaseIndex] = useState(0);
 
  const cases = [
    {
      heading: "Course Platform",
      fields: (
        <>
          <Form.Group controlId="courseType">
            <Form.Label style={{ color: "black", fontSize: "17px" }}>Course Platform</Form.Label>
            <Form.Control
              type="text"
              name="courseType"
              value="Select Course Type"
              color='gray'
              readOnly
            />
          </Form.Group>
          <Form.Group controlId="studentName">
            <Form.Label style={{ color: 'black', fontSize: "17px" }}>Training Preferences</Form.Label>
            <Form.Control type="text" placeholder="Enter your preferences" />
          </Form.Group>
        </>
      ),
    },
    {
      heading: "Learning Path",
      fields: (
        <>
          <Form.Group controlId="studentMessage">
            <Form.Label style={{ color: 'black', fontSize: "17px" }}>Learning Path</Form.Label>
            <Form.Control as="textarea" rows={2} placeholder="Enter your Learning path" style={{ height: '40px' }} />
          </Form.Group>
        </>
      ),
    },
    {
      heading: "Plan to Start",
      fields: (
        <>
          <Form.Group controlId="studentStart">
            <Form.Label style={{ color: 'black', fontSize: "17px" }}>Plan to Start</Form.Label>
            <Form.Control as="textarea" rows={2} placeholder="Enter your start date" style={{ height: '40px' }} />
          </Form.Group>
        </>
      ),
    },
    {
      heading: "Additional Information",
      fields: (
        <>
          <Form.Group controlId="additionalInfo">
            <Form.Label style={{ color: 'black', fontSize: "17px" }}>Additional Information</Form.Label>
            <Form.Control type="text" placeholder="Enter any additional information" />
          </Form.Group>
        </>
      ),
    },
    {
      heading: "Comments",
      fields: (
        <>
          <Form.Group controlId="comments">
            <Form.Label style={{ color: 'black', fontSize: "17px" }}>Comments</Form.Label>
            <Form.Control as="textarea" rows={2} placeholder="Any comments or questions?" style={{ height: '40px' }} />
          </Form.Group>
        </>
      ),
    },
  ];
 
  const handleNext = () => {
    if (currentCaseIndex < cases.length - 1) {
      setCurrentCaseIndex(currentCaseIndex + 1);
    }
  };
 
  const handlePrevious = () => {
    if (currentCaseIndex > 0) {
      setCurrentCaseIndex(currentCaseIndex - 1);
    }
  };
 
  return (
    <Form>
      <h2 style={{ color: 'black' }}>
        {item.heading || `${item.Sub_topics} Class Details`}
      </h2>
      {cases[currentCaseIndex].fields}
 
      <div style={{ marginTop: '20px' }}>
        <Button variant="secondary" onClick={handlePrevious} disabled={currentCaseIndex === 0}>
          Previous
        </Button>
        <Button variant="primary" onClick={handleNext} disabled={currentCaseIndex === cases.length - 1}>
          Next
        </Button>
        {currentCaseIndex === cases.length - 1 && (
          <Button variant="success" onClick={onClose} style={{ marginLeft: '10px' }}>
            Submit
          </Button>
        )}
      </div>
    </Form>
  );
};
function Menusideabar() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState(null);
  const [activeDropdownItem, setActiveDropdownItem] = useState(null);
  const [formContent, setFormContent] = useState(null);
 
  // States for storing the fetched data for each category
  const [onlineClasses, setOnlineClasses] = useState([]);
  const [itCourses, setItCourses] = useState([]);
  const [hobbyClasses, setHobbyClasses] = useState([]);
  const [languages, setLanguages] = useState([]);
  const [tuitionSubcategories, setTuitionSubcategories] = useState([]);
  const [examCoaching, setExamCoaching] = useState([]);
  const [isTop, setIsTop] = useState(true); // State to manage navbar background change on scroll
  const toggleSidebar = () => {
    setIsSidebarOpen(!isSidebarOpen);
  };
 
  // Function to toggle the visibility of dropdown menus
  const toggleDropdown = (dropdown) => {
    setOpenDropdown(openDropdown === dropdown ? null : dropdown);
  };
 
  // Function to handle the click event and display the appropriate form
  const handleDropdownItemClick = (item, category) => {
    setActiveDropdownItem(item);
    setFormContent(<MultiStepForm onClose={closeForm} item={item} />
    );
  };
 
  // Function to close the form
  const closeForm = () => {
    setActiveDropdownItem(null);
    setFormContent(null);
  };
 
  // Button style for different states
  const buttonStyle = {
    height: '50px',
    width: '150px',
    border: 'none',
    backgroundColor: isTop ? '#f8f9fa' : '#32A9FE',
    color: 'black',
    marginRight: '10px',
    marginTop: '15px',
    fontSize: '15px',
  };
 
  // Effect to handle the scroll event and change navbar background
  useEffect(() => {
    const handleScroll = () => {
      setIsTop(window.scrollY < 50);
    };
 
    document.addEventListener('scroll', handleScroll);
 
    return () => {
      document.removeEventListener('scroll', handleScroll);
    };
  }, []);
 
  // Function to fetch data from the server for each category
  const fetchData = async (endpoint, setState) => {
    try {
      const response = await axios.get(`http://localhost:3002/api/subcategories/${endpoint}`);
      setState(response.data);
    } catch (err) {
      console.error(`Error fetching ${endpoint}:`, err);
    }
  };
 
  // Effect to fetch data on component mount
  useEffect(() => {
    fetchData('Tuitions', setTuitionSubcategories);
    fetchData('Languages', setLanguages);
    fetchData('Hobby Classes', setHobbyClasses);
    fetchData('IT Courses', setItCourses);
    fetchData('Exam Coaching', setExamCoaching);
 
    // Fetching the online classes
    const fetchOnlineClasses = async () => {
      try {
        const response = await axios.get('http://localhost:3002/api/categories');
        setOnlineClasses(response.data);
      } catch (err) {
        console.error('Error fetching online classes:', err);
      }
    };
 
    fetchOnlineClasses();
  }, []);
 
  return (
    <div style={{
      backgroundImage: 'url(https://images5.alphacoders.com/337/thumb-1920-337386.jpg)', // Replace with your image URL
      backgroundSize: 'cover',
      backgroundPosition: 'center',
      minHeight: '100vh',
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center'
    }}>
      <Navbar
        collapseOnSelect
        expand="lg"
        className={isTop ? 'navbar-dark fixed-top' : 'navbar-light fixed-top'}
        style={{
          backgroundColor: isTop ? '#CCEAF4' : 'white',
          width: '100%',
          position: 'absolute',
          top: 0,
          zIndex: 100
        }}
      >
        <Container>
          <Navbar.Brand href="#home" style={{ color: 'black', fontSize: '35px', fontFamily: '-moz-initial' }}>
            <img className='urbanlogo' src={urbanlogo} style={{ width: '170px', borderRadius: '5px' }} alt="Urban Logo" />
          </Navbar.Brand>
          <Navbar.Toggle aria-controls="responsive-navbar-nav" />
          <Navbar.Collapse id="responsive-navbar-nav" className="justify-content-end">
            <Nav>
              {[
                { title: 'Online Classes', items: onlineClasses, category: 'Online Classes' },
                { title: 'Tuition', items: tuitionSubcategories, category: 'Tuition' },
                { title: 'Languages', items: languages, category: 'Languages' },
                { title: 'Hobby Classes', items: hobbyClasses, category: 'Hobby Classes' },
                { title: 'IT Courses', items: itCourses, category: 'IT Courses' },
                { title: 'Exam Coaching', items: examCoaching, category: 'Exam Coaching' }
              ].map(({ title, items, category }) => (
                <NavDropdown
                  key={category}
                  title={<span className="dropdown-title">{title}</span>}
                  show={openDropdown === category}
                  onClick={() => toggleDropdown(category)}
                  className='colums'
                >
                  <div className="dropdown-columns">
                    <div className="column">
                      {items.length > 0 ? (
                        items.map(item => (
                          <NavDropdown.Item key={item.id} onClick={() => handleDropdownItemClick(item, category)}>
                            {item.Courses || item.Sub_topics}
                          </NavDropdown.Item>
                        ))
                      ) : (
                        <NavDropdown.Item disabled>No {title} Available</NavDropdown.Item>
                      )}
                    </div>
                  </div>
                </NavDropdown>
              ))}
            </Nav>
          </Navbar.Collapse>
        </Container>
      </Navbar>
 
      {/* Form Container */}
      <div
        className="form-container"
        style={{
          backgroundColor: 'rgba(255, 255, 255, 0.9)',
          padding: '30px',
          borderRadius: '10px',
          boxShadow: '0 4px 8px rgba(0, 0, 0, 0.1)',
          width: '50%',
          textAlign: 'center',
          margin: 'auto',
          position: 'absolute',
          top: '20%',
          left: '50%',
          transform: 'translateX(-50%)'
        }}
      >
        {activeDropdownItem && (
          <h2 style={{ color: 'black' }}>{activeDropdownItem.subject || activeDropdownItem.language || activeDropdownItem.hobby || activeDropdownItem.education}</h2>
        )}
        {formContent}
      </div>
    </div>
  );
}
 
export default Menusideabar;
 

