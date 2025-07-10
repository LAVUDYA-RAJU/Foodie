 
// import React, { useState, useEffect } from 'react';
// import Button from 'react-bootstrap/Button';
// import '../Class1.css';
// import { Form } from 'react-bootstrap';
// import 'bootstrap/dist/css/bootstrap.min.css';
// import Headernav from '../../Mainpage/Headernav';
// import axios from 'axios';
// import '../SignUpForm.css';
// import Card from 'react-bootstrap/Card';
// import { Radio } from '@mui/material';
// import TaskAltIcon from '@mui/icons-material/TaskAlt';
 
// const DanceStyle = () => {
//   const amount = 100;
//   const currency = "INR";
//   const receiptId = "qwsaq1";
//   const [step, setStep] = useState(1);
//   const [class10Data, setClass10Data] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState(null);
//   const [selectedOptions, setSelectedOptions] = useState({
 
//     Style: '',
//     Purpose: '',
//     Gender: '',
//     Age: '',
//     Yoga: '',
//     Available: '',
//     Attend: ''
//    });
//   const [fee, setFee] = useState(646);
//   const [mobileNumber, setMobileNumber] = useState('');
//   const [otp, setOtp] = useState('');
//   const [fullName, setFullName] = useState('');
//   const [email, setEmail] = useState('');
//   const [paymentOption, setPaymentOption] = useState('');
 
//   const handleContinue = (e) => {
//     e.preventDefault();
//     setStep(2);
//   };
 
//   const handleSubmit = (e) => {
//     e.preventDefault();
//     console.log('OTP submitted:', otp);
//     setStep(3);
//   };
 
 
//   useEffect(() => {
//     const script = document.createElement('script');
//     script.src = 'https://checkout.razorpay.com/v1/checkout.js';
//     script.onload = () => console.log('Razorpay script loaded');
//     script.onerror = () => console.error('Failed to load Razorpay script');
//     document.body.appendChild(script);
 
//     return () => {
//       document.body.removeChild(script);
//     };
//   }, []);
 
//   const paymentHandler = async (e) => {
//     e.preventDefault();
//     try {
//       const response = await fetch("http://localhost:3002/order", {
//         method: "POST",
//         body: JSON.stringify({
//           amount,
//           currency,
//           receipt: receiptId,
//         }),
//         headers: {
//           "Content-Type": "application/json",
//         },
//       });
//       const order = await response.json();
//       console.log(order);
 
//       var options = {
//         key: "rzp_live_2EWSvUx7aMmKbv",
//         amount: amount * 100,
//         currency,
//         name: "Yatayati",
//         description: "Test Transaction",
//         image: '',
//         order_id: order.id,
//         handler: async function (response) {
//           const body = {
//             ...response,
//           };
 
//           try {
//             const validateRes = await fetch("http://localhost:3002/order/validate", {
//               method: "POST",
//               body: JSON.stringify(body),
//               headers: {
//                 "Content-Type": "application/json",
//               },
//             });
//             const jsonRes = await validateRes.json();
//             console.log(jsonRes);
//           } catch (error) {
//             console.error('Validation failed:', error);
//           }
//         },
//         prefill: {
//           name: "Web Dev Matrix",
//           email: "webdevmatrix@example.com",
//           contact: "9000000000",
//         },
//         notes: {
//           address: "Razorpay Corporate Office",
//         },
//         theme: {
//           color: "#3399cc",
//         },
//       };
 
//       var rzp1 = new window.Razorpay(options);
//       rzp1.on("payment.failed", function (response) {
//         alert(response.error.code);
//         alert(response.error.description);
//         alert(response.error.source);
//         alert(response.error.step);
//         alert(response.error.reason);
//         alert(response.error.metadata.order_id);
//         alert(response.error.metadata.payment_id);
//       });
//       rzp1.open();
//     } catch (error) {
//       console.error('Payment initiation failed:', error);
//     }
//   };
 
//   // -------------------------------------------------------------------
 
