import React from "react";
import BarChart from "../../components/BarChart";
import { sampleCallVolumeMonthly } from "../../../data/sampleReports";

const MonthlyReport: React.FC = () => {
  return (
    <div className="cc-page">
      <h1>Monthly Report</h1>
      <p style={{ marginBottom: 12 }}>Call volume for the last 30 days.</p>
      <div style={{ width: 900, maxWidth: "100%" }}>
        <BarChart data={sampleCallVolumeMonthly} title="Monthly calls" />
      </div>
    </div>
  );
};

export default MonthlyReport;
