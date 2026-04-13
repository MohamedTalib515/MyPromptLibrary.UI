import type { ChangeEvent, FormEvent } from "react";
import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useToast } from "../context/ToastContext";
import { getErrorMessage } from "../utils/helpers";

function LoginPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const { login, authLoading } = useAuth();
  const toast = useToast();
  const [formValues, setFormValues] = useState({ email: "", password: "" });

  const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
    const { name, value } = event.target;
    setFormValues((current) => ({ ...current, [name]: value }));
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    try {
      await login(formValues);
      toast.success("Welcome back. Your prompt workspace is ready.");
      navigate(location.state?.from?.pathname || "/dashboard", { replace: true });
    } catch (error) {
      toast.error(getErrorMessage(error, "Unable to sign in."));
    }
  };

  return (
    <div className="glass-panel rounded-[2rem] border border-white/10 p-8 shadow-soft">
      <p className="text-xs uppercase tracking-[0.35em] text-brand-200/80">Welcome back</p>
      <h2 className="mt-3 text-3xl font-semibold text-white">Log in</h2>
      <p className="mt-3 text-sm leading-6 text-slate-300">
        Sign in with your account to access your personal prompt library.
      </p>

      <form onSubmit={handleSubmit} className="mt-8 space-y-5">
        <label className="block">
          <span className="mb-2 block text-sm font-medium text-slate-200">Email</span>
          <input
            required
            type="email"
            name="email"
            value={formValues.email}
            onChange={handleChange}
            className="w-full rounded-2xl border border-white/10 bg-slate-900/70 px-4 py-3 text-white outline-none transition focus:border-brand-400"
          />
        </label>

        <label className="block">
          <span className="mb-2 block text-sm font-medium text-slate-200">Password</span>
          <input
            required
            type="password"
            name="password"
            value={formValues.password}
            onChange={handleChange}
            className="w-full rounded-2xl border border-white/10 bg-slate-900/70 px-4 py-3 text-white outline-none transition focus:border-brand-400"
          />
        </label>

        <button
          type="submit"
          disabled={authLoading}
          className="w-full rounded-2xl bg-brand-500 px-5 py-3 font-medium text-white transition hover:bg-brand-400 disabled:cursor-not-allowed disabled:opacity-70"
        >
          {authLoading ? "Signing in..." : "Login"}
        </button>
      </form>

      <p className="mt-6 text-sm text-slate-400">
        Need an account?{" "}
        <Link to="/register" className="font-medium text-brand-200 hover:text-brand-100">
          Register here
        </Link>
      </p>
    </div>
  );
}

export default LoginPage;
