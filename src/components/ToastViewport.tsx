import type { ToastItem } from "../types";

const toneClasses = {
  info: "border-primary-200 bg-primary-50",
  success: "border-green-200 bg-green-50",
  error: "border-red-200 bg-red-50",
} as const;

const toneTextClasses = {
  info: "text-primary-900",
  success: "text-green-900",
  error: "text-red-900",
} as const;

const toneSubTextClasses = {
  info: "text-primary-800",
  success: "text-green-800",
  error: "text-red-800",
} as const;

interface ToastViewportProps {
  toasts: ToastItem[];
  onDismiss: (id: number) => void;
}

function ToastViewport({ toasts, onDismiss }: ToastViewportProps) {
  return (
    <div className="pointer-events-none fixed bottom-4 right-4 z-50 flex w-[calc(100%-2rem)] max-w-sm flex-col gap-3">
      {toasts.map((toast) => (
        <div
          key={toast.id}
          className={`pointer-events-auto rounded-lg border px-4 py-3 shadow-card ${toneClasses[toast.tone]}`}
        >
          <div className="flex items-start justify-between gap-3">
            <div>
              <p className={`text-sm font-semibold ${toneTextClasses[toast.tone]}`}>{toast.title}</p>
              <p className={`mt-1 text-sm ${toneSubTextClasses[toast.tone]}`}>{toast.message}</p>
            </div>
            <button
              type="button"
              onClick={() => onDismiss(toast.id)}
              className={`font-semibold transition hover:opacity-70 ${toneTextClasses[toast.tone]}`}
            >
              ×
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}

export default ToastViewport;
