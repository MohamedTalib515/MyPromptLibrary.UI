import { useState } from "react";
import { Link } from "react-router-dom";
import type { Prompt } from "../types";
import { clipText, formatTags } from "../utils/helpers";
import { exportPromptAsImage } from "../services/imageExport";

interface PromptCardProps {
  prompt: Prompt;
  onCopy: (content: string) => void;
  onDelete: (id: string | number) => void;
  deletingId: string | number | null;
  isSelected?: boolean;
  onSelect?: (id: string | number) => void;
  onExport?: (format: "png" | "jpg") => void;
}

function PromptCard({ prompt, onCopy, onDelete, deletingId, isSelected = false, onSelect, onExport }: PromptCardProps) {
  const tags = formatTags(prompt.tags);
  const [exportLoading, setExportLoading] = useState(false);
  const [showExportOptions, setShowExportOptions] = useState(false);

  const handleExportAsImage = async (format: "png" | "jpg") => {
    setExportLoading(true);
    try {
      await exportPromptAsImage(prompt, { format });
      onExport?.(format);
      setShowExportOptions(false);
    } catch (error) {
      console.error("Export failed:", error);
    } finally {
      setExportLoading(false);
    }
  };

  return (
    <article className={`card-base relative flex h-full flex-col rounded-lg p-5 transition ${isSelected ? "ring-2 ring-primary-500" : ""}`}>
      {onSelect && (
        <div className="absolute left-3 top-3">
          <input
            type="checkbox"
            checked={isSelected}
            onChange={() => onSelect(prompt.id)}
            className="h-5 w-5 cursor-pointer accent-primary-500"
          />
        </div>
      )}

      <div className={`mb-4 flex items-start justify-between gap-4 ${onSelect ? "pl-6" : ""}`}>
        <div className="flex-1">
          <p className="text-xs font-semibold uppercase tracking-wide text-gray-600">
            {prompt.category || "Uncategorized"}
          </p>
          <h3 className="mt-2 text-lg font-semibold text-gray-900">{prompt.title}</h3>
        </div>
        <button
          type="button"
          onClick={() => onCopy(prompt.content)}
          className="rounded-lg border border-primary-200 bg-primary-50 px-3 py-2 text-xs font-medium uppercase tracking-wide text-primary-700 transition hover:bg-primary-100"
        >
          Copy
        </button>
      </div>

      <p className="flex-1 whitespace-pre-wrap text-sm leading-6 text-gray-700">
        {clipText(prompt.content || prompt.description || "", 220)}
      </p>

      {tags.length > 0 ? (
        <div className="mt-4 flex flex-wrap gap-2">
          {tags.map((tag) => (
            <span
              key={tag}
              className="rounded-full border border-gray-200 bg-gray-100 px-3 py-1 text-xs text-gray-700"
            >
              #{tag}
            </span>
          ))}
        </div>
      ) : null}

      <div className="mt-5 flex items-center justify-between gap-3 border-t border-gray-200 pt-4">
        <p className="text-xs text-gray-500">
          {prompt.updatedAt ? `Updated ${prompt.updatedAt}` : "Ready to use"}
        </p>
        <div className="flex items-center gap-2">
          <div className="relative">
            <button
              type="button"
              disabled={exportLoading}
              onClick={() => setShowExportOptions(!showExportOptions)}
              className="rounded-lg border border-blue-200 bg-blue-50 px-4 py-2 text-sm font-medium text-blue-700 transition hover:bg-blue-100 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {exportLoading ? "Exporting..." : "📥"}
            </button>

            {showExportOptions && !exportLoading && (
              <div className="absolute bottom-full right-0 mb-2 flex flex-col gap-2 rounded-lg border border-gray-200 bg-white shadow-lg">
                <button
                  type="button"
                  onClick={() => handleExportAsImage("png")}
                  className="px-4 py-2 text-left text-sm font-medium text-gray-700 hover:bg-gray-50 rounded-t-lg"
                >
                  Export as PNG
                </button>
                <button
                  type="button"
                  onClick={() => handleExportAsImage("jpg")}
                  className="px-4 py-2 text-left text-sm font-medium text-gray-700 hover:bg-gray-50 rounded-b-lg"
                >
                  Export as JPG
                </button>
              </div>
            )}
          </div>

          <Link
            to={`/prompts/${prompt.id}/edit`}
            className="rounded-lg border border-gray-300 px-4 py-2 text-sm font-medium text-gray-700 transition hover:bg-gray-50"
          >
            Edit
          </Link>
          <button
            type="button"
            onClick={() => onDelete(prompt.id)}
            disabled={deletingId === prompt.id}
            className="rounded-lg border border-red-200 bg-red-50 px-4 py-2 text-sm font-medium text-red-700 transition hover:bg-red-100 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {deletingId === prompt.id ? "Deleting..." : "Delete"}
          </button>
        </div>
      </div>
    </article>
  );
}

export default PromptCard;
