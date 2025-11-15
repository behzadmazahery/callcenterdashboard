import React from "react";
import BarChart from "../components/BarChart";
import PieChart from "../components/PieChart";
import {
  sampleCallVolumeDaily,
  sampleCallVolumeWeekly,
  sampleCallVolumeMonthly,
  sampleCallVolumeAnnual,
} from "../../data/sampleReports";

const ReportsIndex: React.FC = () => {
  return (
    <div className="cc-page px-2 md:px-6">
      <h1 className="text-2xl font-semibold mb-2">Reports</h1>
      <p className="text-sm text-gray-600 mb-4">
        Overview — separate charts for each timeframe.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Daily */}
        <section className="bg-white p-4 rounded-lg shadow">
          <h2 className="text-lg font-medium mb-2">Daily</h2>
          <div className="w-full">
            <BarChart
              data={sampleCallVolumeDaily}
              title="Last 24 hours"
              labels={Array.from(
                { length: sampleCallVolumeDaily.length },
                (_, i) => `${i}:00`
              )}
            />
          </div>
        </section>

        {/* Weekly */}
        <section className="bg-white p-4 rounded-lg shadow">
          <h2 className="text-lg font-medium mb-2">Weekly</h2>
          <div className="w-full">
            <BarChart
              data={sampleCallVolumeWeekly}
              title="Last 7 days"
              labels={["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"]}
            />
          </div>
        </section>

        {/* Monthly */}
        <section className="bg-white p-4 rounded-lg shadow">
          <h2 className="text-lg font-medium mb-2">Monthly</h2>
          <div className="w-full">
            <BarChart
              data={sampleCallVolumeMonthly}
              title="Last 30 days"
              labels={Array.from(
                { length: sampleCallVolumeMonthly.length },
                (_, i) => `${i + 1}`
              )}
            />
          </div>
        </section>

        {/* Annual */}
        <section className="bg-white p-4 rounded-lg shadow">
          <h2 className="text-lg font-medium mb-2">Annual</h2>
          <div className="w-full">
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
              title="Last 12 months"
            />
          </div>
        </section>
      </div>
    </div>
  );
};

export default ReportsIndex;
