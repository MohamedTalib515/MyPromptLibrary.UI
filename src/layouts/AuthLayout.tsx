import { Link, Outlet } from "react-router-dom";

function AuthLayout() {
  return (
    <div className="min-h-screen bg-gradient-subtle">
      <div className="mx-auto grid min-h-screen max-w-7xl lg:grid-cols-[1.15fr_0.85fr]">
        <section className="hidden flex-col justify-between bg-gradient-to-br from-primary-600 to-primary-800 p-10 lg:flex">
          <div className="max-w-xl">
            <p className="text-sm font-semibold uppercase tracking-wide text-primary-100">MyPromptLibrary.UI</p>
            <h1 className="mt-6 text-5xl font-bold leading-tight text-white">
              Build a smarter prompt workspace for every user.
            </h1>
            <p className="mt-6 text-lg leading-8 text-primary-50">
              Organize reusable prompts, search by tags or category, and keep your best AI
              workflows available from one calm, modern dashboard.
            </p>
          </div>

          <div className="grid gap-4 md:grid-cols-3">
            {[
              "JWT-secured session flow",
              "Search, tags, and categories",
              "Production-ready Vite build",
            ].map((item) => (
              <div
                key={item}
                className="rounded-lg border border-primary-400 bg-primary-700/30 p-5 text-sm text-primary-100"
              >
                {item}
              </div>
            ))}
          </div>
        </section>

        <section className="flex items-center justify-center bg-gradient-subtle px-4 py-10 sm:px-6 lg:px-10">
          <div className="w-full max-w-md">
            <Link to="/" className="mb-8 inline-flex items-center gap-3 lg:hidden">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary-600">
                <span className="font-bold text-white">MP</span>
              </div>
              <span className="text-lg font-semibold text-gray-900">MyPromptLibrary.UI</span>
            </Link>
            <Outlet />
          </div>
        </section>
      </div>
    </div>
  );
}

export default AuthLayout;
