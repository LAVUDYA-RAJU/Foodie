export const sparkOptions = {
    chart: {
      type: 'line',
      height: 160,
      sparkline: {
        enabled: true,
      },
    },
    stroke: {
      curve: 'smooth',
    },
    tooltip: {
      fixed: {
        enabled: false,
      },
      x: {
        show: false,
      },
      y: {
        title: {
          formatter: () => '',
        },
      },
      marker: {
        show: false,
      },
    },
  };
 
  export const sparkSeries = [{
    data: [47, 45, 54, 38, 56, 24, 65, 31, 37, 39, 62, 51],
  }];
 
  export const barOptions = {
    chart: {
      type: 'bar',
      height: 350,
    },
    plotOptions: {
      bar: {
        horizontal: false,
      },
    },
    dataLabels: {
      enabled: false,
    },
    xaxis: {
      categories: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep','Oct', 'Nov', 'Dec'],
    },
  };
 
  export const barSeries = [{
    name: 'series-1',
    data: [30, 40, 45, 50, 49, 60, 70, 91, 125,126,130,135],
  }];
 
  export const donutOptions = {
    chart: {
      type: 'donut',
      height: 350,
    },
    labels: ['Team A', 'Team B', 'Team C', 'Team D'],
  };
 
  export const donutSeries = [44, 55, 41, 17];
 
  export const areaOptions = {
    chart: {
      type: 'area',
      height: 350,
    },
    dataLabels: {
      enabled: false,
    },
    stroke: {
      curve: 'smooth',
    },
    xaxis: {
      type: 'datetime',
      categories: [
        '2018-09-19T00:00:00',
        '2018-09-19T01:30:00',
        '2018-09-19T02:30:00',
        '2018-09-19T03:30:00',
        '2018-09-19T04:30:00',
        '2018-09-19T05:30:00',
        '2018-09-19T06:30:00',
      ],
    },
  };
 
  export const areaSeries = [{
    name: 'series1',
    data: [31, 40, 28, 51, 42, 109, 100],
  }];
 
  export const lineOptions = {
    chart: {
      type: 'line',
      height: 350,
    },
    dataLabels: {
      enabled: false,
    },
    stroke: {
      curve: 'smooth',
    },
    xaxis: {
      categories: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
    },
  };
 
  export const lineSeries = [{
    name: 'series-1',
    data: [10, 41, 35, 51, 49, 62, 69, 91, 148, 122,12,11],
  }];