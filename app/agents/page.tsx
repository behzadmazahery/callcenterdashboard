import React from "react";
import AgentsList from "../components/AgentsList";
import { sampleAgents } from "../../data/sampleAgents";

const AgentsPage: React.FC = () => {
  return (
    <div className="cc-page">
      <h1>Agents</h1>
      <p style={{ marginBottom: 12 }}>Overview of agent statuses and activity.</p>
      <AgentsList agents={sampleAgents} />
    </div>
  );
};

export default AgentsPage;
