import { Link } from "react-router-dom";

function NotFoundPage() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-subtle px-4 text-center">
      <div>
        <p className="text-xs font-semibold uppercase tracking-wide text-primary-600">404</p>
        <h1 className="mt-4 text-4xl font-bold text-gray-900">Page not found</h1>
        <p className="mt-4 text-gray-600">The page you requested does not exist.</p>
        <Link
          to="/dashboard"
          className="mt-6 inline-flex rounded-lg bg-primary-600 px-5 py-3 font-semibold text-white transition hover:bg-primary-700"
        >
          Return to dashboard
        </Link>
      </div>
    </div>
  );
}

export default NotFoundPage;
