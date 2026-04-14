import { Link } from "react-router-dom";

function EmptyState() {
  return (
    <div className="card-base rounded-lg border-2 border-dashed border-gray-300 px-6 py-16 text-center">
      <p className="text-xs font-semibold uppercase tracking-wide text-primary-600">No prompts found</p>
      <h3 className="mt-3 text-2xl font-bold text-gray-900">Start your library</h3>
      <p className="mx-auto mt-3 max-w-xl text-sm leading-6 text-gray-600">
        Create your first prompt or widen the search filters. This dashboard is ready to display
        only the authenticated user&apos;s prompts from the API.
      </p>
      <Link
        to="/prompts/new"
        className="mt-6 inline-flex rounded-lg bg-primary-600 px-5 py-3 font-semibold text-white transition hover:bg-primary-700"
      >
        Create your first prompt
      </Link>
    </div>
  );
}

export default EmptyState;
