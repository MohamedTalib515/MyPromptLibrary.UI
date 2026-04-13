import { createContext, useCallback, useContext, useMemo, useState } from "react";
import ToastViewport from "../components/ToastViewport";
import type { ChildrenProps, ToastContextValue, ToastItem } from "../types";

const ToastContext = createContext<ToastContextValue | null>(null);

let toastId = 0;

export function ToastProvider({ children }: ChildrenProps) {
  const [toasts, setToasts] = useState<ToastItem[]>([]);

  const dismissToast = useCallback((id: number) => {
    setToasts((current) => current.filter((toast) => toast.id !== id));
  }, []);

  const showToast = useCallback<ToastContextValue["showToast"]>(
    ({ title, message, tone = "info" }) => {
      const id = ++toastId;
      setToasts((current) => [...current, { id, title, message, tone }]);
      window.setTimeout(() => dismissToast(id), 3200);
    },
    [dismissToast],
  );

  const value = useMemo<ToastContextValue>(
    () => ({
      dismissToast,
      showToast,
      success: (message, title = "Success") => showToast({ title, message, tone: "success" }),
      error: (message, title = "Something went wrong") =>
        showToast({ title, message, tone: "error" }),
      info: (message, title = "Heads up") => showToast({ title, message, tone: "info" }),
    }),
    [dismissToast, showToast],
  );

  return (
    <ToastContext.Provider value={value}>
      {children}
      <ToastViewport toasts={toasts} onDismiss={dismissToast} />
    </ToastContext.Provider>
  );
}

export function useToast() {
  const context = useContext(ToastContext);

  if (!context) {
    throw new Error("useToast must be used within ToastProvider");
  }

  return context;
}
