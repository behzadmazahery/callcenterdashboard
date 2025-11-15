import React from "react";

// Small, dependency-free sparkline/area chart using SVG and a simple data array
const CallVolumeChart: React.FC<{ data: number[] }> = ({ data }) => {
  const width = 300;
  const height = 80;
  const padding = 6;

  if (!data || data.length === 0) {
    return <div className="cc-chart-empty">No data</div>;
  }

  const max = Math.max(...data);
  const points = data
    .map((v, i) => {
      const x = (i / (data.length - 1)) * (width - padding * 2) + padding;
      const y = height - (v / max) * (height - padding * 2) - padding;
      return `${x},${y}`;
    })
    .join(" ");

  const areaPath = `M ${padding},${height - padding} L ${points} L ${width - padding},${height - padding} Z`;

  return (
    <svg className="cc-chart" viewBox={`0 0 ${width} ${height}`} width={width} height={height}>
      <defs>
        <linearGradient id="g1" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0%" stopColor="#60a5fa" stopOpacity="0.6" />
          <stop offset="100%" stopColor="#60a5fa" stopOpacity="0.05" />
        </linearGradient>
      </defs>
      <path d={areaPath} fill="url(#g1)" stroke="none" />
      <polyline points={points} fill="none" stroke="#2563eb" strokeWidth={2} strokeLinejoin="round" strokeLinecap="round" />
    </svg>
  );
};

export default CallVolumeChart;