//   useEffect(() => {
//     const fetchClass10Data = async () => {
//       try {
//         const response = await axios.get('http://localhost:3002/api/get/Dance_Style');
//         setClass10Data(response.data);
//       } catch (error) {
//         setError(error.message);
//       } finally {
//         setLoading(false);
//       }
//     };
 
//     fetchClass10Data();
//   }, []);
 
//   const handleRadioChange = (key, value) => {
//     console.log(`Updating ${key} to ${value}`);
 
//     setSelectedOptions((prev) => ({
//       ...prev,
//       [key]: value,
//     }));
//   };
//   const handleFeeChange = (value) => {
//     setFee(value);
//     setSelectedOptions(prev => ({
//       ...prev,
//       Cost: value,
//     }));
//   };
 
//   const handleSave = async () => {
//     const payload = {
//       ...selectedOptions,
//       Full_Name: fullName,
//       Email: email,
//       Mobile_num: mobileNumber,
//       Payment: paymentOption,
//     };
 
//     console.log('Saving data:', payload);
 
//     try {
//       const response = await axios.post('http://localhost:3002/api/Yoga_Cla', payload);
//       console.log('Saved successfully:', response.data);
//       window.alert(`You have successfully Submitted in at ${window.location.hostname}!`);
//     } catch (error) {
//       console.error('Failed to save:', error);
//       window.alert('Failed to login');
//       setError('Failed to add Login record');
//     }
//   };
 
//   const [currentIndex, setCurrentIndex] = useState(0);
//   const toggleContent = () => {
//     setCurrentIndex((currentIndex + 1) % 10);
//   };
//   const history = () => {
//     setCurrentIndex((currentIndex - 1 + 10) % 10);
//   };
 
//   const renderContent = () => {
//     switch (currentIndex) {
//       case 0:
//         return (
//           <div className='headingsection-onlineclasses'>
//             <h3 className="heading">What is your location?</h3>
//             <input type="text" className="input" placeholder="Enter Your Location or Pin code"/>
//             <p className="paragraph">Are you outside India?</p>
//             <p className="Tutor-para">Are you a Tutor?</p>
//             <p className="create-para">Create Free Profile</p>
//           </div>
//         );    
//       case 1:
//         return (
//           <div className='headingsection-onlineclasses'>
//             <h3 className="heading1">Do you have a preference for the style of Dance you want to learn?</h3>
//             <Form>
//               {class10Data.map((item) => (
//                 <Form.Check
//                   key={item.ReasonForDance}
//                   reverse
//                   label={item.ReasonForDance}
//                   name="Style"
//                   type="radio"
//                   id={`reverse-radio-${item.ReasonForDance}`}
//                   className="custom-radio"
//                   onChange={() => handleRadioChange('Style', item.ReasonForDance)}
//                 />
//               ))}
//             </Form>
//           </div>
//         );
//       case 2:
//         return (
//           <div className='headingsection-onlineclasses'>
//             <h3 className="heading1">What is the gender of the student ?  
//             </h3>
 
//             <Form>
//               {class10Data.map((item) => (
//                 <Form.Check
//                   key={item.DanceExperience}
//                   reverse
//                   label={item.DanceExperience}
//                   name="Purpose"
//                   type="radio"
//                   id={`reverse-radio-${item.DanceExperience}`}
//                   className="custom-radio"
//                   onChange={() => handleRadioChange('Purpose', item.DanceExperience)}
//                 />
//               ))}
//             </Form>
//           </div>
//         );
//       case 3:
//         return (
//           <div className='headingsection-onlineclasses'>
//             <h3 className="heading1">What is the maximum fee that you are willing to pay?</h3>
//             <Form>
//               {class10Data.map((item) => (
//                 <Form.Check
//                   key={item.PreferredDanceStyle}
//                   reverse
//                   label={item.PreferredDanceStyle}
//                   name="Gender"
//                   type="radio"
//                   id={`reverse-radio-${item.PreferredDanceStyle}`}
//                   className="custom-radio"
//                   onChange={() => handleRadioChange('Gender', item.PreferredDanceStyle)}
//                 />
//               ))}
//             </Form>
//           </div>
//         );
//       case 4:
//         return (
//           <div className='headingsection-onlineclasses'>
//             <h3 className="heading1">Which age group does the student fall under?</h3>
//             <Form>
//               {class10Data.map((item) => (
//                 <Form.Check
//                   key={item.YearsOfExperience}
//                   reverse
//                   label={item.YearsOfExperience}
//                   name="Age"
//                   type="radio"
//                   id={`reverse-radio-${item.YearsOfExperience}`}
//                   className="custom-radio"
//                   onChange={() => handleRadioChange('Age', item.YearsOfExperience)}
//                 />
//               ))}
//             </Form>
//           </div>
//         );
 
