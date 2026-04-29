import { useMemo } from "react";
import { AppLayout } from "./components/AppLayout";
import { RepoSelector } from "./components/RepoSelector";
import { TimeRangeFilter } from "./components/TimeRangeFilter";
import { MetricsCards } from "./components/MetricsCards";
import { ActivityChart } from "./components/ActivityChart";
import { ActivityFeed } from "./components/ActivityFeed";

const chartData = [
  { date: "Apr 20", commits: 5, pullRequests: 1 },
  { date: "Apr 21", commits: 3, pullRequests: 2 },
  { date: "Apr 22", commits: 8, pullRequests: 3 }
];

export function App() {
  const metrics = useMemo(
    () => ({
      commits: chartData.reduce((sum, row) => sum + row.commits, 0),
      pullRequests: chartData.reduce((sum, row) => sum + row.pullRequests, 0),
      openedIssues: 3
    }),
    []
  );

  return (
    <AppLayout title="DevPulse Analytics Dashboard">
      <RepoSelector />
      <TimeRangeFilter />
      <MetricsCards metrics={metrics} />
      <ActivityChart data={chartData} />
      <ActivityFeed />
    </AppLayout>
  );
}
