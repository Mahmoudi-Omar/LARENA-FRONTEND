import ReactApexChart from "react-apexcharts";

const ChartSpendingStatistic = ({ income, expenses, months }) => {
  const series = [
    {
      name: "Income",
      type: "column",
      data: income, // totalIncome
    },
    {
      name: "Expense",
      type: "column",
      data: expenses, // totalExpense
    },
  ];

  const options = {
    chart: {
      height: 200,
      type: "bar",
      stacked: false,
      toolbar: {
        show: false,
      },
    },
    grid: {
      show: true,
      strokeDashArray: 3,
      borderColor: "var(--bs-border-color)",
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
        endingShape: "rounded",
        columnWidth: "60%",
        borderRadius: 2,
      },
    },
    fill: {
      type: "solid",
      gradient: {
        inverseColors: false,
        shade: "light",
        type: "vertical",
      },
    },
    colors: ["var(--bs-secondary)", "var(--bs-primary)"],
    labels: months, // here months
    markers: {
      size: 0,
    },
    stroke: {
      show: true,
      width: 6,
      colors: ["transparent"],
    },
    xaxis: {
      categories: months,
      type: "month",
      labels: {
        style: {
          fontSize: "13px",
          colors: "var(--bs-gray-300)",
        },
      },
      axisBorder: {
        show: true,
        color: "transparent",
        height: 1,
        width: "100%",
        offsetX: 0,
        offsetY: 0,
      },
      axisTicks: {
        show: false,
      },
    },
    yaxis: {
      min: 0,
      labels: {
        style: {
          colors: "var(--bs-gray-400)",
          fontSize: "12px",
        },
      },
    },
    tooltip: {
      enabled: true,
      shared: false,
      intersect: false,

      y: {
        formatter: function (val) {
          return val + " TND";
        },
      },
    },
  };

  return (
    <>
      <ReactApexChart
        key={JSON.stringify(series)}
        options={options}
        series={series}
        type="bar"
        height={200}
      />
    </>
  );
};
export default ChartSpendingStatistic;
