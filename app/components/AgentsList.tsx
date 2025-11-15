import React from "react";

type Agent = {
  id: string;
  name: string;
  status: string;
  avgHandleTime?: string;
  answered?: number;
};

const AgentsList: React.FC<{ agents: Agent[] }> = ({ agents }) => {
  return (
    <div className="cc-agents">
      <table className="cc-table">
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Status</th>
            <th>Avg Handle</th>
            <th>Answered</th>
          </tr>
        </thead>
        <tbody>
          {agents.map((a) => (
            <tr key={a.id}>
              <td>{a.id}</td>
              <td>{a.name}</td>
              <td>{a.status}</td>
              <td>{a.avgHandleTime ?? '-'}</td>
              <td>{a.answered ?? 0}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default AgentsList;
