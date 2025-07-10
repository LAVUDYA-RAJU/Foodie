import 'bootstrap/dist/css/bootstrap.min.css';
import React from 'react';
import './Footer.css';
import ReadMoreReadLess from './ReadMoreReadLess'; // Import the component
import { FaFacebookF, FaInstagram, FaTwitter } from 'react-icons/fa';
import logo from "../Assets/logo.png";

const locations = [
  "Bangalore", "Chennai", "Delhi", "Hyderabad", "Mumbai", "Pune", "Kolkata", "Gurgaon", "Ahmedabad", "Noida", "Canada", "USA", "UAE", "Australia"
];

const Footer = () => {
  const text = "UrbanPro.com is India's largest network of most trusted tutors and institutes. Over 55 lakh students rely on UrbanPro.com, to fulfill their learning requirements across 1,000+ categories. Using UrbanPro.com, parents, and students can compare multiple Tutors and Institutes and choose the one that best suits their requirements.More than 7.5 lakh verified Tutors and Institutes are helping millions of students every day and growing their tutoring business on UrbanPro.com. Whether you are looking for a tutor to learn mathematics, a German language trainer to brush up your German language skills or an institute to upgrade your IT skills, we have got the best selection of Tutors and Training Institutes for you.";

  return (
    <footer className="bg-light text-lg-start footer">
      <div className="container p-4">
        <div className="row position-relative">
          <div className="col-lg-12 col-md-12 mb-4 mb-md-0">
            <img src={logo} className='imglogo'/>
            <h5 className="text-uppercase mt-4 about">About</h5>
            <ul className="list-unstyled mb-0 d-flex flex-wrap aboutus">
              <li><a href="#!" className="text-dark">About UrbanPro.com</a></li>
              <li><a href="#!" className="text-dark">Terms of Use</a></li>
              <li><a href="#!" className="text-dark">Privacy Policy</a></li>
            </ul>
          </div>
          <div className='col-lg-12 p-2 footericons mt-2'>
             <a href="#!" className="text-dark m-2 facebook"><FaFacebookF /></a>
             <a href="#!" className="text-dark m-2 insta"><FaInstagram /></a>
             <a href="#!" className="text-dark m-2 twitter"><FaTwitter /></a>
          </div>
          <div className="col-lg-12 col-md-12 mb-4 mb-md-0 mt-3 text-white">
            <h5 className="text-uppercase location">Locations</h5>
            <ul className="list-unstyled d-flex flex-wrap justify-content-spacearound places">
              {locations.map((location, index) => (
                <li key={index} className="m-2">
                  <a href="#!" className="text-dark">{location}</a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
      <div className="p-3 text-dark text-center text-white">
        <ReadMoreReadLess text={text} maxLength={100} />
        <small>ThinkVidya Learning Pvt Ltd © 2010-2024 All Rights Reserved</small>
      </div>
    </footer>
  );
};

export default Footer;