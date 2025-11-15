import React from "react";
import BarChart from "../../components/BarChart";
import { sampleCallVolumeDaily } from "../../../data/sampleReports";

const DailyReport: React.FC = () => {
  return (
    <div className="cc-page">
      <h1>Daily Report</h1>
      <p style={{ marginBottom: 12 }}>Call volume for the last 24 hours.</p>
      <div style={{ width: 640, maxWidth: "100%" }}>
        <BarChart data={sampleCallVolumeDaily} title="Daily calls" />
      </div>
    </div>
  );
};

export default DailyReport;
