import React, { useState } from 'react';
import Button from 'react-bootstrap/Button';
import '../Class1.css';
import { Form, Container, Row, Col } from 'react-bootstrap';
import 'bootstrap/dist/css/bootstrap.min.css';
import Headernav from '../../Mainpage/Headernav';
import SignUpForm from '../SignUpForm';

const GermanLanguage = () => {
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
        setCurrentIndex((currentIndex + 1) % 7);
    };
    const history = () => {
      setCurrentIndex((currentIndex - 1) % 7);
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
                             <h3 className="heading1">What is your Background?</h3>
                            <Form>
                      {['radio'].map((type) => (
                    <div key={`reverse-${type}`} className="mb-3">
                      <div

                      >
                        <Form.Check
              reverse
              label="Student"
              name="group1"
              type={type}
              id={`reverse-${type}-6`}
              className="custom-radio"
             />
             <Form.Check
              reverse
              label="Other"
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


                     <h3 className="heading1">Which of the following outcomes are you looking for from your classes?</h3>
                    <Form>
              {['checkbox'].map((type) => (
            <div key={`reverse-${type}`} className="mb-3">

                <Form.Check
                  reverse
                  label="Speaking"
                  name="group1"
                  type={type}
                  id={`reverse-${type}-6`}
                  className="custom-radio"
                 />
                 <Form.Check
                  reverse
                  label="Reading"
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


                     <h3 className="heading1">When do you plan to start Hindi classes?</h3>
                    <Form>
              {['radio'].map((type) => (
            <div key={`reverse-${type}`} className="mb-3">

                <Form.Check
                  reverse
                  label="withinamonth"
                  name="group1"
                  type={type}
                  id={`reverse-${type}-6`}
                  className="custom-radio"
                 />
                 <Form.Check
                  reverse
                  label="Immediately "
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

        case 4:
            return (
                    <div className='headingsection-onlineclasses'>


             <h3 className="heading1">What days are you generally available to take classes?</h3>
            <Form>
      {['radio'].map((type) => (
    <div key={`reverse-${type}`} className="mb-3">

        <Form.Check
          reverse
          label="Weekday"
          name="group1"
          type={type}
          id={`reverse-${type}-6`}
          className="custom-radio"
         />
         <Form.Check
          reverse
          label="Weekend "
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

case 5:
                    return (
                            <div className='headingsection-onlineclasses'>


                     <h3 className="heading1">How would you like to attend your Hindi Language Classes?</h3>
                    <Form>
              {['checkbox'].map((type) => (
            <div key={`reverse-${type}`} className="mb-3">

                <Form.Check
                  reverse
                  label="OfflineatmyHomeClasses"
                   name="group1"
                  type={type}
                  id={`reverse-${type}-6`}
                  className="custom-radio"
                 />
                 <Form.Check
                  reverse
                  label="LiveInteractiveOnlineClasses
"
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

        case 6:
          return (
             <SignUpForm/>
          );

          default:
                return null;
        }
    };

    return (
      <div>
        <Headernav/><br /><br />
      <div className={`backgroung-image ${currentIndex === 6 ? 'no-background' : '' }`}>
      <h3 className="background-heading">Find Best Hindi Classes </h3>

      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
      <div className={`cardborder ${currentIndex === 6 ? 'no-border' : ''}`}>
              {renderContent()}
              {currentIndex !== 6 && (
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


export default GermanLanguage;
