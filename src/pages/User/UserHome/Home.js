import React from 'react';
import { TableContainer, Card, CardContent, Typography, Grid, Box } from '@mui/material';
import { styled } from '@mui/system';
import Chart from 'react-apexcharts';
import { Row, Col } from 'react-bootstrap'; 
import { barOptions, barSeries, lineOptions, lineSeries, donutOptions, donutSeries } from '../../User/chartConfig';
import './Home.css'

const TableContainerStyled = styled(TableContainer)(({ theme }) => ({
  minWidth: 650,
}));

const Container = styled(Box)(({ theme }) => ({
  padding: theme.spacing(2),
}));

const Dashboard = () => {
  return (
    <Container>
      <Grid container spacing={2}>
        <Grid item xs={12} sm={4}>
          <Card sx={{ minWidth: 200, margin: 2, backgroundColor: '#e3f2fd' }}>
            <CardContent>
              <Typography variant="h5" component="div" style={{fontSize:"20px",fontWeight:"bold",textAlign:"center"}}>
                Attended Classes
              </Typography>
              <Typography variant="h4" style={{fontSize:"18px",textAlign:"center"}}>
                50,120
              </Typography>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} sm={4}>
          <Card sx={{ minWidth: 200, margin: 2, backgroundColor: '#fff3e0' }}>
            <CardContent>
              <Typography variant="h5" component="div" style={{fontSize:"20px",fontWeight:"bold",textAlign:"center"}}>
                Completed Classes
              </Typography>
              <Typography variant="h4" style={{fontSize:"18px",textAlign:"center"}}>
                25,120
              </Typography>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} sm={4}>
          <Card sx={{ minWidth: 200, margin: 2, backgroundColor: '#f3e5f5' }}>
            <CardContent>
              <Typography variant="h5" component="div" style={{fontSize:"20px",fontWeight:"bold",textAlign:"center"}}>
                Total Classes
              </Typography>
              <Typography variant="h4" style={{fontSize:"18px",textAlign:"center"}}>
                10,320
              </Typography>
            </CardContent>
          </Card>
        </Grid>
      </Grid>
      <Row className="mt-4">
        {/* Email Subscriptions */}
        <Col md={6}>
          <div className="box" style={{ backgroundColor: "#FAC1A7" }}>
            <Chart options={barOptions} series={barSeries} type="bar" height="180" />
            <h6 className="box-title">Completed Classes in this Month</h6>
            <p className="box-text">Last Campaign Performance</p>
            <small className="text-muted">Campaign sent 2 days ago</small>
          </div>
        </Col>
        {/* Monthly Orders */}
        <Col md={6}>
          <div className="box" style={{ backgroundColor: "rgba(0,0,125,0.4)" }}>
            <Chart options={lineOptions} series={lineSeries} type="line" height="180" />
            <h6 className="box-title">Monthly Classes</h6>
            <small className="text-muted">Campaign sent 2 days ago</small>
          </div>
        </Col>
      </Row>

      {/* Third Row */}
      <Row className="mt-4">
        {/* Completed Orders in Year */}
        <Col md={12}>
          <div className="box" style={{ backgroundColor: "rgb(12, 218, 222)" }}>
            <Chart options={donutOptions} series={donutSeries} type="donut" height="180" />
            <h6 className="box-title">Completed Classes in Year</h6>
          </div>
        </Col>
      </Row>
    </Container>
  );
};

export default Dashboard;
