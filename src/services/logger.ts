export type LogLevel = "info" | "warn" | "error";

export interface LogEntry {
  id: string;
  timestamp: Date;
  level: LogLevel;
  action: string;
  details?: Record<string, unknown>;
  user?: string;
  status: "success" | "failed" | "pending";
}

class Logger {
  private logs: LogEntry[] = [];
  private maxLogs = 1000;

  log(
    level: LogLevel,
    action: string,
    status: "success" | "failed" | "pending" = "pending",
    details?: Record<string, unknown>,
    user?: string
  ): LogEntry {
    const entry: LogEntry = {
      id: `log-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
      timestamp: new Date(),
      level,
      action,
      details,
      user,
      status,
    };

    this.logs.push(entry);

    // Keep only the last maxLogs entries
    if (this.logs.length > this.maxLogs) {
      this.logs = this.logs.slice(-this.maxLogs);
    }

    // Log to console in development
    if (import.meta.env.DEV) {
      console.log(`[${level.toUpperCase()}] ${action}:`, entry);
    }

    return entry;
  }

  info(action: string, details?: Record<string, unknown>, user?: string) {
    return this.log("info", action, "success", details, user);
  }

  warn(action: string, details?: Record<string, unknown>, user?: string) {
    return this.log("warn", action, "pending", details, user);
  }

  error(action: string, details?: Record<string, unknown>, user?: string) {
    return this.log("error", action, "failed", details, user);
  }

  getLogs(): LogEntry[] {
    return [...this.logs];
  }

  getLogsByLevel(level: LogLevel): LogEntry[] {
    return this.logs.filter((log) => log.level === level);
  }

  getLogsByAction(action: string): LogEntry[] {
    return this.logs.filter((log) => log.action.toLowerCase().includes(action.toLowerCase()));
  }

  clearLogs(): void {
    this.logs = [];
  }

  exportLogs(format: "json" | "csv" = "json"): string {
    if (format === "json") {
      return JSON.stringify(this.logs, null, 2);
    }

    // CSV format
    const headers = ["ID", "Timestamp", "Level", "Action", "Status", "User", "Details"];
    const rows = this.logs.map((log) => [
      log.id,
      log.timestamp.toISOString(),
      log.level,
      log.action,
      log.status,
      log.user || "",
      JSON.stringify(log.details || {}),
    ]);

    const csv = [headers, ...rows].map((row) => row.map((cell) => `"${cell}"`).join(",")).join("\n");
    return csv;
  }
}

export const logger = new Logger();
