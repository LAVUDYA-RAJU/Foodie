import React, { useState } from 'react';
import './Demo.css';
import { Link } from 'react-router-dom';
import Headernav from '../Mainpage/Headernav';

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
      <Headernav /><br /><br /><br />
      <div className="demo-wrapper">
        {step === 1 && (
          <form className="demo-step demo-step-one" onSubmit={handleContinue}>
            <span className="demo-title">Sign-up to Book a Free Demo Class</span>
            <div className="demo-form-group">
              <label htmlFor="fullName" className="demo-label">Full Name</label>
              <input
                id="fullName"
                type="text"
                placeholder="Enter your full name"
                className="demo-input"
              />
            </div>
            <div className="demo-form-group">
              <label htmlFor="email" className="demo-label">Email</label>
              <input
                id="email"
                type="email"
                placeholder="Enter your email"
                className="demo-input"
              />
            </div>
            <div className="demo-form-group">
              <label htmlFor="mobileNumber" className="demo-label">Mobile number</label>
              <div className="demo-mobile-group">
                <select id="countryCode" className="demo-select" style={{ width: 'auto', marginRight: '0.625em' }}>
                  <option value="+91">India(+91)</option>
                  <option value="+1">USA(+1)</option>
                  <option value="+44">UK(+44)</option>
                </select>
                <input
                  id="mobileNumber"
                  type="text"
                  placeholder="Enter your mobile number"
                  className="demo-input"
                  value={mobileNumber}
                  onChange={(e) => setMobileNumber(e.target.value)}
                />
              </div>
            </div>
            <button
              type="submit"
              className="demo-button"
            >
              Continue
            </button>
            <p className="demo-footer">
              By Signing up, you agree to our <a href="#terms">Terms of Use</a> and <a href="#privacy">Privacy Policy</a>
            </p>
          </form>
        )}
        {step === 2 && (
          <form className="demo-step demo-step-two" onSubmit={handleSubmit}>
            <span className="demo-title">Verify your Mobile Number</span>
            <div className="demo-form-group">
              <label htmlFor="mobileNumberVerify" className="demo-label">Mobile number</label>
              <div className="demo-mobile-group">
                <select id="countryCodeVerify" className="demo-select" style={{ width: 'auto', marginRight: '0.625em' }} disabled>
                  <option value="+91">India(+91)</option>
                  <option value="+1">USA(+1)</option>
                  <option value="+44">UK(+44)</option>
                </select>
                <input
                  id="mobileNumberVerify"
                  type="text"
                  className="demo-input"
                  placeholder="Enter your mobile number"
                  value={mobileNumber}
                  readOnly
                />
              </div>
            </div>
            <button
              type="submit"
              className="demo-button"
            >
              <Link to='/teachercards' style={{ textDecoration: 'none', color: 'white' }}>Submit</Link>
            </button>
            <p className="demo-footer">
              By Signing up, you agree to our <a href="#terms">Terms of Use</a> and <a href="#privacy">Privacy Policy</a>
            </p>
          </form>
        )}
      </div>
    </div>
  );
};

export default SignUpForm;
