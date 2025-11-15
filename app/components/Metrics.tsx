import React from "react";

type Metric = {
  label: string;
  value: string | number;
  delta?: string;
};

const Metrics: React.FC<{ metrics: Metric[] }> = ({ metrics }) => {
  return (
    <div className="cc-metrics">
      {metrics.map((m) => (
        <div key={m.label} className="cc-metric-card">
          <div className="cc-metric-label">{m.label}</div>
          <div className="cc-metric-value">{m.value}</div>
          {m.delta && <div className="cc-metric-delta">{m.delta}</div>}
        </div>
      ))}
    </div>
  );
};

export default Metrics;
