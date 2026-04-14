import { useLogs } from "../context/LogsContext";

export function ActivityFeed() {
  const { logs } = useLogs();

  // Get the last 20 activities/logs
  const activities = logs.slice(-20).reverse();

  if (activities.length === 0) {
    return (
      <div className="card-base rounded-lg p-6">
        <h3 className="text-lg font-semibold text-gray-900">Activity Feed</h3>
        <p className="mt-4 text-center text-gray-500">No recent activities</p>
      </div>
    );
  }

  return (
    <div className="card-base rounded-lg p-6">
      <h3 className="text-lg font-semibold text-gray-900">Activity Feed</h3>
      <div className="mt-4 space-y-3">
        {activities.map((log) => (
          <div key={log.id} className="flex items-start gap-3 border-l-4 border-primary-200 pl-3 py-2">
            <div className="flex-1">
              <p className="text-sm font-medium text-gray-900">{log.action}</p>
              <p className="text-xs text-gray-500">
                {log.timestamp.toLocaleTimeString()} • {log.status}
              </p>
            </div>
            <span
              className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ${
                log.level === "error"
                  ? "bg-red-100 text-red-800"
                  : log.level === "warn"
                    ? "bg-amber-100 text-amber-800"
                    : "bg-green-100 text-green-800"
              }`}
            >
              {log.level}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

export default ActivityFeed;
