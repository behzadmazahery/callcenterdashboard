import React from "react";
import Header from "./components/Header";
import Sidebar from "./components/Sidebar";
import Metrics from "./components/Metrics";
import CallsTable from "./components/CallsTable";
import Reports from "./components/Reports";
import { sampleCalls, sampleMetrics } from "../data/sampleCalls";

const Home: React.FC = () => {
  return (
    <div className="cc-app">
      <Header />
      <div className="cc-body">
        <Sidebar />
        <main className="cc-main">
          <section className="cc-top">
            <Metrics metrics={sampleMetrics} />
            <div className="cc-chart-card">
              <Reports />
            </div>
          </section>

          <section className="cc-section">
            <h2>Recent Calls</h2>
            <CallsTable calls={sampleCalls} />
          </section>
        </main>
      </div>
    </div>
  );
};

export default Home;
