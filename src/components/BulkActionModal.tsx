import { Fragment } from "react";

interface BulkActionModalProps {
  isOpen: boolean;
  title: string;
  message: string;
  actionLabel: string;
  actionColor?: "red" | "primary" | "blue";
  onConfirm: () => void;
  onCancel: () => void;
  isLoading?: boolean;
}

export function BulkActionModal({
  isOpen,
  title,
  message,
  actionLabel,
  actionColor = "primary",
  onConfirm,
  onCancel,
  isLoading = false,
}: BulkActionModalProps) {
  if (!isOpen) return null;

  const actionClasses = {
    red: "bg-red-600 hover:bg-red-700 text-white",
    primary: "bg-primary-600 hover:bg-primary-700 text-white",
    blue: "bg-blue-600 hover:bg-blue-700 text-white",
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
      <div className="card-base w-full max-w-md rounded-lg p-6">
        <h2 className="text-lg font-bold text-gray-900">{title}</h2>
        <p className="mt-2 text-sm text-gray-600">{message}</p>

        <div className="mt-6 flex items-center justify-end gap-3">
          <button
            type="button"
            onClick={onCancel}
            disabled={isLoading}
            className="rounded-lg border border-gray-300 px-4 py-2 text-sm font-medium text-gray-700 transition hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-50"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={onConfirm}
            disabled={isLoading}
            className={`rounded-lg px-4 py-2 text-sm font-medium transition disabled:cursor-not-allowed disabled:opacity-50 ${actionClasses[actionColor]}`}
          >
            {isLoading ? "Processing..." : actionLabel}
          </button>
        </div>
      </div>
    </div>
  );
}

export default BulkActionModal;
