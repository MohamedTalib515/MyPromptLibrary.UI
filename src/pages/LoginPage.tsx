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
    <div className="card-base rounded-lg p-8">
      <p className="text-xs font-semibold uppercase tracking-wide text-primary-600">Welcome back</p>
      <h2 className="mt-3 text-3xl font-bold text-gray-900">Log in</h2>
      <p className="mt-3 text-sm leading-6 text-gray-600">
        Sign in with your account to access your personal prompt library.
      </p>

      <form onSubmit={handleSubmit} className="mt-8 space-y-5">
        <label className="block">
          <span className="mb-2 block text-sm font-medium text-gray-900">Email</span>
          <input
            required
            type="email"
            name="email"
            value={formValues.email}
            onChange={handleChange}
            className="w-full rounded-lg border border-gray-300 bg-white px-4 py-3 text-gray-900 outline-none transition placeholder:text-gray-400 focus:border-primary-500 focus:ring-1 focus:ring-primary-500"
          />
        </label>

        <label className="block">
          <span className="mb-2 block text-sm font-medium text-gray-900">Password</span>
          <input
            required
            type="password"
            name="password"
            value={formValues.password}
            onChange={handleChange}
            className="w-full rounded-lg border border-gray-300 bg-white px-4 py-3 text-gray-900 outline-none transition placeholder:text-gray-400 focus:border-primary-500 focus:ring-1 focus:ring-primary-500"
          />
        </label>

        <button
          type="submit"
          disabled={authLoading}
          className="w-full rounded-lg bg-primary-600 px-5 py-3 font-semibold text-white transition hover:bg-primary-700 disabled:cursor-not-allowed disabled:opacity-70"
        >
          {authLoading ? "Signing in..." : "Login"}
        </button>
      </form>

      <p className="mt-6 text-sm text-gray-600">
        Need an account?{" "}
        <Link to="/register" className="font-semibold text-primary-600 hover:text-primary-700">
          Register here
        </Link>
      </p>
    </div>
  );
}

export default LoginPage;
