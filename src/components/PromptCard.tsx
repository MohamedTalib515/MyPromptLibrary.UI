import { Link } from "react-router-dom";
import type { Prompt } from "../types";
import { clipText, formatTags } from "../utils/helpers";

interface PromptCardProps {
  prompt: Prompt;
  onCopy: (content: string) => void;
  onDelete: (id: string | number) => void;
  deletingId: string | number | null;
}

function PromptCard({ prompt, onCopy, onDelete, deletingId }: PromptCardProps) {
  const tags = formatTags(prompt.tags);

  return (
    <article className="glass-panel flex h-full flex-col rounded-3xl border border-white/10 p-5 shadow-soft">
      <div className="mb-4 flex items-start justify-between gap-4">
        <div>
          <p className="text-xs uppercase tracking-[0.22em] text-brand-200/80">
            {prompt.category || "Uncategorized"}
          </p>
          <h3 className="mt-2 text-xl font-semibold text-white">{prompt.title}</h3>
        </div>
        <button
          type="button"
          onClick={() => onCopy(prompt.content)}
          className="rounded-full border border-brand-300/25 bg-brand-500/10 px-3 py-2 text-xs font-medium uppercase tracking-[0.2em] text-brand-100 transition hover:bg-brand-500/20"
        >
          Copy
        </button>
      </div>

      <p className="flex-1 whitespace-pre-wrap text-sm leading-6 text-slate-300">
        {clipText(prompt.content || prompt.description || "", 220)}
      </p>

      {tags.length > 0 ? (
        <div className="mt-4 flex flex-wrap gap-2">
          {tags.map((tag) => (
            <span
              key={tag}
              className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-slate-300"
            >
              #{tag}
            </span>
          ))}
        </div>
      ) : null}

      <div className="mt-5 flex items-center justify-between gap-3 border-t border-white/10 pt-4">
        <p className="text-xs text-slate-500">
          {prompt.updatedAt ? `Updated ${prompt.updatedAt}` : "Ready to use"}
        </p>
        <div className="flex items-center gap-2">
          <Link
            to={`/prompts/${prompt.id}/edit`}
            className="rounded-full border border-white/10 px-4 py-2 text-sm text-slate-200 transition hover:bg-white/5"
          >
            Edit
          </Link>
          <button
            type="button"
            onClick={() => onDelete(prompt.id)}
            disabled={deletingId === prompt.id}
            className="rounded-full border border-rose-400/20 bg-rose-500/10 px-4 py-2 text-sm text-rose-200 transition hover:bg-rose-500/20 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {deletingId === prompt.id ? "Deleting..." : "Delete"}
          </button>
        </div>
      </div>
    </article>
  );
}

export default PromptCard;
