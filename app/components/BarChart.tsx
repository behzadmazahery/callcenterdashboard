"use client";

import React from "react";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
  ChartOptions,
} from "chart.js";
import { Bar } from "react-chartjs-2";

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
);

const generateLabels = (length: number, prefix = "") => {
  // generate ascending numeric labels or prefixed labels
  return Array.from({ length }).map((_, i) => `${prefix}${i + 1}`);
};

const BarChart: React.FC<{
  data: number[];
  title?: string;
  labels?: string[];
}> = ({ data, title, labels }) => {
  const chartData = {
    labels: labels ?? generateLabels(data.length),
    datasets: [
      {
        label: title ?? "",
        data,
        backgroundColor: "rgba(37,99,235,0.85)",
        borderColor: "rgba(37,99,235,1)",
      },
    ],
  };

  const options: ChartOptions<"bar"> = {
    responsive: true,
    plugins: {
      legend: { display: false },
      title: { display: Boolean(title), text: title as string | undefined },
    },
    maintainAspectRatio: false,
  };

  return (
    <div style={{ height: 320 }}>
      <Bar data={chartData} options={options} />
    </div>
  );
};

export default BarChart;
