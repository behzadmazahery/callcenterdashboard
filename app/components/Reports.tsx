"use client";

import React, { useState } from "react";
import CallVolumeChart from "./CallVolumeChart";
import {
  sampleCallVolumeDaily,
  sampleCallVolumeWeekly,
  sampleCallVolumeMonthly,
  sampleCallVolumeAnnual,
} from "../../data/sampleReports";

const TABS = ["Daily", "Weekly", "Monthly", "Annual"] as const;
type Tab = (typeof TABS)[number];

const Reports: React.FC = () => {
  const [tab, setTab] = useState<Tab>("Daily");

  const getDataForTab = (t: Tab) => {
    switch (t) {
      case "Daily":
        return sampleCallVolumeDaily;
      case "Weekly":
        return sampleCallVolumeWeekly;
      case "Monthly":
        return sampleCallVolumeMonthly;
      case "Annual":
        return sampleCallVolumeAnnual;
    }
  };

  const data = getDataForTab(tab);

  return (
    <div className="cc-reports-card" style={{ background: "var(--cc-panel)", padding: 12, borderRadius: 8 }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 8 }}>
        <h3 style={{ margin: 0 }}>Call volume</h3>
        <div style={{ display: "flex", gap: 8 }}>
          {TABS.map((t) => (
            <button
              key={t}
              onClick={() => setTab(t)}
              className={tab === t ? "cc-tab-active" : "cc-tab"}
              style={{
                padding: "6px 8px",
                borderRadius: 6,
                border: "1px solid #e6edf7",
                background: tab === t ? "#eef6ff" : "transparent",
                cursor: "pointer",
              }}
            >
              {t}
            </button>
          ))}
        </div>
      </div>

      <div>
        <CallVolumeChart data={data} />
      </div>
    </div>
  );
};

export default Reports;
