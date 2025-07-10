import React from "react";
import './home.css';
import student6 from '../../Assets/student6.jpg';
import student9 from '../../Assets/student9.jpg';
import teacher1 from '../../Assets/teacher1.jpg';
import dancing from '../../Assets/dancing.jpg';
import teacher3 from '../../Assets/teacher3.jpg';
import teacher4 from '../../Assets/teacher4.png';
import teacher5 from '../../Assets/teacher5.jpg';
import teacher6 from '../../Assets/teacher6.png';
import logo5 from '../../Assets/logo5.png';
import icon1 from '../../Assets/icon1.jpg';
import icon2 from '../../Assets/icon2.jpg';
import icon3 from '../../Assets/icon3.jpg';
import { Card, Button, Container, Row, Col } from 'react-bootstrap';
import TopNav from "../Mainpage/TopNav";
import Explore from "../Mainpage/Explore";
import Footer from '../Mainpage/Footer';
import Carousel from 'react-multi-carousel';
import 'react-multi-carousel/lib/styles.css';
import { Link } from "react-router-dom";





const Homepage = () => {
  const responsive = {
    superLargeDesktop: {
      breakpoint: { max: 4000, min: 1024 },
      items: 3,
      slidesToSlide: 3
    },
    desktop: {
      breakpoint: { max: 1024, min: 768 },
      items: 2,
      slidesToSlide: 2
    },
    tablet: {
      breakpoint: { max: 768, min: 464 },
      items: 1,
      slidesToSlide: 1
    },
    mobile: {
      breakpoint: { max: 464, min: 0 },
      items: 1,
      slidesToSlide: 1
    }
  };
  const cardData = [
    {
      imgSrc: teacher1,
      title: "Class 12 Tuition - Physics by Sreeja",
      reviews: 521,
      text: "Sun, 21 Jul at 11:00am",
    },
    {
      imgSrc: dancing,
      title: "Dance classes by - Vinay Raj Katakam",
      reviews: 671,
      text: "Sun, 21 Jul at 11:00am IST",
    },
    {
      imgSrc: teacher3,
      title: "Class 11 Tuition - Maths by  Swathi",
      reviews: 311,
      text: "Sun, 21 Jul at 12:00pm",
    }
  ];
  const reviewData = [
    {
      imgSrc: teacher6,
      title: 'Sita',
      review: "Great demo class, encouraging, supportive, and made the subject enjoyable! really patient and great teaching skills!",
    },
    {
      imgSrc: teacher4,
      title: 'Ramu',
      review: "he is an amazing teacher, guiding my daughter well thanks to his. Your efforts are commendable he is very disciplined.",
    },
    {
      imgSrc: teacher5,
      title: 'Nirmala',
      review: "Nirmala ma'am explains very complex topics in a simplified way and makes the topic crystal clear. Best educator.",
    },
  ];
  
  const carouselResponsiveSettings = {
    desktop: {
      breakpoint: { max: 3000, min: 1024 },
      items: 3,
    },
    tablet: {
      breakpoint: { max: 1024, min: 464 },
      items: 2,
    },
    mobile: {
      breakpoint: { max: 464, min: 0 },
      items: 1,
    },
  };
    return ( 
      <div style={{overflowX:'hidden'}}>
      <TopNav/>
      <div className='urbanpro-learning-platform'>
      <Container className="my-4">
        <Row className="align-items-center">
          <Col md={6}>
            <h3>Join Live Online or Offline Classes with the best Tutors</h3>
            <p>
              With technology, Indian education is set to become more personalized, efficient, and successful. This technological progress promises to make education more efficient and productive, helping students and instructors to succeed in the digital era.
            </p> <br />
            <div className="d-flex">
             <Link to='/loginpage'> <Button variant="primary" className="me-2">Enroll</Button></Link>
              <Link to='/find'><Button variant="primary">Book A Demo Class</Button></Link>
            </div>
          </Col>
          <Col md={6}>
            <img src={student6} alt="Student" className="image-right-learningstd"/>
          </Col>
        </Row>
      </Container>
    </div>
        


    <div className='urbanpro-learning-platform-cards'>
      <Container fluid className="my-4">
        <h4 className="text-center">Experience UrbanPro Live Classes</h4> <br />
        <Carousel responsive={responsive}>
          {cardData.map((card, index) => (
            <Card key={index} className="mb-4 mx-2">
              <Row className="g-0">
                <Col md={4}>
                  <Card.Img src={card.imgSrc} className="teachers-images" alt="..." />
                </Col>
                <Col md={8}>
                  <Card.Body>
                    <Card.Title>{card.title}</Card.Title>
                    <div>
                      <i className="fas fa-star"></i>
                      <i className="fas fa-star"></i>
                      <i className="fas fa-star"></i>
                      <i className="fas fa-star"></i>
                      <i className="far fa-star"></i>
                      <p>({card.reviews} reviews)</p>
                    </div>
                    <Card.Text>{card.text}</Card.Text>
                    <Button variant="primary">Register Now</Button>
                  </Card.Body>
                </Col>
              </Row>
            </Card>
          ))}
        </Carousel>
      </Container>
    </div>
    <Explore/>
    <div className="homepage-container">
    <h2 className="text-center">How UrbanPro Works?</h2>
    <div className="work-sections">
        <div className="work-block">
            <p className="title" style={{color:'black',fontSize:'20px'}}>1. Book a Demo</p>
            <img src={icon1} alt="Book a Demo" className="icon"/>
            <p className="description">Book a Free Demo Class with a Tutor.</p>
        </div>
        <div className="work-block">
            <p className="title" style={{color:'black',fontSize:'20px'}}>2. Join LIVE Demo Class</p>
            <img src={icon2} alt="Join LIVE Demo Class" className="icon"/>
            <p className="description">Attend the Demo class as scheduled.</p>
        </div>
        <div className="work-block">
            <p className="title" style={{color:'black',fontSize:'20px'}}>3. Pay and Start</p>
            <img src={icon3} alt="Pay and Start" className="icon"/>
            <p className="description">Use UrbanPro SecurePay to pay and start your Classes.</p>
        </div>
    </div>
    <div className="text-center">
       <Link to='/find'> <Button className="btn btn-primary" type="submit">Get Started</Button></Link>
    </div>
</div><br />
    <div className="review-container">
      <div className="review-heading">
        <h4>Recent Reviews from Students</h4>
      </div>
      <Container fluid className="review-cards-container">
        <Carousel responsive={carouselResponsiveSettings} className="review-carousel">
          {reviewData.map((review, index) => (
            <Card key={index} className="review-card">
              <Row className="g-0">
                <Col md={4}>
                  <Card.Img src={review.imgSrc} alt={review.title} />
                </Col>
                <Col md={8}>
                  <Card.Body>
                    <Card.Title>{review.title}</Card.Title>
                    <div className="review-stars">
                      <i className="fas fa-star"></i>
                      <i className="fas fa-star"></i>
                      <i className="fas fa-star"></i>
                      <i className="fas fa-star"></i>
                      <i className="far fa-star"></i>
                    </div>
                    <Card.Text>{review.review}</Card.Text>
                  </Card.Body>
                </Col>
              </Row>
            </Card>
          ))}
        </Carousel>
      </Container>
    </div>

    <Container className="teach-section my-4">
  <Row className="align-items-center">
    <Col md={6} className="teach-info">
      <h3>Looking to teach?</h3>
      <p>
        Join UrbanPro and connect with more than 55 Lakh students on the platform. Create a strong profile and grow your network.
      </p>
      <div className="button-group d-flex">
        <Link to='/signuppage'><Button variant="primary">Signup as Tutor</Button></Link>
      </div>
    </Col> 
    <Col md={6} className="teach-image text-center">
      <img src={student9} alt="Student" className="responsive-img"/>
    </Col>
  </Row>
</Container>

        <Footer/>
        </div>
     );
}
 
export default Homepage;