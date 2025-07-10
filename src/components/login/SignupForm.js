import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './SignupForm.css';
import stu4 from '../../Assets/stu4.jpg';
import kit2 from '../../Assets/kit2.jpg';
import Find from './Find'; 
import { Button } from 'react-bootstrap';

const SignupForm = () => {
  const navigate = useNavigate();
  const [showFind, setShowFind] = useState(false); 

  const handleCreateProfile = () => {
    navigate('/SignupPage');
  };

  const handlePostRequirement = () => {
    setShowFind(true); 
  };

  return (
    <div className="signup-containerS">
      <div className="background-overlay">
        {!showFind ? (
          <form className="signup-form">
            <h2 className="form-title">What are you looking for?</h2>
            <div className="content-container">
              <div className="image-wrapper">
                <img src={kit2} alt="Kit2" className="side-image" />
                <p style={{color:'black'}}>Tutor</p>
                <Button variant="primary" onClick={handleCreateProfile}>Create your profile</Button>
              </div>
              <div className="or-section">
                <div className="line"></div>
                <span className="or-text">Or</span>
                <div className="line"></div>
              </div>
              <div className="image-wrapper">
                <img src={stu4} alt="Stu4" className="side-image" />
                <p style={{color:'black'}}>student</p>
                <Button variant="primary" onClick={handlePostRequirement}>Post your Requirement</Button>
              </div>
            </div>
          </form>
        ) : (
          <div className="find-content">
            <Find />    
          </div>
        )}
      </div>
    </div>
  );
};

export default SignupForm;
