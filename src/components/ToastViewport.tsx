import type { ToastItem } from "../types";

const toneClasses = {
  info: "border-brand-300/30 bg-slate-900/95",
  success: "border-emerald-400/30 bg-slate-900/95",
  error: "border-rose-400/30 bg-slate-900/95",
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
          className={`pointer-events-auto rounded-2xl border px-4 py-3 shadow-soft ${toneClasses[toast.tone]}`}
        >
          <div className="flex items-start justify-between gap-3">
            <div>
              <p className="text-sm font-semibold text-white">{toast.title}</p>
              <p className="mt-1 text-sm text-slate-300">{toast.message}</p>
            </div>
            <button
              type="button"
              onClick={() => onDismiss(toast.id)}
              className="text-slate-500 transition hover:text-white"
            >
              x
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}

export default ToastViewport;
