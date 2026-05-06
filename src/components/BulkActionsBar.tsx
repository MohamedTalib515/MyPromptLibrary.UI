import { useState } from "react";

interface BulkActionsBarProps {
  selectedCount: number;
  onDelete: () => void;
  onTag: () => void;
  onExport: () => void;
  onExportImages: (format: "png" | "jpg") => void;
  onClearSelection: () => void;
}

export function BulkActionsBar({ selectedCount, onDelete, onTag, onExport, onExportImages, onClearSelection }: BulkActionsBarProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [showImageFormats, setShowImageFormats] = useState(false);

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

            <div className="relative">
              <button
                type="button"
                onClick={() => setShowImageFormats(!showImageFormats)}
                className="rounded-lg border border-purple-300 bg-purple-50 px-4 py-2 text-sm font-medium text-purple-700 transition hover:bg-purple-100"
              >
                📥 Images
              </button>

              {showImageFormats && (
                <div className="absolute bottom-full right-0 mb-2 flex flex-col gap-2 rounded-lg border border-gray-200 bg-white shadow-lg">
                  <button
                    type="button"
                    onClick={() => {
                      onExportImages("png");
                      setShowImageFormats(false);
                    }}
                    className="px-4 py-2 text-left text-sm font-medium text-gray-700 hover:bg-gray-50 rounded-t-lg"
                  >
                    Export as PNG
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      onExportImages("jpg");
                      setShowImageFormats(false);
                    }}
                    className="px-4 py-2 text-left text-sm font-medium text-gray-700 hover:bg-gray-50 rounded-b-lg"
                  >
                    Export as JPG
                  </button>
                </div>
              )}
            </div>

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
