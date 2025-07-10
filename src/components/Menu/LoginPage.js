import React from 'react'
import Button from 'react-bootstrap/Button';
import Container from 'react-bootstrap/Container';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import Offcanvas from 'react-bootstrap/Offcanvas';
import './Loginpage.css'
import urbanpro1 from '../../Assets/image.jpeg';
import Dropdown from 'react-bootstrap/Dropdown';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import DropdownHeader from 'react-bootstrap/esm/DropdownHeader';

function LoginPage() {
  return (
    <>
    {[false].map((expand) => (
      <Navbar key={expand} expand={expand} className="bg-body mb-3 position-relative navbar1">
        <Container className='container1'>
          <Navbar.Brand href="#"> <img src={urbanpro1} className="urbanpro-img" alt=""img/></Navbar.Brand>
          <Dropdown className="dropdown">
            <Dropdown.Toggle variant="white" id="dropdown-basic" className="position-relative">Online Classes</Dropdown.Toggle>
            
            <Dropdown.Menu className='dropcontent'>
             <Row>
                <Col className=''>
                  <DropdownHeader className='text-dark droptitle'>Tution</DropdownHeader>
                   <Dropdown.Item href="#/action-1" className='dropitem'>Class 12 Tuition</Dropdown.Item>
                   <Dropdown.Item href="#/action-2" className='dropitem'>Class 11 Tuition</Dropdown.Item>
                   <Dropdown.Item href="#/action-3" className='dropitem'>Class 10 Tuition</Dropdown.Item>
                   <Dropdown.Item href="#/action-2" className='dropitem'>Class 9 Tuition</Dropdown.Item>
                   <Dropdown.Item href="#/action-3" className='dropitem'>Class 8 Tuition</Dropdown.Item>
                </Col>
                <Col className='column'>
                  <br/>
                   <Dropdown.Item href="#/action-1">Class 7 Tuition</Dropdown.Item>
                   <Dropdown.Item href="#/action-2">Class 6 Tuition</Dropdown.Item>
                   <Dropdown.Item href="#/action-3">Class I-V Tuition</Dropdown.Item>
                   <Dropdown.Item href="#/action-2">BCom Tuition</Dropdown.Item>
                   <Dropdown.Item href="#/action-3">BTech Tuition</Dropdown.Item>
                </Col>
                <Col className='column'>
                   <DropdownHeader className='text-dark droptitle'>Languages</DropdownHeader>
                   <Dropdown.Item href="#/action-1">Spoken English</Dropdown.Item>
                   <Dropdown.Item href="#/action-2">IELTS</Dropdown.Item>
                   <Dropdown.Item href="#/action-3">TOEFL</Dropdown.Item>
                </Col>
                <Col>
                   <DropdownHeader className='text-dark droptitle'>Hobbies</DropdownHeader>
                   <Dropdown.Item href="#/action-1">Singing</Dropdown.Item>
                   <Dropdown.Item href="#/action-2">Yoga</Dropdown.Item>
                   <Dropdown.Item href="#/action-3">Dance</Dropdown.Item>
                   <Dropdown.Item href="#/action-2">Guitar</Dropdown.Item>
                </Col>
              </Row>
            </Dropdown.Menu>
          </Dropdown>
          <Dropdown className="dropdown">
            <Dropdown.Toggle variant="white" id="dropdown-basic" className="position-relative">Tution</Dropdown.Toggle>
            
            <Dropdown.Menu className='dropcontent1'>
              <Row>
                <Col>
                   <DropdownHeader className='text-dark droptitle'>School</DropdownHeader>
                   <Dropdown.Item href="#/action-1">Class 12 Tuition</Dropdown.Item>
                   <Dropdown.Item href="#/action-2">Class 11 Tuition</Dropdown.Item>
                   <Dropdown.Item href="#/action-3">Class 10 Tuition</Dropdown.Item>
                   <Dropdown.Item href="#/action-2">Class 9 Tuition</Dropdown.Item>
                   <Dropdown.Item href="#/action-3">Class 8 Tuition</Dropdown.Item>
                </Col>
                <Col className='column'>
                   <br/>
                   <Dropdown.Item href="#/action-1">Class 7 Tuition</Dropdown.Item>
                   <Dropdown.Item href="#/action-2">Class 6 Tuition</Dropdown.Item>
                   <Dropdown.Item href="#/action-3">Class 1 to 5 Tuition</Dropdown.Item>
                   <Dropdown.Item href="#/action-2">Nursery-KG Tuition</Dropdown.Item>
                </Col>
                <Col className='column'>
                  <DropdownHeader className='text-dark droptitle'>College</DropdownHeader>
                   <Dropdown.Item href="#/action-1">BTech Tuition</Dropdown.Item>
                   <Dropdown.Item href="#/action-2">BCom Tuition</Dropdown.Item>
                   <Dropdown.Item href="#/action-3">Engineering Diploma Tuition</Dropdown.Item>
                   <Dropdown.Item href="#/action-2">BBA Tuition</Dropdown.Item>
                   <Dropdown.Item href="#/action-3">BSc Tuition</Dropdown.Item>
                </Col>
                <Col>
                  <DropdownHeader className='text-dark droptitle'>Subject</DropdownHeader>
                   <Dropdown.Item href="#/action-1">Mathematics</Dropdown.Item>
                   <Dropdown.Item href="#/action-2">English</Dropdown.Item>
                   <Dropdown.Item href="#/action-3">Science</Dropdown.Item>
                   <Dropdown.Item href="#/action-2">Physics</Dropdown.Item>
                   <Dropdown.Item href="#/action-3">Hindi</Dropdown.Item>
                </Col>
              </Row>
            </Dropdown.Menu>
          </Dropdown>
          <Dropdown className="dropdown">
            <Dropdown.Toggle variant="white" id="dropdown-basic" className="position-relative">Languages</Dropdown.Toggle>
            
            <Dropdown.Menu className='dropcontent2'>
              <Row>
                <Col>
                   <Dropdown.Item href="#/action-1">Telugu Language</Dropdown.Item>
                   <Dropdown.Item href="#/action-2">Hindi Language</Dropdown.Item>
                   <Dropdown.Item href="#/action-2">English Language</Dropdown.Item>
                </Col>
              </Row>
            </Dropdown.Menu>
          </Dropdown>
          <Dropdown className="dropdown">
            <Dropdown.Toggle variant="white" id="dropdown-basic" className='dropbar'>Hoby Classes</Dropdown.Toggle>
            
            <Dropdown.Menu className='dropcontent3'>
              <Row>
                <Col>
                   <Dropdown.Item href="#/action-1">Dance</Dropdown.Item>
                   <Dropdown.Item href="#/action-2">Singing</Dropdown.Item>
                </Col>
              </Row>
            </Dropdown.Menu>
          </Dropdown>
          <Dropdown className="dropdown">
            <Dropdown.Toggle variant="white" id="dropdown-basic">IT Courses</Dropdown.Toggle>
            
            <Dropdown.Menu className='dropcontent4'>
              <Row>
                <Col>
                   <Dropdown.Item href="#/action-1">Python Training</Dropdown.Item>
                   <Dropdown.Item href="#/action-2">Java Training</Dropdown.Item>
                </Col>
              </Row>
            </Dropdown.Menu>
          </Dropdown>
          
          <Navbar.Toggle aria-controls={`offcanvasNavbar-expand-${expand}`} className='hamburger' />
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
                <Nav.Link href="Askanswer">Ask & Answer</Nav.Link>
                <Dropdown.Divider />
                <Nav.Link href="SuccessStories">Success Stories</Nav.Link>
                <Dropdown.Divider />
                <Nav.Link href="Paidcourses">Paid Courses</Nav.Link>
                <Dropdown.Divider />
                <Nav.Link href="#action2">Free Classes</Nav.Link>
                <Dropdown.Divider />
                <Nav.Link href="Tutionclasses">Tuition & Classes Fees</Nav.Link>
                <Dropdown.Divider />
                <Nav.Link href="Writereview">Write a Review</Nav.Link>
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
 
export default LoginPage;