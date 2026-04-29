const activities = [
  "Merged PR #21 on devpulse-capstone",
  "Opened issue: improve auth error handling",
  "Pushed 3 commits to main"
];

export function ActivityFeed() {
  return (
    <div>
      <h3>Recent Activity</h3>
      <ul>
        {activities.map((activity) => (
          <li key={activity}>{activity}</li>
        ))}
      </ul>
    </div>
  );
}
