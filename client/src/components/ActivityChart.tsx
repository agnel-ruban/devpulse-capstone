import { Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";

interface ActivityPoint {
  date: string;
  commits: number;
  pullRequests: number;
}

export function ActivityChart({ data }: { data: ActivityPoint[] }) {
  return (
    <div style={{ width: "100%", height: 300 }}>
      <ResponsiveContainer>
        <LineChart data={data}>
          <XAxis dataKey="date" />
          <YAxis />
          <Tooltip />
          <Line dataKey="commits" stroke="#2563eb" />
          <Line dataKey="pullRequests" stroke="#16a34a" />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}
