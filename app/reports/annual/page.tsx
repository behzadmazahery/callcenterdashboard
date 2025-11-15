import React from "react";
import PieChart from "../../components/PieChart";
import { sampleCallVolumeAnnual } from "../../../data/sampleReports";

const AnnualReport: React.FC = () => {
  return (
    <div className="cc-page">
      <h1>Annual Report</h1>
      <p style={{ marginBottom: 12 }}>Call volume for the last 12 months.</p>
      <div style={{ width: 900, maxWidth: "100%" }}>
        <PieChart
          labels={[
            "Jan",
            "Feb",
            "Mar",
            "Apr",
            "May",
            "Jun",
            "Jul",
            "Aug",
            "Sep",
            "Oct",
            "Nov",
            "Dec",
          ]}
          data={sampleCallVolumeAnnual}
          title="Annual calls"
        />
      </div>
    </div>
  );
};

export default AnnualReport;
