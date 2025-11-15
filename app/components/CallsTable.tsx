import React from "react";

type Call = {
  id: string;
  caller: string;
  agent: string;
  duration: string;
  status: string;
  startedAt: string;
};

const CallsTable: React.FC<{ calls: Call[] }> = ({ calls }) => {
  return (
    <div className="cc-calls">
      <table className="cc-table">
        <thead>
          <tr>
            <th>ID</th>
            <th>Caller</th>
            <th>Agent</th>
            <th>Duration</th>
            <th>Status</th>
            <th>Start</th>
          </tr>
        </thead>
        <tbody>
          {calls.map((c) => (
            <tr key={c.id}>
              <td>{c.id}</td>
              <td>{c.caller}</td>
              <td>{c.agent}</td>
              <td>{c.duration}</td>
              <td>{c.status}</td>
              <td>{c.startedAt}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default CallsTable;
