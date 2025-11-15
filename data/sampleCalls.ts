export const sampleCalls = [
  {
    id: "C-1001",
    caller: "+1 555-0101",
    agent: "Alice",
    duration: "00:03:12",
    status: "Completed",
    startedAt: "2025-11-15 09:12",
  },
  {
    id: "C-1002",
    caller: "+1 555-0202",
    agent: "Bob",
    duration: "00:12:05",
    status: "Completed",
    startedAt: "2025-11-15 09:21",
  },
  {
    id: "C-1003",
    caller: "+1 555-0303",
    agent: "Carol",
    duration: "00:01:45",
    status: "Missed",
    startedAt: "2025-11-15 09:31",
  },
  {
    id: "C-1004",
    caller: "+1 555-0404",
    agent: "Dave",
    duration: "00:05:20",
    status: "Completed",
    startedAt: "2025-11-15 09:42",
  },
];

export const sampleMetrics = [
  { label: "Active Calls", value: 4, delta: "+12%" },
  { label: "Avg. Hold Time", value: "00:01:12", delta: "-3%" },
  { label: "Answered", value: 312, delta: "+8%" },
  { label: "Abandoned", value: 12, delta: "-5%" },
];

export const sampleCallVolume = [2, 5, 9, 7, 6, 8, 12, 9, 7, 6, 4, 3];

export default sampleCalls;
