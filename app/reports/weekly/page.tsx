import React from "react";
import BarChart from "../../components/BarChart";
import { sampleCallVolumeWeekly } from "../../../data/sampleReports";

const WeeklyReport: React.FC = () => {
  return (
    <div className="cc-page">
      <h1>Weekly Report</h1>
      <p style={{ marginBottom: 12 }}>Call volume for the last 7 days.</p>
      <div style={{ width: 640, maxWidth: "100%" }}>
        <BarChart data={sampleCallVolumeWeekly} title="Weekly calls" />
      </div>
    </div>
  );
};

export default WeeklyReport;
