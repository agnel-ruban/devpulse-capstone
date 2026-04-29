export function TimeRangeFilter() {
  return (
    <label>
      Time Range
      <select style={{ marginLeft: 8 }}>
        <option>Last 7 days</option>
        <option>Last 30 days</option>
        <option>Last 90 days</option>
      </select>
    </label>
  );
}
