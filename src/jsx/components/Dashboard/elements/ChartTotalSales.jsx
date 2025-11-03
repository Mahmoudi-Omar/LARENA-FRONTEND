import ReactApexChart from "react-apexcharts";

const ChartTotalSales = ({ data }) => {
  const series = [
    {
      name: "Total Sales",
      type: "column",
      data: data,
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
        return dataPointIndex === 1
          ? "var(--bs-secondary)"
          : "rgba(var(--bs-secondary-rgb), 0.15)";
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
    <ReactApexChart
      options={options}
      series={series}
      type="bar"
      height={100}
      width={150}
    />
  );
};
export default ChartTotalSales;
