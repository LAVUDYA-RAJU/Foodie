import React, { useState } from 'react';
import Button from 'react-bootstrap/Button';
import './Class1.css';
import { Form, Container, Row, Col } from 'react-bootstrap';
import 'bootstrap/dist/css/bootstrap.min.css';

const Tuition1 = () => {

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
          <div

          >

            <Form.Check
              reverse
              label="CBSE"
              name="group1"
              type={type}
              id={`reverse-${type}-6`}
             />
             <Form.Check
              reverse
              label="State "
              name="group1"
              type={type}
              id={`reverse-${type}-7`}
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
          {['checkbox'].map((type) => (
        <div key={`reverse-${type}`} className="mb-3">
          <div>
             <Form.Check
              reverse
              label="English"
              name="group1"
              type={type}
              id={`reverse-${type}-6`}
             />
             <Form.Check
              reverse
              label="Hindi"
              name="group1"
              type={type}
              id={`reverse-${type}-7`}
             />





          </div>
        </div>

      ))}
    </Form>



                    </div>
                );

                case 3:
                return (
                    <div className='headingsection-onlineclasses'>

                        <h3 className='heading1'>Are you looking for Private or Group Classes?</h3>




<Form>
{['radio'].map((type) => (
<div key={`reverse-${type}`} className="mb-3">
<div>


 <Form.Check
              reverse
              label="Private"
              name="group1"
              type={type}
              id={`reverse-${type}-1`}
            />
            <Form.Check
              reverse
              label="Group"
              name="group1"
              type={type}
              id={`reverse-${type}-2`}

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
            />
            <Form.Check
              reverse
              label="Weekend"
              name="group1"
              type={type}
              id={`reverse-${type}-3`}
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
          <div>


            <Form.Check
              reverse
              label="month"
              name="group1"
              type={type}
              id={`reverse-${type}-2`}
            />
            <Form.Check
              reverse
              label="Immedia"
              name="group1"
              type={type}
              id={`reverse-${type}-3`}
            />
 </div>
        </div>

      ))}
    </Form>
    <div  style={{ height: '1px',width:'900px', color:'black', border:'1px solid lightgrey',marginTop:'230px' }}>
                        </div>


                    </div>
                );

               

            default:
                return null;
        }

    };




    return (
      <div class="backgroung-image">
        <h3 className="background-heading">Find Best Class 12 Tuition near me</h3>
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center'  }}>
        <div className="cardborder">

            {renderContent()}

            <Button className= 'bottom-left-next'  onClick={toggleContent}>
             Next
                </Button>


                <Button className="back-button" onClick={ history}>
            Back
        </Button>
             </div>

                </div>





                </div>






    );
}


export default Tuition1;
