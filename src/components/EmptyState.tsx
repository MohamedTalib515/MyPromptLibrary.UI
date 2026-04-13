import { Link } from "react-router-dom";

function EmptyState() {
  return (
    <div className="glass-panel rounded-3xl border border-dashed border-white/10 px-6 py-16 text-center shadow-soft">
      <p className="text-xs uppercase tracking-[0.3em] text-brand-200/80">No prompts found</p>
      <h3 className="mt-3 text-2xl font-semibold text-white">Start your library</h3>
      <p className="mx-auto mt-3 max-w-xl text-sm leading-6 text-slate-300">
        Create your first prompt or widen the search filters. This dashboard is ready to display
        only the authenticated user&apos;s prompts from the API.
      </p>
      <Link
        to="/prompts/new"
        className="mt-6 inline-flex rounded-2xl bg-brand-500 px-5 py-3 font-medium text-white transition hover:bg-brand-400"
      >
        Create your first prompt
      </Link>
    </div>
  );
}

export default EmptyState;
