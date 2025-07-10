import React from 'react';
import { Container, Row, Col, Button } from 'react-bootstrap';
import { TextField, MenuItem, Select, InputLabel, FormControl, Box } from '@mui/material';
import './Addschedule.css';

const Addschedule = ({ handleCloseForm }) => {
  return (
    <Container fluid>
      <Row className="my-4">
        <Col md={12} className="d-flex align-items-center">
          <span
            style={{
              display: 'inline-block',
              width: '24px',
              height: '24px',
              backgroundColor: 'green',
              borderRadius: '50%',
              textAlign: 'center',
              lineHeight: '24px',
              cursor: 'pointer',
              marginRight: '10px',
              color: 'white',
            }}
            onClick={handleCloseForm}
          >
            &larr;
          </span>
          <h3>Add New Class Schedule</h3>
        </Col>
      </Row>
      <Row>
        <Col md={12}>
          <p>All Paid classes must be scheduled as per the UrbanPro Policy for Paid Classes.</p>
        </Col>
      </Row>
      <Box
        component="form"
        className="form-container"
        sx={{
          '& .MuiTextField-root': { m: 1, width: '100%' },
          '& .MuiFormControl-root': { m: 1, width: '100%' },
          display: 'block',
        }}
        noValidate
        autoComplete="off"
      >
        <Row>
          <Col md={6}>
            <TextField
              label="Start Time"
              type="datetime-local"
              defaultValue="2024-07-09T15:33"
              InputLabelProps={{
                shrink: true,
              }}
            />
          </Col>
          <Col md={6}>
            <TextField
              label="End Time"
              type="datetime-local"
              defaultValue="2024-07-09T16:33"
              InputLabelProps={{
                shrink: true,
              }}
            />
          </Col>
        </Row>
        <Row>
          <Col md={6}>
            <TextField
              label="Class Duration"
              defaultValue="1 hour"
              InputLabelProps={{
                shrink: true,
              }}
            />
          </Col>
          <Col md={6}>
            <FormControl fullWidth>
              <InputLabel id="repeat-label">Repeat</InputLabel>
              <Select
                labelId="repeat-label"
                id="repeat"
                label="Repeat"
                defaultValue="Doesn't Repeat"
              >
                <MenuItem value="Doesn't Repeat">Doesn't Repeat</MenuItem>
                <MenuItem value="Daily">Daily</MenuItem>
                <MenuItem value="Weekly">Weekly</MenuItem>
                <MenuItem value="Monthly">Monthly</MenuItem>
              </Select>
            </FormControl>
          </Col>
        </Row>
        <Row>
          <Col md={12}>
            <TextField
              label="Title"
              placeholder="Click to add title"
              InputLabelProps={{
                shrink: true,
              }}
            />
          </Col>
        </Row>
        <Row>
          <Col md={12}>
            <FormControl fullWidth>
              <InputLabel id="course-label">Course</InputLabel>
              <Select
                labelId="course-label"
                id="course"
                label="Course"
              >
                <MenuItem value=""><em>None</em></MenuItem>
                <MenuItem value="Course1">Course 1</MenuItem>
                <MenuItem value="Course2">Course 2</MenuItem>
                <MenuItem value="Course3">Course 3</MenuItem>
              </Select>
            </FormControl>
          </Col>
        </Row>
        <Row>
          <Col md={12}>
            <h5>Student</h5>
          </Col>
        </Row>
        <Row>
          <Col md={4}>
            <TextField
              label="Name"
              required
              InputLabelProps={{
                shrink: true,
              }}
            />
          </Col>
          <Col md={4}>
            <TextField
              label="Phone"
              required
              InputLabelProps={{
                shrink: true,
              }}
            />
          </Col>
          <Col md={4}>
            <TextField
              label="Email"
              required
              InputLabelProps={{
                shrink: true,
              }}
            />
          </Col>
        </Row>
        <Row className="mt-3">
          <Col md={12}>
            <Button variant="primary" type="submit">Add Student</Button>
            <Button variant="secondary" className="ml-2" onClick={handleCloseForm}>Cancel</Button>
          </Col>
        </Row>
        <Row className="mt-3">
          <Col md={12}>
            <Button variant="success">Save</Button>
          </Col>
        </Row>
      </Box>
    </Container>
  );
};

export default Addschedule;
