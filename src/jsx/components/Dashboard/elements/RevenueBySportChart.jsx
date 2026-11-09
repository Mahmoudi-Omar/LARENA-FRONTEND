import ReactApexChart from "react-apexcharts";

const RevenueBySportChart = ({ data, onSliceClick }) => {
  const series = data.map((item) => item.totalRevenue);
  const labels = data.map((item) => item.sport);

  const handleSliceClick = (event, chartContext, config) => {
    const clickedIndex = config.dataPointIndex;
    if (clickedIndex < 0 || clickedIndex >= labels.length) return;
    const clickedSport = labels[clickedIndex];
    if (onSliceClick) onSliceClick(clickedSport);
  };

  const options = {
    chart: {
      type: "pie",
      width: 380,
      events: {
        dataPointSelection: handleSliceClick,
      },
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
