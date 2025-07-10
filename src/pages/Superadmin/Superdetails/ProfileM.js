import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './ProfileM.css';
import { Container, Row, Col, Button, Form, Card, ButtonGroup, Toast } from 'react-bootstrap';
 
const ProfileM = () => {
  const [Username, setUsername] = useState('');
  const [Email, setEmail] = useState('');
  const [Firstname, setFirstname] = useState('');
  const [Lastname, setLastname] = useState('');
  const [Address, setAddress] = useState('');
  const [City, setCity] = useState('');
  const [Country, setCountry] = useState('');
  const [Postalcode, setPostalcode] = useState('');
  const [Aboutme, setAboutme] = useState('');
  const [Image, setImage] = useState(null);
  const [imagePreviewUrl, setImagePreviewUrl] = useState('');
 
 
  const handleCreate = (e) => {
    e.preventDefault();
    const profileData = {
      username: Username,
      email: Email,
      firstname: Firstname,
      lastname: Lastname,
      address: Address,
      city: City,
      country: Country,
      postalcode: Postalcode,
      aboutme: Aboutme,
    };
 
};
 
  const handleImageChange = (e) => {
    e.preventDefault();
    const reader = new FileReader();
    const file = e.target.files[0];
 
    reader.onloadend = () => {
      setImage(file);
      setImagePreviewUrl(reader.result);
    };
 
    if (file) {
      reader.readAsDataURL(file);
    }
  };
 
 
 
  return (
    <div className="cardve">
      <div className="card-headerve card-header-primary" style={{ backgroundColor: '#1976D5' }}>
        <h4 className="card-titleve">Edit Profile</h4>
        <p className="card-categoryve">Complete your profile</p>
      </div>
      <Form.Group controlId="image">
          <Form.Label className="form-label">Profile Image</Form.Label>
            <Form.Control type="file" onChange={handleImageChange} required />
      </Form.Group>
          {imagePreviewUrl && (
            <div                    >
              <strong>Image Preview:</strong>
                <br />
              <img
                src={imagePreviewUrl}
                alt="Preview"
                style={{ maxWidth: '200px', maxHeight: '200px', marginTop: '5px' }}
              />
            </div>
          )}
      <div className="card-bodyve">
        <form className='f' onSubmit={handleCreate}>
          <div className="rowve">
            <div className="col-md-6">
              <div className="form-group">
                <label className="bmd-label-floating" htmlFor="username">Username</label>
                <input type="text" className="form-control" id="username"
                  value={Username}
                  onChange={(e) => setUsername(e.target.value)} />
              </div>
            </div>
            <div className="col-md-6">
              <div className="form-group">
                <label className="bmd-label-floating" htmlFor="email">Email address</label>
                <input type="email" className="form-control" id="email"
                  value={Email}
                  onChange={(e) => setEmail(e.target.value)} />
              </div>
            </div>
          </div>
          <div className="rowve">
            <div className="col-md-6">
              <div className="form-group">
                <label className="bmd-label-floating" htmlFor="firstname">First Name</label>
                <input type="text" className="form-control" id="firstname"
                  value={Firstname}
                  onChange={(e) => setFirstname(e.target.value)} />
              </div>
            </div>
            <div className="col-md-6">
              <div className="form-group">
                <label className="bmd-label-floating" htmlFor="lastname">Last Name</label>
                <input type="text" className="form-control" id="lastname"
                  value={Lastname}
                  onChange={(e) => setLastname(e.target.value)} />
              </div>
            </div>
          </div>
          <div className="rowve">
            <div className="col-md-12">
              <div className="form-group">
                <label className="bmd-label-floating" htmlFor="address">Address</label>
                <input type="text" className="form-control" id="address"
                  value={Address}
                  onChange={(e) => setAddress(e.target.value)} />
              </div>
            </div>
          </div>
          <div className="rowve">
            <div className="col-md-4">
              <div className="form-group">
                <label className="bmd-label-floating" htmlFor="city">City</label>
                <input type="text" className="form-control" id="city"
                  value={City}
                  onChange={(e) => setCity(e.target.value)} />
              </div>
            </div>
            <div className="col-md-4">
              <div className="form-group">
                <label className="bmd-label-floating" htmlFor="country">Country</label>
                <input type="text" className="form-control" id="country"
                  value={Country}
                  onChange={(e) => setCountry(e.target.value)} />
              </div>
            </div>
            <div className="col-md-4">
              <div className="form-group">
                <label className="bmd-label-floating" htmlFor="postalcode">Postal Code</label>
                <input type="text" className="form-control" id="postalcode"
                  value={Postalcode}
                  onChange={(e) => setPostalcode(e.target.value)} />
              </div>
            </div>
          </div>
          <div className="rowve">
            <div className="col-md-12">
              <div className="form-group">
                <label className="bmd-label-floating" htmlFor="aboutme">About Me</label>
                <textarea className="form-control" id="aboutme" rows="5"
                  value={Aboutme}
                  onChange={(e) => setAboutme(e.target.value)}>
                </textarea>
              </div>
            </div>
          </div>
          <button type="submit" className="btnve btnve-primary pull-right" style={{ backgroundColor: '#1976D2' }}>
            CREATE PROFILE
          </button>
          <div className="clearfix"></div>
        </form>
      </div>
    </div>
  );
}
 
export default ProfileM;