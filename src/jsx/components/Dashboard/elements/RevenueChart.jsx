import { Fragment, useEffect, useState } from "react";
import ReactApexChart from "react-apexcharts";
import paymentsApi from "../../../../api/paymentsApi";

const RevenueChart = ({ percentage, seriesData }) => {
  const series = [
    {
      name: "Total Sales",
      type: "column",
      data: seriesData,
    },
  ];

  const options = {
    chart: {
      height: 100,
      width: 150,
      type: "bar",
      toolbar: {
        show: false,
      },
      sparkline: {
        enabled: true,
      },
    },
    //colors:['var(--primary)'],
    grid: {
      show: false,
    },
    dataLabels: {
      enabled: false,
    },
    legend: {
      show: false,
    },
    plotOptions: {
      bar: {
        horizontal: false,
        columnWidth: "85%",
        borderRadius: 2,
        endingShape: "rounded",
      },
    },
    fill: {
      type: "solid",
      colors: undefined,
    },
    colors: [
      function ({ dataPointIndex }) {
        return dataPointIndex === 1 ? "#fff" : "rgba(255, 255, 255, 0.30)";
      },
    ],
    stroke: {
      show: false,
    },
    xaxis: {
      labels: {
        show: false,
      },
      axisBorder: {
        show: false,
      },
      axisTicks: {
        show: false,
      },
      tooltip: {
        enabled: false,
      },
    },
    yaxis: {
      show: false,
    },
    tooltip: {
      enabled: false,
    },
  };
  return (
    <Fragment>
      <ReactApexChart
        options={options}
        series={series}
        type="bar"
        height={100}
        width={150}
      />
    </Fragment>
  );
};
export default RevenueChart;