//         case 5:
//           return (
//             <div className='headingsection-onlineclasses'>
//               <h3 className="heading1">When do you plan to start Dance Classes?</h3>
//               <Form>
//                 {class10Data.map((item) => (
//                   <Form.Check
//                     key={item.InterestedInClasses}
//                     reverse
//                     label={item.InterestedInClasses}
//                     name="Yoga"
//                     type="radio"
//                     id={`reverse-radio-${item.InterestedInClasses}`}
//                     className="custom-radio"
//                     onChange={() => handleRadioChange('Yoga', item.InterestedInClasses)}
//                   />
//                 ))}
//               </Form>
//             </div>
//           );
//           case 6:
//             return (
//               <div className='headingsection-onlineclasses'>
//                 <h3 className="heading1">What days are you generally available to take classes?</h3>
//                 <Form>
//                   {class10Data.map((item) => (
//                     <Form.Check
//                       key={item.Availability}
//                       reverse
//                       label={item.Availability}
//                       name="Available"
//                       type="radio"
//                       id={`reverse-radio-${item.Availability}`}
//                       className="custom-radio"
//                       onChange={() => handleRadioChange('Available', item.Availability)}
//                     />
//                   ))}
//                 </Form>
//               </div>
//             );
 
 
 
//           case 7:
//           return (
//             <div className='headingsection-onlineclasses'>
//               <h3 className="heading1">How would you like to attend your Dance Classes?</h3>
//               <Form>
//                 {class10Data.map((item) => (
//                   <Form.Check
//                     key={item.GeneralAvailability}
//                     reverse
//                     label={item.GeneralAvailability}
//                     name="Attend"
//                     type="radio"
//                     id={`reverse-radio-${item.GeneralAvailability}`}
//                     className="custom-radio"
//                     onChange={() => handleRadioChange('Attend', item.Available_Plan)}
//                   />
//                 ))}
//               </Form>
//             </div>
//           );
 
//         case 8:
//         return (
//           <div className='headingsection-onlineclasses'>
//             <h3 className="heading1"></h3>
//             <p className="select-para">Selecting higher fee will help you find a more experienced tutor.</p>
//             <Form.Label style={{ marginTop: '0px' }}></Form.Label>
//             <Form.Range
//               min={200}
//               max={1500}
//               step={50}
//               value={fee}
//               onChange={(e) => handleFeeChange(e.target.value)}
//             />
//             <div className="rangeperhour">
//               <p>₹200/hr</p>
//               <p>₹1500/hr</p>
//             </div>
//             <h1>₹{fee}</h1>
//             <p>per hour</p>
//             <p className="Notsure-para">Not sure, I will discuss with the Tutors & decide »</p>
//           </div>
//         );
 
