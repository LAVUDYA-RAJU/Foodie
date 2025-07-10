


import React, { useState } from 'react';
import { Container, Row, Col, Button } from 'react-bootstrap';
import { Card, CardContent, Typography, List, ListItem, ListItemText } from '@mui/material';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import './Calender.css';
import Schedule from './Schedule';

const Calendar = () => {
  const [currentForm, setCurrentForm] = useState('Calendar');  

  const handleSubmit = () => {
    setCurrentForm('Schedule');  
  };

  const handleBack = () => {
    setCurrentForm('Calendar');
  };

  const bodyStyle = {
    backgroundColor: '#f8f9fa',
    minHeight: '100vh',
    paddingTop: '2rem',
    width: '130%'
  };

  const headerStyle = {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: '1rem'
  };

  const backArrowStyle = {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    width: '40px',
    height: '40px',
    borderRadius: '50%',
    backgroundColor: 'green',
    color: 'white',
    marginRight: '10px',
    cursor: 'pointer',
    
  };

  const circleStyle = {
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    width: '70px',
    height: '50px',
    borderRadius: '50%',
    backgroundColor: '#4caf50',
    color: 'white',
    fontWeight: 'bold',
    marginRight: '10px',
    marginBottom:"2%"
  };

  const h4Style = {
    fontSize: '25px'
  };

  const h5Style = {
    fontSize: '2rem',
    textAlign: 'center',
    marginBottom: '1rem',
    marginTop: '1rem'
  };

  const mb4PStyle = {
    fontSize: '1rem',
    marginTop: '1rem'
  };

  const listItemTextPrimaryStyle = {
    fontSize: '1.2rem'
  };

  const listItemTextSecondaryStyle = {
    fontSize: '1rem'
  };

  return (
    <div style={bodyStyle}>
      <Container>
        <Row style={{width:"140%",marginLeft:"-35%",marginTop:"-1.5%"}}className="justify-content-center">
          <Col md={8}>
            <Card variant="outlined">
              <CardContent>
                <div style={headerStyle}>
                  {currentForm === 'Schedule' && (
                    <div style={backArrowStyle} onClick={handleBack}>
                      <ArrowBackIcon />
                    </div>
                  )}
                  <Typography variant="h4" component="div" style={h4Style}>
                    {currentForm === 'Schedule' ? 'Schedule' : 'Calendar'}
                  </Typography>
                </div>
                {currentForm === 'Calendar' && (
                  <>
                    <Typography variant="h5" component="div" style={h5Style} className="mb-4 mt-4">
                      Welcome to the Calendar!
                      <p style={mb4PStyle}>Manage your schedule effectively with the Calendar component.</p>
                    </Typography>
                    <List>
                      <ListItem>
                        <div style={circleStyle}>1</div>
                        <ListItemText 
                          primary="Organize Your Events" 
                          secondary="Plan and organize your events, appointments, and meetings in one place. Use color-coding to categorize your events, set reminders to never miss important dates, and easily add or remove events with just a few clicks. You can also set recurring events to streamline your scheduling process." 
                          primaryTypographyProps={{ style: listItemTextPrimaryStyle }} 
                          secondaryTypographyProps={{ style: listItemTextSecondaryStyle }} 
                        />
                      </ListItem>
                      <ListItem>
                        <div style={circleStyle}>2</div>
                        <ListItemText 
                          primary="View and Edit Events" 
                          secondary="View your scheduled events in a calendar format, making it easy to see your day, week, or month at a glance. Edit events as needed by clicking on them to update details, change times, or move events to different dates. This feature helps you stay flexible and adapt to changes quickly." 
                          primaryTypographyProps={{ style: listItemTextPrimaryStyle }} 
                          secondaryTypographyProps={{ style: listItemTextSecondaryStyle }} 
                        />
                      </ListItem>
                      <ListItem>
                        <div style={circleStyle}>3</div>
                        <ListItemText 
                          primary="Sync with Other Calendars" 
                          secondary="Integrate with other calendar services such as Google Calendar, Outlook, or Apple Calendar to keep all your schedules in sync. This ensures that you have a unified view of all your commitments, no matter which platform you use. Any updates made in one calendar will be reflected across all integrated calendars." 
                          primaryTypographyProps={{ style: listItemTextPrimaryStyle }} 
                          secondaryTypographyProps={{ style: listItemTextSecondaryStyle }} 
                        />
                      </ListItem>
                      <ListItem>
                        <div style={circleStyle}>4</div>
                        <ListItemText 
                          primary="Receive Notifications" 
                          secondary="Get timely reminders for upcoming events and tasks to stay on track. Customize your notification settings to receive alerts via email, SMS, or in-app notifications. You can set multiple reminders for a single event to ensure you are always prepared." 
                          primaryTypographyProps={{ style: listItemTextPrimaryStyle }} 
                          secondaryTypographyProps={{ style: listItemTextSecondaryStyle }} 
                        />
                      </ListItem>
                      <ListItem>
                        <div style={circleStyle}>5</div>
                        <ListItemText 
                          primary="Collaborate with Others" 
                          secondary="Share your calendar with colleagues and collaborate on events seamlessly. Allow others to view your availability, propose new meeting times, and confirm appointments. This feature makes it easy to coordinate schedules and ensures everyone is on the same page." 
                          primaryTypographyProps={{ style: listItemTextPrimaryStyle }} 
                          secondaryTypographyProps={{ style: listItemTextSecondaryStyle }} 
                        />
                      </ListItem>
                    </List>
                    <div className="text-center mt-4">
                      <Button variant="primary" onClick={handleSubmit}>Go to Schedule</Button>
                    </div>
                  </>
                )}
                {currentForm === 'Schedule' && <Schedule />}  
              </CardContent>
            </Card>
          </Col>
        </Row>
      </Container>
    </div>
  );
};

export default Calendar;
