import React, { useState } from 'react';
import './SignUpForm.css';
import { Link } from 'react-router-dom';
import Headernav from '../Mainpage/Headernav';
import Card from 'react-bootstrap/Card';
import { Radio } from '@mui/material';
import TaskAltIcon from '@mui/icons-material/TaskAlt';
 
const SignUpForm = () => {
  const [step, setStep] = useState(1);
  const [mobileNumber, setMobileNumber] = useState('');
  const [otp, setOtp] = useState('');

  const handleContinue = (e) => {
    e.preventDefault();
    setStep(2);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('OTP submitted:', otp);
    setStep(3);
  };

  return (
    <div>
    <Headernav/>
    <div className="signup-wrapper">
      {step === 1 && (
        <form className="signup-step signup-step-one" onSubmit={handleContinue}>
          <span className="signup-title">Sign-up to Book a Free Demo Class</span>
          <div className="signup-form-group">
            <label htmlFor="fullName" className="signup-label">Full Name</label>
            <input
              id="fullName"
              type="text"
              placeholder="Enter your full name"
              className="signup-input"
            />
          </div>
          <div className="signup-form-group">
            <label htmlFor="email" className="signup-label">Email</label>
            <input
              id="email"
              type="email"
              placeholder="Enter your email"
              className="signup-input"
            />
          </div>
          <div className="signup-form-group">
            <label htmlFor="mobileNumber" className="signup-label">Mobile number</label>
            <div className="signup-mobile-group">
              <select id="countryCode" className="signup-select" style={{ width: 'auto', marginRight: '0.625em' }}>
                <option value="+91">India(+91)</option>
                <option value="+1">USA(+1)</option>
                <option value="+44">UK(+44)</option>
              </select>
              <input
                id="mobileNumber"
                type="text"
                placeholder="Enter your mobile number"
                className="signup-input"
                value={mobileNumber}
                onChange={(e) => setMobileNumber(e.target.value)}
              />
            </div>
          </div>
          <button
            type="submit"
            className="signup-button"
          >
            Continue
          </button>
          <p className="signup-footer">
            By Signing up, you agree to our <a href="#terms">Terms of Use</a> and <a href="#privacy">Privacy Policy</a>
          </p>
        </form>
      )}
      {step === 2 && (
          <div style={{ textAlign: 'center' }}>
    <h1>Please Select The Option to Continue</h1>
    <h3>A One Time Registration Payable to become a Tutor </h3>
   <div className="d-flex " style={{marginLeft:'120px'}}>
      <Card className="hover-card" style={{ width: '28rem', height:'450px',  textAlign:'left' }}>
      <Card.Title style={{ backgroundColor: 'lightblue', height: '100px', display: 'flex', alignItems: 'center', justifyContent: 'center', }}>$ 0</Card.Title>
        <Card.Body style={{ textAlign:'left'}}>
          <Card.Text style={{ textAlign:'left'}}>
          <p>Bring your own Student to teach</p>
          <p>Free tools for teaching online and self promotion </p>
          <p>Training and Product support</p>
          </Card.Text>
        </Card.Body>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center' , backgroundColor: 'lightblue',}}>
          <Radio ></Radio>
          <p style={{marginBottom:'2px'}}>Select</p>
        </div>
      </Card>
 
      <Card className="hover-card" style={{ width: '28rem', height:'450px', marginLeft:'10px', textAlign:'left'}}>
      <Card.Title style={{ backgroundColor: 'Yellow', textAlign:'left', height: '100px', display: 'flex', alignItems: 'center', justifyContent: 'center', }}>$ 500</Card.Title>
        <Card.Body>
          <Card.Title><TaskAltIcon color = "primary"/><>Find Student To Teach</></Card.Title>
          <Card.Text style={{ textAlign:'left'}}>
           <h3><TaskAltIcon color = "primary"/>All Benefits of a Basic Tutor Account </h3>
           <p><TaskAltIcon color = "primary"/>Respond to Student Enquiries </p>
           <p><TaskAltIcon color = "primary"/>Demo Requests from Student </p>
           <p><TaskAltIcon color = "primary"/>Rank higher among other Tutor </p>
           <p><TaskAltIcon color = "primary"/>Become a Top Tutor partner and earn more </p>
          </Card.Text>
        </Card.Body>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center' , backgroundColor: 'Yellow',}}>
          <Radio ></Radio>
          <p style={{marginBottom:'2px'}}>Select</p>
        </div>
      </Card>
    </div>
    </div>
        )}
      {/* {step === 3 && <TeacherCards />} */}
    </div>
    </div>
  );
};

export default SignUpForm;
