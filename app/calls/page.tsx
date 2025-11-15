import React from "react";
import CallsTable from "../components/CallsTable";
import { sampleCalls } from "../../data/sampleCalls";

const CallsPage: React.FC = () => {
  return (
    <div className="cc-page">
      <h1>Calls</h1>
      <p style={{ marginBottom: 12 }}>List of recent calls handled by the contact center.</p>
      <CallsTable calls={sampleCalls} />
    </div>
  );
};

export default CallsPage;
