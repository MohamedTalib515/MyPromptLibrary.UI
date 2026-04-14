import { useState } from "react";

interface BulkActionsBarProps {
  selectedCount: number;
  onDelete: () => void;
  onTag: () => void;
  onExport: () => void;
  onClearSelection: () => void;
}

export function BulkActionsBar({ selectedCount, onDelete, onTag, onExport, onClearSelection }: BulkActionsBarProps) {
  const [isOpen, setIsOpen] = useState(false);

  if (selectedCount === 0) return null;

  return (
    <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-40">
      <div className="rounded-lg bg-white p-4 shadow-lg border border-gray-200">
        <div className="flex items-center gap-4">
          <span className="text-sm font-medium text-gray-900">{selectedCount} selected</span>

          <div className="h-6 w-px bg-gray-300" />

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onTag}
              className="rounded-lg border border-primary-300 bg-primary-50 px-4 py-2 text-sm font-medium text-primary-700 transition hover:bg-primary-100"
            >
              Tag
            </button>

            <button
              type="button"
              onClick={onExport}
              className="rounded-lg border border-blue-300 bg-blue-50 px-4 py-2 text-sm font-medium text-blue-700 transition hover:bg-blue-100"
            >
              Export
            </button>

            <button
              type="button"
              onClick={onDelete}
              className="rounded-lg border border-red-300 bg-red-50 px-4 py-2 text-sm font-medium text-red-700 transition hover:bg-red-100"
            >
              Delete
            </button>

            <button
              type="button"
              onClick={onClearSelection}
              className="rounded-lg border border-gray-300 bg-gray-50 px-4 py-2 text-sm font-medium text-gray-700 transition hover:bg-gray-100"
            >
              Clear
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default BulkActionsBar;
