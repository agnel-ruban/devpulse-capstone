interface Metrics {
  commits: number;
  pullRequests: number;
  openedIssues: number;
}

export function MetricsCards({ metrics }: { metrics: Metrics }) {
  return (
    <div style={{ display: "flex", gap: 16 }}>
      <div>Commits: {metrics.commits}</div>
      <div>PRs: {metrics.pullRequests}</div>
      <div>Issues: {metrics.openedIssues}</div>
    </div>
  );
}