//       case 9:
//         return (
//         <div className="signup-wrapper">
//           {step === 1 && (
//             <form className="signup-step signup-step-one" onSubmit={handleContinue}>
//               <span className="signup-title">Sign-up to Book a Free Demo Class</span>
//               <div className="signup-form-group">
//                 <label htmlFor="fullName" className="signup-label">Full Name</label>
//                 <input
//                   id="fullName"
//                   type="text"
//                   placeholder="Enter your full name"
//                   className="signup-input"
//                   value={fullName}
//                   onChange={(e) => setFullName(e.target.value)}
//                 />
//               </div>
//               <div className="signup-form-group">
//                 <label htmlFor="email" className="signup-label">Email</label>
//                 <input
//                   id="email"
//                   type="email"
//                   placeholder="Enter your email"
//                   className="signup-input"
//                   value={email}
//                   onChange={(e) => setEmail(e.target.value)}
//                 />
//               </div>
//               <div className="signup-form-group">
//                 <label htmlFor="mobileNumber" className="signup-label">Mobile Number</label>
//                 <input
//                   id="mobileNumber"
//                   type="tel"
//                   placeholder="Enter your mobile number"
//                   className="signup-input"
//                   value={mobileNumber}
//                   onChange={(e) => setMobileNumber(e.target.value)}
//                 />
//               </div>
//               <Button variant="primary" type="submit" className="signup-submit">Continue</Button>
//             </form>
//           )}
//           {step === 2 && (
//             <form className="signup-step signup-step-three" onSubmit={handleSave}>
//   <span className="signup-title">Please Select The Option to Continue</span>
//   <div className="signup-form-group" style={{ textAlign: 'center' }}>
//     <h3>A One Time Registration Payable to become a Tutor</h3>
//     <div className="card-container" style={{ display: 'flex', gap: '20px' }}>
//       <div className=" ">
//         <Card className="hover-card" style={{ width: '30rem', height: '450px', textAlign: 'left' }}>
//           <Card.Title style={{ backgroundColor: 'lightblue', height: '100px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>₹0</Card.Title>
//           <Card.Body>
//             <Card.Text style={{ marginLeft: '' }}>
//               <p><TaskAltIcon color="primary" /> Bring your own Student to teach</p>
//               <p><TaskAltIcon color="primary" /> Free tools for teaching online and self-promotion</p>
//               <p><TaskAltIcon color="primary" /> Training and Product support</p>
//             </Card.Text>
//           </Card.Body>
//           <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '10px', backgroundColor: 'lightblue' }}>
//             <Form.Check
//               type="radio"
//               id="option1"
//               name="paymentOption"
//               value="₹0"
//               checked={paymentOption === '₹0'}
//               onChange={(e) => setPaymentOption(e.target.value)}
//               style={{ margin: '0 5px' }}
//             />
//             <label htmlFor="option1" style={{ marginBottom: '0' }}>Select</label>
//           </div>
//         </Card>
//       </div>
 
//       <div className="card-wrapper">
//         <Card id='none1' className="hover-card" >
//           <Card.Title style={{ backgroundColor: 'yellow', height: '100px', display: 'flex', alignItems: 'left', justifyContent: 'center' }}>₹ 500</Card.Title>
//           <Card.Body>
//             <Card.Title><TaskAltIcon color="primary" /> Find Student To Teach</Card.Title>
//             <Card.Text>
//               <h3 style={{ fontSize: "18px" }}><TaskAltIcon color="primary" /> All Benefits of a Basic Tutor Account</h3>
//               <p><TaskAltIcon color="primary" /> Respond to Student Enquiries</p>
//               <p><TaskAltIcon color="primary" /> Demo Requests from Student</p>
//               <p><TaskAltIcon color="primary" /> Rank higher among other Tutors</p>
//               <p><TaskAltIcon color="primary" /> Become a Top Tutor partner and earn more</p>
//             </Card.Text>
//           </Card.Body>
//           <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '10px', backgroundColor: 'yellow' }}>
//             <Button variant="primary" onClick={paymentHandler}>Pay Now</Button>
//           </div>
//         </Card>
//       </div>
//     </div>
//     <Button variant="primary" type="submit" className="signup-submit" style={{ marginTop: '20px' }}>Submit</Button>
//   </div>
// </form>

