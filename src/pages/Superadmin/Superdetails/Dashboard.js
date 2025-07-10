import React from 'react';
import { Container, Grid, Box, Typography } from '@mui/material';
import Chart from 'react-apexcharts';
import './Dashboard.css';

const Dashboard = () => {
  const sparkChartOptions = {
    chart: {
      id: 'spark1',
      type: 'line',
      sparkline: {
        enabled: true
      }
    },
    stroke: {
      curve: 'smooth'
    },
    series: [{
      name: 'Clicks',
      data: [5, 6, 8, 6, 5, 6, 4, 8, 6]
    }],
    markers: {
      size: 0
    }
  };

  const radialBarOptions = {
    chart: {
      type: 'radialBar'
    },
    series: [67],
    labels: ['June']
  };

  const lineChartOptions = {
    chart: {
      type: 'line'
    },
    series: [{
      name: 'Students',
      data: [10, 20, 15, 30, 20, 40]
    }, {
      name: 'Tutors',
      data: [20, 30, 25, 35, 30, 45]
    }, {
      name: 'Subjects',
      data: [15, 25, 20, 40, 25, 50]
    }]
  };

  const barChartOptions = {
    chart: {
      type: 'bar'
    },
    series: [{
      name: 'Product A',
      data: [10, 20, 15, 30, 20, 40]
    }, {
      name: 'Product B',
      data: [20, 30, 25, 35, 30, 45]
    }, {
      name: 'Product C',
      data: [15, 25, 20, 40, 25, 50]
    }]
  };

  const areaChartOptions = {
    chart: {
      type: 'area'
    },
    series: [{
      name: 'Students',
      data: [10, 20, 15, 30, 20, 40]
    }, {
      name: 'Tutors',
      data: [20, 30, 25, 35, 30, 45]
    }, {
      name: 'Subjects',
      data: [15, 25, 20, 40, 25, 50]
    }]
  };

  return (
    <Container>
      <Grid container spacing={4}>
        {['VIEWS','Tutors', 'Students', 'Subjects'].map((label, index) => ( 
          <Grid item xs={12} sm={6} md={3} key={label} >
            <Box className={`styled-box gradient-background-${index}`}>
              <div className="details">
                <Typography variant="h3">{[1213, 422, 311, 22][index]}</Typography> 
                <Typography variant="h5"  style={{color:'black'}}>{label}</Typography>
              </div>
              <Chart options={sparkChartOptions} series={sparkChartOptions.series} type="line" height={80} />
            </Box>
          </Grid>
        ))}
      </Grid>

      <Grid container spacing={4} mt={4}>
        <Grid item xs={12} md={5}>
          <Box className="styled-box">
            <Chart options={radialBarOptions} series={radialBarOptions.series} type="radialBar" height={350} />
          </Box>
        </Grid>
        <Grid item xs={12} md={7}>
          <Box className="styled-box">
            <Chart options={lineChartOptions} series={lineChartOptions.series} type="line" height={350} />
          </Box>
        </Grid>
      </Grid>

      <Grid container spacing={4} mt={4}>
        <Grid item xs={12} md={5}>
          <Box className="styled-box">
            <Chart options={barChartOptions} series={barChartOptions.series} type="bar" height={350} />
          </Box>
        </Grid>
        <Grid item xs={12} md={7}>
          <Box className="styled-box">
            <Chart options={areaChartOptions} series={areaChartOptions.series} type="area" height={350} />
          </Box>
        </Grid>
      </Grid>
    </Container>
  );
};

export default Dashboard;
