import { Link } from "react-router-dom";

function NotFoundPage() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-slate-950 px-4 text-center">
      <div>
        <p className="text-xs uppercase tracking-[0.35em] text-brand-200/80">404</p>
        <h1 className="mt-4 text-4xl font-semibold text-white">Page not found</h1>
        <p className="mt-4 text-slate-400">The page you requested does not exist.</p>
        <Link
          to="/dashboard"
          className="mt-6 inline-flex rounded-2xl bg-brand-500 px-5 py-3 font-medium text-white transition hover:bg-brand-400"
        >
          Return to dashboard
        </Link>
      </div>
    </div>
  );
}

export default NotFoundPage;