//           )}
//         </div>
//         );
//       default:
//         return null;
//     }
//   };
 
//   return (
//     <div>
//       <Headernav/><br /><br />
//       <div className={`backgroung-image ${currentIndex === 9 ? 'no-background' : '' }`}>
//         <h3 className="background-heading">Find Best Dance Classes near me </h3>
//         <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
//           <div className={`cardborder ${currentIndex === 9 ? 'no-border' : ''}`}>
//             {renderContent()}
//             {currentIndex !== 9 && (
//               <>
//                 <Button className="bottom-left-next" onClick={toggleContent}>
//                   Next
//                 </Button>
//                 <Button className="back-button" onClick={history}>
//                   Back
//                 </Button>
//               </>
//             )}
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };
 
// export default DanceStyle;
 
 
 
 
import React, { useState, useEffect } from 'react';
import { Button, Form } from 'react-bootstrap';
import 'bootstrap/dist/css/bootstrap.min.css';
import Headernav from '../../Mainpage/Headernav';
import axios from 'axios';
import '../Class1.css';
import '../SignUpForm.css';

const DanceStyle = () => {
  const amount = 100;
  const currency = "INR";
  const receiptId = "qwsaq1";
  const [step, setStep] = useState(1);
  const [class10Data, setClass10Data] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectedOptions, setSelectedOptions] = useState({
    Style: '',
    Purpose: '',
    Gender: '',
    Age: '',
    Yoga: '',
    Available: '',
    Attend: '',
  });
  const [fee, setFee] = useState(646);
  const [mobileNumber, setMobileNumber] = useState('');
  const [otp, setOtp] = useState('');
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [paymentOption, setPaymentOption] = useState('');
  const [currentIndex, setCurrentIndex] = useState(0);

  const formFields = [
    { heading: "What is your location?", placeholder: "Enter Your Location or Pin code", key: "Location" },
    { heading: "Do you have a preference for the style of Dance you want to learn?", key: "Style" },
    { heading: "What is the gender of the student?", key: "Gender" },
    { heading: "What is the maximum fee that you are willing to pay?", key: "Cost" },
    { heading: "Which age group does the student fall under?", key: "Age" },
    { heading: "When do you plan to start Dance Classes?", key: "Yoga" },
    { heading: "What days are you generally available to take classes?", key: "Available" },
    { heading: "How would you like to attend your Dance Classes?", key: "Attend" },
  ];

  useEffect(() => {
    const script = document.createElement('script');
    script.src = 'https://checkout.razorpay.com/v1/checkout.js';
    script.onload = () => console.log('Razorpay script loaded');
    script.onerror = () => console.error('Failed to load Razorpay script');
    document.body.appendChild(script);

    return () => {
      document.body.removeChild(script);
    };
  }, []);

  useEffect(() => {
    const fetchClass10Data = async () => {
      try {
        const response = await axios.get('http://localhost:3002/api/get/Dance_Style');
        setClass10Data(response.data);
      } catch (error) {
        setError(error.message);
      } finally {
        setLoading(false);
      }
    };

    fetchClass10Data();
  }, []);

  const handleRadioChange = (key, value) => {
    setSelectedOptions((prev) => ({
      ...prev,
      [key]: value,
    }));
  };

  const handleFeeChange = (value) => {
    setFee(value);
    setSelectedOptions((prev) => ({
      ...prev,
      Cost: value,
    }));
  };

  const paymentHandler = async (e) => {
    e.preventDefault();
    try {
      const response = await fetch("http://localhost:3002/order", {
        method: "POST",
        body: JSON.stringify({ amount, currency, receipt: receiptId }),
        headers: { "Content-Type": "application/json" },
      });
      const order = await response.json();
      const options = {
        key: "rzp_live_2EWSvUx7aMmKbv",
        amount: amount * 100,
        currency,
        name: "Yatayati",
        description: "Test Transaction",
        order_id: order.id,
        handler: async (response) => {
          try {
            const validateRes = await fetch("http://localhost:3002/order/validate", {
              method: "POST",
              body: JSON.stringify(response),
              headers: { "Content-Type": "application/json" },
            });
            console.log(await validateRes.json());
          } catch (error) {
            console.error('Validation failed:', error);
          }
        },
        prefill: {
          name: "Web Dev Matrix",
          email: "webdevmatrix@example.com",
          contact: "9000000000",
        },
        notes: { address: "Razorpay Corporate Office" },
        theme: { color: "#3399cc" },
      };

      const rzp1 = new window.Razorpay(options);
      rzp1.on("payment.failed", (response) => {
        alert(response.error.description);
      });
      rzp1.open();
    } catch (error) {
      console.error('Payment initiation failed:', error);
    }
  };

  const handleContinue = (e) => {
    e.preventDefault();
    setStep(2);
  };

  const handleSave = async () => {
    const payload = {
      ...selectedOptions,
      Full_Name: fullName,
      Email: email,
      Mobile_num: mobileNumber,
      Payment: paymentOption,
    };

    try {
      const response = await axios.post('http://localhost:3002/api/Yoga_Cla', payload);
      console.log('Saved successfully:', response.data);
      alert(`You have successfully Submitted in at ${window.location.hostname}!`);
    } catch (error) {
      console.error('Failed to save:', error);
      alert('Failed to login');
      setError('Failed to add Login record');
    }
  };

  const renderDynamicContent = () => {
    return formFields.map((field, index) => {
      if (index === currentIndex) {
        return (
          <div className='headingsection-onlineclasses' key={index}>
            <h3 className="heading1">{field.heading}</h3>
            <Form>
              {class10Data.map((item, idx) => (
                <Form.Check
                  key={idx}
                  reverse
                  label={item[field.key]}
                  name={field.key}
                  type="radio"
                  id={`reverse-radio-${item[field.key]}`}
                  className="custom-radio"
                  onChange={() => handleRadioChange(field.key, item[field.key])}
                />
              ))}
            </Form>
          </div>
        );
      }
      return null;
    });
  };

  return (
    <div>
      <Headernav />
      <div className={`backgroung-image ${currentIndex === 9 ? 'no-background' : ''}`}>
        <h3 className="background-heading">Find Best Dance Classes near me </h3>
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
          <div className={`cardborder ${currentIndex === 9 ? 'no-border' : ''}`}>
            {currentIndex !== 9 ? (
              <>
                {renderDynamicContent()}
                <Button className="bottom-left-next" onClick={() => setCurrentIndex((prev) => (prev + 1) % formFields.length)}>Next</Button>
                <Button className="back-button" onClick={() => setCurrentIndex((prev) => (prev - 1 + formFields.length) % formFields.length)}>Back</Button>
              </>
            ) : (
              <div className="signup-wrapper">
                <form className="signup-step signup-step-one" onSubmit={handleContinue}>
                  <span className="signup-title">Sign-up to Book a Free Demo Class</span>
                  <div className="signup-form-group">
                    <label htmlFor="fullName" className="signup-label">Full Name</label>
                    <input id="fullName" type="text" placeholder="Enter your full name" className="signup-input" value={fullName} onChange={(e) => setFullName(e.target.value)} />
                  </div>
                  <div className="signup-form-group">
                    <label htmlFor="email" className="signup-label">Email</label>
                    <input id="email" type="email" placeholder="Enter your email" className="signup-input" value={email} onChange={(e) => setEmail(e.target.value)} />
                  </div>
                  <div className="signup-form-group">
                    <label htmlFor="mobileNumber" className="signup-label">Mobile Number</label>
                    <input id="mobileNumber" type="tel" placeholder="Enter your mobile number" className="signup-input" value={mobileNumber} onChange={(e) => setMobileNumber(e.target.value)} />
                  </div>
                  <Button variant="primary" type="submit" className="signup-submit">Continue</Button>
                </form>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default DanceStyle;
