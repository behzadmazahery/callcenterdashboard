"use client";

import React from "react";
import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  Legend,
  Title,
} from "chart.js";
import { Pie } from "react-chartjs-2";

ChartJS.register(ArcElement, Tooltip, Legend, Title);

const PieChart: React.FC<{ labels: string[]; data: number[]; title?: string }> = ({ labels, data, title }) => {
  const chartData = {
    labels,
    datasets: [
      {
        data,
        backgroundColor: [
          "#ef4444",
          "#f59e0b",
          "#f97316",
          "#60a5fa",
          "#34d399",
          "#a78bfa",
        ],
      },
    ],
  };

  const options = {
    responsive: true,
    plugins: { legend: { position: "right" as const }, title: { display: Boolean(title), text: title } },
    maintainAspectRatio: false,
  };

  return (
    <div style={{ height: 360 }}>
      <Pie data={chartData} options={options} />
    </div>
  );
};

export default PieChart;
