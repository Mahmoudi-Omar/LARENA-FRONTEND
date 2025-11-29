import ReactApexChart from "react-apexcharts";

const RevenueBySportChart = ({ data }) => {
  console.log(data);
  const series = data.map((item) => item.totalRevenue);
  const labels = data.map((item) => item.sport);

  const options = {
    chart: {
      type: "pie",
      width: 380,
    },
    labels: labels,
    legend: {
      labels: {
        colors: "#fff",
      },
      position: "bottom",
    },
    responsive: [
      {
        breakpoint: 480,
        options: {
          chart: {
            width: 200,
          },
          legend: {
            position: "bottom",
          },
        },
      },
    ],
  };

  return (
    <ReactApexChart
      key={JSON.stringify(series)}
      options={options}
      series={series}
      type="pie"
      width={380}
    />
  );
};

export default RevenueBySportChart;
