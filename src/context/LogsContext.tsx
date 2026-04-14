import { createContext, useContext, useCallback, useState } from "react";
import { logger, type LogEntry, type LogLevel } from "../services/logger";

interface LogsContextType {
  logs: LogEntry[];
  addLog: (level: LogLevel, action: string, status: "success" | "failed" | "pending", details?: Record<string, unknown>, user?: string) => LogEntry;
  clearLogs: () => void;
  exportLogs: (format: "json" | "csv") => string;
  getLogsByLevel: (level: LogLevel) => LogEntry[];
  getLogsByAction: (action: string) => LogEntry[];
}

const LogsContext = createContext<LogsContextType | undefined>(undefined);

export function LogsProvider({ children }: { children: React.ReactNode }) {
  const [logs, setLogs] = useState<LogEntry[]>([]);

  const addLog = useCallback(
    (
      level: LogLevel,
      action: string,
      status: "success" | "failed" | "pending" = "pending",
      details?: Record<string, unknown>,
      user?: string
    ) => {
      const entry = logger.log(level, action, status, details, user);
      setLogs((prev) => [...prev, entry]);
      return entry;
    },
    []
  );

  const clearLogs = useCallback(() => {
    logger.clearLogs();
    setLogs([]);
  }, []);

  const exportLogs = useCallback((format: "json" | "csv" = "json") => {
    return logger.exportLogs(format);
  }, []);

  const getLogsByLevel = useCallback((level: LogLevel) => {
    return logger.getLogsByLevel(level);
  }, []);

  const getLogsByAction = useCallback((action: string) => {
    return logger.getLogsByAction(action);
  }, []);

  return (
    <LogsContext.Provider value={{ logs, addLog, clearLogs, exportLogs, getLogsByLevel, getLogsByAction }}>
      {children}
    </LogsContext.Provider>
  );
}

export function useLogs() {
  const context = useContext(LogsContext);
  if (!context) {
    throw new Error("useLogs must be used within LogsProvider");
  }
  return context;
}
