import React from "react";
import Chart from "react-apexcharts";

function SalesOverviewChart() {
  const options = {
    chart: {
      type: "bar",
      height: 290,
      toolbar: { show: false }
    },
    colors: ["var(--bs-primary)", "var(--bs-secondary)"],
    plotOptions: {
      bar: {
        borderRadius: 3,
        columnWidth: "25%",
      }
    },
    dataLabels: { enabled: false },
    xaxis: {
      categories: ["Jan", "Feb", "Mar", "Apr", "May", "Jun"]
    },
    yaxis: {
      labels: {
        style: { colors: "#adb0bb" }
      }
    },
    legend: {
      position: "top"
    }
  };

  const series = [
    {
      name: "AmplexAdmin",
      data: [355, 390, 300, 350, 390, 180]
    },
    {
      name: "PixelxAdmin",
      data: [280, 250, 325, 215, 250, 300]
    }
  ];

  return (
    <div id="sales-overview" className="mt-4">
      <Chart options={options} series={series} type="bar" height={290} />
    </div>
  );
}

export default SalesOverviewChart;
