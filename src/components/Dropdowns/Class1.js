import React, { useState } from 'react';
import Button from 'react-bootstrap/Button';
import './Class1.css';
import { Form } from 'react-bootstrap';
import 'bootstrap/dist/css/bootstrap.min.css';
import Headernav from '../Mainpage/Headernav';
import SignUpForm from './SignUpForm';

const Class1 = () => {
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

    const [currentIndex, setCurrentIndex] = useState(0);
 const toggleContent = () => {
        setCurrentIndex((currentIndex + 1) % 8);
    };
    const history = () => {
      setCurrentIndex((currentIndex - 1) % 8);
    }
  const renderContent = () => {
        switch (currentIndex) {
            case 0:
        return (

                        <div className='headingsection-onlineclasses'>
                        <h3 className="heading">What is your location?</h3>
                        <input type="text" className="input" placeholder="Enter Your Location or Pin code"/>
                        <p className="paragraph">Are you outside india?</p>
                        <p className="Tutor-para">Are you a Tutor?</p>
                    <p className="create-para">Create Free Profile</p>
                     </div>
         );

             case 1:
                return (
                        <div className='headingsection-onlineclasses'>
     <h3 className="heading1">Which board of education are you looking for?</h3>
                <Form>
          {['radio'].map((type) => (
        <div key={`reverse-${type}`} className="mb-3">
          <div>
            <Form.Check
              reverse
              label="CBSE"
              name="group1"
              type={type}
              id={`reverse-${type}-6`}
              className="custom-radio"
             />
             <Form.Check
              reverse
              label="STATE"
              name="group1"
              type={type}
              id={`reverse-${type}-7`}
              className="custom-radio"
             />
          </div>
        </div>
    ))}
    </Form>
</div>
 );

            case 2:
                return (
                    <div className='headingsection-onlineclasses'>

                        <h3 className="heading1">Which of the following ISC/ICSE subjects do you require tuition for?</h3>

                         <input class="search-bar" type="text" placeholder="Search" aria-label="Search"/>

                         <Form>
          {['radio'].map((type) => (
        <div key={`reverse-${type}`} className="mb-3">

          <Form.Check
              reverse
              label="English"
              name="group1"
              type={type}
              id={`reverse-${type}-6`}
              className="custom-radio"
             />
             <Form.Check
              reverse
              label="Hindi"
              name="group1"
              type={type}
              id={`reverse-${type}-7`}
              className="custom-radio"
             />
             </div>

      ))}
    </Form>
    </div>
                );

                case 3:
                  return (
                      <div className='headingsection-onlineclasses'>
    <h3 className='heading1'>Are you looking for Private or Group Classes?</h3><Form>
  {['radio'].map((type) => (
  <div key={`reverse-${type}`} className="mb-3">
  <div>

  <Form.Check
              reverse
              label="PrivateTutions"
              name="group1"
              type={type}
              id={`reverse-${type}-6`}
              className="custom-radio"
             />
             <Form.Check
              reverse
              label="GroupClasses"
              name="group1"
              type={type}
              id={`reverse-${type}-7`}
              className="custom-radio"
             />
      </div>
  </div>

  ))}
  </Form>
</div>
             );

                  case 4:
                  return (
                      <div className='headingsection-onlineclasses'>
                        <h3 className="heading1">What is the maximum fee that you are willing to pay?</h3>
                          <p className="select-para">Selecting higher fee will help you find a more experienced tutor.</p>
                      <>
        <Form.Label style={{marginTop:'0px'}}></Form.Label>
        <Form.Range />
        <div className="rangeperhour">
        <p>₹200/hr</p>
        <p>₹1500/hr</p>
        </div>
        <h1>₹646</h1>
        <p>per hour</p>
      </>
      <p className="Notsure-para">Not sure, I will discuss with the Tutors & decide »</p>


                      </div>
                  );
                  case 5:
                  return (
                      <div className='headingsection-onlineclasses'>
             <h3 className="heading1">What days are you generally available to take classes?</h3>
                           <Form>
            {['radio'].map((type) => (
          <div key={`reverse-${type}`} className="mb-3">
            <div>
             <Form.Check
                reverse
                label="Weekday"
                name="group1"
                type={type}
                id={`reverse-${type}-2`}
                className="custom-radio"
              />
              <Form.Check
                reverse
                label="Weekend"
                name="group1"
                type={type}
                id={`reverse-${type}-3`}
                className="custom-radio"
              />
              </div>
          </div>

        ))}
      </Form>
               </div>
                  );
                  case 6:
                  return (
                      <div className='headingsection-onlineclasses'>

                          <h3 className="heading1">When do you plan to start Class 12 Tuition?</h3>
                          <Form>
            {['radio'].map((type) => (
          <div key={`reverse-${type}`} className="mb-3">
            <div

            >
               <Form.Check
                reverse
                label="Withinamonth"
                name="group1"
                type={type}
                id={`reverse-${type}-2`}
                className="custom-radio"
              />
              <Form.Check
                reverse
                label="Immediately"
                name="group1"
                type={type}
                id={`reverse-${type}-3`}
                className="custom-radio"
              />
            </div>
          </div>

        ))}
      </Form>
          </div>
                  );

                  case 7:
                    return (

                      <SignUpForm/>
                    );

                 default:
                return null;
        }

    };




    return (
      <div>
      <Headernav/>
      <div className={`backgroung-image ${currentIndex === 7 ? 'no-background' : '' }`}>
      <h3 className="background-heading">Find Best class1-5 Classes </h3>

      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
      <div className={`cardborder ${currentIndex === 7 ? 'no-border' : ''}`}>
              {renderContent()}
              {currentIndex !== 7 && (
                  <>
                      <Button className="bottom-left-next" onClick={toggleContent}>
                          Next
                      </Button>
                      <Button className="back-button" onClick={history}>
                          Back
                      </Button>
                  </>
              )}
          </div>
      </div>
  </div>

</div>



    );
}


export default Class1;
